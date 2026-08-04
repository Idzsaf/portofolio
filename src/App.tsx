import { lazy, Suspense, useEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import Home from '@/routes/Home'
import { LangProvider } from '@/i18n/LangProvider'

// Studi kasus & resume jarang jadi halaman pertama — pisahkan dari bundel awal.
const CaseStudy = lazy(() => import('@/routes/CaseStudy'))
const Resume = lazy(() => import('@/routes/Resume'))

/**
 * React Router tidak menggulir ke anchor secara otomatis saat berpindah rute,
 * jadi `/#work` dari halaman studi kasus perlu ditangani manual.
 */
function ScrollToHash() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (!hash) return
    // Tunggu satu frame agar target sudah ter-render sebelum digulir.
    const raf = requestAnimationFrame(() => {
      document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    })
    return () => cancelAnimationFrame(raf)
  }, [pathname, hash])

  return null
}

function RouteFallback() {
  return <div className="min-h-screen bg-bg" />
}

export default function App() {
  return (
    <LangProvider>
      <ScrollToHash />
      <Suspense fallback={<RouteFallback />}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/case/:id" element={<CaseStudy />} />
          <Route path="/resume" element={<Resume />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </Suspense>
    </LangProvider>
  )
}
