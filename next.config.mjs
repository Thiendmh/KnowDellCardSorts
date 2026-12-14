/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  output: 'export',
  images: {
    unoptimized: true,
  },
  // Empty locally (http://localhost:3000/). The GitHub Pages workflow sets
  // NEXT_PUBLIC_BASE_PATH to "/<repository-name>" at build time.
  basePath: process.env.NEXT_PUBLIC_BASE_PATH || '',
};

export default nextConfig;

