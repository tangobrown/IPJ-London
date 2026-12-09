'use client'

import { useCallback, useEffect, useState } from 'react'

/** Round back-to-top button, shown once the user scrolls past one screen. */
export function BackToTop() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const footer = document.querySelector('footer')
    let footerVisible = false
    const compute = () =>
      setVisible(window.scrollY > window.innerHeight && !footerVisible)
    const onScroll = () => compute()
    // Hide the button once the footer is in view so it never overlaps footer text.
    const io = footer
      ? new IntersectionObserver((entries) => {
          footerVisible = entries[0].isIntersecting
          compute()
        })
      : null
    if (io && footer) io.observe(footer)
    compute()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      io?.disconnect()
    }
  }, [])

  const toTop = useCallback(() => {
    const reduce =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' })
  }, [])

  return (
    <button
      type="button"
      onClick={toTop}
      aria-label="Back to top"
      tabIndex={visible ? 0 : -1}
      className={`fixed bottom-6 right-6 z-40 flex h-12 w-12 items-center justify-center rounded-full bg-green-500 text-white shadow-lg transition-all duration-300 hover:bg-green-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-600 ${
        visible ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-3 opacity-0'
      }`}
    >
      <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor" aria-hidden="true">
        <path d="M12 7.05l6.364 6.364-1.414 1.414L12 9.879l-4.95 4.95-1.414-1.415z" />
      </svg>
    </button>
  )
}
