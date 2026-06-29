import { Link } from 'react-router-dom'
import SectionHeading from '../../shared/components/SectionHeading'
import Reveal from '../../shared/components/Reveal'

export default function WritingTeaser() {
  return (
    <section id="writing" className="mx-auto max-w-6xl scroll-mt-24 px-6 py-20" aria-labelledby="writing-title">
      <SectionHeading index="05 / writing" title="Writing" id="writing-title" />

      <Reveal>
        <div className="rounded-lg border border-line bg-surface p-8">
          <p className="max-w-2xl text-base leading-relaxed text-fg/90">
            I write about backend systems, event-driven architecture, and what I am
            learning in AI engineering. The blog is being set up — notes on RAG,
            embeddings, and running LLM applications in production are first up.
          </p>
          <Link
            to="/writing"
            className="mt-6 inline-flex items-center gap-2 font-mono text-sm text-signal underline-offset-4 hover:underline"
          >
            Read the blog →
          </Link>
        </div>
      </Reveal>
    </section>
  )
}
