import Section from '../../shared/components/Section'
import Reveal from '../../shared/components/Reveal'
import { skills } from '../../content/skills'

export default function Skills() {
  return (
    <Section id="skills" index="03" title="Skills">
      <dl className="grid gap-x-12 sm:grid-cols-2">
        {skills.map((group, i) => (
          <Reveal key={group.group} delay={(i % 2) * 0.04} className="border-t border-line py-5">
            <dt className="label-mono mb-2.5">{group.group}</dt>
            <dd className="text-[0.95rem] leading-relaxed text-fg">
              {group.items.map((item, j) => (
                <span key={item}>
                  {item}
                  {j < group.items.length - 1 && (
                    <span className="mx-2 text-faint" aria-hidden="true">
                      /
                    </span>
                  )}
                </span>
              ))}
            </dd>
          </Reveal>
        ))}
      </dl>
    </Section>
  )
}
