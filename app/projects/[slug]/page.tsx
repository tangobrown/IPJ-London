import Link from 'next/link'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { Container } from '@/components/Container'
import { ProjectGallery } from '@/components/ProjectGallery'
import { getProject, PROJECT_SLUGS } from '@/lib/projects'

export function generateStaticParams() {
  return PROJECT_SLUGS.map((slug) => ({ slug }))
}

export const dynamicParams = false

function truncate(s: string, n = 160) {
  if (s.length <= n) return s
  return s.slice(0, n - 1).trimEnd() + '…'
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const p = getProject(params.slug)
  if (!p) return {}
  const description = truncate(p.body[0] ?? `${p.title}, ${p.sub}.`)
  return {
    title: p.title,
    description,
    alternates: { canonical: `/projects/${p.slug}` },
    openGraph: {
      type: 'article',
      title: `${p.title} — IPJ London`,
      description,
      url: `/projects/${p.slug}`,
      images: [p.images[0]],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${p.title} — IPJ London`,
      description,
      images: [p.images[0]],
    },
  }
}

export default function ProjectPage({ params }: { params: { slug: string } }) {
  const project = getProject(params.slug)
  if (!project) notFound()

  return (
    <>
      <Container className="pt-16 lg:pt-20">
        <div className="flex flex-col gap-1.5">
          <h1 className="m-0 font-serif text-[clamp(2rem,4vw,2.5625rem)] font-bold leading-[1.2]">
            {project.title}
          </h1>
          <p className="m-0 text-[20px]">{project.sub}</p>
        </div>
      </Container>

      <Container className="pt-10 lg:pt-11">
        <ProjectGallery title={project.title} images={project.images} />
      </Container>

      <Container className="pt-14 lg:pt-16">
        <div className="grid grid-cols-1 gap-9 lg:grid-cols-[1fr_1fr_1.9fr]">
          <dl className="grid grid-cols-2 gap-x-9 gap-y-5 self-start lg:col-span-2">
            {project.details.map((d) => (
              <div key={d.label} className="flex flex-col gap-0.5 text-[16px]">
                <dt className="font-semibold">{d.label}:</dt>
                <dd className="m-0">{d.value}</dd>
              </div>
            ))}
          </dl>
          <div className="flex flex-col gap-5">
            {project.body.map((para, i) => (
              <p key={i} className="m-0 text-[17px] leading-[1.75]">
                {para}
              </p>
            ))}
          </div>
        </div>
      </Container>

      <section className="flex justify-center pt-16 lg:pt-[72px]">
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 text-[17px] text-green-600 hover:text-ink"
        >
          <span aria-hidden="true">←</span>
          <span>Back to projects</span>
        </Link>
      </section>
    </>
  )
}
