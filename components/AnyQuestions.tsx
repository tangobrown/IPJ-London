import { SITE } from '@/lib/site'

/** "Any questions?" band — appears on every page, above the footer. */
export function AnyQuestions() {
  return (
    <section className="px-5 py-20 text-center lg:px-8 lg:pt-32 lg:pb-12">
      <p className="m-0 font-serif text-[clamp(1.75rem,5vw,2.75rem)] font-bold leading-tight">
        Any questions? Email{' '}
        <a href={`mailto:${SITE.email}`} className="text-green-600 hover:text-ink">
          {SITE.email}
        </a>
      </p>
    </section>
  )
}
