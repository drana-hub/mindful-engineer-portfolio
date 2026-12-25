import { isFilled } from '../content'

/**
 * Status badge for a project. Unfilled ([[STATUS]]) renders nothing.
 *
 * @param {{ status: string }} props
 */
const STYLES = {
  Live: 'text-signal border-signal/30 bg-signal/5',
  'In progress': 'text-warm border-warm/30 bg-warm/5',
  Building: 'text-warm border-warm/30 bg-warm/5',
}

export default function StatusBadge({ status }) {
  if (!isFilled(status)) return null
  const style = STYLES[status] ?? 'text-muted border-line'
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[0.68rem] uppercase tracking-wider ${style}`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current" aria-hidden="true" />
      {status}
    </span>
  )
}
