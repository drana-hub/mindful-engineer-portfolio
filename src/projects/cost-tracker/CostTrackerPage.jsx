import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import StatCard from '../../shared/components/StatCard'
import { fetchJson } from '../../shared/api'

const REFRESH_INTERVAL = 60000

function formatCurrency(value, currency) {
  const numeric = Number(value || 0)
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: currency || 'USD',
    maximumFractionDigits: 2,
  }).format(numeric)
}

export default function CostTrackerPage() {
  const [costData, setCostData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  async function fetchData() {
    try {
      setError('')
      const response = await fetchJson('/api/costs')
      setCostData(response)
    } catch (err) {
      setError(err.message || 'Failed to fetch cost data')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchData()
    const interval = setInterval(fetchData, REFRESH_INTERVAL)
    return () => clearInterval(interval)
  }, [])

  const services = useMemo(() => costData?.servicesCurrentMonth || [], [costData])
  const dailyTrend = useMemo(() => (costData?.dailyTrend || []).slice(-14), [costData])
  const currency = costData?.currency || 'USD'

  return (
    <main className="container">
      <header className="header">
        <h1>Cost Tracker</h1>
        <p>AWS Cost Explorer based service-wise costs for mindful-engineer project resources.</p>
        <p className="inline-link-row">
          <Link to="/">← Back to projects home</Link>
        </p>
      </header>

      {loading && <p className="status">Loading cost data...</p>}
      {error && <p className="status error">{error}</p>}

      {costData && (
        <>
          <section className="stats-grid">
            <StatCard title="Today" value={formatCurrency(costData.summary.today, currency)} />
            <StatCard title="Yesterday" value={formatCurrency(costData.summary.yesterday, currency)} />
            <StatCard title="Month To Date" value={formatCurrency(costData.summary.monthToDate, currency)} />
            <StatCard title="Previous Month" value={formatCurrency(costData.summary.previousMonth, currency)} />
          </section>

          <section className="table-section">
            <h2>Services Used (Current Month)</h2>
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>AWS Service</th>
                    <th>Current Month Cost</th>
                  </tr>
                </thead>
                <tbody>
                  {services.length === 0 && (
                    <tr>
                      <td colSpan="2" className="empty">No billable usage returned yet.</td>
                    </tr>
                  )}
                  {services.map((service) => (
                    <tr key={service.service}>
                      <td>{service.service}</td>
                      <td>{formatCurrency(service.cost, currency)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section className="table-section">
            <h2>Daily Cost Trend (Last 14 Days)</h2>
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Date</th>
                    <th>Daily Cost</th>
                  </tr>
                </thead>
                <tbody>
                  {dailyTrend.length === 0 && (
                    <tr>
                      <td colSpan="2" className="empty">No daily cost data yet.</td>
                    </tr>
                  )}
                  {dailyTrend.map((item) => (
                    <tr key={item.date}>
                      <td>{item.date}</td>
                      <td>{formatCurrency(item.cost, currency)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </>
      )}
    </main>
  )
}
