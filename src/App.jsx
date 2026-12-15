import { lazy, Suspense, useEffect, useState } from 'react'
import { NavLink, Route, Routes } from 'react-router-dom'
import { useLang } from './i18n.jsx'
import Home from './pages/Home.jsx'
import Cranes from './pages/Cranes.jsx'
import CraneDetail from './pages/CraneDetail.jsx'
import Breakdowns from './pages/Breakdowns.jsx'
import More from './pages/More.jsx'

// three.js is large, so the 3D twin loads only when opened.
const Twin = lazy(() => import('./pages/Twin.jsx'))

function useOnline() {
  const [online, setOnline] = useState(navigator.onLine)
  useEffect(() => {
    const on = () => setOnline(true), off = () => setOnline(false)
    addEventListener('online', on); addEventListener('offline', off)
    return () => { removeEventListener('online', on); removeEventListener('offline', off) }
  }, [])
  return online
}

const TABS = [
  { to: '/', key: 'home', icon: '⌂' },
  { to: '/cranes', key: 'cranes', icon: '🏗' },
  { to: '/breakdowns', key: 'breakdowns', icon: '⚠' },
  { to: '/more', key: 'more', icon: '☰' },
]

export default function App() {
  const { t } = useLang()
  const online = useOnline()
  return (
    <div className="app">
      <header className="topbar">
        <div className="title">{t('appName')}</div>
        <div className="pill">{t('pilot')}</div>
      </header>
      {!online && <div className="offline">{t('offline')}</div>}
      <main className="content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/cranes" element={<Cranes />} />
          <Route path="/crane/:id" element={<CraneDetail />} />
          <Route path="/crane/:id/3d" element={<Suspense fallback={<div className="muted">…</div>}><Twin /></Suspense>} />
          <Route path="/breakdowns" element={<Breakdowns />} />
          <Route path="/more" element={<More />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </main>
      <nav className="tabbar">
        {TABS.map((x) => (
          <NavLink key={x.to} to={x.to} end={x.to === '/'} className="tab">
            <span className="tab-icon">{x.icon}</span>
            <span>{t(x.key)}</span>
          </NavLink>
        ))}
      </nav>
    </div>
  )
}
