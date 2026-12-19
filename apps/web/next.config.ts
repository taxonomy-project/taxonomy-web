import type { NextConfig } from 'next';

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const storage = url ? URL.parse(url) : null;

const config: NextConfig = {
  agentRules: false,
  experimental: { agentUpgrade: false },
  typescript: { tsconfigPath: './tsconfig.build.json' },
  transpilePackages: ['@taxonomy/shared', '@taxonomy/ui'],
  images: {
    remotePatterns:
      storage?.protocol === 'https:' && !storage.port
        ? [
            {
              protocol: 'https',
              hostname: storage.hostname,
              pathname: '/storage/v1/object/public/product-images/**',
              search: '',
            },
          ]
        : [],
  },
};

export default config;
