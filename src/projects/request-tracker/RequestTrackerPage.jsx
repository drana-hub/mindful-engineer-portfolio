import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import StatCard from '../../shared/components/StatCard'
import { fetchJson } from '../../shared/api'

const REFRESH_INTERVAL = 15000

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

export default function RequestTrackerPage() {
  const [stats, setStats] = useState({ day: 0, week: 0, month: 0, total: 0 })
  const [requests, setRequests] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  async function fetchData() {
    try {
      setError('')
      const [statsData, requestsData] = await Promise.all([
        fetchJson('/api/stats'),
        fetchJson('/api/requests?limit=100'),
      ])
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
        <h1>Request Tracker</h1>
        <p>Live incoming requests with source location and timestamp.</p>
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
