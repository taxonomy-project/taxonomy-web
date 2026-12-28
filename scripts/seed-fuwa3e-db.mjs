#!/usr/bin/env node
/**
 * Idempotent FUWA3E Storefront DB Seeder (Supabase Cloud / Local).
 *
 * Seeds:
 *  - 3 Categories (`ve-sinh-nha-cua`, `ve-sinh-nha-bep`, `ve-sinh-hang-ngay`)
 *  - 14 FUWA3E Products (with full Figma specs, gallery images in `product-images` bucket,
 *    variants with volume/scent/price/original_price, `product_reviews`, `product_questions`)
 *  - 32 Full FUWA3E Articles (with cover images in `cms-images/<scope>/<uuid>.webp`,
 *    full Figma Markdown stories, `tags`, `published_label`, `author`, `read_time_minutes`)
 *
 * Defaults to DRY-RUN (no writes). Pass `--apply` to execute writes.
 * Defaults to `--scope test` so Production (`live`) is never touched accidentally.
 *
 * Usage:
 *   node scripts/seed-fuwa3e-db.mjs [--apply] [--scope test|live] [--hide-samples] [--overwrite-images]
 */
import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createClient } from '@supabase/supabase-js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, '..');
const publicImagesDir = path.join(repoRoot, 'apps/web/public/images');

