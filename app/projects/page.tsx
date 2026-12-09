import { Container } from '@/components/Container'
import { ScriptWord } from '@/components/ScriptWord'
import { ProjectsGrid, type GridProject } from '@/components/ProjectsGrid'
import { Reveal } from '@/components/Reveal'
import { PROJECTS } from '@/lib/projects'
import { pageMeta } from '@/lib/seo'

export const metadata = pageMeta({
  title: 'Our Projects | Featured Showcase | IPJ London',
  description:
    'Explore featured projects where IPJ London has transformed commercial and residential spaces across the UK, Europe and beyond. View our portfolio or get in touch.',
  path: '/projects',
  type: 'article',
})

const gridProjects: GridProject[] = PROJECTS.map((p) => ({
  slug: p.slug,
  title: p.title,
  sub: p.sub,
  image: p.cover,
}))

export default function ProjectsPage() {
  return (
    <>
      <Container className="pt-16 lg:pt-28">
        <Reveal direction="up">
          <h1 className="m-0 font-serif text-[clamp(2.5rem,6vw,4.375rem)] font-bold leading-[1.15] tracking-[-0.5px]">
            Portfolio: Our{' '}
            <ScriptWord className="text-[clamp(3.25rem,8vw,6rem)]">featured</ScriptWord>
            <br className="hidden sm:block" /> projects showcase.
          </h1>
        </Reveal>
      </Container>

      <Container className="pb-10 pt-12 lg:pt-[72px]">
        <ProjectsGrid projects={gridProjects} />
      </Container>
    </>
  )
}
