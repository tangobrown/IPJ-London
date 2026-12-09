'use client'

import { useEffect, useState, type ReactNode } from 'react'

/**
 * MetroScript accent word used inside some H1s. The font is loaded with
 * `display: block` so it never flashes in a fallback face; once the document's
 * fonts are ready (or after a 3s fallback) the word fades in, mirroring the
 * design reference. Respects prefers-reduced-motion via the global CSS reset.
 */
export function ScriptWord({
  children,
  className = '',
}: {
  children: ReactNode
  className?: string
}) {
  const [ready, setReady] = useState(false)

  useEffect(() => {
    let settled = false
    const mark = () => {
      if (!settled) {
        settled = true
        setReady(true)
      }
    }
    if (typeof document !== 'undefined' && 'fonts' in document) {
      document.fonts.ready.then(mark, mark)
    } else {
      mark()
    }
    const t = setTimeout(mark, 3000)
    return () => clearTimeout(t)
  }, [])

  return (
    <span
      className={`script-word inline-block align-baseline transition-opacity duration-700 ${
        ready ? 'opacity-100' : 'opacity-0'
      } ${className}`}
    >
      {children}
    </span>
  )
}
