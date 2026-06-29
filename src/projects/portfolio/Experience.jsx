import SectionHeading from '../../shared/components/SectionHeading'
import Reveal from '../../shared/components/Reveal'
import { experience } from '../../content/experience'

export default function Experience() {
  return (
    <section
      id="experience"
      className="mx-auto max-w-6xl scroll-mt-24 px-6 py-20"
      aria-labelledby="experience-title"
    >
      <SectionHeading index="02 / experience" title="Experience" id="experience-title" />

      <ol className="relative border-l border-line">
        {experience.map((role, i) => (
          <li key={role.company} className="mb-10 ml-6 last:mb-0">
            {/* timeline node */}
            <span
              className="absolute -left-[6px] mt-1.5 h-3 w-3 rounded-full border-2 border-signal bg-ink"
              aria-hidden="true"
            />
            <Reveal delay={i * 0.05}>
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <h3 className="font-display text-xl font-semibold text-fg">{role.company}</h3>
                <span className="font-mono text-xs text-faint">{role.dates}</span>
              </div>
              <p className="mt-1 text-sm text-signal">{role.title}</p>
              <p className="font-mono text-xs text-muted">{role.location}</p>
              <ul className="mt-4 space-y-2">
                {role.bullets.map((b, j) => (
                  <li key={j} className="flex gap-3 text-sm leading-relaxed text-fg/90">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-signal-dim" aria-hidden="true" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  )
}
