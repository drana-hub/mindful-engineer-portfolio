import { Link } from 'react-router-dom'
import Tag from '../../shared/components/Tag'
import StatusBadge from '../../shared/components/StatusBadge'

/** A link is "real" only if it's set and not a [[PLACEHOLDER]] / mailto-placeholder. */
function isReal(href) {
  return Boolean(href) && !href.includes('[[')
}

/** Internal routes start with a single slash (e.g. "/request-tracker"). */
function isInternal(href) {
  return href.startsWith('/') && !href.startsWith('//')
}

/** @param {{ project: import('../../content/projects').Project }} props */
export default function ProjectCard({ project }) {
  const { title, pitch, problem, stack, status, links } = project

  return (
    <article className="group flex h-full flex-col rounded-lg border border-line bg-surface p-6 transition-colors duration-200 hover:border-signal/60">
      <div className="mb-3 flex items-start justify-between gap-4">
        <h3 className="font-display text-xl font-semibold text-fg">{title}</h3>
        <StatusBadge status={status} />
      </div>

      <p className="text-sm font-medium text-signal">{pitch}</p>
      <p className="mt-3 text-sm leading-relaxed text-fg/85">{problem}</p>

      <ul className="mt-5 flex flex-wrap gap-2">
        {stack.map((t) => (
          <li key={t}>
            <Tag>{t}</Tag>
          </li>
        ))}
      </ul>

      <div className="mt-6 flex flex-wrap gap-4 pt-4 border-t border-line">
        <ProjectLink href={links?.live} label="Live demo" />
        <ProjectLink href={links?.repo} label="GitHub" />
      </div>
    </article>
  )
}

function ProjectLink({ href, label }) {
  if (!isReal(href)) {
    return (
      <span className="font-mono text-xs text-faint" title="Link to be added">
        {label} — soon
      </span>
    )
  }

  const className =
    'font-mono text-xs text-muted underline-offset-4 transition-colors duration-200 hover:text-signal hover:underline'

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
