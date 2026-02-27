import { useEffect, useRef } from 'react'
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { apiUrl } from '../shared/api'
import HomePage from '../projects/home/HomePage'
import RequestTrackerPage from '../projects/request-tracker/RequestTrackerPage'
import CostTrackerPage from '../projects/cost-tracker/CostTrackerPage'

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
      <Route path="/cost-tracker" element={<CostTrackerPage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
