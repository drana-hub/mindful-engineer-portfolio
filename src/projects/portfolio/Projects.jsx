import SectionHeading from '../../shared/components/SectionHeading'
import Reveal from '../../shared/components/Reveal'
import ProjectCard from './ProjectCard'
import { projects } from '../../content/projects'

export default function Projects() {
  return (
    <section id="projects" className="mx-auto max-w-6xl scroll-mt-24 px-6 py-20" aria-labelledby="projects-title">
      <SectionHeading index="04 / projects" title="Projects" id="projects-title" />

      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((project, i) => (
          <Reveal key={project.slug} delay={(i % 2) * 0.06}>
            <ProjectCard project={project} />
          </Reveal>
        ))}
      </div>
    </section>
  )
}
