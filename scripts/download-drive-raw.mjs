#!/usr/bin/env node
/**
 * Download raw Google Drive DELIVER assets listed in docs/figma/gdrive-deliver-manifest.json
 * into a local cache directory (outside Git), verifying image magic bytes.
 *
 * Usage:
 *   node scripts/download-drive-raw.mjs --out /path/to/cache [--concurrency 6] [--limit 0]
 */
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, '..');
const manifestPath = path.join(
  repoRoot,
  'docs/figma/gdrive-deliver-manifest.json',
);

function parseArgs(argv) {
  const args = { out: '', concurrency: 6, limit: 0 };
  for (let i = 0; i < argv.length; i++) {
    if (argv[i] === '--out') args.out = argv[++i];
    else if (argv[i] === '--concurrency') args.concurrency = Number(argv[++i]);
    else if (argv[i] === '--limit') args.limit = Number(argv[++i]);
  }
  if (!args.out) {
    throw new Error('Missing required --out <cache-dir>');
  }
  return args;
}

function flattenManifest(tree) {
  const files = [];
  function walk(node, trail) {
    if (!node.isFolder) {
      files.push({
        id: node.id,
        name: node.name,
        mimeType: node.mimeType,
        size: Number(node.size) || 0,
        folder: trail.join('/'),
      });
      return;
    }
    const next = node.name === 'DELIVER' ? [] : [...trail, node.name];
    for (const child of node.children ?? []) {
      walk(child, next);
    }
  }
  walk(tree, []);
  return files;
}

function detectImageType(buf) {
  if (buf.length < 12) return null;
  // PNG: 89 50 4E 47 0D 0A 1A 0A
  if (
    buf[0] === 0x89 &&
    buf[1] === 0x50 &&
    buf[2] === 0x4e &&
    buf[3] === 0x47
  ) {
    return 'png';
  }
  // JPEG: FF D8 FF
  if (buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) {
    return 'jpg';
  }
  // WEBP: RIFF....WEBP
  if (
    buf.subarray(0, 4).toString('ascii') === 'RIFF' &&
    buf.subarray(8, 12).toString('ascii') === 'WEBP'
  ) {
    return 'webp';
  }
  return null;
}

async function fetchDriveFile(id) {
  const urls = [
    `https://drive.usercontent.google.com/download?id=${encodeURIComponent(id)}&export=download&confirm=t`,
    `https://drive.google.com/uc?export=download&id=${encodeURIComponent(id)}&confirm=t`,
  ];
  let lastError = 'Unknown error';
  for (const url of urls) {
    for (let attempt = 1; attempt <= 3; attempt++) {
      try {
        const res = await fetch(url, {
          redirect: 'follow',
          headers: {
            'User-Agent': 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36',
          },
        });
        if (!res.ok) {
          lastError = `HTTP ${res.status} from ${url}`;
          continue;
        }
        const ab = await res.arrayBuffer();
        const buf = Buffer.from(ab);
        const type = detectImageType(buf);
        if (type) {
          return { buf, type };
        }
        const preview = buf
          .subarray(0, 200)
          .toString('utf8')
          .replace(/\s+/g, ' ');
        lastError = `Non-image response (${res.headers.get('content-type')}): ${preview.slice(0, 120)}`;
      } catch (err) {
        lastError = String(err);
      }
      await new Promise((r) => setTimeout(r, 600 * attempt));
    }
  }
  throw new Error(lastError);
}

async function main() {
  const { out, concurrency, limit } = parseArgs(process.argv.slice(2));
  await fs.mkdir(out, { recursive: true });
  const manifest = JSON.parse(await fs.readFile(manifestPath, 'utf8'));
  let items = flattenManifest(manifest.tree);
  if (limit > 0) items = items.slice(0, limit);

  let ok = 0;
  let skipped = 0;
  const failures = [];
  let cursor = 0;

  async function worker() {
    while (cursor < items.length) {
      const idx = cursor++;
      const item = items[idx];
      const existing = ['png', 'jpg', 'webp'].map((ext) =>
        path.join(out, `${item.id}.${ext}`),
      );
      let found = false;
      for (const candidate of existing) {
        try {
          const stat = await fs.stat(candidate);
          if (stat.size > 100) {
            const head = Buffer.alloc(16);
            const fh = await fs.open(candidate, 'r');
            await fh.read(head, 0, 16, 0);
            await fh.close();
            if (detectImageType(head)) {
              skipped++;
              found = true;
              break;
            }
          }
        } catch {
          // not cached yet
        }
      }
      if (found) continue;

      try {
        const { buf, type } = await fetchDriveFile(item.id);
        await fs.writeFile(path.join(out, `${item.id}.${type}`), buf);
        ok++;
        if ((ok + skipped) % 20 === 0 || ok + skipped === items.length) {
          console.log(
            `Progress: ${ok + skipped}/${items.length} (downloaded=${ok}, cached=${skipped}, failed=${failures.length})`,
          );
        }
      } catch (err) {
        failures.push({
          id: item.id,
          name: item.name,
          folder: item.folder,
          error: err.message,
        });
        console.error(
          `FAIL ${item.id} (${item.folder}/${item.name}): ${err.message}`,
        );
      }
    }
  }

  await Promise.all(
    Array.from({ length: Math.max(1, concurrency) }, () => worker()),
  );

  console.log(
    JSON.stringify(
      {
        total: items.length,
        downloaded: ok,
        cached: skipped,
        failed: failures.length,
        failures,
      },
      null,
      2,
    ),
  );
  if (failures.length > 0) process.exitCode = 1;
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
