import Image from 'next/image'
import { Container } from '@/components/Container'
import { ScriptWord } from '@/components/ScriptWord'
import { SectionLabel } from '@/components/SectionLabel'
import { Reveal } from '@/components/Reveal'
import { pageMeta } from '@/lib/seo'

export const metadata = pageMeta({
  title: 'Our Services | Furniture Consultancy & Supply | IPJ London',
  description:
    'Next-gen spaces, delivered sustainably. We source and supply furniture that elevates your workspace — consulting, procurement, completion and aftercare.',
  path: '/services',
  type: 'article',
})

const OFFER = [
  {
    icon: '/assets/services/icon-consulting.png',
    w: 466,
    h: 400,
    title: 'Consulting',
    body: 'Need advice on budget planning, feasibility studies, furniture auditing, space planning, benchmarking, design and aesthetics? Bring us in at the very start of your project. We’ll ask all the right questions to fully understand your specific needs and help you get things right from the outset, saving time and money in the long run.',
  },
  {
    icon: '/assets/services/icon-procurement.png',
    w: 466,
    h: 400,
    title: 'Procurement',
    body: 'Because of who and what we know, we can source and supply optimal furniture options for even the most esoteric projects. We’ve got access to a vast range of sustainably sourced and rigorously tested products that look incredible and last (almost) forever. Our supplier relationships allow us to find the furniture that best fits your goals, budget and scale.',
  },
  {
    icon: '/assets/services/icon-completion.png',
    w: 466,
    h: 400,
    title: 'Completion',
    body: 'Processing, production tracking, warehousing, delivery and installation: consider it all taken care of when you work with us. We’ve honed our processes into a well-oiled machine over the years. Even very occasional, unavoidable snags are rectified in double-quick time. So you can sit back, put your feet up and win internal or client plaudits for how your project is progressing.',
  },
  {
    icon: '/assets/services/icon-aftercare.png',
    w: 466,
    h: 400,
    title: 'Aftercare',
    body: 'Keep your peace of mind with a post-project maintenance contract. We’ll look after all your future furniture requirements, oversee warranty management and handle any other issues or updates to make sure all your equipment not only starts off in good order, but stays that way for the long term.',
  },
]

const COMMERCIAL_ITEMS = [
  { src: '/assets/services/c-cafe.png', label: 'Café Furniture' },
  { src: '/assets/services/c-executive.png', label: 'Executive Furniture' },
  { src: '/assets/services/c-lighting.png', label: 'Lighting' },
  { src: '/assets/services/c-loose.png', label: 'Loose Furniture' },
]
const RESIDENTIAL_ITEMS = [
  { src: '/assets/services/r-beds.png', label: 'Beds and Storage' },
  { src: '/assets/services/r-lighting.png', label: 'Lighting' },
  { src: '/assets/services/r-kitchens.png', label: 'Kitchens' },
  { src: '/assets/services/r-outdoor.png', label: 'Outdoor Furniture' },
]

function ItemRow({ items }: { items: { src: string; label: string }[] }) {
  return (
    <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
      {items.map((it) => (
        <div key={it.label} className="flex flex-col items-center gap-2 text-center">
          <Image
            src={it.src}
            alt=""
            width={140}
            height={85}
            className="h-auto w-full max-w-[140px]"
          />
          <span className="text-[14px]">{it.label}</span>
        </div>
      ))}
    </div>
  )
}

const h2 = 'm-0 font-serif text-[clamp(1.6rem,3vw,2.125rem)] font-bold'
const body = 'm-0 text-[17px] leading-[1.75]'

