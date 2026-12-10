export const BASE_PATH = '/blog/gov';

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  trailingSlash: true,
  basePath: BASE_PATH,
  images: {
    unoptimized: true,
  },
  experimental: {
    optimizePackageImports: ['radix-ui', 'lucide-react', 'fumadocs-core'],
  },
};

export default nextConfig;
