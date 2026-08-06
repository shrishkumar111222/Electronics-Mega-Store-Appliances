/**
 * Static export for GitHub Pages.
 *
 * Project pages are served from https://<user>.github.io/<repo>/, so assets need
 * the repo name as a basePath. Set NEXT_PUBLIC_BASE_PATH in CI (the deploy
 * workflow does this automatically); leave it empty for local dev or for a
 * custom domain / user page served from the root.
 */
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  basePath,
  assetPrefix: basePath || undefined,
  trailingSlash: true,
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    unoptimized: true,
    formats: ['image/avif', 'image/webp'],
  },
};

export default nextConfig;
