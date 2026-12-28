#!/usr/bin/env node
/**
 * Optimize downloaded Google Drive DELIVER assets into WebP files under:
 *   - apps/web/public/images/{home,about,certifications,awards,blog/thumbs,blog/body}/
 *   - <supabase-out>/{cms-banner.webp, products/*.webp}
 * And generate apps/web/src/data/blog-images.generated.ts for all 32 articles.
 *
 * Usage:
 *   node scripts/optimize-drive-images.mjs --cache /path/to/drive-raw --supabase-out /path/to/supabase-ready
 */
import { execFile } from 'node:child_process';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { promisify } from 'node:util';

const execFileAsync = promisify(execFile);
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, '..');
const manifestPath = path.join(
  repoRoot,
  'docs/figma/gdrive-deliver-manifest.json',
);
const webPublicImages = path.join(repoRoot, 'apps/web/public/images');
const generatedBlogImagesPath = path.join(
  repoRoot,
  'apps/web/src/data/blog-images.generated.ts',
);

function parseArgs(argv) {
  const args = { cache: '', supabaseOut: '', concurrency: 4 };
  for (let i = 0; i < argv.length; i++) {
    if (argv[i] === '--cache') args.cache = argv[++i];
    else if (argv[i] === '--supabase-out') args.supabaseOut = argv[++i];
    else if (argv[i] === '--concurrency') args.concurrency = Number(argv[++i]);
  }
  if (!args.cache) throw new Error('Missing --cache <dir>');
  if (!args.supabaseOut) throw new Error('Missing --supabase-out <dir>');
  return args;
}

function normalize(input) {
  return input
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[đĐ]/g, 'd')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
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
        trail,
      });
      return;
    }
    const next = node.name === 'DELIVER' ? [] : [...trail, node.name];
    for (const child of node.children ?? []) walk(child, next);
  }
  walk(tree, []);
  return files;
}

async function resolveCachedPath(cacheDir, id) {
  for (const ext of ['png', 'jpg', 'webp']) {
    const p = path.join(cacheDir, `${id}.${ext}`);
    try {
      await fs.access(p);
      return p;
    } catch {
      // continue
    }
  }
  throw new Error(`Cached raw image not found for Drive ID ${id}`);
}

async function convertToWebp(src, dest, maxDim, quality = 82, maxBytes = 0) {
  await fs.mkdir(path.dirname(dest), { recursive: true });
  let q = quality;
  for (let attempt = 0; attempt < 4; attempt++) {
    await execFileAsync('convert', [
      src,
      '-auto-orient',
      '-strip',
      '-resize',
      `${maxDim}x${maxDim}>`,
      '-quality',
      String(q),
      dest,
    ]);
    const stat = await fs.stat(dest);
    if (!maxBytes || stat.size <= maxBytes) {
      return stat.size;
    }
    q = Math.max(45, q - 12);
  }
  const stat = await fs.stat(dest);
  return stat.size;
}

