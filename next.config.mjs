import createMDX from '@next/mdx'

/** @type {import('next').NextConfig} */
const nextConfig = {
  pageExtensions: ['ts', 'tsx', 'mdx'],
  reactStrictMode: true,
  // All imagery is served from /public — no remote image hosts are allow-listed.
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
