import { Link } from 'react-router-dom'
import { useDocumentMeta } from '../../shared/useDocumentMeta'
import Sky from '../../shared/components/Sky'
import { profile } from '../../content/profile'
import { about } from '../../content/about'
import { experience } from '../../content/experience'
import { skills } from '../../content/skills'
import { projects } from '../../content/projects'
import { liveUrl, percent, scores } from '../../content/contractAnalyzer'

const ANALYZER = '/projects/know-b4-you-sign'

/** Home page. All copy lives in src/content/. */
export default function PortfolioPage() {
  useDocumentMeta({
    title: 'Divyansh Rana, Senior Software Engineer',
    description:
      'Senior software engineer with 6+ years in Node.js, NestJS, Angular, MongoDB and AWS. Builds multi-tenant products and AI applications with RAG.',
  })

  return (
    <main id="main">
      <Sky className="hero" aria-labelledby="name">
        <p className="text-lg font-medium">{profile.role}</p>
        <h1 id="name" className="display mt-2">{profile.name}</h1>
        <p className="lede mt-6">{profile.headline.replace(/-/g, '\u2011')}</p>
        <p className="mt-3 max-w-[46ch]">{profile.stack}</p>
        <div className="mt-8 flex flex-wrap gap-2.5">
          <Link to="/#projects" className="btn btn-main">See my work</Link>
          <Link to="/#contact" className="btn btn-glass">Get in touch</Link>
        </div>
      </Sky>

      <section id="projects" className="wrap block" aria-labelledby="projects-title">
        <h2 id="projects-title" className="title">Projects</h2>

        <article className="panel feature">
          <div>
            <h3 className="text-[1.7rem] font-semibold leading-tight tracking-tight">know-b4-you-sign</h3>
            <p className="mt-3 text-lg">An AI contract analyzer that explains a contract before you sign it, and checks its own quotes.</p>
            <p className="mt-3 text-muted">Built with Next.js, FastAPI, Postgres with pgvector, Cloudflare Workers AI and Claude. Tested on {scores.documents} contracts with hidden risks.</p>
            <dl className="mt-6 flex flex-wrap gap-x-10 gap-y-4">
              <div className="flex max-w-[13rem] flex-col-reverse justify-end">
                <dt className="text-[0.95rem] text-muted">of hidden risks caught in testing</dt>
                <dd className="text-3xl font-semibold tracking-tight">{percent(scores.recall)}</dd>
              </div>
              <div className="flex max-w-[13rem] flex-col-reverse justify-end">
                <dt className="text-[0.95rem] text-muted">of its alarms were right</dt>
                <dd className="text-3xl font-semibold tracking-tight">{percent(scores.precision)}</dd>
              </div>
            </dl>
            <div className="mt-7 flex flex-wrap gap-2.5">
              <Link to={ANALYZER} className="btn btn-pri">Watch how it works</Link>
              {liveUrl && <a href={liveUrl} className="btn btn-soft" target="_blank" rel="noreferrer noopener">Try it live</a>}
            </div>
          </div>
          <figure className="paper">
            <p>The security deposit of $3,000 is <mark>non-refundable and will be retained by the Landlord under all circumstances.</mark></p>
            <figcaption>
              <span className="sev">Red flag</span>
              <strong>You will not get this deposit back</strong>
              <span>Ask: “Which conditions would allow a refund?”</span>
              <span className="ok">Quote found in the contract</span>
            </figcaption>
            <p className="note">Illustration based on a test contract</p>
          </figure>
        </article>

        <ul className="mt-5 grid gap-5">
          {projects.map((p) => (
            <li key={p.slug} className="panel flex flex-wrap items-center justify-between gap-x-10 gap-y-4">
              <div className="max-w-[62ch]">
                <h3 className="text-xl font-semibold tracking-tight">{p.title}</h3>
                <p className="mt-2 text-muted">{p.text}</p>
                <p className="mt-3 text-[0.95rem] font-medium">{p.stack}</p>
              </div>
              {p.repo && <a className="link" href={p.repo} target="_blank" rel="noreferrer noopener">Source code<span className="sr-only">: {p.title}</span></a>}
            </li>
          ))}
        </ul>
      </section>

      <section id="experience" className="wrap block" aria-labelledby="experience-title">
        <h2 id="experience-title" className="title">Experience</h2>
        <ol className="grid gap-5">
          {experience.map((role) => (
            <li key={role.company} className="panel role">
              <div>
                <h3 className="text-xl font-semibold leading-snug tracking-tight">{role.company}</h3>
                <p className="mt-1.5">{role.title}</p>
                <p className="text-muted">{role.dates}</p>
                <p className="text-muted">{role.location}</p>
              </div>
              <ul className="points">
                {role.points.map((p) => (
                  <li key={p.lead}>
                    <strong>{p.lead}</strong>
                    <span>{p.text}</span>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </section>

      <section className="wrap block" aria-labelledby="skills-title">
        <h2 id="skills-title" className="title">Skills</h2>
        <dl className="grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
          {skills.map((g) => (
            <div key={g.group}>
              <dt className="text-lg font-semibold">{g.group}</dt>
              <dd className="mt-2 text-muted">{g.items.join(', ')}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section id="about" className="wrap block" aria-labelledby="about-title">
        <h2 id="about-title" className="title">About</h2>
        <div className="grid gap-10 lg:grid-cols-[1.5fr_1fr] lg:gap-16">
          <div className="grid max-w-[62ch] gap-4 text-lg">
            {about.paragraphs.map((p) => <p key={p}>{p}</p>)}
          </div>
          <ul className="grid content-start gap-5">
            {about.facts.map((f) => (
              <li key={f.title}>
                <p className="font-semibold">{f.title}</p>
                <p className="text-muted">{f.detail}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="contact" className="wrap block pb-24" aria-labelledby="contact-title">
        <div className="panel contact">
          <h2 id="contact-title" className="text-[clamp(1.9rem,4vw,2.75rem)] font-semibold leading-tight tracking-tight">Get in touch</h2>
          <ul>
            {profile.contacts.map((c) => (
              <li key={c.label}>
                <a href={c.href} {...(c.href.startsWith('http') && { target: '_blank', rel: 'noreferrer noopener' })}>
                  <span className="text-muted">{c.label}</span>
                  <span className="font-medium">{c.handle}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  )
}
