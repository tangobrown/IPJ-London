import Link from 'next/link'
import { type ReactNode } from 'react'

/** Outlined CTA with a trailing arrow (used on the hero and feature blocks). */
export function ArrowButton({
  href,
  children,
  variant = 'dark',
  className = '',
}: {
  href: string
  children: ReactNode
  variant?: 'dark' | 'light'
  className?: string
}) {
  const cls = variant === 'light' ? 'btn-outline-light' : 'btn-outline'
  const internal = href.startsWith('/')
  const content = (
    <>
      <span>{children}</span>
      <span aria-hidden="true">→</span>
    </>
  )
  if (internal) {
    return (
      <Link href={href} className={`${cls} ${className}`}>
        {content}
      </Link>
    )
  }
  return (
    <a href={href} className={`${cls} ${className}`}>
      {content}
    </a>
  )
}
