import { readFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';
import { it, expect } from 'vitest';
import { DEFAULT_NAV_ITEMS } from './components/layout/site-navbar';

const root = fileURLToPath(new URL('../../../', import.meta.url));
const palette = {
  'brand-yellow': 'F9CC26',
  'bg-page': 'FDFEFD',
  'brand-brown': '552C2D',
  'text-body': '635E5E',
  'brand-green': '4E7A33',
  'brand-yellow-soft': 'FFF8DB',
  'brand-green-light': 'A9CB87',
  'bg-surface': 'FFFFFF',
  'bg-subtle': 'F5F5F5',
  sale: 'FF383C',
};
it('binds each Figma color to the approved role', () => {
  const css = readFileSync(join(root, 'packages/ui/src/tokens.css'), 'utf8');
  expect(
    Object.fromEntries(
      [...css.matchAll(/--color-([\w-]+):\s*#(\w+);/g)].map(
        ([, role, value]) => [role, value.toUpperCase()],
      ),
    ),
  ).toEqual(palette);
  const blueprint = readFileSync(
    join(root, 'apps/admin/src/features/blueprint/blueprint-showcase.tsx'),
    'utf8',
  );
  expect(
    Object.fromEntries(
      [
        ...blueprint.matchAll(
          /token:\s*'--color-([\w-]+)',\s*hex:\s*'#(\w+)'/g,
        ),
      ].map(([, role, value]) => [role, value]),
    ),
  ).toEqual(palette);
});
it('checks both applications and the shared UI for new color literals and Tailwind palettes', () => {
  const violations: string[] = [];
  for (const dir of ['apps/web/src', 'apps/admin/src', 'packages/ui/src']) {
    for (const file of readdirSync(join(root, dir), {
      recursive: true,
      encoding: 'utf8',
    })) {
      if (!/\.(tsx?|jsx?|css|svg)$/.test(file) || file.includes('.test.'))
        continue;
      const contents = readFileSync(join(root, dir, file), 'utf8');
      for (const [match] of contents.matchAll(
        /#[a-f0-9]{3,8}\b|\b(?:rgba?|hsla?|oklch|oklab|hwb|lch|lab)\(|\b(?:bg|text|border|ring|stroke|fill|outline|shadow|accent|from|via|to|decoration|divide|placeholder|caret|tracking|inset-ring|ring-offset)-(?:black\b|(?:slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose)-\d+\b)/gi,
      )) {
        if (
          /(?:tokens\.css|placeholder-image\.ts|blueprint-showcase\.tsx)$/.test(
            file,
          ) &&
          match.startsWith('#') &&
          Object.values(palette).includes(match.slice(1).toUpperCase())
        )
          continue;
        violations.push(join(dir, file) + ' ' + match);
      }
    }
  }
  expect(violations).toEqual([]);
});
it('preserves the new FRONT-END WEBSITE navigation and contact order', () => {
  expect(DEFAULT_NAV_ITEMS.map((item) => item.label)).toEqual([
    'Sản phẩm',
    'Special Offers',
    'Về FUWA3E',
    'Bài viết',
    'Liên hệ',
  ]);
  const columns = (key: string) =>
    DEFAULT_NAV_ITEMS.find((i) => i.key === key)?.columns ?? [];
  expect(columns('about').map((c) => c.title)).toEqual([
    'THƯƠNG HIỆU',
    'CHỨNG NHẬN & GIẢI THƯỞNG',
    'SỨC MẠNH CỦA ENZYMES',
  ]);
  expect(columns('contact')[0].items.map((i) => i.label)).toEqual([
    'Liên hệ chúng tôi',
    'Hỏi đáp',
    'Hướng dẫn mua hàng',
    'Chính sách mua hàng',
    'Chính sách giải quyết khiếu nại',
  ]);
});
