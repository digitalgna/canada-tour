/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    domains: ['localhost', 'images.unsplash.com'],
    unoptimized: false,
  },
  experimental: {
    appDir: true,
  },
}

module.exports = nextConfig

