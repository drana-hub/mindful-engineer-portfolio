/**
 * Small pill for tech-stack tags and the like.
 *
 * @param {{ children: React.ReactNode }} props
 */
export default function Tag({ children }) {
  return (
    <span className="inline-flex items-center rounded-full border border-line bg-surface-2/60 px-2.5 py-0.5 font-mono text-[0.7rem] text-muted">
      {children}
    </span>
  )
}
