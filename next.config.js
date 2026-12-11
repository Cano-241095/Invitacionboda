/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  compress: true,
  poweredByHeader: false,
  images: {
    formats: ['image/avif', 'image/webp'],
    qualities: [65, 75, 82],
    minimumCacheTTL: 31536000,
  },
};

module.exports = nextConfig;