// Canonical mapping for Home, About, Certifications, Awards, Blog category covers
const STATIC_ASSETS = [
  // Home
  {
    id: '1-HqUInZfIMj6XBdAPpLeu2_geruZlxii',
    out: 'home/hero-banner.webp',
    maxDim: 1920,
    quality: 84,
  },
  {
    id: '1pjdGs9cIW-jqRuhA1EPVRonb-WSyilPN',
    out: 'home/eco-enzyme.webp',
    maxDim: 1200,
    quality: 84,
  },
  {
    id: '1NfGRds7zb3c5yX_fsyUV0uQpSTxQP6E4',
    out: 'home/rebirth-story.webp',
    maxDim: 1200,
    quality: 84,
  },
  {
    id: '1q6TVHYP-Mx4VXS-9lKgWVxhlXCxdba7G',
    out: 'home/blog-illustration-1.webp',
    maxDim: 1200,
    quality: 82,
  },
  {
    id: '1n3LIqcKm7VqOVKTTJIp5bW-PYQ9YZdpq',
    out: 'home/blog-illustration-2.webp',
    maxDim: 1200,
    quality: 82,
  },

  // About & Eco-Enzyme (7 pages)
  {
    id: '12plLajIPIAYMuB3WWFkL6kplZp5EV6G_',
    out: 'about/story-banner.webp',
    maxDim: 1920,
    quality: 84,
  },
  {
    id: '1dVSpMLqrVvXFfjRgQ9ZZoxXrREfboRDI',
    out: 'about/story-ceo.webp',
    maxDim: 1000,
    quality: 84,
  },
  {
    id: '1eMW1zMsQ103oUB6J8YUTjWZtA6yj4IkK',
    out: 'about/story-journey-1.webp',
    maxDim: 1200,
    quality: 82,
  },
  {
    id: '1stHl3x391cOvfSSALJhBZ_T4hOLF21fT',
    out: 'about/story-journey-2.webp',
    maxDim: 1200,
    quality: 82,
  },
  {
    id: '1FPS3Dno41ET6qPNU39nfdgbrfXHD6ZHL',
    out: 'about/story-journey-3.webp',
    maxDim: 1200,
    quality: 82,
  },
  {
    id: '1kWK9kRxkHFHrkkKthvbMw08c99qHAt1r',
    out: 'about/mission-hero.webp',
    maxDim: 1400,
    quality: 84,
  },
  {
    id: '1RYpHwnYOCDgx27NJv6HkyMC4ZqaFn5GR',
    out: 'about/eco-origin-hero.webp',
    maxDim: 1400,
    quality: 84,
  },
  {
    id: '14l4si6qcwhHMO2hYuZfoS-gO2nP1zneb',
    out: 'about/cert-award-banner.webp',
    maxDim: 1920,
    quality: 84,
  },

  // 5 Certifications (transparent WebP logos, max 512px)
  {
    id: '1nLWFxvPIjBrNMyNMjKo38SADY3TP1Gdd',
    out: 'certifications/hvnclc.webp',
    maxDim: 512,
    quality: 90,
  },
  {
    id: '17ENiCazb6eSnQHOUv1En-k0l9YlVLh-r',
    out: 'certifications/vegan.webp',
    maxDim: 512,
    quality: 90,
  },
  {
    id: '1q0s0HHgoBG6auHHmF8I5spEkhlBvwxXQ',
    out: 'certifications/ocop.webp',
    maxDim: 512,
    quality: 90,
  },
  {
    id: '1qWyszMQw9JXhgQr6KO3flaPqzNxoc3mp',
    out: 'certifications/haccp.webp',
    maxDim: 512,
    quality: 90,
  },
  {
    id: '155MRahJ2vsyYGKmdIuov_8jA72joqVxh',
    out: 'certifications/iso-9001.webp',
    maxDim: 512,
    quality: 90,
  },

  // 9 Awards (transparent WebP logos, max 512px)
  {
    id: '1D7IwbD9c0L6Z0LRhpoUZ19l2w2k4JHDF',
    out: 'awards/blue-venture.webp',
    maxDim: 512,
    quality: 90,
  },
  {
    id: '16ic8MZow7-DwMB8o7znP8KYbSaeWwbRQ',
    out: 'awards/ecothon.webp',
    maxDim: 512,
    quality: 90,
  },
  {
    id: '145sMXmEWD-FNMRBva_rl1Zx9QxzoDuBE',
    out: 'awards/human-act-prize.webp',
    maxDim: 512,
    quality: 90,
  },
  {
    id: '1CHz6sTCUxT2O-2sl_qOGazkF2O2Zyioc',
    out: 'awards/sib-connect.webp',
    maxDim: 512,
    quality: 90,
  },
  {
    id: '1BGmtFfk0Iu-nXze3YRk7N-f-fLO6mhsu',
    out: 'awards/sbc.webp',
    maxDim: 512,
    quality: 90,
  },
  {
    id: '1PagiV7JS9wfHm4Su6MKa_QBOs1Qy7109',
    out: 'awards/lhpnvn.webp',
    maxDim: 512,
    quality: 90,
  },
  {
    id: '1KVUzhjjVlrtTYJyxFx02Wp5Vkzg8QIjd',
    out: 'awards/climate-launchpad.webp',
    maxDim: 512,
    quality: 90,
  },
  {
    id: '1K0W5F8BEDVIuoo9KSb19o7shAwNy09Ci',
    out: 'awards/youth-colab.webp',
    maxDim: 512,
    quality: 90,
  },
  {
    id: '1Mu_XjyHwhxQ_N9XjmS8wAjBW4_PXBBEd',
    out: 'awards/techfest.webp',
    maxDim: 512,
    quality: 90,
  },
];

