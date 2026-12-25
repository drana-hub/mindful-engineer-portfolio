import Reveal from '../../shared/components/Reveal'
import { about } from '../../content/about'
import { experience } from '../../content/experience'
import { isFilled } from '../../shared/content'

/**
 * At-a-glance strip under the hero. Every value is read from the content
 * files, so nothing here needs separate editing.
 */
export default function Highlights() {
  const current = experience[0]
  const edu = about.education[0]

  const items = [
    current && {
      label: 'Currently',
      value: isFilled(current.title) ? current.title : current.company,
      sub: current.company,
    },
    { label: 'Since', value: '2020', sub: 'Backend systems, microservices and event-driven architecture' },
    { label: 'Focus', value: 'AI engineering', sub: about.focus.replace(/^AI engineering — /, '') },
    edu && { label: 'Education', value: edu.school, sub: `${edu.degree} · ${edu.years}` },
  ].filter(Boolean)

  return (
    <section aria-label="At a glance" className="border-t border-line">
      <div className="mx-auto max-w-6xl px-6">
        <dl className="grid grid-cols-1 divide-y divide-line sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
          {items.map((it, i) => (
            <Reveal key={it.label} delay={i * 0.05} className="py-8 sm:py-10 lg:px-8 lg:first:pl-0 lg:last:pr-0">
              <dt className="label-mono mb-3">{it.label}</dt>
              <dd className="font-display text-2xl leading-tight text-fg">{it.value}</dd>
              <dd className="mt-1.5 text-sm leading-relaxed text-muted">{it.sub}</dd>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  )
}
