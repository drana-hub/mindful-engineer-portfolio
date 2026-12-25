import { useEffect, useMemo, useState } from 'react'
import StatCard from '../../shared/components/StatCard'
import DashboardShell from '../../shared/components/DashboardShell'
import { fetchJson, isApiConfigured } from '../../shared/api'
import { useDocumentMeta } from '../../shared/useDocumentMeta'
import ApiNotice from '../../shared/components/ApiNotice'

const REFRESH_INTERVAL = 60000

function formatCurrency(value, currency) {
  const numeric = Number(value || 0)
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: currency || 'USD',
    maximumFractionDigits: 2,
  }).format(numeric)
}

/** Proportional bar: width relative to the largest value in the set. */
function Bar({ value, max }) {
  const pct = max > 0 ? Math.max((value / max) * 100, value > 0 ? 2 : 0) : 0
  return (
    <span className="block h-1.5 w-full overflow-hidden rounded-full bg-line" aria-hidden="true">
      <span className="block h-full rounded-full bg-signal" style={{ width: `${pct}%` }} />
    </span>
  )
}

export default function CostTrackerPage() {
  useDocumentMeta({
    title: 'Cost tracker — Divyansh Rana',
    description:
      'AWS Cost Explorer dashboard: service-wise and daily spend for the mindful-engineer.in project resources.',
  })

  const [costData, setCostData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [updatedAt, setUpdatedAt] = useState('')

  async function fetchData() {
    try {
      setError('')
      const response = await fetchJson('/api/costs')
      setCostData(response)
      setUpdatedAt(new Date().toLocaleTimeString())
    } catch (err) {
      setError(err.message || 'Failed to fetch cost data')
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

  const services = useMemo(() => costData?.servicesCurrentMonth || [], [costData])
  const dailyTrend = useMemo(() => (costData?.dailyTrend || []).slice(-14), [costData])
  const currency = costData?.currency || 'USD'

  const maxService = useMemo(() => Math.max(0, ...services.map((s) => s.cost)), [services])
  const maxDaily = useMemo(() => Math.max(0, ...dailyTrend.map((d) => d.cost)), [dailyTrend])

  return (
    <DashboardShell
      index="live project · cost tracker"
      title="Cost tracker"
      description="AWS Cost Explorer spend for this project's resources — daily and service-level. Numbers are service-level billing data (not per-resource) and refresh every minute."
      live={isApiConfigured}
      updatedAt={updatedAt}
    >
      {!isApiConfigured && <ApiNotice />}

      {error && (
        <p className="mb-6 rounded-md border border-warm/40 bg-warm/10 px-4 py-3 font-mono text-sm text-warm">
          {error}
        </p>
      )}

      {!costData && loading && (
        <p className="font-mono text-sm text-faint">Loading cost data…</p>
      )}

      {costData && (
        <>
          <section aria-label="Cost summary" className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            <StatCard title="Today" value={formatCurrency(costData.summary.today, currency)} />
            <StatCard title="Yesterday" value={formatCurrency(costData.summary.yesterday, currency)} />
            <StatCard title="Month to date" value={formatCurrency(costData.summary.monthToDate, currency)} />
            <StatCard title="Previous month" value={formatCurrency(costData.summary.previousMonth, currency)} />
          </section>

          <section className="mt-12" aria-label="Services this month">
            <h2 className="label-mono mb-4 text-muted">services used · current month</h2>
            <div className="rounded-2xl border border-line bg-surface p-5">
              {services.length === 0 ? (
                <p className="font-mono text-sm text-faint">No billable usage returned yet.</p>
              ) : (
                <ul className="space-y-4">
                  {services.map((service) => (
                    <li key={service.service}>
                      <div className="mb-1.5 flex items-baseline justify-between gap-4">
                        <span className="truncate text-sm text-fg/90">{service.service}</span>
                        <span className="shrink-0 font-mono text-sm text-signal">
                          {formatCurrency(service.cost, currency)}
                        </span>
                      </div>
                      <Bar value={service.cost} max={maxService} />
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </section>

          <section className="mt-12" aria-label="Daily cost trend">
            <h2 className="label-mono mb-4 text-muted">daily cost trend · last 14 days</h2>
            <div className="rounded-2xl border border-line bg-surface p-5">
              {dailyTrend.length === 0 ? (
                <p className="font-mono text-sm text-faint">No daily cost data yet.</p>
              ) : (
                <ul className="space-y-3">
                  {dailyTrend.map((item) => (
                    <li key={item.date} className="flex items-center gap-4">
                      <span className="w-24 shrink-0 font-mono text-xs text-muted">{item.date}</span>
                      <Bar value={item.cost} max={maxDaily} />
                      <span className="w-20 shrink-0 text-right font-mono text-xs text-fg/80">
                        {formatCurrency(item.cost, currency)}
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </section>
        </>
      )}
    </DashboardShell>
  )
}