export default function ServicesPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-10 [background-image:linear-gradient(to_bottom,#ffffff_94%,#f4f4f4_94%)] md:[background-image:linear-gradient(to_bottom,#ffffff_85%,#f4f4f4_85%)] lg:pt-11">
        <Container>
          <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-[minmax(0,1fr)_444px] lg:gap-[72px]">
            <Reveal className="order-2 flex flex-col gap-8 pb-12 md:order-none lg:pb-28" direction="left">
              <h1 className="m-0 font-serif text-[clamp(2.5rem,6vw,4.375rem)] font-bold leading-[1.05] tracking-[-0.5px]">
                Next-gen spaces,
                <br />
                delivered{' '}
                <ScriptWord className="text-[clamp(3.25rem,8vw,6rem)]">sustainably</ScriptWord>.
              </h1>
              <p className="m-0 text-[clamp(1.0625rem,2.2vw,1.3125rem)] leading-[1.6]">
                We source and supply furniture that elevates your working environment.
              </p>
            </Reveal>
            <Reveal className="relative order-1 aspect-square w-full max-w-[444px] overflow-hidden bg-grey-200 md:order-none" direction="right">
              <Image
                src="/assets/services/hero.jpg"
                alt="A relaxed home-from-work lounge setting"
                fill
                quality={90}
                sizes="(max-width: 768px) 100vw, 444px"
                className="object-cover"
              />
            </Reveal>
          </div>
        </Container>
      </section>

      {/* Services we offer */}
      <section className="bg-grey-50 px-0 pb-16 pt-5 lg:pb-28">
        <Container>
          <Reveal direction="up">
            <h2 className={`mb-8 ${h2}`}>Services we offer:</h2>
            <p className="m-0 mb-14 max-w-[800px] text-[17px] leading-[1.75]">
              Whether you’re relocating, taking on new premises or enhancing an existing space, we’ll
              keep your project running quickly and seamlessly, so you can get on with what you do
              best.
            </p>
          </Reveal>
          <div className="grid grid-cols-1 gap-x-[72px] gap-y-14 md:grid-cols-2">
            {OFFER.map((o, i) => (
              <Reveal key={o.title} direction="up" delay={(i % 2) * 90} className="grid grid-cols-[80px_minmax(0,1fr)] items-start gap-7">
                <Image src={o.icon} alt="" width={o.w} height={o.h} quality={90} className="w-20" />
                <div className="flex flex-col gap-3.5">
                  <h3 className="m-0 text-[26px] font-semibold">{o.title}</h3>
                  <p className={body}>{o.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* Commercial Furniture Supply (text left, image right) */}
      <section className="pt-16 lg:pt-20">
        <Container>
          <div className="grid grid-cols-1 items-start gap-10 md:grid-cols-2 lg:gap-[72px]">
            <Reveal className="order-2 flex flex-col gap-5 md:order-none" direction="left">
              <SectionLabel>Commercial</SectionLabel>
              <h2 className={`mt-3 ${h2}`}>Commercial Furniture Supply</h2>
              <p className={body}>
                From offices to restaurants, retail stores to educational or institutional
                environments, we’ll source and supply the furniture to bring your space to life. By
                taking the time to immerse ourselves in your vision, we’ll get to grips with your
                individual requirements and provide all the information you need to make the perfect
                product selection for your project.
              </p>
              <p className={body}>
                Space, setting and brand identity – choose the style and functionality that best
                compliments yours from our portfolio of high-calibre products. We offer robust and
                enduring designs able to withstand the rigours of commercial use and enhance
                experiences.
              </p>
              <ItemRow items={COMMERCIAL_ITEMS} />
            </Reveal>
            <Reveal className="relative order-1 aspect-square w-full overflow-hidden bg-grey-200 md:order-none" direction="right">
              <Image
                src="/assets/services/commercial.png"
                alt="Commercial office workstations"
                fill
                quality={90}
                sizes="(max-width: 768px) 100vw, 660px"
                className="object-cover"
              />
            </Reveal>
          </div>
        </Container>
      </section>

      {/* Residential Supply (image left, text right) */}
      <section className="pt-20 lg:pt-28">
        <Container>
          <div className="grid grid-cols-1 items-start gap-10 md:grid-cols-2 lg:gap-[72px]">
            <Reveal className="relative aspect-square w-full overflow-hidden bg-grey-200" direction="left">
              <Image
                src="/assets/services/residential.png"
                alt="Residential dining room"
                fill
                quality={90}
                sizes="(max-width: 768px) 100vw, 660px"
                className="object-cover"
              />
            </Reveal>
            <Reveal className="flex flex-col gap-5" direction="right">
              <SectionLabel>Residential</SectionLabel>
              <h2 className={`mt-3 ${h2}`}>Residential Supply</h2>
              <p className={body}>
                Our expertise isn’t confined to commercial spaces. We also provide high end
                fixtures, fittings and equipment services for residential projects, specialising in
                showroom visits, product samples and client staging.
              </p>
              <p className={body}>
                We’re accomplished in supplying huge multi-disciplined projects, which means we can
                develop all-encompassing furniture schedules with ease (including itemised lists of
                finishes, fabrics, dimensions and milestone lead-times) reducing the risk of delays
                to your project.
              </p>
              <p className={body}>
                For a residential setting that epitomises an aspirational lifestyle, get in touch
                with us today.
              </p>
              <ItemRow items={RESIDENTIAL_ITEMS} />
            </Reveal>
          </div>
        </Container>
      </section>

      {/* Move Management Services */}
      <section className="pt-20 lg:pt-28">
        <Container>
          <Reveal direction="up">
            <h2 className={`mb-10 ${h2}`}>Move Management Services</h2>
          </Reveal>
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)_400px] lg:gap-16">
            <Reveal className="flex flex-col gap-4" direction="left">
              <p className={body}>
                We’re extremely well versed in helping your furniture and IT equipment slot into a
                new home, hassle-free. We’ve helped organisations of all kinds to relocate offices
                throughout the UK and Europe.
              </p>
              <p className={body}>
                We also provide supporting office moving services to suit your company’s growth
                needs. Your own site-based team will work closely with your staff to plan and carry
                out your workplace change requirements as they develop, offering crucial support on
                a daily, weekly or monthly basis as your project progresses.
              </p>
            </Reveal>
            <Reveal className="flex flex-col gap-4 text-[17px] leading-[1.7]" direction="up" delay={90}>
              <p className="m-0 font-semibold">Our move management services include:</p>
              <ul className="m-0 list-disc pl-8">
                <li>Office Moving</li>
                <li>Space planning</li>
                <li>Audits</li>
                <li>Inventory management</li>
                <li>Vendor management</li>
                <li>Site management</li>
                <li>Cost control</li>
              </ul>
              <p className="m-0 mt-2.5 font-semibold">Our operational support services include:</p>
              <ul className="m-0 list-disc pl-8">
                <li>Dedicated move teams</li>
                <li>Furniture supply and reconfigurations</li>
                <li>Packing and unpacking services</li>
                <li>Building protection</li>
                <li>IT moves</li>
                <li>Cleaning of existing and new areas</li>
                <li>Furniture clearance</li>
                <li>Storage</li>
              </ul>
            </Reveal>
            <Reveal className="relative aspect-square w-full overflow-hidden bg-grey-200" direction="right">
              <Image
                src="/assets/services/move.png"
                alt="Office meeting space with circular light"
                fill
                sizes="(max-width: 1024px) 100vw, 400px"
                className="object-cover"
              />
            </Reveal>
          </div>
        </Container>
      </section>

      {/* Space Utilisation Surveys */}
      <section className="pt-20 lg:pt-24">
        <Container>
          <Reveal className="flex flex-col gap-4 border-l-2 border-green-600 bg-grey-50 px-6 py-12 lg:px-20 lg:py-16" direction="up">
            <h2 className={`mb-3 ${h2}`}>Space Utilisation Surveys</h2>
            <p className={body}>
              Our survey reports are designed to help you unlock your premises’ value and potential.
              They can be used to influence office redesigns by providing rich data and keen insight
              on how you could optimise your estate, save money, and help your staff to work better
              both on site or remotely.
            </p>
            <p className={body}>
              The process is simple and unobtrusive – we’ll complete it without impacting your daily
              operations.
            </p>
          </Reveal>
        </Container>
      </section>

      {/* Global Capabilities */}
      <section className="pt-20 lg:pt-24">
        <Container>
          <Reveal className="flex flex-col gap-4" direction="up">
            <h2 className={`mb-6 ${h2}`}>Global Capabilities</h2>
            <p className={`max-w-[780px] ${body}`}>
              We can deliver all types of furniture anywhere in the world. Your cargo will arrive
              swiftly and securely, delivered by our super-efficient sea freight network in the most
              sustainable way possible.
            </p>
            <p className={`max-w-[780px] ${body}`}>
              Your very own dedicated IPJ project manager will take care of export, securing customs
              clearance, forward freight and insurances. They’ll also be on hand to manage the local
              installation team, ensuring we meet the requirements and deadlines of your project.
              Need to know more? Get in touch with us today.
            </p>
          </Reveal>
          <div className="mt-10 grid grid-cols-1 items-start gap-10 lg:grid-cols-[minmax(0,1fr)_420px]">
            <Reveal className="flex flex-col items-center gap-4" direction="left">
              <p className="m-0 text-[17px] italic">We’ve transformed spaces across the globe…</p>
              <Image
                src="/assets/services/map.png"
                alt="World map showing IPJ London project locations"
                width={2571}
                height={1445}
                quality={90}
                sizes="(max-width: 1024px) 100vw, 860px"
                className="h-auto w-full max-w-[860px]"
              />
            </Reveal>
            <Reveal className="flex flex-col gap-4 bg-grey-50 px-6 py-7 text-[17px] leading-[1.7]" direction="right">
              <p className="m-0">
                <strong className="font-semibold">Europe /</strong> Amsterdam, Barcelona, Belfast,
                Brussels, Dublin, Germany, Madrid, Milan, Paris, Romania, Sweden, Ukraine, Warsaw,
                Zurich
              </p>
              <p className="m-0">
                <strong className="font-semibold">North America /</strong> Boston, Mexico, New York,
                Philadelphia, San Francisco, Texas
              </p>
              <p className="m-0">
                <strong className="font-semibold">Canada /</strong> Toronto, Vancouver
              </p>
              <p className="m-0">
                <strong className="font-semibold">Asia /</strong> Beijing, Tokyo
              </p>
            </Reveal>
          </div>
        </Container>
      </section>
    </>
  )
}
