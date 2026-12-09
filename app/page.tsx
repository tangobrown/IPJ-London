import Image from 'next/image'
import { Container } from '@/components/Container'
import { ScriptWord } from '@/components/ScriptWord'
import { ArrowButton } from '@/components/ArrowButton'
import { FeaturedSlideshow, type Slide } from '@/components/FeaturedSlideshow'
import { Reveal } from '@/components/Reveal'
import { getProject } from '@/lib/projects'
import { pageMeta } from '@/lib/seo'

export const metadata = pageMeta({
  title: 'IPJ London | Furniture Consultancy in London',
  description:
    'IPJ London is a furniture consultancy with international influence, peerless expertise and close ties to premier manufacturers. Bring your workspace to life.',
  path: '/',
})

const FEATURED_SLUGS = [
  'britishland-199-bishopsgate',
  'core-five',
  'everest-madrid',
  'revcap',
  'coverys',
  'holland-green',
  'adi',
  'sanofi',
  'petersham-road',
  'intermediate-capital-group',
  'global-energy-supplier',
]

const slides: Slide[] = FEATURED_SLUGS.flatMap((slug) => {
  const p = getProject(slug)
  if (!p) return []
  return [{ title: p.title, sub: p.sub, href: `/projects/${slug}`, image: p.images[0] }]
})

