import type { NextConfig } from 'next'

const main = 'https://www.abduldev.co'
const fromAi = [{ type: 'host' as const, value: 'ai.abduldev.co' }]
const noindex = [{ key: 'X-Robots-Tag', value: 'noindex' }]

const config: NextConfig = {
  poweredByHeader: false,
  experimental: { globalNotFound: true },
  // ai.abduldev.co is retired. These run once that domain points at this project.
  async redirects() {
    return [
      { source: '/about', has: fromAi, destination: `${main}/about`, permanent: true },
      { source: '/:path*', has: fromAi, destination: main, permanent: true },
      // URLs from the previous abduldev.co
      { source: '/contact', destination: '/#contact', permanent: true },
      { source: '/projects/teamai', destination: '/work/multi-agent-ai-platform', permanent: true },
      { source: '/projects/mayaknows', destination: '/work/enterprise-knowledge-assistant-rag', permanent: true },
      { source: '/projects/page/:n', destination: '/projects', permanent: true },
      { source: '/projects/:slug', destination: '/projects#:slug', permanent: true },
      { source: '/tags/:path*', destination: '/projects', permanent: true },
      { source: '/feed/:path*', destination: '/', permanent: true },
      { source: '/not-found', destination: '/', permanent: true },
    ]
  },
  // Reachable by URL, kept out of search.
  async headers() {
    return [
      { source: '/projects', headers: noindex },
      { source: '/abduldev-resume.pdf', headers: noindex },
    ]
  },
}

export default config
