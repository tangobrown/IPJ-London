export const SITE = {
  name: 'IPJ London',
  url: process.env.NEXT_PUBLIC_SITE_URL ?? 'https://ipjlondon.com',
  description:
    'IPJ London is a furniture consultancy with international influence, peerless industry expertise and close ties to premier manufacturers.',
  email: 'info@ipjlondon.com',
  phoneDisplay: '+44 (0)20 3858 0703',
  phoneHref: 'tel:+442038580703',
  linkedin: 'https://www.linkedin.com/company/ipjlondon',
  address: ['IPJ London', '3-4 Hardwick Street', 'LONDON', 'EC1R 4RB', 'United Kingdom'],
  mission: '…is to make productivity part of the furniture in your organisation.',
} as const

export const NAV = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Services', href: '/services' },
  { label: 'Sustainability', href: '/sustainability' },
  { label: 'Projects', href: '/projects' },
  { label: 'Contact', href: '/contact' },
] as const
