/**
 * Small mono pill for tech-stack tags and the like.
 *
 * @param {{ children: React.ReactNode }} props
 */
export default function Tag({ children }) {
  return (
    <span className="inline-flex items-center rounded border border-line bg-surface px-2.5 py-1 font-mono text-xs text-muted">
      {children}
    </span>
  )
}
