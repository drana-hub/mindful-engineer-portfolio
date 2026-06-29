/**
 * Compact metric card for the dashboards.
 *
 * @param {{ title: string, value: React.ReactNode, hint?: string }} props
 */
export default function StatCard({ title, value, hint }) {
  return (
    <div className="rounded-lg border border-line bg-surface p-5">
      <p className="label-mono text-muted">{title}</p>
      <p className="mt-2 font-display text-3xl font-semibold tracking-tight text-fg">{value}</p>
      {hint && <p className="mt-1 font-mono text-xs text-faint">{hint}</p>}
    </div>
  )
}
