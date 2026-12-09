import type { Metadata } from 'next'
import { SITE } from './site'

/** Default share image used when a page doesn't supply its own. */
export const OG_IMAGE = {
  url: '/assets/hero.jpg.png',
  width: 1210,
  height: 501,
  alt: 'IPJ London — furniture consultancy',
}

interface PageMeta {
  /** Full <title> text (used verbatim, not run through the template). */
  title: string
  description: string
  /** Canonical path, e.g. "/about". */
  path: string
  type?: 'website' | 'article'
  /** Optional page-specific share image path. */
  image?: string
}

/** Build consistent per-page metadata (title, canonical, OpenGraph, Twitter). */
export function pageMeta({ title, description, path, type = 'website', image }: PageMeta): Metadata {
  const images = [image ? { url: image } : OG_IMAGE]
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: {
      type,
      siteName: SITE.name,
      locale: 'en_GB',
      url: path,
      title,
      description,
      images,
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images,
    },
  }
}
