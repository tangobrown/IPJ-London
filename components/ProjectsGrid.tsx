'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'
import { Reveal } from '@/components/Reveal'

export interface GridProject {
  slug: string
  title: string
  sub: string
  image: string
}

const STEP = 8

function readInitial(total: number) {
  if (typeof window === 'undefined') return STEP
  const raw = new URLSearchParams(window.location.search).get('show')
  const n = raw ? parseInt(raw, 10) : STEP
  if (!Number.isFinite(n) || n < STEP) return STEP
  return Math.min(n, total)
}

export function ProjectsGrid({ projects }: { projects: GridProject[] }) {
  const [shown, setShown] = useState(() => readInitial(projects.length))

  const loadMore = () => {
    const next = Math.min(shown + STEP, projects.length)
    setShown(next)
    // Keep the count in the URL so the back button restores the user's place.
    const url = new URL(window.location.href)
    if (next <= STEP) url.searchParams.delete('show')
    else url.searchParams.set('show', String(next))
    window.history.replaceState(null, '', url)
  }

  const visible = projects.slice(0, shown)
  const hasMore = shown < projects.length

  return (
    <>
      <ul className="grid grid-cols-1 gap-9 md:grid-cols-2">
        {visible.map((p, i) => (
          <Reveal as="li" key={p.slug} direction="up" delay={(i % STEP) * 70}>
            <Link
              href={`/projects/${p.slug}`}
              className="group relative block aspect-[588/394] overflow-hidden bg-grey-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-600"
            >
              <Image
                src={p.image}
                alt={`${p.title}, ${p.sub}`}
                fill
                quality={90}
                sizes="(max-width: 768px) 100vw, (max-width: 1360px) 50vw, 662px"
                className="object-cover transition-transform duration-[400ms] ease-out group-hover:scale-[1.03]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
              <div className="absolute bottom-0 left-0 flex flex-col gap-1 p-6">
                <span className="font-serif text-[26px] font-bold leading-tight text-white">
                  {p.title}
                </span>
                <span className="text-[13px] uppercase tracking-wide text-white/90">
                  {p.sub}
                </span>
              </div>
            </Link>
          </Reveal>
        ))}
      </ul>

      {hasMore && (
        <div className="flex justify-center pt-16">
          <button type="button" onClick={loadMore} className="btn-primary text-[17px]">
            Load More Projects
          </button>
        </div>
      )}
    </>
  )
}
