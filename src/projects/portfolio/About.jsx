import Section from '../../shared/components/Section'
import Reveal from '../../shared/components/Reveal'
import { about } from '../../content/about'

export default function About() {
  const [lead, ...rest] = about.paragraphs
  return (
    <Section id="about" index="01" title="About">
      <Reveal className="max-w-2xl">
        <p className="text-[clamp(1.2rem,2vw,1.4rem)] leading-relaxed tracking-tight text-fg">{lead}</p>
        <div className="mt-6 space-y-5">
          {rest.map((p, i) => (
            <p key={i} className="text-base leading-relaxed text-muted">
              {p}
            </p>
          ))}
        </div>
      </Reveal>
    </Section>
  )
}
