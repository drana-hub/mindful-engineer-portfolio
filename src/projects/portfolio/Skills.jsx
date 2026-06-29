import SectionHeading from '../../shared/components/SectionHeading'
import Reveal from '../../shared/components/Reveal'
import Tag from '../../shared/components/Tag'
import { skills } from '../../content/skills'

export default function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-6xl scroll-mt-24 px-6 py-20" aria-labelledby="skills-title">
      <SectionHeading index="03 / skills" title="Skills" id="skills-title" />

      <div className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
        {skills.map((group, i) => (
          <Reveal key={group.group} delay={(i % 2) * 0.05}>
            <h3 className="label-mono mb-3 text-muted">{group.group}</h3>
            <ul className="flex flex-wrap gap-2">
              {group.items.map((item) => (
                <li key={item}>
                  <Tag>{item}</Tag>
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
