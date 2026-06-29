import { Link } from 'react-router-dom'

/**
 * Page chrome for the live sub-project dashboards: a sticky top bar with a
 * back link, a section kicker + title + description, and an optional live
 * indicator. Keeps both dashboards visually consistent with the portfolio.
 *
 * @param {{
 *   index: string,
 *   title: string,
 *   description: string,
 *   live?: boolean,
 *   updatedAt?: string,
 *   children: React.ReactNode,
 * }} props
 */
export default function DashboardShell({ index, title, description, live, updatedAt, children }) {
  return (
    <div className="min-h-screen bg-ink text-fg">
      <header className="sticky top-0 z-40 border-b border-line/60 bg-ink/80 backdrop-blur">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          <Link
            to="/"
            className="font-mono text-xs text-muted underline-offset-4 transition-colors duration-200 hover:text-signal hover:underline"
          >
            ← back to portfolio
          </Link>
          {live && (
            <span className="inline-flex items-center gap-2 font-mono text-xs text-muted">
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-signal opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-signal" />
              </span>
              live
            </span>
          )}
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-6 py-12">
        <p className="label-mono mb-3">{index}</p>
        <h1 className="font-display text-[clamp(2rem,5vw,3rem)] font-semibold tracking-tight text-fg">
          {title}
        </h1>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted">{description}</p>
        {updatedAt && (
          <p className="mt-2 font-mono text-xs text-faint">last updated {updatedAt}</p>
        )}

        <div className="mt-10">{children}</div>
      </main>
    </div>
  )
}
