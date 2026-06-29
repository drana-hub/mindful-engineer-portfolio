import SectionHeading from '../../shared/components/SectionHeading'
import Reveal from '../../shared/components/Reveal'
import { profile } from '../../content/profile'

function isReal(href) {
  return Boolean(href) && !href.includes('[[')
}

export default function Contact() {
  return (
    <footer
      id="contact"
      className="mx-auto max-w-6xl scroll-mt-24 px-6 pt-20 pb-16"
      aria-labelledby="contact-title"
    >
      <SectionHeading index="06 / contact" title="Get in touch" id="contact-title" />

      <Reveal>
        <p className="max-w-2xl text-base leading-relaxed text-fg/90">
          {profile.openToRoles.charAt(0).toUpperCase() + profile.openToRoles.slice(1)}. The
          fastest way to reach me is below.
        </p>

        <ul className="mt-8 grid gap-3 sm:grid-cols-2">
          {profile.contacts.map((c) => {
            const real = isReal(c.href)
            return (
              <li key={c.label}>
                {real ? (
                  <a
                    href={c.href}
                    target={c.href.startsWith('mailto:') ? undefined : '_blank'}
                    rel="noreferrer noopener"
                    className="flex items-center justify-between rounded-lg border border-line bg-surface px-4 py-3 transition-colors duration-200 hover:border-signal/60"
                  >
                    <span className="text-sm font-medium text-fg">{c.label}</span>
                    <span className="font-mono text-xs text-muted">{c.handle} ↗</span>
                  </a>
                ) : (
                  <span className="flex items-center justify-between rounded-lg border border-dashed border-line px-4 py-3">
                    <span className="text-sm font-medium text-muted">{c.label}</span>
                    <span className="font-mono text-xs text-faint">{c.handle}</span>
                  </span>
                )}
              </li>
            )
          })}
        </ul>
      </Reveal>

      <p className="mt-16 font-mono text-xs text-faint">
        © {new Date().getFullYear()} {profile.name} · built with React, Tailwind & Framer Motion · deployed on AWS
      </p>
    </footer>
  )
}
