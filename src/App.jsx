import { useEffect } from 'react'
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import Home from './pages/Home'
import ImpactHub from './pages/ImpactHub'
import Layout from './layouts/Layout'
import MissionPage from './pages/MissionPage'
import OurPartnership from './pages/OurPartnership'
import OurProducts from './pages/OurProducts'

function App() {
  const location = useLocation()

  useEffect(() => {
    if (!location.hash) return

    const id = location.hash.slice(1)
    const target = document.getElementById(id)
    if (!target) return

    target.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }, [location.hash, location.pathname])

  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/mission" element={<MissionPage />} />
        <Route path="/products" element={<OurProducts />} />
        <Route path="/partnership" element={<OurPartnership />} />
        <Route path="/impact-hub" element={<ImpactHub />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  )
}

export default App
