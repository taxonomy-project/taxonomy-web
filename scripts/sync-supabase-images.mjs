#!/usr/bin/env node
/**
 * Safely sync optimized Drive images to Supabase Storage & DB:
 *  - Products: upload to `product-images` (<product_id>/<uuid>.webp) and fill
 *    `products.image_path` (by default ONLY when image_path is currently empty).
 *  - Banner: upload `cms-banner.webp` (<= 800 KB) to `cms-images` (<uuid>.webp)
 *    and upsert a `banner` entry strictly in `data_scope = 'test'`.
 *
 * Defaults to DRY-RUN (no writes). Pass `--apply` to execute writes.
 *
 * Usage:
 *   node scripts/sync-supabase-images.mjs --assets /path/to/supabase-ready [--apply] [--overwrite-products]
 */
import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createClient } from '@supabase/supabase-js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, '..');

function parseArgs(argv) {
  const args = { assets: '', apply: false, overwriteProducts: false };
  for (let i = 0; i < argv.length; i++) {
    if (argv[i] === '--assets') args.assets = argv[++i];
    else if (argv[i] === '--apply') args.apply = true;
    else if (argv[i] === '--overwrite-products') args.overwriteProducts = true;
  }
  if (!args.assets) throw new Error('Missing --assets <supabase-ready-dir>');
  return args;
}

async function loadEnvFile(filePath) {
  const content = await fs.readFile(filePath, 'utf8');
  const env = {};
  for (const rawLine of content.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line || line.startsWith('#')) continue;
    const eq = line.indexOf('=');
    if (eq <= 0) continue;
    const key = line.slice(0, eq).trim();
    let val = line.slice(eq + 1).trim();
    if (
      (val.startsWith('"') && val.endsWith('"')) ||
      (val.startsWith("'") && val.endsWith("'"))
    ) {
      val = val.slice(1, -1);
    }
    env[key] = val;
  }
  return env;
}

