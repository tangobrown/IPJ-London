import type { Metadata } from 'next'
import { Container } from '@/components/Container'
import { ScriptWord } from '@/components/ScriptWord'
import { ProjectsGrid, type GridProject } from '@/components/ProjectsGrid'
import { PROJECTS } from '@/lib/projects'

export const metadata: Metadata = {
  title: 'Projects',
  description:
    'A portfolio of IPJ London’s featured commercial and residential furniture projects across the UK, Europe and beyond.',
  alternates: { canonical: '/projects' },
}

const gridProjects: GridProject[] = PROJECTS.map((p) => ({
  slug: p.slug,
  title: p.title,
  sub: p.sub,
  image: p.images[0],
}))

export default function ProjectsPage() {
  return (
    <>
      <Container className="pt-16 lg:pt-28">
        <h1 className="m-0 font-serif text-[clamp(2.5rem,6vw,4.375rem)] font-bold leading-[1.15] tracking-[-0.5px]">
          Portfolio: Our{' '}
          <ScriptWord className="text-[clamp(3.25rem,8vw,6rem)]">featured</ScriptWord>
          <br className="hidden sm:block" /> projects showcase.
        </h1>
      </Container>

      <Container className="pb-10 pt-12 lg:pt-[72px]">
        <ProjectsGrid projects={gridProjects} />
      </Container>
    </>
  )
}
