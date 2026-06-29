import { Link } from 'react-router-dom'
import { useDocumentMeta } from '../../shared/useDocumentMeta'

/**
 * Placeholder blog landing. The real file-based post system is planned for a
 * later phase; this gives the home page a working entry point in the meantime.
 */
export default function WritingPage() {
  useDocumentMeta({
    title: 'Writing — Divyansh Rana',
    description:
      'Notes on backend systems, event-driven architecture, and AI engineering — RAG, embeddings, and running LLM applications in production.',
  })

  return (
    <div className="min-h-screen bg-ink text-fg">
      <main className="mx-auto max-w-3xl px-6 py-24">
        <p className="label-mono mb-4">// writing</p>
        <h1 className="font-display text-[clamp(2rem,5vw,3rem)] font-semibold tracking-tight">
          The blog is on its way
        </h1>
        <p className="mt-6 text-base leading-relaxed text-fg/90">
          I am setting up a file-based blog here. First posts will cover event-driven
          architecture, observability in production, and what I am learning in AI
          engineering — RAG, embeddings, and running LLM applications reliably.
        </p>
        <Link
          to="/"
          className="mt-10 inline-flex items-center gap-2 font-mono text-sm text-signal underline-offset-4 hover:underline"
        >
          ← Back to home
        </Link>
      </main>
    </div>
  )
}
