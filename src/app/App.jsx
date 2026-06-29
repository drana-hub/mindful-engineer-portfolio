import { useEffect, useRef } from 'react'
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { apiUrl } from '../shared/api'
import PortfolioPage from '../projects/portfolio/PortfolioPage'
import WritingPage from '../projects/writing/WritingPage'
import RequestTrackerPage from '../projects/request-tracker/RequestTrackerPage'
import CostTrackerPage from '../projects/cost-tracker/CostTrackerPage'

export default function App() {
  const location = useLocation()
  const collectedPathsRef = useRef(new Set())

  useEffect(() => {
    // Only send analytics from the deployed build with a configured API base.
    // Skip in dev so local navigation doesn't pollute production analytics
    // (and to avoid noisy proxy errors when no backend is configured).
    if (import.meta.env.DEV || !import.meta.env.VITE_API_BASE_URL) {
      return
    }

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
      <Route path="/" element={<PortfolioPage />} />
      <Route path="/writing" element={<WritingPage />} />
      <Route path="/request-tracker" element={<RequestTrackerPage />} />
      <Route path="/cost-tracker" element={<CostTrackerPage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
