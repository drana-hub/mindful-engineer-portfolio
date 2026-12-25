import { Link } from 'react-router-dom'
import Tag from '../../shared/components/Tag'
import StatusBadge from '../../shared/components/StatusBadge'
import { isFilled } from '../../shared/content'

/** Internal routes start with a single slash (e.g. "/request-tracker"). */
function isInternal(href) {
  return href.startsWith('/') && !href.startsWith('//')
}

/** @param {{ project: import('../../content/projects').Project, index: number }} props */
export default function ProjectCard({ project, index }) {
  const { title, pitch, problem, stack, status, links } = project
  const hasLinks = isFilled(links?.live) || isFilled(links?.repo)

  return (
    <article className="group flex h-full flex-col rounded-3xl border border-line bg-surface p-7 transition-all duration-300 hover:-translate-y-1 hover:border-fg/20 hover:shadow-[0_30px_60px_-35px_rgba(0,0,0,0.25)]">
      <div className="mb-6 flex min-h-6 items-center justify-between gap-4">
        <span className="font-mono text-xs text-faint">{String(index).padStart(2, '0')}</span>
        <StatusBadge status={status} />
      </div>

      <h3 className="font-display text-3xl leading-tight tracking-tight text-fg">{title}</h3>
      <p className="mt-2 text-[0.95rem] font-medium text-signal">{pitch}</p>
      <p className="mt-3 text-[0.95rem] leading-relaxed text-muted">{problem}</p>

      <ul className="mt-6 flex flex-wrap gap-1.5">
        {stack.map((t) => (
          <li key={t}>
            <Tag>{t}</Tag>
          </li>
        ))}
      </ul>

      {hasLinks && (
        <div className="mt-auto flex flex-wrap gap-5 pt-7">
          <ProjectLink href={links?.live} label="Live demo" />
          <ProjectLink href={links?.repo} label="Source" />
        </div>
      )}
    </article>
  )
}

function ProjectLink({ href, label }) {
  if (!isFilled(href)) return null

  const className = 'link-quiet text-sm font-medium text-fg hover:text-signal'

  // Internal routes navigate in-app (same tab); external links open in a new tab.
  if (isInternal(href)) {
    return (
      <Link to={href} className={className}>
        {label} →
      </Link>
    )
  }

  return (
    <a href={href} target="_blank" rel="noreferrer noopener" className={className}>
      {label} ↗
    </a>
  )
}
