/**
 * Status badge for a project. Known statuses get a color; anything else
 * (including a [[STATUS]] placeholder) renders in a neutral style.
 *
 * @param {{ status: string }} props
 */
const STYLES = {
  Live: { dot: 'bg-signal', text: 'text-signal' },
  'In progress': { dot: 'bg-warm', text: 'text-warm' },
  Building: { dot: 'bg-warm', text: 'text-warm' },
}

export default function StatusBadge({ status }) {
  const style = STYLES[status] ?? { dot: 'bg-faint', text: 'text-muted' }
  return (
    <span className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider">
      <span className={`h-1.5 w-1.5 rounded-full ${style.dot}`} aria-hidden="true" />
      <span className={style.text}>{status}</span>
    </span>
  )
}
