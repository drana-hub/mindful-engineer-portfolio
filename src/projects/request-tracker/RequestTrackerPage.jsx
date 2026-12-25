import { useEffect, useMemo, useState } from 'react'
import StatCard from '../../shared/components/StatCard'
import DashboardShell from '../../shared/components/DashboardShell'
import { fetchJson, isApiConfigured } from '../../shared/api'
import { useDocumentMeta } from '../../shared/useDocumentMeta'
import ApiNotice from '../../shared/components/ApiNotice'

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
  useDocumentMeta({
    title: 'Request tracker — Divyansh Rana',
    description:
      'A live, low-cost request analytics dashboard: visit counts and IP-based location, served by AWS Lambda + DynamoDB.',
  })

  const [stats, setStats] = useState({ day: 0, week: 0, month: 0, total: 0 })
  const [requests, setRequests] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [updatedAt, setUpdatedAt] = useState('')

  async function fetchData() {
    try {
      setError('')
      const [statsData, requestsData] = await Promise.all([
        fetchJson('/api/stats'),
        fetchJson('/api/requests?limit=100'),
      ])
      setStats(statsData)
      setRequests(requestsData.items || [])
      setUpdatedAt(new Date().toLocaleTimeString())
    } catch (err) {
      setError(err.message || 'Something went wrong')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (!isApiConfigured) {
      setLoading(false)
      return
    }
    fetchData()
    const interval = setInterval(fetchData, REFRESH_INTERVAL)
    return () => clearInterval(interval)
  }, [])

  const rows = useMemo(() => requests.slice(0, 100), [requests])

  return (
    <DashboardShell
      index="live project · request tracker"
      title="Request tracker"
      description="Live incoming requests to this domain with source location and timestamp. Events are collected by an AWS Lambda function and stored in DynamoDB with a 30-day TTL; counters are pre-aggregated for cheap reads."
      live={isApiConfigured}
      updatedAt={updatedAt}
    >
      {!isApiConfigured && <ApiNotice />}

      {error && (
        <p className="mb-6 rounded-md border border-warm/40 bg-warm/10 px-4 py-3 font-mono text-sm text-warm">
          {error}
        </p>
      )}

      <section aria-label="Request counts" className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard title="Today" value={stats.day} />
        <StatCard title="This week" value={stats.week} />
        <StatCard title="This month" value={stats.month} />
        <StatCard title="Total" value={stats.total} />
      </section>

      <section className="mt-12" aria-label="Recent requests">
        <h2 className="label-mono mb-4 text-muted">recent requests</h2>
        <div className="overflow-x-auto rounded-2xl border border-line">
          <table className="w-full border-collapse text-sm">
            <thead>
              <tr className="border-b border-line bg-surface">
                {['Time', 'IP', 'Location', 'Path', 'Method'].map((h) => (
                  <th
                    key={h}
                    className="px-4 py-3 text-left font-mono text-xs font-medium uppercase tracking-wider text-muted"
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {loading && rows.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-4 py-8 text-center font-mono text-sm text-faint">
                    Loading data…
                  </td>
                </tr>
              )}
              {!loading && rows.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-4 py-8 text-center font-mono text-sm text-faint">
                    No request data yet.
                  </td>
                </tr>
              )}
              {rows.map((item) => (
                <tr
                  key={item.id}
                  className="border-b border-line/60 transition-colors duration-150 last:border-0 hover:bg-surface/60"
                >
                  <td className="whitespace-nowrap px-4 py-3 text-fg/90">{formatTime(item.timestamp)}</td>
                  <td className="px-4 py-3 font-mono text-xs text-muted">{item.ip}</td>
                  <td className="px-4 py-3 text-fg/80">{formatLocation(item.location)}</td>
                  <td className="px-4 py-3 font-mono text-xs text-signal">{item.path}</td>
                  <td className="px-4 py-3 font-mono text-xs text-muted">{item.method}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </DashboardShell>
  )
}
