import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'spa.flyasp.net',
        pathname: '/**',
      },
    ],
  },
}

export default nextConfig
