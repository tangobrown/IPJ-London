'use client'

import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import logo from '@/public/assets/logo.png'
import { NAV, SITE } from '@/lib/site'
import { LinkedInChip } from './LinkedInChip'

function isActive(pathname: string, href: string) {
  if (href === '/') return pathname === '/'
  return pathname === href || pathname.startsWith(href + '/')
}

export function Header() {
  const pathname = usePathname()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const overlayRef = useRef<HTMLDivElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const menuBtnRef = useRef<HTMLButtonElement>(null)

  // Shrink the header on scroll. Shrinking the sticky, in-flow header changes
  // the document height, which scroll-anchoring compensates by nudging
  // scrollY — so a single threshold oscillates ("pulses") near the top.
  // Use hysteresis (shrink past 80px, expand under 20px): the 60px dead-zone
  // is wider than the header's height change, so it can't bounce back.
  useEffect(() => {
    let ticking = false
    const update = () => {
      ticking = false
      const y = window.scrollY
      setScrolled((prev) => (prev ? y > 20 : y > 80))
    }
    const onScroll = () => {
      if (!ticking) {
        ticking = true
        requestAnimationFrame(update)
      }
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close the mobile menu on route change.
  useEffect(() => {
    setOpen(false)
  }, [pathname])

  // Overlay behaviour: lock scroll, trap focus, close on Esc.
  useEffect(() => {
    if (!open) return
    const triggerBtn = menuBtnRef.current
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false)
        return
      }
      if (e.key !== 'Tab') return
      const nodes = overlayRef.current?.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled])',
      )
      if (!nodes || nodes.length === 0) return
      const first = nodes[0]
      const last = nodes[nodes.length - 1]
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = prevOverflow
      triggerBtn?.focus()
    }
  }, [open])

  return (
    <header
      className={`sticky top-0 z-50 border-b border-grey-200 bg-white shadow-header transition-[padding] duration-300 ${
        scrolled ? 'py-[5px]' : 'py-[10px]'
      }`}
    >
      <div className="mx-auto grid w-full max-w-[1920px] grid-cols-[1fr_auto] items-center gap-4 px-5 lg:grid-cols-[1fr_auto_1fr] lg:gap-8 lg:px-8">
        {/* Logo */}
        <Link href="/" aria-label="IPJ London — home" className="flex">
          <Image
            src={logo}
            alt="IPJ London"
            priority
            sizes="98px"
            className={`h-auto transition-[width] duration-300 ${scrolled ? 'w-[68px]' : 'w-[98px]'}`}
          />
        </Link>

        {/* Desktop nav */}
        <nav
          className="hidden justify-center gap-8 text-[19px] lg:flex"
          aria-label="Primary"
        >
          {NAV.map((item) => {
            const active = isActive(pathname, item.href)
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? 'page' : undefined}
                className={active ? 'text-green-nav hover:text-green-nav' : 'text-ink hover:text-green-600'}
              >
                {item.label}
              </Link>
            )
          })}
        </nav>

        {/* LinkedIn (desktop) */}
        <div className="hidden justify-self-end lg:block">
          <LinkedInChip />
        </div>

        {/* Hamburger (mobile) */}
        <button
          ref={menuBtnRef}
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Open menu"
          aria-expanded={open}
          className="flex h-11 w-11 items-center justify-center justify-self-end text-ink lg:hidden"
        >
          <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <line x1="3" y1="6" x2="21" y2="6" />
            <line x1="3" y1="12" x2="21" y2="12" />
            <line x1="3" y1="18" x2="21" y2="18" />
          </svg>
        </button>
      </div>

      {/* Mobile overlay */}
      {open && (
        <div
          ref={overlayRef}
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
          className="fixed inset-0 z-50 flex flex-col bg-white lg:hidden animate-[fade-in_.2s_ease]"
        >
          <div className="flex items-center justify-between border-b border-grey-200 px-5 py-[13px]">
            <Image src={logo} alt="IPJ London" sizes="98px" className="h-auto w-[98px]" />
            <button
              ref={closeRef}
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close menu"
              className="flex h-11 w-11 items-center justify-center text-ink"
            >
              <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <line x1="5" y1="5" x2="19" y2="19" />
                <line x1="19" y1="5" x2="5" y2="19" />
              </svg>
            </button>
          </div>
          <nav
            className="flex flex-1 flex-col items-center justify-center gap-8"
            aria-label="Primary"
          >
            {NAV.map((item) => {
              const active = isActive(pathname, item.href)
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? 'page' : undefined}
                  className={`font-serif text-4xl font-bold ${active ? 'text-green-nav' : 'text-ink hover:text-green-600'}`}
                >
                  {item.label}
                </Link>
              )
            })}
            <a
              href={SITE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 text-[18px] text-green-600 hover:text-ink"
            >
              LinkedIn
            </a>
          </nav>
        </div>
      )}
    </header>
  )
}
