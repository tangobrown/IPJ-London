import './globals.css'
import type { Metadata } from 'next'
import { athelas, barlow, metroscript } from '@/lib/fonts'
import { SITE } from '@/lib/site'
import { OG_IMAGE } from '@/lib/seo'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { AnyQuestions } from '@/components/AnyQuestions'
import { BackToTop } from '@/components/BackToTop'

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: 'IPJ London | Furniture Consultancy in London',
    template: '%s | IPJ London',
  },
  description: SITE.description,
  openGraph: {
    type: 'website',
    siteName: SITE.name,
    locale: 'en_GB',
    url: '/',
    title: 'IPJ London | Furniture Consultancy in London',
    description: SITE.description,
    images: [OG_IMAGE],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'IPJ London | Furniture Consultancy in London',
    description: SITE.description,
    images: [OG_IMAGE],
  },
  alternates: { canonical: '/' },
}

const orgJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: SITE.name,
  url: SITE.url,
  logo: new URL('/icon.png', SITE.url).toString(),
  description: SITE.description,
  email: SITE.email,
  telephone: SITE.phoneDisplay,
  address: {
    '@type': 'PostalAddress',
    streetAddress: '3-4 Hardwick Street',
    addressLocality: 'London',
    postalCode: 'EC1R 4RB',
    addressCountry: 'GB',
  },
  sameAs: [SITE.linkedin],
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en-GB"
      className={`${barlow.variable} ${athelas.variable} ${metroscript.variable}`}
    >
      <body className="flex min-h-screen flex-col">
        {/* With JS disabled, reveal elements never get their observer — show them. */}
        <noscript>
          <style>{`[data-reveal]{opacity:1 !important;transform:none !important}`}</style>
        </noscript>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded focus:bg-ink focus:px-4 focus:py-2 focus:text-white"
        >
          Skip to content
        </a>
        <Header />
        <main id="main" className="flex-1 overflow-x-clip">
          {children}
        </main>
        <AnyQuestions />
        <Footer />
        <BackToTop />
      </body>
    </html>
  )
}
