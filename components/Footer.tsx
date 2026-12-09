import Image from 'next/image'
import Link from 'next/link'
import logoWhite from '@/public/assets/logo-white.png'
import millerknoll from '@/public/assets/millerknoll.png'
import { SITE } from '@/lib/site'

const footerLink = 'text-green-500 hover:text-white'

export function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="bg-footer text-white">
      <div className="mx-auto w-full max-w-site px-5 pb-8 pt-16 lg:px-8 lg:pt-24">
        <div className="grid gap-12 md:grid-cols-3 lg:gap-16">
          {/* Mission */}
          <div className="flex flex-col gap-5 md:order-none order-2">
            <h2 className="m-0 font-serif text-[21px] font-bold">Our Mission</h2>
            <p className="m-0 text-[18px] leading-[1.7]">{SITE.mission}</p>
            <nav className="flex flex-col gap-2.5 text-[18px]" aria-label="Footer">
              <Link href="/about" className={footerLink}>
                About
              </Link>
              <Link href="/services" className={footerLink}>
                Services
              </Link>
              <Link href="/sustainability" className={footerLink}>
                Sustainability
              </Link>
            </nav>
            <a
              href={SITE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="IPJ London on LinkedIn"
              className="mt-1 inline-flex h-[41px] w-[41px] items-center justify-center rounded-full bg-white text-ink transition-colors hover:bg-grey-200"
            >
              <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
                <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.13 1.45-2.13 2.94v5.67H9.35V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.07 2.07 0 1 1 0-4.14 2.07 2.07 0 0 1 0 4.14zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z" />
              </svg>
            </a>
          </div>

          {/* Contact */}
          <div className="flex flex-col gap-5 text-[18px] leading-[1.7] md:order-none order-3">
            <h2 className="m-0 font-serif text-[21px] font-bold">Contact</h2>
            <address className="m-0 not-italic">
              {SITE.address.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </address>
            <div className="flex flex-col gap-1.5">
              <a href={`mailto:${SITE.email}`} className={footerLink}>
                {SITE.email}
              </a>
              <a href={SITE.phoneHref} className={footerLink}>
                {SITE.phoneDisplay}
              </a>
            </div>
          </div>

          {/* Logos — move to the top on mobile */}
          <div className="flex flex-col items-center gap-12 md:order-none order-1">
            <Image src={logoWhite} alt="IPJ London" className="h-auto w-[134px]" sizes="134px" />
            <Image
              src={millerknoll}
              alt="MillerKnoll Associate Dealer"
              className="h-auto w-[178px]"
              sizes="178px"
            />
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-footer-rule pt-6 text-[18px] lg:mt-24 md:flex-row md:items-center md:justify-between">
          <p className="m-0 text-footer-muted">
            Crafted by{' '}
            <a
              href="https://tangobrown.com"
              target="_blank"
              rel="noopener noreferrer"
              className={footerLink}
            >
              Tango Brown
            </a>
          </p>
          <div className="flex flex-wrap items-center gap-2.5">
            <Link href="/privacy-policy" className={footerLink}>
              Privacy Policy
            </Link>
            <span className="text-footer-muted">|</span>
            <a href="#" className={footerLink}>
              Terms &amp; Conditions
            </a>
            <span className="text-footer-muted">|</span>
            <span className="text-footer-muted">© Copyright {year} - IPJ London</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
