import { useDocumentMeta } from '../../shared/useDocumentMeta'
import SiteNav from './SiteNav'
import Hero from './Hero'
import Highlights from './Highlights'
import About from './About'
import Experience from './Experience'
import Skills from './Skills'
import Projects from './Projects'
import WritingTeaser from './WritingTeaser'
import Contact from './Contact'

/**
 * Portfolio home. Sections are content-driven — edit the files in
 * src/content/ to change copy, experience, skills, or projects.
 */
export default function PortfolioPage() {
  useDocumentMeta({
    title: 'Divyansh Rana — Senior Software Engineer',
    description:
      'Divyansh Rana — senior software engineer building event-driven backend systems and AI applications. Backend, microservices, AWS, and LLM applications.',
  })

  return (
    <div className="min-h-screen bg-ink text-fg">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-fg focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-ink"
      >
        Skip to content
      </a>

      <span id="top" />
      <SiteNav />

      <main id="main">
        <Hero />
        <Highlights />
        <About />
        <Experience />
        <Skills />
        <Projects />
        <WritingTeaser />
      </main>
      <Contact />
    </div>
  )
}