function normalize(input) {
  return String(input || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[đĐ]/g, 'd')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

// Ordered matching rules from most-specific to general
const PRODUCT_MATCH_RULES = [
  { key: 'nuoc-rua-tay-dang-bot', terms: ['rua-tay-dang-bot', 'bot-rua-tay'] },
  { key: 'nuoc-rua-tay', terms: ['rua-tay'] },
  {
    key: 'gel-rua-chen-cho-may',
    terms: ['gel-rua-chen-cho-may', 'gel-rua-bat-cho-may'],
  },
  { key: 'gel-rua-chen', terms: ['gel-rua-chen', 'gel-rua-bat'] },
  { key: 'muoi-rua-chen', terms: ['muoi-rua-chen', 'muoi-rua-bat'] },
  { key: 'nuoc-ho-tro-xa-va-lam-bong', terms: ['lam-bong', 'ho-tro-xa'] },
  {
    key: 'nuoc-ngam-rua-thuc-pham',
    terms: ['ngam-rua-thuc-pham', 'rua-rau-cu'],
  },
  { key: 'nuoc-rua-chen', terms: ['rua-chen', 'rua-bat'] },
  { key: 'nuoc-lau-ban-tho', terms: ['lau-ban-tho'] },
  { key: 'lau-da-nang', terms: ['lau-da-nang', 'xit-da-nang'] },
  { key: 've-sinh-nha-tam-va-toilet', terms: ['nha-tam', 'toilet', 'bon-cau'] },
  {
    key: 'nuoc-lau-san-huong-que',
    terms: ['lau-san-huong-que', 'lau-san-que'],
  },
  {
    key: 'nuoc-lau-san-sa-chanh',
    terms: ['lau-san-sa-chanh', 'lau-san-chanh-sa'],
  },
  { key: 'nuoc-lau-san', terms: ['lau-san'] },
  { key: 'nuoc-giat-do-lot', terms: ['giat-do-lot'] },
  { key: 'nuoc-giat-bo-hon', terms: ['giat-bo-hon'] },
  { key: 'nuoc-giat-cam', terms: ['giat-cam', 'giat-huong-cam'] },
  { key: 'nuoc-giat-huu-co', terms: ['nuoc-giat', 'giat-xa'] },
];

function matchProductAsset(product, availableKeys) {
  const haystack = `${normalize(product.slug)} ${normalize(product.name)}`;
  for (const rule of PRODUCT_MATCH_RULES) {
    if (!availableKeys.has(rule.key)) continue;
    if (rule.terms.some((term) => haystack.includes(term))) {
      return rule.key;
    }
  }
  return null;
}

async function main() {
  const { assets, apply, overwriteProducts } = parseArgs(process.argv.slice(2));
  const env = await loadEnvFile(path.join(repoRoot, 'apps/web/.env'));
  const url = env.NEXT_PUBLIC_SUPABASE_URL;
  const secretKey = env.SUPABASE_SECRET_KEY;
  if (!url || !secretKey) {
    throw new Error(
      'Missing NEXT_PUBLIC_SUPABASE_URL or SUPABASE_SECRET_KEY in apps/web/.env',
    );
  }

  const supabase = createClient(url, secretKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });

  // Load prepared local assets
  const productsDir = path.join(assets, 'products');
  const productFiles = await fs.readdir(productsDir);
  const availableKeys = new Set(
    productFiles
      .filter((f) => f.endsWith('.webp'))
      .map((f) => f.replace(/\.webp$/, '')),
  );
  const bannerPath = path.join(assets, 'cms-banner.webp');
  const bannerStat = await fs.stat(bannerPath);
  if (bannerStat.size > 819200) {
    throw new Error(
      `cms-banner.webp exceeds 800KB bucket limit (${bannerStat.size} bytes)`,
    );
  }

  // 1. Read products
  const { data: products, error: prodErr } = await supabase
    .from('products')
    .select('id, slug, name, published, is_sample, image_path')
    .order('slug');
  if (prodErr) throw new Error(`Failed reading products: ${prodErr.message}`);

  const productPlan = [];
  for (const p of products ?? []) {
    const matchedKey = matchProductAsset(p, availableKeys);
    const hasImage = Boolean(p.image_path && p.image_path.trim());
    let action = 'NO_DRIVE_MATCH';
    if (matchedKey) {
      if (!hasImage) action = 'WILL_FILL';
      else if (overwriteProducts) action = 'WILL_OVERWRITE';
      else action = 'SKIP_HAS_IMAGE';
    }
    let localBytes = 0;
    if (matchedKey) {
      localBytes = (await fs.stat(path.join(productsDir, `${matchedKey}.webp`)))
        .size;
    }
    productPlan.push({
      id: p.id,
      slug: p.slug,
      name: p.name,
      published: p.published,
      is_sample: p.is_sample,
      current_image_path: p.image_path ?? null,
      matched_asset: matchedKey ? `${matchedKey}.webp` : null,
      local_kb: matchedKey ? +(localBytes / 1024).toFixed(1) : null,
      action,
    });
  }

  // 2. Read CMS banners strictly in scope='test'
  const { data: testBanners, error: bannerErr } = await supabase
    .from('cms_entries')
    .select(
      'id, kind, path, title, image, alt, published, data_scope, position',
    )
    .eq('data_scope', 'test')
    .eq('kind', 'banner')
    .order('position');
  if (bannerErr) {
    throw new Error(`Failed reading cms_entries: ${bannerErr.message}`);
  }

  const primaryTestBanner = (testBanners ?? [])[0] ?? null;
  const bannerPlan = {
    scope: 'test',
    existing_count: (testBanners ?? []).length,
    target_id: primaryTestBanner?.id ?? null,
    current_image: primaryTestBanner?.image ?? null,
    local_file: 'cms-banner.webp',
    local_kb: +(bannerStat.size / 1024).toFixed(1),
    action: primaryTestBanner
      ? 'WILL_UPDATE_TEST_BANNER'
      : 'WILL_CREATE_TEST_BANNER',
  };

  if (!apply) {
    console.log(
      JSON.stringify(
        {
          mode: 'DRY_RUN',
          supabase_host: new URL(url).hostname,
          products_total: productPlan.length,
          products_summary: {
            will_fill: productPlan.filter((x) => x.action === 'WILL_FILL')
              .length,
            will_overwrite: productPlan.filter(
              (x) => x.action === 'WILL_OVERWRITE',
            ).length,
            skip_has_image: productPlan.filter(
              (x) => x.action === 'SKIP_HAS_IMAGE',
            ).length,
            no_drive_match: productPlan.filter(
              (x) => x.action === 'NO_DRIVE_MATCH',
            ).length,
          },
          products: productPlan,
          banner: bannerPlan,
        },
        null,
        2,
      ),
    );
    return;
  }

  // APPLY MODE
  const appliedProducts = [];
  for (const row of productPlan) {
    if (row.action !== 'WILL_FILL' && row.action !== 'WILL_OVERWRITE') continue;
    const buf = await fs.readFile(path.join(productsDir, row.matched_asset));
    const objectPath = `${row.id}/${crypto.randomUUID()}.webp`;
    const { error: upErr } = await supabase.storage
      .from('product-images')
      .upload(objectPath, buf, {
        contentType: 'image/webp',
        upsert: false,
      });
    if (upErr) {
      throw new Error(`Upload failed for ${row.slug}: ${upErr.message}`);
    }
    const { error: updErr } = await supabase
      .from('products')
      .update({ image_path: objectPath })
      .eq('id', row.id);
    if (updErr) {
      throw new Error(`DB update failed for ${row.slug}: ${updErr.message}`);
    }
    appliedProducts.push({ slug: row.slug, image_path: objectPath });
  }

  // Apply CMS test banner (cms-images stores objects under `<data_scope>/<uuid>.webp`)
  const bannerBuf = await fs.readFile(bannerPath);
  const bannerObjectName = `${crypto.randomUUID()}.webp`;
  const bannerStoragePath = `test/${bannerObjectName}`;
  const { error: bUpErr } = await supabase.storage
    .from('cms-images')
    .upload(bannerStoragePath, bannerBuf, {
      contentType: 'image/webp',
      upsert: false,
    });
  if (bUpErr) {
    throw new Error(`CMS banner upload failed: ${bUpErr.message}`);
  }
  if (primaryTestBanner?.image) {
    await supabase.storage
      .from('cms-images')
      .remove([primaryTestBanner.image, `test/${primaryTestBanner.image}`]);
  }

  let appliedBanner;
  if (primaryTestBanner) {
    const { error: bUpdErr } = await supabase
      .from('cms_entries')
      .update({
        image: bannerObjectName,
        alt: 'Bộ sản phẩm chế phẩm tẩy rửa sinh học Eco-Enzyme FUWA3E',
        published: true,
        updated_at: new Date().toISOString(),
      })
      .eq('id', primaryTestBanner.id)
      .eq('data_scope', 'test');
    if (bUpdErr) {
      throw new Error(`CMS banner update failed: ${bUpdErr.message}`);
    }
    appliedBanner = {
      action: 'UPDATED',
      id: primaryTestBanner.id,
      image: bannerObjectName,
    };
  } else {
    const { data: inserted, error: bInsErr } = await supabase
      .from('cms_entries')
      .insert({
        data_scope: 'test',
        kind: 'banner',
        path: '/san-pham',
        title: 'FUWA3E — Chế phẩm tẩy rửa sinh học Eco-Enzyme từ vỏ dứa',
        image: bannerObjectName,
        alt: 'Bộ sản phẩm chế phẩm tẩy rửa sinh học Eco-Enzyme FUWA3E',
        position: 0,
        published: true,
      })
      .select('id, image')
      .single();
    if (bInsErr) {
      throw new Error(`CMS banner insert failed: ${bInsErr.message}`);
    }
    appliedBanner = { action: 'CREATED', ...inserted };
  }

  console.log(
    JSON.stringify(
      {
        mode: 'APPLIED',
        applied_products: appliedProducts,
        applied_banner: appliedBanner,
      },
      null,
      2,
    ),
  );
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
