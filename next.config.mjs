import createMDX from '@next/mdx'

/** @type {import('next').NextConfig} */
const nextConfig = {
  pageExtensions: ['ts', 'tsx', 'mdx'],
  reactStrictMode: true,
  images: {
    // Project gallery originals are downloaded into /public, but we keep the
    // live WordPress host allow-listed as a fallback for any remote <Image>.
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'ipjlondon.com',
        pathname: '/wp-content/uploads/**',
      },
    ],
  },
  async redirects() {
    return [
      // Keep the old WordPress portfolio URLs working (permanent redirect).
      {
        source: '/portfolio-item/:slug',
        destination: '/projects/:slug',
        permanent: true,
      },
      {
        source: '/portfolio-item/:slug/',
        destination: '/projects/:slug',
        permanent: true,
      },
    ]
  },
}

const withMDX = createMDX({})

export default withMDX(nextConfig)
