import { SITE } from '@/lib/site'

/** 41px round LinkedIn chip (one of the few round elements in the design). */
export function LinkedInChip({ variant = 'grey' }: { variant?: 'grey' | 'white' }) {
  const base =
    'inline-flex h-[41px] w-[41px] shrink-0 items-center justify-center rounded-full transition-colors'
  const styles =
    variant === 'white'
      ? 'bg-white text-ink hover:bg-grey-200'
      : 'bg-grey-100 text-ink hover:bg-grey-200'
  return (
    <a
      href={SITE.linkedin}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="IPJ London on LinkedIn"
      className={`${base} ${styles}`}
    >
      <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
        <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.13 1.45-2.13 2.94v5.67H9.35V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.07 2.07 0 1 1 0-4.14 2.07 2.07 0 0 1 0 4.14zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z" />
      </svg>
    </a>
  )
}
