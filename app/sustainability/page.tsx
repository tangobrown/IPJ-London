import Image from 'next/image'
import { Container } from '@/components/Container'
import { ScriptWord } from '@/components/ScriptWord'
import { Reveal } from '@/components/Reveal'
import { pageMeta } from '@/lib/seo'

export const metadata = pageMeta({
  title: 'Our Commitment to Sustainability | IPJ London',
  description:
    'Green is our colour. From policy and measurable targets to earth-sensitive materials and fair treatment of people, sustainability runs through everything IPJ London does.',
  path: '/sustainability',
  type: 'article',
})

const FOCUS = [
  {
    icon: '/assets/sustainability/icon-policy.png',
    w: 466,
    h: 400,
    title: 'Policy & governance',
    body: 'We’re totally committed to maintaining compliance with ISO 14001:2015 and other relevant legislation. We conduct regular internal audits including an annual management review. We’re also subject to independent audits by recognised bodies which sometimes include our customers themselves.',
  },
  {
    icon: '/assets/sustainability/icon-targets.png',
    w: 466,
    h: 400,
    title: 'Meeting our targets',
    body: 'We set ambitious environmental objectives and targets following our audits and management review. They’re communicated across the entire team and everyone buys into them completely – we all have a long-term stake in achieving successful outcomes.',
  },
  {
    icon: '/assets/sustainability/icon-earth.png',
    w: 466,
    h: 400,
    title: 'Earth-sensitive materials and production',
    body: 'As a service provider in a product-led industry, direct relationships with manufacturers is a must for us. We’ll never select furniture from a catalogue with no questions asked. If a piece of furniture hasn’t been designed with minimal impact, long product lifecycle and a circular economy in mind, it’s a deal-breaker for us.',
  },
  {
    icon: '/assets/sustainability/icon-people.png',
    w: 466,
    h: 400,
    title: 'People',
    body: 'We fundamentally believe that everyone should be treated fairly and equally, with respect and dignity. This is our unbreakable code when it comes to our own people and the employees of our partners and suppliers.',
  },
]

export default function SustainabilityPage() {
  return (
    <>
      {/* Hero */}
      <Container className="pt-16 lg:pt-28">
        <Reveal className="flex flex-col gap-8" direction="up">
          <h1 className="m-0 font-serif text-[clamp(2.5rem,6vw,4.375rem)] font-bold leading-[1.1] tracking-[-0.5px]">
            We’re{' '}
            <ScriptWord className="text-[clamp(3.25rem,8vw,6rem)]">committed</ScriptWord>
            <br />
            to sustainability.
          </h1>
          <p className="m-0 text-[clamp(1.0625rem,2.2vw,1.3125rem)] leading-[1.6]">
            We know you are, too.
          </p>
        </Reveal>
      </Container>

      {/* Green is our colour */}
      <Container className="py-16 lg:py-28">
        <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-2 lg:gap-[72px]">
          <Reveal className="relative aspect-[573/456] w-full overflow-hidden bg-grey-200" direction="left">
            <Image
              src="/assets/sustainability/river.png"
              alt="Aerial view of a river winding through forest"
              fill
              quality={90}
              sizes="(max-width: 768px) 100vw, 660px"
              className="object-cover"
            />
          </Reveal>
          <Reveal className="flex flex-col gap-5" direction="right">
            <h2 className="m-0 mb-3 font-serif text-[clamp(1.9rem,4vw,2.5625rem)] font-bold">
              Green is our colour
            </h2>
            <p className="m-0 text-[17px] leading-[1.75]">
              There’s no guaranteed future of work (or anything, for that matter) without a
              symbiotic approach to sourcing and manufacturing. That’s why, for us, sustainability
              is about more than making sure we stand by our own principles – it’s about standing by
              yours.
            </p>
            <p className="m-0 text-[17px] leading-[1.75]">
              We hold ourselves and all of our commercial partners to the very highest standards,
              insisting on complete transparency about where each piece of furniture comes from and
              how it was produced. We don’t stand for poor environmental practices, and we’ll only
              ever recommend or supply products that meet our green criteria, so you can make
              conscious choices with a clear conscience.
            </p>
          </Reveal>
        </div>
      </Container>

      {/* Areas of focus */}
      <section className="bg-grey-50 py-16 lg:py-24">
        <Container>
          <Reveal direction="up">
            <h2 className="m-0 mb-12 font-serif text-[clamp(1.9rem,4vw,2.5625rem)] font-bold">
              Areas of focus:
            </h2>
          </Reveal>
          <div className="grid grid-cols-1 gap-x-[72px] gap-y-12 md:grid-cols-2">
            {FOCUS.map((f, i) => (
              <Reveal key={f.title} direction="up" delay={(i % 2) * 90} className="grid grid-cols-[84px_minmax(0,1fr)] items-start gap-6">
                <Image src={f.icon} alt="" width={f.w} height={f.h} quality={90} className="w-[84px]" />
                <div className="flex flex-col gap-3.5">
                  <h3 className="m-0 text-[26px] font-semibold leading-[1.35]">{f.title}</h3>
                  <p className="m-0 text-[17px] leading-[1.75]">{f.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* Forest quote band */}
      <section className="relative flex min-h-[380px] items-center justify-center overflow-hidden bg-forest px-5 py-20 lg:min-h-[480px] lg:px-8 lg:py-24">
        <Image
          src="/assets/sustainability/forest-band.png"
          alt=""
          fill
          quality={90}
          sizes="100vw"
          className="object-cover object-center"
        />
        <Reveal className="relative z-10 mx-auto flex max-w-[880px] flex-col items-center gap-6 text-center" direction="up">
          <blockquote className="m-0 font-serif text-[clamp(1.25rem,2.4vw,1.5625rem)] font-bold leading-[1.35] text-white [text-shadow:0_1px_14px_rgba(0,0,0,.45)] [text-wrap:pretty]">
            &ldquo;Furniture should be leading other industries in the drive to a circular economy.
            You can make furniture from so many materials - bio-derived and recycled, not just
            virgin metal and plastics. And we have a vibrant furniture manufacturing sector
            supporting skilled jobs and communities in the UK so informed choices in furniture can
            make a positive change for people and planet.&rdquo;
          </blockquote>
          <p className="m-0 text-[18px] font-semibold text-white [text-shadow:0_1px_10px_rgba(0,0,0,.45)]">
            John Miller - Mark Product
          </p>
        </Reveal>
      </section>

      {/* The Future */}
      <section className="pt-16 lg:pt-20">
        <Reveal className="mx-auto flex max-w-[800px] flex-col items-center gap-8 px-5 text-center lg:px-8" direction="up">
          <h2 className="m-0 font-serif text-[clamp(1.9rem,4vw,2.5625rem)] font-bold">The Future</h2>
          <p className="m-0 text-[17px] leading-[1.75] [text-wrap:pretty]">
            Sustainability is a constantly evolving area and we’re always looking for ways to
            improve. We pride ourselves on being a forward thinking company, so keeping on top of
            new technologies, innovations and practices and incorporating them into our business and
            offering is a top priority.
          </p>
          <div className="mt-1.5 h-[110px] w-0.5 bg-green-600" aria-hidden="true" />
        </Reveal>
      </section>
    </>
  )
}
