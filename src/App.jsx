import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, Navigate, Route, Routes, useLocation } from 'react-router-dom'

const REFRESH_INTERVAL = 15000
const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || '').replace(/\/$/, '')

function apiUrl(path) {
  return `${API_BASE_URL}${path}`
}

function formatLocation(location) {
  if (!location) return 'Unknown'
  const parts = [location.city, location.region, location.country].filter(Boolean)
  return parts.length ? parts.join(', ') : 'Unknown'
}

function formatTime(value) {
  try {
    return new Date(value).toLocaleString()
  } catch {
    return value
  }
}

function StatCard({ title, value }) {
  return (
    <div className="stat-card">
      <h3>{title}</h3>
      <p>{value}</p>
    </div>
  )
}

function HomePage() {
  return (
    <main className="container">
      <header className="header">
        <h1>Mindful Engineer Projects</h1>
        <p>Use this as your portfolio home and add more project routes over time.</p>
      </header>

      <section className="projects-grid">
        <article className="project-card">
          <h2>Request Tracker</h2>
          <p>See day/week/month request volume and recent visitors by location.</p>
          <Link className="project-link" to="/request-tracker">
            Open Request Tracker
          </Link>
        </article>
      </section>
    </main>
  )
}

function RequestTrackerPage() {
  const [stats, setStats] = useState({ day: 0, week: 0, month: 0, total: 0 })
  const [requests, setRequests] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  async function fetchData() {
    try {
      setError('')

      const [statsResponse, requestsResponse] = await Promise.all([
        fetch(apiUrl('/api/stats')),
        fetch(apiUrl('/api/requests?limit=100')),
      ])

      if (!statsResponse.ok || !requestsResponse.ok) {
        throw new Error('Failed to fetch tracker data')
      }

      const statsData = await statsResponse.json()
      const requestsData = await requestsResponse.json()

      setStats(statsData)
      setRequests(requestsData.items || [])
    } catch (err) {
      setError(err.message || 'Something went wrong')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchData()
    const interval = setInterval(fetchData, REFRESH_INTERVAL)
    return () => clearInterval(interval)
  }, [])

  const rows = useMemo(() => requests.slice(0, 100), [requests])

  return (
    <main className="container">
      <header className="header">
        <h1>MindfulEngineer Request Tracker</h1>
        <p>Live requests on your deployed domain, with timestamp and source location.</p>
        <p className="inline-link-row">
          <Link to="/">← Back to projects home</Link>
        </p>
      </header>

      {loading && <p className="status">Loading data...</p>}
      {error && <p className="status error">{error}</p>}

      <section className="stats-grid">
        <StatCard title="Today" value={stats.day} />
        <StatCard title="This Week" value={stats.week} />
        <StatCard title="This Month" value={stats.month} />
        <StatCard title="Total" value={stats.total} />
      </section>

      <section className="table-section">
        <h2>Recent Requests</h2>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Time</th>
                <th>IP</th>
                <th>Location</th>
                <th>Path</th>
                <th>Method</th>
              </tr>
            </thead>
            <tbody>
              {rows.length === 0 && (
                <tr>
                  <td colSpan="5" className="empty">No request data yet.</td>
                </tr>
              )}
              {rows.map((item) => (
                <tr key={item.id}>
                  <td>{formatTime(item.timestamp)}</td>
                  <td>{item.ip}</td>
                  <td>{formatLocation(item.location)}</td>
                  <td>{item.path}</td>
                  <td>{item.method}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  )
}

export default function App() {
  const location = useLocation()
  const collectedPathsRef = useRef(new Set())

  useEffect(() => {
    const path = location.pathname
    if (collectedPathsRef.current.has(path)) {
      return
    }

    collectedPathsRef.current.add(path)

    fetch(apiUrl('/api/collect'), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        method: 'GET',
        path,
      }),
      keepalive: true,
    }).catch(() => {})
  }, [location.pathname])

  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/request-tracker" element={<RequestTrackerPage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
