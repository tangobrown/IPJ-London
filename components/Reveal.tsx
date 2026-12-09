'use client'

import { useEffect, useState, type ElementType, type ReactNode } from 'react'

export type RevealDirection = 'up' | 'left' | 'right' | 'none'

/** Starting offset per direction. Kept very subtle (12–16px). */
const HIDDEN: Record<RevealDirection, string> = {
  up: 'opacity-0 translate-y-3',
  left: 'opacity-0 -translate-x-4',
  right: 'opacity-0 translate-x-4',
  none: 'opacity-0',
}

/**
 * Reveals its children once, when they scroll into view: a gentle fade plus a
 * small directional slide. Animates a single time, then stays put.
 *
 * Reduced-motion users get no transition (handled globally in globals.css) and,
 * with JS off, a <noscript> rule in the layout forces everything visible.
 */
export function Reveal({
  children,
  direction = 'up',
  delay = 0,
  className = '',
  as: Tag = 'div',
}: {
  children: ReactNode
  direction?: RevealDirection
  delay?: number
  className?: string
  as?: ElementType
}) {
  const [el, setEl] = useState<HTMLElement | null>(null)
  const [shown, setShown] = useState(false)

  useEffect(() => {
    if (!el || shown) return
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setShown(true)
          io.disconnect()
        }
      },
      { threshold: 0.15, rootMargin: '0px 0px -8% 0px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [el, shown])

  return (
    <Tag
      ref={setEl}
      data-reveal=""
      style={delay ? { transitionDelay: `${Math.round(delay * 0.5)}ms` } : undefined}
      className={`transition-[transform,opacity] duration-[600ms] ease-out ${
        shown ? 'translate-x-0 translate-y-0 opacity-100' : HIDDEN[direction]
      } ${className}`}
    >
      {children}
    </Tag>
  )
}
