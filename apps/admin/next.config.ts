import type { NextConfig } from 'next';

const config: NextConfig = {
  transpilePackages: ['@taxonomy/shared', '@taxonomy/ui'],
  typescript: { tsconfigPath: 'tsconfig.build.json' },
  agentRules: false,
  experimental: { agentUpgrade: false },
};
export default config;
