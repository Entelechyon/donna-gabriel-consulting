/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1440, 1600, 1920, 2048],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    minimumCacheTTL: 60,
  },
  // Only applies once the .com.au web hostnames are pointed at this project.
  // Keep the mail DNS records with the existing provider.
  async redirects() {
    return [
      {
        source: '/:path*',
        has: [{ type: 'host', value: '(?:www\\.)?donnagabriel\\.com\\.au' }],
        destination: 'https://www.donnagabriel.com/:path*',
        permanent: true,
      },
      {
        source: '/favicon.ico',
        destination: '/icon',
        permanent: true,
      },
    ]
  },
  compress: true,
  poweredByHeader: false,
  reactStrictMode: true,
}

module.exports = nextConfig
