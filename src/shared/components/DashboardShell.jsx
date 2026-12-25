import { Link } from 'react-router-dom'
import ThemeToggle from './ThemeToggle'

/**
 * Page chrome for the live sub-project dashboards, matching the portfolio:
 * a quiet sticky bar with a back link and theme toggle, then kicker, serif
 * title and description.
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
      <header className="sticky top-0 z-40 border-b border-line/70 bg-ink/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-3.5">
          <Link to="/" className="link-quiet text-sm text-muted hover:text-fg">
            ← Divyansh Rana
          </Link>
          <div className="flex items-center gap-4">
            {live && (
              <span className="inline-flex items-center gap-2 font-mono text-xs text-muted">
                <span className="relative flex h-2 w-2" aria-hidden="true">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-signal opacity-60" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-signal" />
                </span>
                live
              </span>
            )}
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-6 py-16">
        <p className="label-mono mb-4">{index}</p>
        <h1 className="font-display text-[clamp(2.5rem,6vw,4rem)] leading-none tracking-tight text-fg">
          {title}
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted">{description}</p>
        {updatedAt && <p className="mt-2 font-mono text-xs text-faint">last updated {updatedAt}</p>}

        <div className="mt-12">{children}</div>
      </main>
    </div>
  )
}
