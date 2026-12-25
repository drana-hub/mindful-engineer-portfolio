import { Link } from 'react-router-dom'
import { useDocumentMeta } from '../../shared/useDocumentMeta'
import ThemeToggle from '../../shared/components/ThemeToggle'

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
      <header className="sticky top-0 z-40 border-b border-line/70 bg-ink/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-3xl items-center justify-between px-6 py-3.5">
          <Link to="/" className="link-quiet text-sm text-muted hover:text-fg">
            ← Divyansh Rana
          </Link>
          <ThemeToggle />
        </div>
      </header>

      <main className="hero-glow">
        <div className="mx-auto max-w-3xl px-6 py-24 sm:py-32">
          <p className="label-mono mb-5">Writing</p>
          <h1 className="font-display text-[clamp(3rem,8vw,5rem)] leading-[0.95] tracking-[-0.02em]">
            The blog is on its way
          </h1>
          <p className="mt-8 text-[clamp(1.1rem,1.8vw,1.25rem)] leading-relaxed text-muted">
            I am setting up a file-based blog here. First posts will cover event-driven
            architecture, observability in production, and what I am learning in AI
            engineering — RAG, embeddings, and running LLM applications reliably.
          </p>
          <Link
            to="/"
            className="mt-12 inline-flex items-center gap-2 rounded-full border border-line bg-surface/60 px-5 py-2.5 text-sm font-medium text-fg transition-colors duration-200 hover:border-fg/30"
          >
            ← Back to home
          </Link>
        </div>
      </main>
    </div>
  )
}
