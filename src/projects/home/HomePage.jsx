import { Link } from 'react-router-dom'

export default function HomePage() {
  return (
    <main className="container">
      <header className="header">
        <h1>Mindful Engineer Projects</h1>
        <p>Portfolio home for interview-ready sub-projects running on one domain.</p>
      </header>

      <section className="projects-grid">
        <article className="project-card">
          <h2>Request Tracker</h2>
          <p>Incoming request details with time, location, and day/week/month counts.</p>
          <Link className="project-link" to="/request-tracker">
            Open Request Tracker
          </Link>
        </article>

        <article className="project-card">
          <h2>Cost Tracker</h2>
          <p>AWS service-wise daily and monthly billing view for this project account.</p>
          <Link className="project-link" to="/cost-tracker">
            Open Cost Tracker
          </Link>
        </article>
      </section>
    </main>
  )
}
