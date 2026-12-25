import { Link } from 'react-router-dom'
import Section from '../../shared/components/Section'
import Reveal from '../../shared/components/Reveal'

export default function WritingTeaser() {
  return (
    <Section id="writing" index="05" title="Writing">
      <Reveal>
        <Link
          to="/writing"
          className="group block rounded-3xl border border-line bg-surface p-8 transition-all duration-300 hover:-translate-y-1 hover:border-fg/20 sm:p-10"
        >
          <p className="max-w-2xl text-[clamp(1.1rem,1.8vw,1.3rem)] leading-relaxed tracking-tight text-fg">
            I write about backend systems, event-driven architecture, and what I am learning in AI
            engineering. The blog is being set up — notes on RAG, embeddings, and running LLM
            applications in production are first up.
          </p>
          <span className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-signal">
            Read the blog
            <span className="transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true">
              →
            </span>
          </span>
        </Link>
      </Reveal>
    </Section>
  )
}
