import localFont from 'next/font/local'
import { Barlow } from 'next/font/google'

// Barlow — body, nav, labels, buttons (Google)
export const barlow = Barlow({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  display: 'swap',
  variable: '--font-barlow',
})

// Athelas — headings, footer headings (local)
export const athelas = localFont({
  src: [
    { path: '../fonts/Athelas-Regular.ttf', weight: '400', style: 'normal' },
    { path: '../fonts/Athelas-Bold.ttf', weight: '700', style: 'normal' },
  ],
  display: 'swap',
  variable: '--font-athelas',
})

// MetroScript — script accent word inside some H1s.
// `display: block` so the accent word never flashes in a fallback font.
export const metroscript = localFont({
  src: '../fonts/MetroScript-Regular.otf',
  weight: '400',
  style: 'normal',
  display: 'block',
  variable: '--font-metroscript',
})