// Best single hero product image per product line for Supabase product-images upload
const PRODUCT_ASSETS = [
  { key: 'lau-da-nang', id: '1KsJtLIHQz5ybzb_DytnccRIpAZLSo0TH' }, // LĐN 1.png
  { key: 'nuoc-lau-ban-tho', id: '1VpESM3nlCJHLReVcW3imW55Z6hRUypJn' }, // LBT 1.png
  { key: 'nuoc-lau-san', id: '15Zh8AKSOka0y9BEmCIUgP_Q3FAk3-SiG' }, // NLS 1png
  { key: 've-sinh-nha-tam-va-toilet', id: '1PoB0J8xqHfCJ3KwEIXdTpM7VYTykoVcC' }, // VSNT 1.png
  { key: 'gel-rua-chen', id: '1BgIwi10sM-35i2Lo-LtUQK3k1772280k' }, // Gel rửa chén.png
  { key: 'muoi-rua-chen', id: '1PrS2zNzKrvalNjac9uU7n-H3lwz1gkxa' }, // Muối rửa chén.png
  {
    key: 'nuoc-ho-tro-xa-va-lam-bong',
    id: '1oBqpDmQ4Hm5WHfSO5nNToJnm21cyfhB5',
  }, // Nước hỗ trợ xả và làm bóng.png
  { key: 'nuoc-ngam-rua-thuc-pham', id: '1oNdCLWRGCvb5k9yNT3LH-e9kGRZ6nzY2' }, // Nước ngâm rửa thực phẩm.png
  { key: 'nuoc-rua-chen', id: '17YNsd5TGCpURhSjXt9RR46AjkSBgUeJY' }, // Nước rửa chén.png
  { key: 'nuoc-rua-tay', id: '1msF19-_WUxTwHoWebc5kT7HswC9lFu7A' }, // Fuwa3e Handwashing Liquid Showcase.png
  { key: 'nuoc-rua-tay-dang-bot', id: '1IMyk6MGclozAZXVh97c1pTfyFdEfoSiK' }, // Nước rửa tay dạng bọt.png
  // Additional product lines available in 1. TRANG CHỦ/2. DANH MỤC SP
  { key: 'nuoc-giat-huu-co', id: '133_vb5hgqLYXCL9UZoD6RexyojnGqhmo' }, // NGHC_500ml.png
  { key: 'nuoc-giat-bac-ha', id: '12900000000000000000000000000000' }, // resolved dynamically below
];

