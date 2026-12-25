import Section from '../../shared/components/Section'
import Reveal from '../../shared/components/Reveal'
import ProjectCard from './ProjectCard'
import { projects } from '../../content/projects'

export default function Projects() {
  return (
    <Section id="projects" index="04" title="Projects">
      <div className="grid gap-5 lg:grid-cols-2">
        {projects.map((project, i) => (
          <Reveal key={project.slug} delay={(i % 2) * 0.05} className="h-full">
            <ProjectCard project={project} index={i + 1} />
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
