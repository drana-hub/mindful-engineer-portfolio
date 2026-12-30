import { Link } from 'react-router-dom'
import ThemeToggle from './ThemeToggle'
import { profile } from '../../content/profile'

const LINKS = [
  { to: '/#projects', label: 'Projects' },
  { to: '/#experience', label: 'Experience' },
  { to: '/#about', label: 'About', wide: true },
  { to: '/#contact', label: 'Contact' },
]

/** Floating glass bar, the same on every page. */
export default function SiteNav() {
  return (
    <header className="nav-bar">
      <nav aria-label="Main">
        <Link to="/" className="nav-name" aria-label={`${profile.name}, home`}>
          <span className="nav-sun" aria-hidden="true" />
          <span className="max-sm:hidden">{profile.name}</span>
        </Link>
        {LINKS.map((l) => (
          <Link key={l.to} to={l.to} className={`nav-link ${l.wide ? 'max-sm:hidden' : ''}`}>
            {l.label}
          </Link>
        ))}
        <ThemeToggle />
      </nav>
    </header>
  )
}