// All 32 article slugs mapped to their Drive body folders & kitchen filenames
const ARTICLE_BODY_FOLDER_MAP = {
  'cach-doc-nhan-thanh-phan-san-pham-fuwa3e-bio-chuan-xac':
    '5. BÀI VIẾT/5.2 BÀI VIẾT/CNSPTR/Sản phẩm tẩy rửa/Bài 1 - 15',
  'san-pham-than-thien-moi-truong-fuwa3e-bio-co-gi-dac-biet':
    '5. BÀI VIẾT/5.2 BÀI VIẾT/CNSPTR/Sản phẩm tẩy rửa/Bài 2 - 16',
  'co-che-lam-sach-cua-xa-phong-va-nuoc-rua-tay-y-te-khac-gi':
    '5. BÀI VIẾT/5.2 BÀI VIẾT/CNSPTR/Sản phẩm tẩy rửa/Bài 3 - 17',
  'da-tay-bi-kho-chon-nuoc-rua-tay-duong-am-cho-da-nhay-cam':
    '5. BÀI VIẾT/5.2 BÀI VIẾT/CNSPTR/Sản phẩm tẩy rửa/Bài 4 - 19',
  'cach-lam-enzyme-tu-vo-dua-va-5-cong-thuc-tay-rua-tu-nhien':
    '5. BÀI VIẾT/5.2 BÀI VIẾT/CNSPTR/Sản phẩm tẩy rửa/Bài 5 - 40',
  'phu-pham-nong-nghiep-va-4-cach-dung-baking-soda-tay-rua-tai-nha':
    '5. BÀI VIẾT/5.2 BÀI VIẾT/CNSPTR/Sản phẩm tẩy rửa/Bài 6 - 41',
  'cach-doc-gia-fuwa3e-theo-dung-tich-combo-va-giai-phap-nap-lai':
    '5. BÀI VIẾT/5.2 BÀI VIẾT/CNSPTR/Đánh giá an toàn/Bài 1',
  'mua-fuwa3e-o-dau-cach-kiem-tra-kenh-chinh-hang-va-diem-refill':
    '5. BÀI VIẾT/5.2 BÀI VIẾT/CNSPTR/Đánh giá an toàn/Bài 2',
  'fuwa3e-khac-gi-cach-nhan-dien-greenwashing-bang-du-lieu':
    '5. BÀI VIẾT/5.2 BÀI VIẾT/CNSPTR/Đánh giá an toàn/Bài 3',
  'fuwa3e-co-tot-khong-doc-giay-kiem-dinh-chat-luong-san-pham':
    '5. BÀI VIẾT/5.2 BÀI VIẾT/CNSPTR/Đánh giá an toàn/Bài 4',
  'nuoc-giat-fuwa3e-doc-thanh-phan-nuoc-giat-theo-nhu-cau':
    '5. BÀI VIẾT/5.2 BÀI VIẾT/CNSPTR/Đánh giá an toàn/Bài 5',
  'fuwa3e-home-care-gom-nhung-gi-chon-theo-chuan-an-toan-sinh-hoc':
    '5. BÀI VIẾT/5.2 BÀI VIẾT/CNSPTR/Đánh giá an toàn/Bài 6',
  'thanh-phan-nuoc-lau-san-cach-doc-nhan-de-chon-loai-an-toan':
    '5. BÀI VIẾT/5.2 BÀI VIẾT/Mẹo vệ sinh nhà cửa/Mẹo dọn dẹp nhà cửa/1',
  'nuoc-lau-san-sinh-hoc-giai-phap-lam-sach-an-toan-cho-ca-gia-dinh':
    '5. BÀI VIẾT/5.2 BÀI VIẾT/Mẹo vệ sinh nhà cửa/Mẹo dọn dẹp nhà cửa/2',
  'nuoc-lau-san-chanh-sa-cach-chon-loai-an-toan-ho-tro-duoi-muoi':
    '5. BÀI VIẾT/5.2 BÀI VIẾT/Mẹo vệ sinh nhà cửa/Mẹo dọn dẹp nhà cửa/3',
  'dung-dich-ve-sinh-nha-tam-5-sai-lam-tay-rua-can-tranh-ngay':
    '5. BÀI VIẾT/5.2 BÀI VIẾT/Mẹo vệ sinh nhà cửa/Mẹo dọn dẹp nhà cửa/4',
  'nuoc-lau-san-loai-nao-thom-top-cac-loai-nuoc-lau-san-duoc-ua-chuong':
    '5. BÀI VIẾT/5.2 BÀI VIẾT/Mẹo vệ sinh nhà cửa/Mẹo dọn dẹp nhà cửa/5',
  'nuoc-lau-san-nao-tot-top-dai-ly-nuoc-lau-san-uy-tin-hien-nay':
    '5. BÀI VIẾT/5.2 BÀI VIẾT/Mẹo vệ sinh nhà cửa/Mẹo dọn dẹp nhà cửa/6',
};

const KITCHEN_BODY_FILE_MAP = {
  'nuoc-rua-chen-cho-may-rua-chen-chon-sao-de-sach-an-toan': [
    'bot-rua-chen.jpg',
  ],
  'gel-rua-bat-loai-nao-tot-cach-chon-chuan-cho-khi-hau-am-vn': [
    'gel-rua-chen-cho-may-1.jpg',
  ],
  'nuoc-rua-rau-cu-va-7-meo-khu-mui-tanh-ca-nhanh-tai-bep': [
    'dung-dich-tu-chanh-va-giam-khu-mui-tanh-ca-hieu-qua.jpg',
    'khu-mui-tanh-ca-bang-gung.jpg',
    'khu-mui-tanh-ca-truoc-khi-che-bien.jpg',
  ],
  'cach-dung-nuoc-rua-rau-cu-va-3-nhom-giai-phap-khu-mui-tanh-ca': [
    'khu-mui-tanh-ca-bang-dung-dich-enzyme-sinh-hoc.jpg',
    'nuoc-ngam-rua-thuc-pham-3.jpg',
  ],
  'nuoc-rua-rau-cu-enzyme-cach-ngam-rua-thuc-pham-sach-an-toan': [
    'nuoc-ngam-khu-doc-thuc-pham-enzyco.jpg',
    'nuoc-ngam-khu-doc-thuc-pham-resparkle.jpg',
  ],
  'nuoc-rua-chen-khong-mui-giai-phap-diu-nhe-cho-da-nhay-cam': [
    'nuoc-rua-chen-fuwa3e-duoc-trung-bay-tai-mot-cua-hang-dai-ly.jpg',
    'nuoc-rua-chen-huu-co-bo-hon-ecocare.jpg',
    'nuoc-rua-chen-huu-co-lerutan.jpg',
    'Nuoc-rua-chen.png',
  ],
};

