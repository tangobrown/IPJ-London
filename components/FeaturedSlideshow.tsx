'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useCallback, useEffect, useRef, useState } from 'react'

export interface Slide {
  title: string
  sub: string
  href: string
  image: string
}

const AUTOPLAY_MS = 5000

export function FeaturedSlideshow({ slides }: { slides: Slide[] }) {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const timer = useRef<ReturnType<typeof setInterval>>()
  const touchX = useRef<number | null>(null)
  const count = slides.length

  const go = useCallback((n: number) => setIndex(((n % count) + count) % count), [count])

  useEffect(() => {
    if (count <= 1) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce || paused) return
    timer.current = setInterval(() => setIndex((i) => (i + 1) % count), AUTOPLAY_MS)
    return () => clearInterval(timer.current)
  }, [count, paused])

  if (count === 0) return null

  return (
    <div
      className="relative w-full overflow-hidden bg-footer aspect-[3/2] md:aspect-[760/315]"
      role="group"
      aria-roledescription="carousel"
      aria-label="Featured projects"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      onTouchStart={(e) => {
        touchX.current = e.touches[0].clientX
      }}
      onTouchEnd={(e) => {
        if (touchX.current === null) return
        const dx = e.changedTouches[0].clientX - touchX.current
        if (Math.abs(dx) > 40) go(index + (dx < 0 ? 1 : -1))
        touchX.current = null
      }}
    >
      {slides.map((s, i) => (
        <Link
          key={s.href}
          href={s.href}
          aria-hidden={i !== index}
          tabIndex={i === index ? 0 : -1}
          className="absolute inset-0 block text-white transition-opacity duration-[900ms] ease-in-out"
          style={{ opacity: i === index ? 1 : 0, pointerEvents: i === index ? 'auto' : 'none' }}
        >
          <Image
            src={s.image}
            alt={`${s.title}, ${s.sub}`}
            fill
            priority={i === 0}
            quality={90}
            sizes="(max-width: 768px) 100vw, 1360px"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/35 to-transparent" />
          <div className="absolute bottom-10 left-6 flex max-w-[480px] flex-col gap-1.5 md:bottom-[72px] md:left-16">
            <span className="font-serif text-[clamp(1.75rem,4vw,2.75rem)] font-bold leading-tight text-white">
              {s.title}
            </span>
            <span className="text-[clamp(0.9rem,1.6vw,1.25rem)] tracking-wide text-white">
              {s.sub}
            </span>
          </div>
        </Link>
      ))}

      {count > 1 && (
        <>
          <button
            type="button"
            onClick={() => go(index - 1)}
            aria-label="Previous project"
            className="absolute left-2 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center text-white/70 transition-colors hover:text-white md:left-5"
          >
            <svg viewBox="0 0 24 24" width="36" height="36" fill="currentColor" aria-hidden="true">
              <path d="M10.8284 12.0007L15.7782 16.9504L14.364 18.3646L8 12.0007L14.364 5.63672L15.7782 7.05093L10.8284 12.0007Z" />
            </svg>
          </button>
          <button
            type="button"
            onClick={() => go(index + 1)}
            aria-label="Next project"
            className="absolute right-2 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center text-white/70 transition-colors hover:text-white md:right-5"
          >
            <svg viewBox="0 0 24 24" width="36" height="36" fill="currentColor" aria-hidden="true">
              <path d="M13.1717 12.0007L8.22192 7.05093L9.63614 5.63672L16.0001 12.0007L9.63614 18.3646L8.22192 16.9504L13.1717 12.0007Z" />
            </svg>
          </button>
          <div className="absolute bottom-6 right-6 hidden gap-1.5 md:right-16 md:flex">
            {slides.map((s, i) => (
              <button
                key={s.href}
                type="button"
                onClick={() => go(i)}
                aria-label={`Go to ${s.title}`}
                aria-current={i === index ? 'true' : undefined}
                className="flex h-3.5 w-7 items-center"
              >
                <span
                  className={`block h-0.5 w-full transition-colors ${
                    i === index ? 'bg-white' : 'bg-white/45'
                  }`}
                />
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  )
}
