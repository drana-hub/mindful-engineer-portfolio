import SectionHeading from '../../shared/components/SectionHeading'
import Reveal from '../../shared/components/Reveal'
import { about } from '../../content/about'

export default function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl scroll-mt-24 px-6 py-20" aria-labelledby="about-title">
      <SectionHeading index="01 / about" title="About" id="about-title" />

      <div className="grid gap-10 md:grid-cols-[1.4fr_0.6fr]">
        <Reveal className="space-y-5">
          {about.paragraphs.map((p, i) => (
            <p key={i} className="max-w-2xl text-base leading-relaxed text-fg/90">
              {p}
            </p>
          ))}
        </Reveal>

        <Reveal delay={0.1}>
          <div className="rounded-lg border border-line bg-surface p-5">
            <p className="label-mono mb-4">education</p>
            {about.education.map((e) => (
              <div key={e.school} className="mb-4 last:mb-0">
                <p className="font-medium text-fg">{e.degree}</p>
                <p className="text-sm text-muted">{e.school}</p>
                <p className="font-mono text-xs text-faint">{e.years}</p>
              </div>
            ))}
            <hr className="my-4 border-line" />
            <p className="label-mono mb-2">currently</p>
            <p className="text-sm leading-relaxed text-muted">{about.focus}</p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
