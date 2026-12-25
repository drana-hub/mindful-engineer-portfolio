import Section from '../../shared/components/Section'
import Reveal from '../../shared/components/Reveal'
import { experience } from '../../content/experience'
import { isFilled } from '../../shared/content'

export default function Experience() {
  return (
    <Section id="experience" index="02" title="Experience">
      <ol className="divide-y divide-line border-y border-line">
        {experience.map((role, i) => {
          const bullets = role.bullets.filter(isFilled)
          const meta = [role.title, role.location].filter(isFilled)
          return (
            <li key={role.company}>
              <Reveal delay={i * 0.04} className="grid gap-3 py-8 sm:grid-cols-[10rem_1fr] sm:gap-8">
                <p className="font-mono text-xs leading-6 text-faint">{isFilled(role.dates) ? role.dates : ''}</p>
                <div>
                  <h3 className="text-lg font-medium tracking-tight text-fg">{role.company}</h3>
                  {meta.length > 0 && (
                    <p className="mt-1 text-sm text-muted">
                      {isFilled(role.title) && <span className="text-signal">{role.title}</span>}
                      {isFilled(role.title) && isFilled(role.location) && <span aria-hidden="true"> · </span>}
                      {isFilled(role.location) && <span>{role.location}</span>}
                    </p>
                  )}
                  {bullets.length > 0 && (
                    <ul className="mt-4 max-w-2xl space-y-2.5">
                      {bullets.map((b, j) => (
                        <li key={j} className="relative pl-5 text-[0.95rem] leading-relaxed text-muted">
                          <span className="absolute left-0 top-[0.7em] h-px w-2.5 bg-signal-dim" aria-hidden="true" />
                          {b}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </Reveal>
            </li>
          )
        })}
      </ol>
    </Section>
  )
}
