'use client'

import Image from 'next/image'
import { useCallback, useEffect, useRef, useState } from 'react'

function Chevron({ dir }: { dir: 'left' | 'right' }) {
  return (
    <svg viewBox="0 0 24 24" width="36" height="36" fill="currentColor" aria-hidden="true">
      {dir === 'left' ? (
        <path d="M10.8284 12.0007L15.7782 16.9504L14.364 18.3646L8 12.0007L14.364 5.63672L15.7782 7.05093L10.8284 12.0007Z" />
      ) : (
        <path d="M13.1717 12.0007L8.22192 7.05093L9.63614 5.63672L16.0001 12.0007L9.63614 18.3646L8.22192 16.9504L13.1717 12.0007Z" />
      )}
    </svg>
  )
}

export function ProjectGallery({ title, images }: { title: string; images: string[] }) {
  const [index, setIndex] = useState(0)
  const [lightbox, setLightbox] = useState(false)
  const touchX = useRef<number | null>(null)
  const count = images.length
  const multi = count > 1

  const go = useCallback(
    (n: number) => setIndex(((n % count) + count) % count),
    [count],
  )

  // Lock scroll + Esc/arrow keys while the lightbox is open.
  useEffect(() => {
    if (!lightbox) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightbox(false)
      else if (e.key === 'ArrowLeft') go(index - 1)
      else if (e.key === 'ArrowRight') go(index + 1)
    }
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
    }
  }, [lightbox, index, go])

  const onTouchStart = (e: React.TouchEvent) => {
    touchX.current = e.touches[0].clientX
  }
  const onTouchEnd = (e: React.TouchEvent) => {
    if (touchX.current === null) return
    const dx = e.changedTouches[0].clientX - touchX.current
    if (Math.abs(dx) > 40) go(index + (dx < 0 ? 1 : -1))
    touchX.current = null
  }

  if (count === 0) return null

  return (
    <div className="flex flex-col gap-1">
      {/* Main image */}
      <div
        className="group relative aspect-[4/3] w-full overflow-hidden bg-grey-200 md:aspect-[1098/505]"
        role="group"
        aria-roledescription="image carousel"
        aria-label={`${title} gallery`}
        tabIndex={0}
        onKeyDown={(e) => {
          if (!multi) return
          if (e.key === 'ArrowLeft') {
            e.preventDefault()
            go(index - 1)
          } else if (e.key === 'ArrowRight') {
            e.preventDefault()
            go(index + 1)
          }
        }}
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
      >
        {images.map((src, i) => (
          <button
            key={src}
            type="button"
            aria-hidden={i !== index}
            tabIndex={i === index ? 0 : -1}
            onClick={() => setLightbox(true)}
            aria-label={`View image ${i + 1} of ${count} full screen`}
            className="absolute inset-0 cursor-zoom-in transition-opacity duration-[600ms] ease-in-out"
            style={{ opacity: i === index ? 1 : 0, pointerEvents: i === index ? 'auto' : 'none' }}
          >
            <Image
              src={src}
              alt={`${title} — image ${i + 1}`}
              fill
              priority={i === 0}
              quality={90}
              sizes="(max-width: 768px) 100vw, 1098px"
              className="object-cover"
            />
          </button>
        ))}

        {multi && (
          <>
            <button
              type="button"
              onClick={() => go(index - 1)}
              aria-label="Previous image"
              className="absolute left-2 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center text-white/75 transition-colors hover:text-white md:left-4"
            >
              <Chevron dir="left" />
            </button>
            <button
              type="button"
              onClick={() => go(index + 1)}
              aria-label="Next image"
              className="absolute right-2 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center text-white/75 transition-colors hover:text-white md:right-4"
            >
              <Chevron dir="right" />
            </button>
          </>
        )}
      </div>

      {/* Thumbnails: horizontal scroll strip on mobile, wrapping row on desktop */}
      {multi && (
        <div
          className="-mx-5 flex gap-1 overflow-x-auto px-5 pb-1 md:mx-0 md:flex-wrap md:overflow-visible md:px-0"
          role="tablist"
          aria-label={`${title} thumbnails`}
        >
          {images.map((src, i) => (
            <button
              key={src}
              type="button"
              role="tab"
              aria-selected={i === index}
              aria-label={`Show image ${i + 1}`}
              onClick={() => go(i)}
              className={`relative h-[77px] w-[77px] shrink-0 overflow-hidden bg-grey-200 transition-opacity duration-200 hover:opacity-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-green-600 ${
                i === index ? 'opacity-100' : 'opacity-60'
              }`}
            >
              <Image
                src={src}
                alt=""
                fill
                loading="lazy"
                sizes="77px"
                className="object-cover"
              />
            </button>
          ))}
        </div>
      )}

      {/* Lightbox */}
      {lightbox && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${title} — image ${index + 1} of ${count}`}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-black/90 p-4 animate-[fade-in_.2s_ease]"
          onClick={() => setLightbox(false)}
        >
          <button
            type="button"
            onClick={() => setLightbox(false)}
            aria-label="Close"
            className="absolute right-4 top-4 flex h-12 w-12 items-center justify-center text-white/80 hover:text-white"
          >
            <svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <line x1="5" y1="5" x2="19" y2="19" />
              <line x1="19" y1="5" x2="5" y2="19" />
            </svg>
          </button>

          <div
            className="relative h-full max-h-[85vh] w-full max-w-5xl"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={images[index]}
              alt={`${title} — image ${index + 1}`}
              fill
              quality={95}
              sizes="100vw"
              className="object-contain"
            />
          </div>

          {multi && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation()
                  go(index - 1)
                }}
                aria-label="Previous image"
                className="absolute left-2 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center text-white/75 hover:text-white md:left-6"
              >
                <Chevron dir="left" />
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation()
                  go(index + 1)
                }}
                aria-label="Next image"
                className="absolute right-2 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center text-white/75 hover:text-white md:right-6"
              >
                <Chevron dir="right" />
              </button>
              <div className="absolute bottom-5 left-1/2 -translate-x-1/2 text-[14px] text-white/80">
                {index + 1} / {count}
              </div>
            </>
          )}
        </div>
      )}
    </div>
  )
}