async function runPool(tasks, concurrency) {
  let cursor = 0;
  async function worker() {
    while (cursor < tasks.length) {
      const idx = cursor++;
      await tasks[idx]();
    }
  }
  await Promise.all(
    Array.from({ length: Math.max(1, concurrency) }, () => worker()),
  );
}

async function main() {
  const { cache, supabaseOut, concurrency } = parseArgs(process.argv.slice(2));
  const manifest = JSON.parse(await fs.readFile(manifestPath, 'utf8'));
  const allFiles = flattenManifest(manifest.tree);

  // Extract all 32 article slugs & titles from apps/web/src/data/articles.ts
  const articlesSrc = await fs.readFile(
    path.join(repoRoot, 'apps/web/src/data/articles.ts'),
    'utf8',
  );
  const articleEntries = [];
  const seedBlock = articlesSrc.slice(
    articlesSrc.indexOf('const RAW_ARTICLE_SEEDS'),
  );
  for (const m of seedBlock.matchAll(
    /id:\s*'([^']+)'[\s\S]*?slug:\s*'([^']+)'[\s\S]*?title:\s*'([^']+)'/g,
  )) {
    articleEntries.push({ id: m[1], slug: m[2], title: m[3] });
  }
  if (articleEntries.length !== 32) {
    throw new Error(
      `Expected 32 articles in articles.ts, found ${articleEntries.length}`,
    );
  }

  const jobs = [];
  let totalOutBytes = 0;

  // 1. Static storefront images (Home, About, Certifications, Awards)
  for (const asset of STATIC_ASSETS) {
    jobs.push(async () => {
      const src = await resolveCachedPath(cache, asset.id);
      const dest = path.join(webPublicImages, asset.out);
      const size = await convertToWebp(src, dest, asset.maxDim, asset.quality);
      totalOutBytes += size;
    });
  }

  // 2. Match 31 blog thumbnails -> 32 articles
  const thumbFiles = allFiles.filter((f) =>
    f.folder.startsWith('5. BÀI VIẾT/ẢNH THUMBNAIL'),
  );
  const blogImageMap = {};
  for (const art of articleEntries) {
    const normTitle = normalize(art.title);
    const matched = thumbFiles.find((f) => {
      const cleanName = f.name
        .replace(/^Bài\s+\d+\s*:\s*/i, '')
        .replace(/\.(jpg|jpeg|png|webp)$/i, '');
      return normalize(cleanName) === normTitle;
    });
    const outRel = `blog/thumbs/${art.slug}.webp`;
    blogImageMap[art.slug] = {
      thumb: `/images/${outRel}`,
      body: [],
    };
    const driveId = matched ? matched.id : '1q6TVHYP-Mx4VXS-9lKgWVxhlXCxdba7G'; // Fallback for 1 missing laundry-baby thumbnail: dedicated Blog illustration #1
    jobs.push(async () => {
      const src = await resolveCachedPath(cache, driveId);
      const dest = path.join(webPublicImages, outRel);
      const size = await convertToWebp(src, dest, 1200, 82);
      totalOutBytes += size;
    });
  }

  // 3. Match 79 blog body images (non-thumbnail files inside 5.2 BÀI VIẾT)
  const kitchenFiles = allFiles.filter(
    (f) =>
      f.folder ===
      '5. BÀI VIẾT/5.2 BÀI VIẾT/Mẹo vệ sinh nhà cửa/Mẹo vệ sinh nhà bếp',
  );
  let bodyImagesCount = 0;
  for (const art of articleEntries) {
    let matchedBodyFiles = [];
    const folderTarget = ARTICLE_BODY_FOLDER_MAP[art.slug];
    if (folderTarget) {
      matchedBodyFiles = allFiles
        .filter((f) => f.folder === folderTarget)
        .filter((f) => !/^thumb/i.test(f.name))
        .sort((a, b) => a.name.localeCompare(b.name));
    } else if (KITCHEN_BODY_FILE_MAP[art.slug]) {
      const want = KITCHEN_BODY_FILE_MAP[art.slug];
      matchedBodyFiles = want
        .map((fname) => kitchenFiles.find((f) => f.name === fname))
        .filter(Boolean);
    }

    matchedBodyFiles.forEach((file, idx) => {
      const outRel = `blog/body/${art.slug}-${idx + 1}.webp`;
      blogImageMap[art.slug].body.push(`/images/${outRel}`);
      bodyImagesCount++;
      jobs.push(async () => {
        const src = await resolveCachedPath(cache, file.id);
        const dest = path.join(webPublicImages, outRel);
        const size = await convertToWebp(src, dest, 1200, 80);
        totalOutBytes += size;
      });
    });
  }

  // 4. Supabase-ready assets (CMS Banner <= 780KB + Product WebP images <= 1200px)
  jobs.push(async () => {
    const src = await resolveCachedPath(
      cache,
      '1-HqUInZfIMj6XBdAPpLeu2_geruZlxii',
    );
    const dest = path.join(supabaseOut, 'cms-banner.webp');
    await convertToWebp(src, dest, 1920, 82, 780 * 1024);
  });

  // Collect extra product lines from 1. TRANG CHỦ/2. DANH MỤC SP (e.g., nước giặt bồ hòn, đồ lót, cam, sả chanh...)
  const catalogDriveFiles = allFiles.filter((f) =>
    f.folder.includes('2. DANH MU'),
  );
  const findCatalogFile = (prefix) =>
    catalogDriveFiles.find((f) =>
      f.name.toLowerCase().startsWith(prefix.toLowerCase()),
    );

  const extraProductLines = [
    { key: 'nuoc-giat-bo-hon', file: findCatalogFile('NGBH_500ml') },
    { key: 'nuoc-giat-do-lot', file: findCatalogFile('NGĐL_500ml') },
    { key: 'nuoc-giat-cam', file: findCatalogFile('NGC_100ML') },
    { key: 'nuoc-lau-san-huong-que', file: findCatalogFile('NLSHQ_500ml') },
    { key: 'nuoc-lau-san-sa-chanh', file: findCatalogFile('NLSSC_500ml') },
    { key: 'gel-rua-chen-cho-may', file: findCatalogFile('GRCCM_500ml') },
  ];

  const finalProductAssets = [
    ...PRODUCT_ASSETS.filter((x) => !x.id.startsWith('129000')),
    ...extraProductLines
      .filter((x) => x.file)
      .map((x) => ({ key: x.key, id: x.file.id })),
  ];

  for (const prod of finalProductAssets) {
    jobs.push(async () => {
      const src = await resolveCachedPath(cache, prod.id);
      const supaDest = path.join(supabaseOut, 'products', `${prod.key}.webp`);
      const pubDest = path.join(
        webPublicImages,
        'products',
        `${prod.key}.webp`,
      );
      const size = await convertToWebp(src, pubDest, 1200, 84);
      await fs.mkdir(path.dirname(supaDest), { recursive: true });
      await fs.copyFile(pubDest, supaDest);
      totalOutBytes += size;
    });
  }

  console.log(`Running ${jobs.length} image optimization jobs...`);
  await runPool(jobs, concurrency);

  // Write typed generated blog image map
  const tsLines = [
    '// Auto-generated by scripts/optimize-drive-images.mjs — do not hand-edit.',
    'export interface BlogArticleImages {',
    '  thumb: string;',
    '  body: string[];',
    '}',
    '',
    'export const BLOG_IMAGES: Record<string, BlogArticleImages> = ' +
      JSON.stringify(blogImageMap, null, 2) +
      ';',
    '',
  ];
  await fs.writeFile(generatedBlogImagesPath, tsLines.join('\n'), 'utf8');

  const bannerStat = await fs.stat(path.join(supabaseOut, 'cms-banner.webp'));
  console.log(
    JSON.stringify(
      {
        staticAssets: STATIC_ASSETS.length,
        blogThumbs: articleEntries.length,
        blogBodyImages: bodyImagesCount,
        supabaseProductsPrepared: finalProductAssets.length,
        supabaseBannerBytes: bannerStat.size,
        totalWebPublicMB: +(totalOutBytes / 1048576).toFixed(2),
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
