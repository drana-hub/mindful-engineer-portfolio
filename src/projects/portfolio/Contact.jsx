import { Link } from 'react-router-dom'
import Reveal from '../../shared/components/Reveal'
import { profile } from '../../content/profile'
import { isFilled } from '../../shared/content'

function ContactLink({ c }) {
  const inner = (
    <>
      <span className="text-base font-medium text-fg">{c.label}</span>
      <span className="flex items-center gap-2 font-mono text-xs text-muted">
        {c.handle}
        <span className="transition-transform duration-300 group-hover:translate-x-0.5" aria-hidden="true">
          ↗
        </span>
      </span>
    </>
  )
  const className =
    'group flex items-center justify-between gap-4 border-b border-line py-5 transition-colors duration-200 hover:text-signal'

  if (c.href.startsWith('/')) {
    return (
      <Link to={c.href} className={className}>
        {inner}
      </Link>
    )
  }
  return (
    <a
      href={c.href}
      target={c.href.startsWith('mailto:') ? undefined : '_blank'}
      rel="noreferrer noopener"
      className={className}
    >
      {inner}
    </a>
  )
}

export default function Contact() {
  const contacts = profile.contacts.filter((c) => isFilled(c.href) && isFilled(c.handle))
  const availability = profile.openToRoles.charAt(0).toUpperCase() + profile.openToRoles.slice(1)

  return (
    <footer id="contact" className="scroll-mt-24 border-t border-line" aria-labelledby="contact-title">
      <div className="mx-auto max-w-6xl px-6 pt-20 pb-12 md:pt-28">
        <div className="grid gap-12 md:grid-cols-[1.1fr_0.9fr] md:gap-16">
          <Reveal>
            <p className="label-mono mb-4">06</p>
            <h2
              id="contact-title"
              className="font-display text-[clamp(3rem,8vw,5.5rem)] leading-[0.95] tracking-[-0.02em] text-fg"
            >
              Get in touch
            </h2>
            <p className="mt-6 max-w-md text-base leading-relaxed text-muted">
              {availability.replace(/\bai\b/i, 'AI')}. The fastest way to reach me is below.
            </p>
          </Reveal>

          {contacts.length > 0 && (
            <Reveal delay={0.08}>
              <ul className="border-t border-line">
                {contacts.map((c) => (
                  <li key={c.label}>
                    <ContactLink c={c} />
                  </li>
                ))}
              </ul>
            </Reveal>
          )}
        </div>

        <div className="mt-24 flex flex-col gap-2 border-t border-line pt-6 text-xs text-faint sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {profile.name}
          </p>
          <p className="font-mono">Built with React, Tailwind &amp; Framer Motion · Deployed on Vercel</p>
        </div>
      </div>
    </footer>
  )
}
