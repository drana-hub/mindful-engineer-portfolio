/**
 * Editorial section: a sticky index + heading in a narrow left column on
 * desktop, content on the right. Stacks on mobile.
 *
 * @param {{ id: string, index: string, title: string, children: React.ReactNode }} props
 */
export default function Section({ id, index, title, children }) {
  const titleId = `${id}-title`
  return (
    <section id={id} aria-labelledby={titleId} className="scroll-mt-24 border-t border-line">
      <div className="mx-auto grid max-w-6xl gap-8 px-6 py-20 md:grid-cols-[13rem_1fr] md:gap-12 md:py-28">
        <div className="md:sticky md:top-28 md:self-start">
          <p className="label-mono mb-3">{index}</p>
          <h2 id={titleId} className="font-display text-4xl leading-none tracking-tight text-fg md:text-[2.75rem]">
            {title}
          </h2>
        </div>
        <div className="min-w-0">{children}</div>
      </div>
    </section>
  )
}
