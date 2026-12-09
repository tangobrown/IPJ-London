import Image from 'next/image'
import Link from 'next/link'
import { Container } from '@/components/Container'
import { ScriptWord } from '@/components/ScriptWord'
import { SectionLabel } from '@/components/SectionLabel'
import { ManufacturerGrid } from '@/components/ManufacturerGrid'
import { Reveal } from '@/components/Reveal'
import { TEAM } from '@/lib/team'
import { pageMeta } from '@/lib/seo'

export const metadata = pageMeta({
  title: 'About IPJ London | Meet the Team',
  description:
    "Our mission is to make productivity part of the furniture in your organisation. Meet the team behind IPJ London's commercial and residential projects.",
  path: '/about',
  type: 'article',
})

export default function AboutPage() {
  return (
    <>
      {/* Mission hero */}
      <Container className="pt-16 lg:pt-28">
        <Reveal className="flex flex-col gap-8" direction="up">
          <h1 className="m-0 font-serif text-[clamp(2.5rem,6vw,4.375rem)] font-bold leading-[1.1] tracking-[-0.5px]">
            At IPJ London,
            <br />
            our{' '}
            <ScriptWord className="text-[clamp(3.25rem,8vw,6rem)]">mission</ScriptWord> is…
          </h1>
          <p className="m-0 text-[clamp(1.0625rem,2.2vw,1.3125rem)] leading-[1.75]">
            …to make productivity part of the furniture in your organisation.
          </p>
        </Reveal>
      </Container>

      {/* Team photo bleeding into grey */}
      <section
        className="pt-14 lg:pt-18"
        style={{ backgroundImage: 'linear-gradient(to bottom, #ffffff 58%, #f4f4f4 58%)' }}
      >
        <Container>
          <Reveal className="relative aspect-[1210/517] w-full overflow-hidden bg-grey-200" direction="up">
            <Image
              src="/assets/about/team.png"
              alt="The IPJ London team"
              fill
              quality={90}
              sizes="(max-width: 1360px) 100vw, 1360px"
              className="object-cover"
            />
          </Reveal>
        </Container>
      </section>

      {/* Our vision */}
      <section className="bg-grey-50 py-16 lg:py-28">
        <Container>
          <div className="grid grid-cols-1 items-start gap-10 md:grid-cols-2 lg:gap-[72px]">
            <Reveal className="flex flex-col gap-5" direction="left">
              <SectionLabel>Our vision</SectionLabel>
              <h2 className="m-0 mt-3 font-serif text-[clamp(1.9rem,4vw,2.5625rem)] font-bold leading-[1.2]">
                Your home for work
              </h2>
              <p className="m-0 text-[clamp(1rem,2vw,1.125rem)] leading-[1.8]">
                Boundaries between public, commercial and even private spheres have become
                indistinct…
              </p>
              <p className="m-0 text-[clamp(1rem,2vw,1.125rem)] leading-[1.8]">
                Homes are now a workplace for many (at least part of the time). Offices have become
                spaces for unity, support and companionship. Hospitality and even retail venues
                provide hotspots for impromptu collaboration.
              </p>
              <p className="m-0 text-[clamp(1rem,2vw,1.125rem)] leading-[1.8]">
                For the best possible living and working experiences in these multi-purpose arenas,
                furniture designed for comfort, productivity and style is a must. People need homes
                fit for work, and workplaces with home comforts. They need hospitality, retail and
                institutional spaces that can unite them for commerce and leisure.
              </p>
              <p className="m-0 text-[clamp(1rem,2vw,1.125rem)] leading-[1.8]">
                So our approach to furniture and design is more willow than oak – flexibility over
                rigidity. We believe in chic, sustainable elegance that helps people perform at
                their best, wherever they are.
              </p>
            </Reveal>
            <Reveal className="relative aspect-square w-full overflow-hidden bg-grey-200" direction="right">
              <Image
                src="/assets/about/vision.png"
                alt="Home-from-work lounge setting"
                fill
                quality={90}
                sizes="(max-width: 768px) 100vw, 660px"
                className="object-cover"
              />
            </Reveal>
          </div>
        </Container>
      </section>

      {/* Green CTA band */}
      <section className="bg-green-band px-5 py-16 lg:px-8 lg:py-[66px]">
        <Reveal className="mx-auto flex max-w-[800px] flex-col items-center gap-8 text-center" direction="up">
          <p className="m-0 text-[clamp(1.0625rem,2.2vw,1.1875rem)] font-medium leading-[1.6] text-white [text-wrap:pretty]">
            Working closely with architects, designers and procurement managers, we can provide a
            complete furniture specification package to perfectly encapsulate your aspirations and
            brand ideals. Ready to get started?
          </p>
          <Link
            href="/contact"
            className="inline-flex bg-white px-5 py-3.5 text-[18px] font-medium text-green-600 transition-colors hover:bg-ink hover:text-white"
          >
            Message Us Now
          </Link>
        </Reveal>
      </section>

      {/* About us */}
      <section className="border-b border-grey-200 py-16 lg:py-24">
        <Container>
          <div className="grid grid-cols-1 items-start gap-10 md:grid-cols-3 lg:gap-[72px]">
            <Reveal className="flex flex-col gap-7" direction="up">
              <SectionLabel>About us</SectionLabel>
              <h2 className="m-0 font-serif text-[clamp(1.4rem,2.4vw,1.75rem)] font-bold leading-[1.3] [text-wrap:pretty]">
                IPJ London provides furniture consultancy, interior design and project management
                services, simplifying the supply of furniture and equipment for commercial,
                industrial and private business. In other words, we’re genuine armchair experts.
              </h2>
            </Reveal>
            <Reveal className="flex flex-col gap-5" direction="up" delay={80}>
              <Image
                src="/assets/about/icon-network.png"
                alt=""
                width={466}
                height={400}
                quality={90}
                className="h-[100px] w-auto self-start"
              />
              <h3 className="m-0 text-[23px] font-semibold">Our network &amp; capabilities</h3>
              <p className="m-0 text-[17px] leading-[1.75]">
                We have established relationships with over 100 leading international brands and
                major manufacturers from around the world, allowing us to guarantee we can fulfil
                your requirements. We’ve completed projects of all shapes and sizes to an
                exceptional standard, as a glance at our portfolio will demonstrate.
              </p>
            </Reveal>
            <Reveal className="flex flex-col gap-5" direction="up" delay={160}>
              <Image
                src="/assets/about/icon-millerknoll.png"
                alt=""
                width={466}
                height={400}
                quality={90}
                className="h-[100px] w-auto self-start"
              />
              <h3 className="m-0 text-[23px] font-semibold">A proud MillerKnoll partner</h3>
              <p className="m-0 text-[17px] leading-[1.75]">
                MillerKnoll is a collective of dynamic brands that comes together to design the
                world we live in. We design for the good of humankind, shaping a future that’s more
                sustainable, caring, and beautiful for all people and our planet.
              </p>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* Meet The Team */}
      <section className="pt-16 lg:pt-24">
        <Container>
          <h2 className="m-0 mb-7 font-serif text-[clamp(1.9rem,4vw,2.5625rem)] font-bold">
            Meet The Team
          </h2>
          <p className="m-0 mb-4 max-w-[620px] text-[17px] leading-[1.75]">
            Our creative vision, cohesion and complementary individual skill sets make us the
            perfect team to deliver your project.
          </p>
          <p className="m-0 max-w-[620px] text-[17px] leading-[1.75]">
            <strong className="font-semibold">Our founders</strong> – IPJ London’s co-founders,
            Richie and Steve, have over 35 years of experience working in the furniture and
            interiors Industry between them:
          </p>

          <div className="mt-10 flex flex-col">
            {TEAM.map((m) => (
              <Reveal
                as="article"
                key={m.id}
                direction="up"
                className="grid grid-cols-1 items-center gap-8 border-b border-grey-200 py-10 md:grid-cols-[minmax(0,360px)_minmax(0,1fr)] lg:py-14"
              >
                <div className="relative mx-auto aspect-square w-[clamp(200px,45vw,337px)] overflow-hidden rounded-full bg-grey-200 md:mx-0">
                  <Image
                    src={m.image}
                    alt={m.name}
                    fill
                    quality={90}
                    sizes="337px"
                    className="object-cover"
                  />
                </div>
                <div className="flex flex-col gap-4">
                  <div className="flex flex-col gap-1.5">
                    <h3 className="m-0 flex flex-wrap items-baseline gap-2 font-serif text-[28px] font-bold">
                      {m.name}{' '}
                      <span className="text-[16px] font-normal text-footer-muted">{m.role}</span>
                    </h3>
                    <p className="m-0 text-[17px]">{m.feature}</p>
                  </div>
                  {m.bio.map((para, i) => (
                    <p key={i} className="m-0 text-[17px] leading-[1.75]">
                      {para}
                    </p>
                  ))}
                  <a href={`mailto:${m.email}`} className="mt-2 text-[17px] text-green-600 hover:text-ink">
                    {m.email}
                  </a>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* Our Manufacturers */}
      <section className="pt-16 lg:pt-20">
        <Container>
          <Reveal className="flex flex-col gap-10" direction="up">
            <h2 className="m-0 font-serif text-[clamp(1.9rem,4vw,2.5625rem)] font-bold">
              Our Manufacturers
            </h2>
            <ManufacturerGrid />
          </Reveal>
        </Container>
      </section>
    </>
  )
}
