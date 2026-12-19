import { defineConfig, globalIgnores } from 'eslint/config';
import nextVitals from 'eslint-config-next/core-web-vitals';
import nextTs from 'eslint-config-next/typescript';

export default defineConfig([
  ...nextVitals,
  ...nextTs,
  { settings: { next: { rootDir: ['apps/web', 'apps/admin'] } } },
  {
    files: ['apps/web/**/*.{ts,tsx}'],
    settings: { next: { rootDir: 'apps/web' } },
  },
  {
    files: ['apps/admin/**/*.{ts,tsx}'],
    settings: { next: { rootDir: 'apps/admin' } },
  },
  {
    files: ['packages/ui/**/*.{ts,tsx}'],
    rules: {
      '@next/next/no-html-link-for-pages': 'off',
    },
  },
  globalIgnores([
    '**/.next/**',
    '**/next-env.d.ts',
    'coverage/**',
    'references/**',
    '.agents/**',
  ]),
]);
