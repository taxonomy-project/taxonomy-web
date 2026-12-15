#!/usr/bin/env python3
"""Merge Figma `use_figma` extraction outputs into docs/figma/ and print a diff report."""

from __future__ import annotations

import argparse
import json
from datetime import datetime, timezone, timedelta
from pathlib import Path
from typing import Any

TZ_VN = timezone(timedelta(hours=7))


def load_json(path: Path) -> Any:
    with path.open("r", encoding="utf-8") as f:
        return json.load(f)


def write_json(path: Path, data: Any) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    with path.open("w", encoding="utf-8") as f:
        json.dump(data, f, ensure_ascii=False, indent=2)
        f.write("\n")


def diff_page(key: str, old_page: dict[str, Any] | None, new_page: dict[str, Any]) -> list[str]:
    lines: list[str] = []
    name = new_page.get("pageName", key)
    pid = new_page.get("pageId", "?")
    lines.append(f"### {key}: {name} ({pid})")

    if old_page is None:
        lines.append(
            f"  + New page: {new_page.get('topLevelCount', 0)} top-level nodes, "
            f"{new_page.get('componentCount', 0)} components"
        )
        return lines

    old_nodes = {n["id"]: n for n in old_page.get("topLevelNodes", [])}
    new_nodes = {n["id"]: n for n in new_page.get("topLevelNodes", [])}

    added = [new_nodes[i] for i in new_nodes if i not in old_nodes]
    removed = [old_nodes[i] for i in old_nodes if i not in new_nodes]
    changed: list[tuple[dict[str, Any], dict[str, Any]]] = []

    for nid in new_nodes:
        if nid in old_nodes:
            o, n = old_nodes[nid], new_nodes[nid]
            if (o.get("name"), o.get("w"), o.get("h"), o.get("n")) != (
                n.get("name"),
                n.get("w"),
                n.get("h"),
                n.get("n"),
            ):
                changed.append((o, n))

    old_comps = old_page.get("componentCount", 0)
    new_comps = new_page.get("componentCount", 0)

    old_colors = {c[0] for c in old_page.get("tokens", {}).get("colors", [])}
    new_colors = {c[0] for c in new_page.get("tokens", {}).get("colors", [])}
    added_colors = sorted(new_colors - old_colors)
    removed_colors = sorted(old_colors - new_colors)

    if not added and not removed and not changed and old_comps == new_comps and not added_colors and not removed_colors:
        lines.append("  = No structural or top-token changes detected.")
        return lines

    if added:
        lines.append(f"  + Added frames ({len(added)}):")
        for n in added[:15]:
            lines.append(f"      - [{n.get('type')}] {n['id']} | {n.get('name')} ({n.get('w')}x{n.get('h')})")
    if removed:
        lines.append(f"  - Removed frames ({len(removed)}):")
        for n in removed[:15]:
            lines.append(f"      - [{n.get('type')}] {n['id']} | {n.get('name')} ({n.get('w')}x{n.get('h')})")
    if changed:
        lines.append(f"  ~ Modified frames ({len(changed)}):")
        for o, n in changed[:15]:
            lines.append(
                f"      - {n['id']} | '{o.get('name')}' ({o.get('w')}x{o.get('h')}, ch={o.get('n')}) "
                f"-> '{n.get('name')}' ({n.get('w')}x{n.get('h')}, ch={n.get('n')})"
            )
    if old_comps != new_comps:
        lines.append(f"  ~ Component count: {old_comps} -> {new_comps}")
    if added_colors:
        lines.append(f"  + New top colors: {', '.join(added_colors[:10])}")
    if removed_colors:
        lines.append(f"  - Dropped top colors: {', '.join(removed_colors[:10])}")

    return lines


def parse_args() -> argparse.Namespace:
    parser = argparse.ArgumentParser(description="Merge Figma page dumps into docs/figma/.")
    parser.add_argument(
        "--out-dir",
        type=Path,
        default=Path("docs/figma"),
        help="Target directory containing figma-pages.json (default: docs/figma)",
    )
    parser.add_argument("--file-key", type=str, default=None, help="Figma fileKey")
    parser.add_argument("--file-name", type=str, default=None, help="Figma file display name")
    parser.add_argument("--source-url", type=str, default=None, help="Reference Figma URL")
    parser.add_argument("--globals", type=Path, default=None, help="Path to extract-globals.js JSON output")
    parser.add_argument(
        "--page",
        action="append",
        default=[],
        metavar="KEY=PATH",
        help="Page dump mapping, e.g. --page page1=/tmp/p1.json (repeatable)",
    )
    parser.add_argument("--dry-run", action="store_true", help="Print diff without writing files")
    return parser.parse_args()


def main() -> None:
    args = parse_args()
    pages_path = args.out_dir / "figma-pages.json"
    vars_path = args.out_dir / "figma-variables.json"

    existing: dict[str, Any] = load_json(pages_path) if pages_path.exists() else {}
    old_meta = existing.get("_meta", {})
    synced_at = datetime.now(TZ_VN).isoformat(timespec="seconds")

    merged: dict[str, Any] = {k: v for k, v in existing.items() if k != "_meta"}
    diff_lines: list[str] = []

    for spec in args.page:
        if "=" not in spec:
            raise SystemExit(f"Invalid --page format '{spec}'. Expected KEY=PATH.")
        key, raw_path = spec.split("=", 1)
        new_data = load_json(Path(raw_path))
        if "pageNotFound" in new_data:
            raise SystemExit(f"Page not found in Figma response for {key}: {new_data['pageNotFound']}")
        diff_lines.extend(diff_page(key, existing.get(key), new_data))
        merged[key] = new_data

    file_key = args.file_key or old_meta.get("fileKey", "")
    file_name = args.file_name or old_meta.get("fileName", "")
    source_url = args.source_url or old_meta.get("sourceUrl", "")

    final_pages: dict[str, Any] = {
        "_meta": {
            "fileKey": file_key,
            "fileName": file_name,
            "sourceUrl": source_url,
            "syncedAt": synced_at,
            "pageCount": len(merged),
        }
    }
    for k in sorted(merged.keys()):
        final_pages[k] = merged[k]

    if args.globals:
        g = load_json(args.globals)
        vars_out = {
            "fileKey": file_key,
            "fileName": file_name or g.get("fileName", ""),
            "syncedAt": synced_at,
            "pages": g.get("pages", []),
            "variableCollections": g.get("variableCollections", []),
            "paintStyles": g.get("paintStyles", []),
            "textStyles": g.get("textStyles", []),
            "effectStyles": g.get("effectStyles", []),
        }
    else:
        vars_out = None

    print(f"Sync timestamp: {synced_at}")
    print(f"Target file: {pages_path} ({len(merged)} pages)")
    if diff_lines:
        print("\n".join(diff_lines))
    else:
        print("(No --page inputs provided.)")

    if args.dry_run:
        print("\n[dry-run] No files written.")
        return

    if args.page:
        write_json(pages_path, final_pages)
        print(f"\nUpdated: {pages_path}")
    if vars_out is not None:
        write_json(vars_path, vars_out)
        print(f"Updated: {vars_path}")


if __name__ == "__main__":
    main()
