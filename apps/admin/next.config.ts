import type { NextConfig } from 'next';

const config: NextConfig = {
  transpilePackages: ['@taxonomy/shared', '@taxonomy/ui'],
  agentRules: false,
  experimental: { agentUpgrade: false },
};
export default config;
