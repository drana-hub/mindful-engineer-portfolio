import { useEffect } from 'react'
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import SiteNav from '../shared/components/SiteNav'
import PortfolioPage from '../projects/portfolio/PortfolioPage'
import ContractAnalyzerPage from '../projects/contract-analyzer/ContractAnalyzerPage'

export default function App() {
  const location = useLocation()

  // Router links do not scroll by themselves: go to the #section, or to the top.
  useEffect(() => {
    const target = location.hash && document.getElementById(location.hash.slice(1))
    if (target) target.scrollIntoView()
    else window.scrollTo({ top: 0, behavior: 'instant' })
  }, [location.pathname, location.hash, location.key])

  return (
    <>
      <a href="#main" className="skip">Skip to content</a>
      <SiteNav />
      <Routes>
        <Route path="/" element={<PortfolioPage />} />
        <Route path="/projects/know-b4-you-sign" element={<ContractAnalyzerPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  )
}
