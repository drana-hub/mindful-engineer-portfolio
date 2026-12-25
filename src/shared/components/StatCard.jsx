/**
 * Compact metric card for the dashboards.
 *
 * @param {{ title: string, value: React.ReactNode, hint?: string }} props
 */
export default function StatCard({ title, value, hint }) {
  return (
    <div className="rounded-2xl border border-line bg-surface p-5">
      <p className="label-mono">{title}</p>
      <p className="mt-3 font-display text-4xl leading-none tracking-tight text-fg">{value}</p>
      {hint && <p className="mt-2 font-mono text-xs text-faint">{hint}</p>}
    </div>
  )
}
