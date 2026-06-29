/**
 * Section heading with a mono index label (engineer's vernacular) above the title.
 *
 * @param {{ index: string, title: string, id?: string }} props
 */
export default function SectionHeading({ index, title, id }) {
  return (
    <div className="mb-10">
      <p className="label-mono mb-3">{index}</p>
      <h2
        id={id}
        className="font-display text-[clamp(1.75rem,4vw,2.5rem)] font-semibold tracking-tight text-fg"
      >
        {title}
      </h2>
    </div>
  )
}
