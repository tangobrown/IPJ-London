import type { MetadataRoute } from 'next'
import { PROJECT_SLUGS } from '@/lib/projects'
import { SITE } from '@/lib/site'

export default function sitemap(): MetadataRoute.Sitemap {
  const base = SITE.url.replace(/\/$/, '')
  const staticRoutes = [
    '',
    '/about',
    '/services',
    '/sustainability',
    '/projects',
    '/contact',
    '/privacy-policy',
  ]
  const now = new Date()

  return [
    ...staticRoutes.map((path) => ({
      url: `${base}${path || '/'}`,
      lastModified: now,
      changeFrequency: 'monthly' as const,
      priority: path === '' ? 1 : 0.7,
    })),
    ...PROJECT_SLUGS.map((slug) => ({
      url: `${base}/projects/${slug}`,
      lastModified: now,
      changeFrequency: 'yearly' as const,
      priority: 0.6,
    })),
  ]
}
