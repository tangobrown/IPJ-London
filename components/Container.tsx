import { type ReactNode } from 'react'

type Width = 'site' | 'narrow'

const WIDTH: Record<Width, string> = {
  site: 'max-w-site',
  narrow: 'max-w-narrow',
}

/** Centred content column. 32px desktop gutter / 20px mobile, per the brief. */
export function Container({
  children,
  width = 'site',
  className = '',
  as: Tag = 'div',
}: {
  children: ReactNode
  width?: Width
  className?: string
  as?: 'div' | 'section' | 'header' | 'footer' | 'nav'
}) {
  return (
    <Tag className={`mx-auto w-full px-5 lg:px-8 ${WIDTH[width]} ${className}`}>
      {children}
    </Tag>
  )
}
