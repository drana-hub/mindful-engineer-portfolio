/**
 * Stand-alone heading (index label + serif title), for pages that don't use
 * the two-column <Section> layout.
 *
 * @param {{ index: string, title: string, id?: string }} props
 */
export default function SectionHeading({ index, title, id }) {
  return (
    <div className="mb-10">
      <p className="label-mono mb-3">{index}</p>
      <h2 id={id} className="font-display text-[clamp(2rem,4vw,2.75rem)] leading-none tracking-tight text-fg">
        {title}
      </h2>
    </div>
  )
}