const FEATURES = [
  {
    icon: '/assets/icon-ideals.png',
    w: 466,
    h: 400,
    title: 'Inhabit your ideals',
    body: 'With furniture design that complements your brand values, setting and space. Set the stage for success by balancing residential comfort and familiarity with commercial functionality and performance.',
  },
  {
    icon: '/assets/icon-getit.png',
    w: 466,
    h: 400,
    title: 'We get it',
    body: 'If you’ve seen it (or imagined it), we can source it. Our depth of industry experience and jam-packed digital rolodex mean we know exactly where to look. Our global supply network guarantees we can deliver.',
  },
  {
    icon: '/assets/icon-date.png',
    w: 466,
    h: 400,
    title: 'Set the date',
    body: 'Even small hitches can cause huge repercussions for furniture fit-outs. Smooth your transition, minimize upheaval and confidently book your unveiling date thanks to our project management expertise.',
  },
]

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <Container className="flex flex-wrap items-end justify-between gap-x-12 gap-y-8 pb-12 pt-16 lg:pb-20 lg:pt-28">
        <Reveal className="max-w-full" direction="up">
          <h1 className="m-0 max-w-full font-serif text-[clamp(2.5rem,6vw,4.375rem)] font-bold leading-[1.15] tracking-[-0.5px]">
            Furnish your
            <br />
            vision{' '}
            <ScriptWord className="text-[clamp(3.75rem,9vw,6.875rem)]">flawlessly</ScriptWord>.
          </h1>
        </Reveal>
        <Reveal className="max-w-[581px]" direction="up" delay={120}>
          <p className="m-0 text-[clamp(1.0625rem,2.2vw,1.3125rem)] leading-[1.75] [text-wrap:pretty]">
            We are IPJ London – a furniture consultancy with international influence, peerless
            industry expertise and close ties to premier manufacturers. We’re the perfect partners
            to bring your commercial or residential space to life.
          </p>
        </Reveal>
      </Container>

      {/* Featured projects slideshow */}
      <Container>
        <Reveal direction="up">
          <FeaturedSlideshow slides={slides} />
        </Reveal>
      </Container>

      {/* Working with us */}
      <Container className="pb-20 pt-20 lg:pb-28 lg:pt-24">
        <Reveal direction="up">
          <h2 className="m-0 mb-8 font-serif text-[clamp(1.9rem,4vw,2.5625rem)] font-bold leading-[1.3]">
            Working with us – a great look
            <br className="hidden sm:block" /> for your project.
          </h2>
          <p className="m-0 mb-10 max-w-[860px] text-[clamp(1.0625rem,2.2vw,1.3125rem)] leading-[1.75]">
            We work closely with your architects, procurement and facilities teams to provide
            design, fit-out and furnishing services, globally. If your business is relocating, moving
            offices or taking on a new space, we can help.
          </p>
        </Reveal>
        <div className="grid grid-cols-1 gap-12 md:grid-cols-3 lg:gap-16">
          {FEATURES.map((f, i) => (
            <Reveal key={f.title} direction="up" delay={i * 90} className="flex flex-col items-start gap-5">
              <Image src={f.icon} alt="" width={f.w} height={f.h} quality={90} className="h-[102px] w-auto" />
              <h3 className="m-0 font-serif text-[clamp(1.5rem,2.5vw,2rem)] font-bold">
                {f.title}
              </h3>
              <p className="m-0 text-[clamp(1rem,2vw,1.1875rem)] leading-[1.85]">{f.body}</p>
            </Reveal>
          ))}
        </div>
      </Container>

      {/* Two-column: image + "We're dedicated…" */}
      <Container className="pb-20 lg:pb-28">
        <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-[700fr_445fr] lg:gap-16">
          <Reveal className="relative aspect-[440/308] w-full overflow-hidden bg-grey-200" direction="left">
            <Image
              src="/assets/meeting.png"
              alt="IPJ London founders in conversation"
              fill
              quality={90}
              sizes="(max-width: 768px) 100vw, 860px"
              className="object-cover"
            />
          </Reveal>
          <Reveal className="flex flex-col items-start gap-5" direction="right">
            <h2 className="m-0 font-serif text-[clamp(1.5rem,2.8vw,1.8125rem)] font-bold leading-[1.3]">
              We’re dedicated to helping you provide the perfect environment for your team, your
              customers…
            </h2>
            <p className="m-0 text-[clamp(1rem,2vw,1.1875rem)] leading-[1.85]">
              …all your project stakeholders in fact. Give them a seat at the table from the outset.
            </p>
            <p className="m-0 text-[clamp(1rem,2vw,1.1875rem)] font-semibold">WFH? More like HFW…</p>
            <p className="m-0 text-[clamp(1rem,2vw,1.1875rem)] leading-[1.85]">
              Create a home for work with our guidance: flexible, aspirational and custom-built for
              contemporary demands.
            </p>
            <ArrowButton href="/about" className="mt-2.5">
              More About Us
            </ArrowButton>
          </Reveal>
        </div>
      </Container>

      {/* Full-bleed forest band */}
      <section className="relative flex min-h-[460px] items-end overflow-hidden bg-forest px-5 pb-16 pt-24 lg:min-h-[615px] lg:px-8 lg:pb-[73px]">
        <Image
          src="/assets/forest.png"
          alt=""
          fill
          quality={90}
          sizes="100vw"
          className="scale-105 object-cover object-center blur-[5px]"
        />
        <Reveal className="relative z-10 mx-auto flex w-full max-w-site flex-col items-start gap-8" direction="up">
          <h2 className="m-0 max-w-[478px] font-serif text-[clamp(1.6rem,3vw,2rem)] font-bold leading-[1.35] text-white [text-shadow:0_1px_13px_rgba(0,0,0,.35)]">
            The only environment we wouldn’t transform… is the one we all inhabit.
          </h2>
          <ArrowButton href="/sustainability" variant="light">
            More On Sustainability
          </ArrowButton>
        </Reveal>
      </section>

      {/* Centred quote */}
      <section className="flex flex-col items-center gap-8 px-5 pt-20 text-center lg:px-8 lg:pt-36">
        <Reveal className="flex flex-col items-center gap-8" direction="up">
          <blockquote className="m-0 max-w-[960px] font-serif text-[clamp(1.25rem,2.4vw,1.5625rem)] font-bold leading-[1.4] [text-wrap:pretty]">
            &ldquo;Furniture should be leading other industries in the drive to a circular economy.
            You can make furniture from so many materials - bio-derived and recycled, not just virgin
            metal and plastics. And we have a vibrant furniture manufacturing sector supporting
            skilled jobs and communities in the UK so informed choices in furniture can make a
            positive change for people and planet.&rdquo;
          </blockquote>
          <p className="m-0 text-[18px] text-green-600">John Miller - Mark Product</p>
        </Reveal>
      </section>
    </>
  )
}
