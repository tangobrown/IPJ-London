import './globals.css'
import type { Metadata } from 'next'
import { athelas, barlow, metroscript } from '@/lib/fonts'
import { SITE } from '@/lib/site'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { AnyQuestions } from '@/components/AnyQuestions'
import { BackToTop } from '@/components/BackToTop'

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: 'IPJ London — Furniture Consultancy',
    template: '%s — IPJ London',
  },
  description: SITE.description,
  openGraph: {
    type: 'website',
    siteName: SITE.name,
    locale: 'en_GB',
    url: '/',
    title: 'IPJ London — Furniture Consultancy',
    description: SITE.description,
    images: ['/assets/hero.jpg.png'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'IPJ London — Furniture Consultancy',
    description: SITE.description,
    images: ['/assets/hero.jpg.png'],
  },
  alternates: { canonical: '/' },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en-GB"
      className={`${barlow.variable} ${athelas.variable} ${metroscript.variable}`}
    >
      <body className="flex min-h-screen flex-col">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded focus:bg-ink focus:px-4 focus:py-2 focus:text-white"
        >
          Skip to content
        </a>
        <Header />
        <main id="main" className="flex-1">
          {children}
        </main>
        <AnyQuestions />
        <Footer />
        <BackToTop />
      </body>
    </html>
  )
}
