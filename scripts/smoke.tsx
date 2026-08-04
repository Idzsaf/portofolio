/**
 * Smoke test: merender tiap rute ke string untuk memastikan tidak ada error
 * runtime (hook salah pakai, data undefined, dsb). Dijalankan lewat
 * `npm run smoke`.
 *
 * Komponen rute diimpor langsung, bukan lewat `App`, karena `React.lazy` tidak
 * pernah selesai resolve dalam satu putaran `renderToString` — lewat App yang
 * terender hanyalah fallback-nya.
 */
import type { ReactNode } from 'react'
import { renderToString } from 'react-dom/server'
// React Router v7 memindahkan StaticRouter ke paket inti `react-router`.
import { Route, Routes, StaticRouter } from 'react-router'
import Home from '../src/routes/Home'
import CaseStudy from '../src/routes/CaseStudy'
import Resume from '../src/routes/Resume'
import { LangProvider } from '../src/i18n/LangProvider'
import { PROJECT_IDS } from '../src/data/projects'
import '../src/styles/globals.css'

function render(location: string, element: ReactNode) {
  return renderToString(
    <LangProvider>
      <StaticRouter location={location}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/resume" element={<Resume />} />
          <Route path="/case/:id" element={element} />
        </Routes>
      </StaticRouter>
    </LangProvider>,
  )
}

const routes: Array<{ path: string; element: ReactNode; min: number }> = [
  { path: '/', element: null, min: 20_000 },
  { path: '/resume', element: null, min: 5_000 },
  ...PROJECT_IDS.map((id) => ({ path: `/case/${id}`, element: <CaseStudy />, min: 10_000 })),
]

let failed = false

for (const { path, element, min } of routes) {
  try {
    const html = render(path, element)
    if (html.length < min) {
      throw new Error(`markup terlalu pendek: ${html.length} char (min ${min})`)
    }
    console.log(`  ok   ${path.padEnd(18)} ${html.length} char`)
  } catch (error) {
    failed = true
    console.error(`  FAIL ${path.padEnd(18)} ${(error as Error).message}`)
  }
}

console.log(failed ? '\nsmoke test GAGAL' : '\nsemua rute ter-render')
process.exit(failed ? 1 : 0)