function parseArgs(argv) {
  const args = {
    apply: false,
    scope: 'test',
    hideSamples: false,
    overwriteImages: false,
  };
  for (let i = 0; i < argv.length; i++) {
    if (argv[i] === '--apply') args.apply = true;
    else if (argv[i] === '--scope') {
      const next = argv[++i];
      if (next !== 'test' && next !== 'live') {
        throw new Error('--scope must be "test" or "live"');
      }
      args.scope = next;
    } else if (argv[i] === '--hide-samples') args.hideSamples = true;
    else if (argv[i] === '--overwrite-images') args.overwriteImages = true;
  }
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

function truncate(text, max) {
  const clean = String(text || '').trim();
  return clean.length <= max ? clean : `${clean.slice(0, max - 1).trim()}…`;
}

const SUBCATEGORY_LABELS = {
  'san-pham-tay-rua': 'Sản phẩm tẩy rửa',
  'danh-gia-an-toan': 'Đánh giá an toàn',
  'meo-ve-sinh-nha-bep': 'Mẹo vệ sinh nhà bếp',
  'meo-don-dep-nha-cua': 'Mẹo dọn dẹp nhà cửa',
  'meo-giat-giu': 'Mẹo giặt giũ và chăm sóc quần áo',
  'tin-tuc-su-kien': 'Tin tức - Sự kiện',
};

async function checkMigration001300(supabase) {
  const checks = await Promise.all([
    supabase
      .from('products')
      .select(
        'gallery_paths,function_codes,sold_label,rating,review_count,highlights,is_best_seller,faqs',
      )
      .limit(1),
    supabase
      .from('product_variants')
      .select('original_price,volume,scent')
      .limit(1),
    supabase
      .from('cms_entries')
      .select('tags,read_time_minutes,author,published_label')
      .limit(1),
    supabase.from('product_reviews').select('id').limit(1),
    supabase.from('product_questions').select('id').limit(1),
  ]);
  const missing = checks
    .map((res, idx) =>
      res.error
        ? {
            check: [
              'products.* (001300)',
              'product_variants.* (001300)',
              'cms_entries.* (001300)',
              'product_reviews table',
              'product_questions table',
            ][idx],
            error: res.error.message,
          }
        : null,
    )
    .filter(Boolean);
  return { ready: missing.length === 0, missing };
}

async function main() {
  const { apply, scope, hideSamples, overwriteImages } = parseArgs(
    process.argv.slice(2),
  );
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

  const productsSeed = JSON.parse(
    await fs.readFile(path.join(__dirname, 'data/seed-products.json'), 'utf8'),
  );
  const articlesSeed = JSON.parse(
    await fs.readFile(path.join(__dirname, 'data/seed-articles.json'), 'utf8'),
  );

  // Verify migration 20261227001300_storefront_rich_content.sql is applied
  const migrationCheck = await checkMigration001300(supabase);
  if (!migrationCheck.ready) {
    console.log(
      JSON.stringify(
        {
          mode: apply
            ? 'BLOCKED_MISSING_MIGRATION'
            : 'DRY_RUN_MISSING_MIGRATION',
          supabase_host: new URL(url).hostname,
          migration_file:
            'supabase/migrations/20261227001300_storefront_rich_content.sql',
          missing: migrationCheck.missing,
          seed_counts: {
            categories: productsSeed.categories.length,
            products: productsSeed.products.length,
            variants: productsSeed.products.reduce(
              (s, p) => s + p.variants.length,
              0,
            ),
            reviews: productsSeed.products.reduce(
              (s, p) => s + (p.reviews?.length ?? 0),
              0,
            ),
            questions: productsSeed.products.reduce(
              (s, p) => s + (p.questions?.length ?? 0),
              0,
            ),
            articles: articlesSeed.length,
          },
        },
        null,
        2,
      ),
    );
    process.exit(apply ? 2 : 0);
  }

  // Validate all local image files exist before doing anything
  for (const p of productsSeed.products) {
    for (const rel of p.localGallery || []) {
      const full = path.join(publicImagesDir, rel);
      await fs.access(full);
    }
  }
  for (const a of articlesSeed) {
    const rel = String(a.localThumb || '').replace(/^\/images\//, '');
    const full = path.join(publicImagesDir, rel);
    const stat = await fs.stat(full);
    if (stat.size > 819200) {
      throw new Error(
        `Article thumb ${rel} exceeds 800KB cms-images limit (${stat.size} bytes)`,
      );
    }
  }

  const [
    { data: existingCats },
    { data: existingProds },
    { data: existingCms },
  ] = await Promise.all([
    supabase.from('categories').select('id,slug,name'),
    supabase
      .from('products')
      .select('id,slug,image_path,gallery_paths,is_sample,published'),
    supabase
      .from('cms_entries')
      .select('id,path,image,data_scope,kind')
      .eq('data_scope', scope)
      .eq('kind', 'article'),
  ]);

  const catBySlug = new Map((existingCats ?? []).map((c) => [c.slug, c]));
  const prodBySlug = new Map((existingProds ?? []).map((p) => [p.slug, p]));
  const cmsByPath = new Map((existingCms ?? []).map((e) => [e.path, e]));

  const summary = {
    mode: apply ? 'APPLY' : 'DRY_RUN',
    scope,
    supabase_host: new URL(url).hostname,
    migration_001300: 'READY',
    categories: {
      total: productsSeed.categories.length,
      to_create: productsSeed.categories.filter((c) => !catBySlug.has(c.slug))
        .length,
      to_update: productsSeed.categories.filter((c) => catBySlug.has(c.slug))
        .length,
    },
    products: {
      total: productsSeed.products.length,
      to_create: productsSeed.products.filter((p) => !prodBySlug.has(p.slug))
        .length,
      to_update: productsSeed.products.filter((p) => prodBySlug.has(p.slug))
        .length,
      variants_total: productsSeed.products.reduce(
        (s, p) => s + p.variants.length,
        0,
      ),
      reviews_total: productsSeed.products.reduce(
        (s, p) => s + (p.reviews?.length ?? 0),
        0,
      ),
      questions_total: productsSeed.products.reduce(
        (s, p) => s + (p.questions?.length ?? 0),
        0,
      ),
    },
    articles: {
      total: articlesSeed.length,
      scope,
      to_create: articlesSeed.filter(
        (a) => !cmsByPath.has(`/bai-viet/${a.slug}`),
      ).length,
      to_update: articlesSeed.filter((a) =>
        cmsByPath.has(`/bai-viet/${a.slug}`),
      ).length,
    },
    hide_samples: hideSamples,
  };

  if (!apply) {
    console.log(JSON.stringify(summary, null, 2));
    return;
  }

  // 1) Upsert Categories
  const categoryIdMap = new Map();
  for (const cat of productsSeed.categories) {
    const existing = catBySlug.get(cat.slug);
    if (existing) {
      const { error } = await supabase
        .from('categories')
        .update({ name: cat.name })
        .eq('id', existing.id);
      if (error)
        throw new Error(`Category update ${cat.slug}: ${error.message}`);
      categoryIdMap.set(cat.slug, existing.id);
    } else {
      const { data, error } = await supabase
        .from('categories')
        .insert({ slug: cat.slug, name: cat.name })
        .select('id')
        .single();
      if (error)
        throw new Error(`Category insert ${cat.slug}: ${error.message}`);
      categoryIdMap.set(cat.slug, data.id);
    }
  }

  // 2) Optionally hide old sample placeholders (`ao-mau`, `tui-mau`)
  if (hideSamples) {
    await supabase
      .from('products')
      .update({ published: false })
      .in('slug', ['ao-mau', 'tui-mau']);
  }

  // 3) Upsert 14 Products + Gallery Images + Variants + Reviews + Questions
  const seededProducts = [];
  for (const p of productsSeed.products) {
    const categoryId = categoryIdMap.get(p.categorySlug);
    const existing = prodBySlug.get(p.slug);
    const baseDescription = [p.shortDescription, p.infoText]
      .filter(Boolean)
      .join('\n\n');

    let productId = existing?.id;
    const commonFields = {
      name: p.name,
      category_id: categoryId,
      description: baseDescription,
      ingredients: p.ingredients || '',
      instructions: p.instructions || '',
      published: true,
      is_sample: scope === 'test',
      function_codes: p.functionCodes || [],
      sold_label: p.soldLabel || '',
      rating: p.rating ?? 5.0,
      review_count: p.reviewCount ?? 0,
      highlights: p.highlights || [],
      is_best_seller: Boolean(p.isBestSeller),
      faqs: p.faqs || [],
    };

    if (existing) {
      const { error } = await supabase
        .from('products')
        .update(commonFields)
        .eq('id', existing.id);
      if (error) throw new Error(`Product update ${p.slug}: ${error.message}`);
    } else {
      const { data, error } = await supabase
        .from('products')
        .insert({ slug: p.slug, ...commonFields })
        .select('id')
        .single();
      if (error) throw new Error(`Product insert ${p.slug}: ${error.message}`);
      productId = data.id;
    }

    // Upload gallery images to `product-images` bucket if missing or overwriteImages
    const currentGallery = existing?.gallery_paths || [];
    const needsUpload =
      overwriteImages ||
      !existing?.image_path ||
      currentGallery.length < (p.localGallery?.length || 1);

    if (needsUpload && p.localGallery?.length) {
      const uploadedPaths = [];
      for (const rel of p.localGallery) {
        const buf = await fs.readFile(path.join(publicImagesDir, rel));
        const objectPath = `${productId}/${crypto.randomUUID()}.webp`;
        const { error: upErr } = await supabase.storage
          .from('product-images')
          .upload(objectPath, buf, {
            contentType: 'image/webp',
            upsert: false,
          });
        if (upErr) {
          throw new Error(`Upload ${p.slug} (${rel}): ${upErr.message}`);
        }
        uploadedPaths.push(objectPath);
      }
      const { error: imgErr } = await supabase
        .from('products')
        .update({
          image_path: uploadedPaths[0],
          gallery_paths: uploadedPaths,
        })
        .eq('id', productId);
      if (imgErr) {
        throw new Error(
          `Product image_path update ${p.slug}: ${imgErr.message}`,
        );
      }
    }

    // Sync variants idempotently by (product_id, name)
    const { data: existingVars } = await supabase
      .from('product_variants')
      .select('id,name')
      .eq('product_id', productId);
    const varByName = new Map((existingVars ?? []).map((v) => [v.name, v]));

    for (const v of p.variants) {
      const existingVar = varByName.get(v.name);
      const varFields = {
        price: v.price,
        original_price: v.originalPrice ?? null,
        volume: v.volume || '',
        scent: v.scent || '',
        available: true,
      };
      if (existingVar) {
        const { error } = await supabase
          .from('product_variants')
          .update(varFields)
          .eq('id', existingVar.id);
        if (error)
          throw new Error(
            `Variant update ${p.slug}/${v.name}: ${error.message}`,
          );
      } else {
        const { error } = await supabase
          .from('product_variants')
          .insert({ product_id: productId, name: v.name, ...varFields });
        if (error)
          throw new Error(
            `Variant insert ${p.slug}/${v.name}: ${error.message}`,
          );
      }
    }

    // Seed reviews idempotently (only insert if reviewer_name + body not already present)
    const { data: existingRevs } = await supabase
      .from('product_reviews')
      .select('reviewer_name,body')
      .eq('product_id', productId);
    const revKeys = new Set(
      (existingRevs ?? []).map((r) => `${r.reviewer_name}::${r.body}`),
    );
    for (const r of p.reviews || []) {
      const key = `${r.reviewerName}::${r.body}`;
      if (revKeys.has(key)) continue;
      const { error } = await supabase.from('product_reviews').insert({
        product_id: productId,
        reviewer_name: r.reviewerName,
        rating: r.rating ?? 5,
        title: r.title || '',
        body: r.body,
      });
      if (error) throw new Error(`Review insert ${p.slug}: ${error.message}`);
    }

    // Seed Q&A idempotently
    const { data: existingQs } = await supabase
      .from('product_questions')
      .select('asker_name,question')
      .eq('product_id', productId);
    const qKeys = new Set(
      (existingQs ?? []).map((q) => `${q.asker_name}::${q.question}`),
    );
    for (const q of p.questions || []) {
      const key = `${q.askerName}::${q.question}`;
      if (qKeys.has(key)) continue;
      const { error } = await supabase.from('product_questions').insert({
        product_id: productId,
        asker_name: q.askerName,
        question: q.question,
        answer: q.answer || '',
      });
      if (error) throw new Error(`Question insert ${p.slug}: ${error.message}`);
    }

    seededProducts.push({ id: productId, slug: p.slug, name: p.name });
  }

  // 4) Upsert 32 Articles into cms_entries (strictly in `--scope`)
  const seededArticles = [];
  for (let i = 0; i < articlesSeed.length; i++) {
    const a = articlesSeed[i];
    const cmsPath = `/bai-viet/${a.slug}`;
    const existing = cmsByPath.get(cmsPath);

    let imageObjectName = existing?.image || '';
    if (overwriteImages || !imageObjectName) {
      const rel = String(a.localThumb || '').replace(/^\/images\//, '');
      const buf = await fs.readFile(path.join(publicImagesDir, rel));
      imageObjectName = `${crypto.randomUUID()}.webp`;
      const storagePath = `${scope}/${imageObjectName}`;
      const { error: upErr } = await supabase.storage
        .from('cms-images')
        .upload(storagePath, buf, {
          contentType: 'image/webp',
          upsert: false,
        });
      if (upErr) {
        throw new Error(`CMS thumb upload ${a.slug}: ${upErr.message}`);
      }
      if (existing?.image) {
        await supabase.storage
          .from('cms-images')
          .remove([`${scope}/${existing.image}`]);
      }
    }

    const rowFields = {
      data_scope: scope,
      kind: 'article',
      path: cmsPath,
      title: truncate(a.title, 180),
      category: SUBCATEGORY_LABELS[a.subcategory] || a.subcategory,
      description: truncate(a.excerpt, 500),
      og_title: truncate(a.title, 180),
      og_description: truncate(a.excerpt, 500),
      body: truncate(a.bodyMarkdown, 50000),
      image: imageObjectName,
      alt: truncate(a.title, 200),
      position: i + 1,
      published: true,
      tags: Array.isArray(a.tags) ? a.tags : [],
      read_time_minutes: a.readTimeMinutes || 5,
      author: a.author || 'FUWA3E',
      published_label: a.publishedDate || '',
      updated_at: new Date().toISOString(),
    };

    if (existing) {
      const { error } = await supabase
        .from('cms_entries')
        .update(rowFields)
        .eq('id', existing.id);
      if (error) throw new Error(`CMS update ${a.slug}: ${error.message}`);
      seededArticles.push({
        action: 'UPDATED',
        id: existing.id,
        path: cmsPath,
      });
    } else {
      const { data, error } = await supabase
        .from('cms_entries')
        .insert(rowFields)
        .select('id')
        .single();
      if (error) throw new Error(`CMS insert ${a.slug}: ${error.message}`);
      seededArticles.push({ action: 'CREATED', id: data.id, path: cmsPath });
    }
  }

  // ---- 4. Seed Navigation Pages, Footer Menus, and SEO entries (idempotent) ----
  const staticCmsSeeds = [
    // Top-level Điều hướng pages
    {
      kind: 'page',
      title: 'Sản phẩm',
      path: '/san-pham',
      category: 'Điều hướng',
      parent: '',
      description:
        'Khám phá trọn bộ chế phẩm tẩy rửa sinh học Eco-Enzyme từ vỏ dứa FUWA3E.',
      og_title: 'Sản phẩm FUWA3E',
      og_description: 'Chế phẩm tẩy rửa sinh học Eco-Enzyme từ vỏ dứa FUWA3E.',
      position: 1,
    },
    {
      kind: 'page',
      title: 'Special Offers',
      path: '/special-offers',
      category: 'Điều hướng',
      parent: '',
      description:
        'Ưu đãi nổi bật FUWA3E: nhập mã FUWA10 giảm 10% và mua từ 3 sản phẩm Vệ sinh hàng ngày giảm 15%.',
      og_title: 'Special Offers | FUWA3E',
      og_description: 'Ưu đãi độc quyền và combo tiết kiệm từ FUWA3E.',
      position: 2,
    },
    {
      kind: 'page',
      title: 'Về FUWA3E',
      path: '/ve-fuwa3e/cau-chuyen',
      category: 'Điều hướng',
      parent: '',
      description:
        'Câu chuyện khởi nguồn từ đồi dứa xứ Thanh và hành trình phát triển bền vững của FUWA3E.',
      og_title: 'Về FUWA3E — Câu chuyện thương hiệu',
      og_description:
        'Hành trình tái sinh vỏ dứa thành chế phẩm tẩy rửa sinh học Eco-Enzyme.',
      position: 3,
    },
    {
      kind: 'page',
      title: 'Bài viết',
      path: '/bai-viet',
      category: 'Điều hướng',
      parent: '',
      description:
        'Cẩm nang sản phẩm, mẹo vặt nhà cửa và tin tức sống xanh từ FUWA3E.',
      og_title: 'Bài viết & Cẩm nang sống xanh | FUWA3E',
      og_description:
        'Kiến thức Eco-Enzyme, đánh giá an toàn và mẹo vệ sinh nhà cửa.',
      position: 4,
    },
    {
      kind: 'page',
      title: 'Liên hệ',
      path: '/lien-he',
      category: 'Điều hướng',
      parent: '',
      description:
        'Liên hệ tư vấn, hỗ trợ đơn hàng và hợp tác phân phối cùng FUWA3E.',
      og_title: 'Liên hệ FUWA3E',
      og_description:
        'Kết nối với đội ngũ chăm sóc khách hàng và văn phòng FUWA3E.',
      position: 5,
    },
    // Footer menu groups & links
    {
      kind: 'menu',
      title: 'SHOP',
      path: '/san-pham',
      category: 'Footer',
      parent: '',
      description: 'Nhóm liên kết mua sắm',
      position: 1,
    },
    {
      kind: 'menu',
      title: 'Tất cả sản phẩm',
      path: '/san-pham/tat-ca',
      category: 'Footer',
      parent: '/san-pham',
      description: '',
      position: 2,
    },
    {
      kind: 'menu',
      title: 'Vệ sinh nhà cửa',
      path: '/san-pham/ve-sinh-nha-cua',
      category: 'Footer',
      parent: '/san-pham',
      description: '',
      position: 3,
    },
    {
      kind: 'menu',
      title: 'Vệ sinh nhà bếp',
      path: '/san-pham/ve-sinh-nha-bep',
      category: 'Footer',
      parent: '/san-pham',
      description: '',
      position: 4,
    },
    {
      kind: 'menu',
      title: 'Vệ sinh hàng ngày',
      path: '/san-pham/ve-sinh-hang-ngay',
      category: 'Footer',
      parent: '/san-pham',
      description: '',
      position: 5,
    },
    {
      kind: 'menu',
      title: 'Special Offers',
      path: '/special-offers',
      category: 'Footer',
      parent: '/san-pham',
      description: '',
      position: 6,
    },
    {
      kind: 'menu',
      title: 'VỀ FUWA3E',
      path: '/ve-fuwa3e/cau-chuyen',
      category: 'Footer',
      parent: '',
      description: 'Nhóm liên kết giới thiệu thương hiệu',
      position: 7,
    },
    {
      kind: 'menu',
      title: 'Câu chuyện thương hiệu',
      path: '/ve-fuwa3e/cau-chuyen',
      category: 'Footer',
      parent: '/ve-fuwa3e/cau-chuyen',
      description: '',
      position: 8,
    },
    {
      kind: 'menu',
      title: 'Tầm nhìn - Sứ mệnh - Giá trị cốt lõi',
      path: '/ve-fuwa3e/tam-nhin',
      category: 'Footer',
      parent: '/ve-fuwa3e/cau-chuyen',
      description: '',
      position: 9,
    },
    {
      kind: 'menu',
      title: 'Lịch sử phát triển',
      path: '/ve-fuwa3e/lich-su',
      category: 'Footer',
      parent: '/ve-fuwa3e/cau-chuyen',
      description: '',
      position: 10,
    },
    {
      kind: 'menu',
      title: 'Cách thức hoạt động của enzymes',
      path: '/eco-enzyme/khoi-nguon',
      category: 'Footer',
      parent: '/ve-fuwa3e/cau-chuyen',
      description: '',
      position: 11,
    },
    {
      kind: 'menu',
      title: 'Quy trình lên men',
      path: '/eco-enzyme/quy-trinh',
      category: 'Footer',
      parent: '/ve-fuwa3e/cau-chuyen',
      description: '',
      position: 12,
    },
    {
      kind: 'menu',
      title: 'Phân hủy sinh học',
      path: '/eco-enzyme/phan-huy',
      category: 'Footer',
      parent: '/ve-fuwa3e/cau-chuyen',
      description: '',
      position: 13,
    },
    {
      kind: 'menu',
      title: 'Chứng nhận - Giải thưởng',
      path: '/ve-fuwa3e/chung-nhan',
      category: 'Footer',
      parent: '/ve-fuwa3e/cau-chuyen',
      description: '',
      position: 14,
    },
    {
      kind: 'menu',
      title: 'Trách nhiệm cộng đồng',
      path: '/ve-fuwa3e/trach-nhiem',
      category: 'Footer',
      parent: '/ve-fuwa3e/cau-chuyen',
      description: '',
      position: 15,
    },
    {
      kind: 'menu',
      title: 'Bài viết',
      path: '/bai-viet',
      category: 'Footer',
      parent: '/ve-fuwa3e/cau-chuyen',
      description: '',
      position: 16,
    },
    {
      kind: 'menu',
      title: 'ĐẶT HÀNG & HỖ TRỢ',
      path: '/lien-he',
      category: 'Footer',
      parent: '',
      description: 'Nhóm liên kết đặt hàng và hỗ trợ',
      position: 17,
    },
    {
      kind: 'menu',
      title: 'Hỏi đáp',
      path: '/chinh-sach/hoi-dap',
      category: 'Footer',
      parent: '/lien-he',
      description: '',
      position: 18,
    },
    {
      kind: 'menu',
      title: 'Hướng dẫn mua hàng',
      path: '/chinh-sach/huong-dan-mua-hang',
      category: 'Footer',
      parent: '/lien-he',
      description: '',
      position: 19,
    },
    {
      kind: 'menu',
      title: 'Chính sách mua hàng',
      path: '/chinh-sach/chinh-sach-ban-hang',
      category: 'Footer',
      parent: '/lien-he',
      description: '',
      position: 20,
    },
    {
      kind: 'menu',
      title: 'Chính sách giải quyết khiếu nại',
      path: '/chinh-sach/giai-quyet-khieu-nai',
      category: 'Footer',
      parent: '/lien-he',
      description: '',
      position: 21,
    },
    {
      kind: 'menu',
      title: 'Liên hệ chúng tôi',
      path: '/lien-he',
      category: 'Footer',
      parent: '/lien-he',
      description: '',
      position: 22,
    },
    {
      kind: 'menu',
      title: 'Tin tức - Sự kiện',
      path: '/bai-viet/tin-tuc',
      category: 'Footer',
      parent: '/lien-he',
      description: '',
      position: 23,
    },
    // SEO metadata entries
    {
      kind: 'seo',
      title: 'FUWA3E — Chế phẩm tẩy rửa sinh học Eco-Enzyme',
      path: '/',
      category: '',
      parent: '',
      description:
        'Chế phẩm tẩy rửa sinh học Eco-Enzyme lên men 90 ngày từ vỏ dứa. Sạch sâu, an toàn cho da tay và thân thiện với hệ sinh thái.',
      og_title: 'FUWA3E — Sạch sâu từ vỏ dứa, an toàn cho cả nhà',
      og_description:
        'Chế phẩm tẩy rửa sinh học Eco-Enzyme từ vỏ dứa đầu tiên tại Việt Nam.',
      position: 1,
    },
    {
      kind: 'seo',
      title: 'Sản phẩm tẩy rửa sinh học Eco-Enzyme FUWA3E',
      path: '/san-pham',
      category: '',
      parent: '',
      description:
        'Trọn bộ nước rửa chén, nước giặt, nước lau sàn, nước rửa tay sinh học từ vỏ dứa FUWA3E.',
      og_title: 'Sản phẩm FUWA3E',
      og_description:
        'Giải pháp làm sạch an toàn cho nhà cửa, nhà bếp và vệ sinh hàng ngày.',
      position: 2,
    },
    {
      kind: 'seo',
      title: 'Special Offers — Ưu đãi FUWA3E',
      path: '/special-offers',
      category: '',
      parent: '',
      description:
        'Nhập mã FUWA10 giảm 10% và tự động giảm 15% khi mua từ 3 sản phẩm Vệ sinh hàng ngày.',
      og_title: 'Special Offers | FUWA3E',
      og_description: 'Săn Deal HOT và combo tiết kiệm chính hãng từ FUWA3E.',
      position: 3,
    },
    {
      kind: 'seo',
      title: 'Về FUWA3E — Câu chuyện thương hiệu',
      path: '/ve-fuwa3e/cau-chuyen',
      category: '',
      parent: '',
      description:
        'Khởi nguồn từ đồi dứa xứ Thanh, FUWA3E tiên phong công nghệ Eco-Enzyme xanh tại Việt Nam.',
      og_title: 'Câu chuyện thương hiệu FUWA3E',
      og_description:
        'Hành trình tái sinh vỏ dứa vì sức khỏe gia đình và hệ sinh thái.',
      position: 4,
    },
    {
      kind: 'seo',
      title: 'Lịch sử hình thành & phát triển FUWA3E',
      path: '/ve-fuwa3e/lich-su',
      category: '',
      parent: '',
      description:
        'Các cột mốc phát triển của FUWA3E từ 2019 đến nay cùng hơn 200 trạm Refill xanh.',
      og_title: 'Lịch sử phát triển FUWA3E',
      og_description:
        'Hành trình từ ý tưởng lên men vỏ dứa đến thương hiệu tẩy rửa sinh học hàng đầu.',
      position: 5,
    },
    {
      kind: 'seo',
      title: 'Sức mạnh của Eco-Enzyme từ vỏ dứa',
      path: '/eco-enzyme/khoi-nguon',
      category: '',
      parent: '',
      description:
        'Tìm hiểu cách thức hoạt động, quy trình lên men 90 ngày và khả năng phân hủy sinh học của Eco-Enzyme.',
      og_title: 'Eco-Enzyme FUWA3E',
      og_description:
        'Công nghệ làm sạch sinh học từ enzyme tự nhiên lên men vỏ dứa.',
      position: 6,
    },
    {
      kind: 'seo',
      title: 'Bài viết & Cẩm nang sống xanh FUWA3E',
      path: '/bai-viet',
      category: '',
      parent: '',
      description:
        '32+ bài viết chuyên sâu về thành phần tẩy rửa sinh học, mẹo vệ sinh nhà bếp và giặt giũ an toàn.',
      og_title: 'Bài viết FUWA3E',
      og_description:
        'Kiến thức làm sạch xanh, đánh giá an toàn và mẹo vặt gia đình.',
      position: 7,
    },
    {
      kind: 'seo',
      title: 'Liên hệ FUWA3E',
      path: '/lien-he',
      category: '',
      parent: '',
      description:
        'Thông tin nhà máy Thanh Hóa, văn phòng TP.HCM, Hà Nội, Đà Nẵng và hotline tư vấn 0326.891.257.',
      og_title: 'Liên hệ FUWA3E',
      og_description:
        'Gửi câu hỏi hoặc yêu cầu hợp tác đại lý, trạm Refill FUWA3E.',
      position: 8,
    },
  ];

  const { data: existingStaticCms, error: staticCmsErr } = await supabase
    .from('cms_entries')
    .select('id,kind,path,category,title')
    .eq('data_scope', scope)
    .in('kind', ['page', 'menu', 'seo']);
  if (staticCmsErr)
    throw new Error(`CMS static lookup: ${staticCmsErr.message}`);

  let seededStaticCms = 0;
  for (const row of staticCmsSeeds) {
    const exists = (existingStaticCms ?? []).some((e) =>
      row.kind === 'menu'
        ? e.kind === 'menu' &&
          e.category === row.category &&
          e.title === row.title &&
          e.path === row.path
        : e.kind === row.kind && e.path === row.path,
    );
    if (exists) continue;
    const { error } = await supabase.from('cms_entries').insert({
      data_scope: scope,
      kind: row.kind,
      title: row.title,
      path: row.path,
      category: row.category,
      parent: row.parent,
      description: row.description,
      og_title: row.og_title ?? '',
      og_description: row.og_description ?? '',
      position: row.position,
      published: true,
      updated_at: new Date().toISOString(),
    });
    if (error)
      throw new Error(
        `CMS static insert ${row.kind} ${row.path}: ${error.message}`,
      );
    seededStaticCms++;
  }

  console.log(
    JSON.stringify(
      {
        mode: 'APPLIED',
        scope,
        products_seeded: seededProducts.length,
        articles_seeded: seededArticles.length,
        pages_menus_seo_inserted: seededStaticCms,
        products: seededProducts,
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
