import { lazy, Suspense, useEffect, useState } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'motion/react'
import AppShell from './components/layout/AppShell'
import IntelCursor from './components/shared/IntelCursor'
import BootScreen from './components/shared/BootScreen'

/* Scroll to top on every route change */
function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}
import HomePage from './pages/HomePage'
import AboutPage from './pages/AboutPage'
import ProjectsPage from './pages/ProjectsPage'
import ExperiencePage from './pages/ExperiencePage'
import NotFoundPage from './pages/NotFoundPage'

/* Lazy-load heavier routes */
const InterviewPage = lazy(() => import('./pages/InterviewPage'))
const ArcadePage = lazy(() => import('./pages/ArcadePage'))
const ContactPage = lazy(() => import('./pages/ContactPage'))
const WorkspacePage = lazy(() => import('./pages/WorkspacePage'))

function LazyFallback() {
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '40vh',
        fontFamily: 'var(--font-mono)',
        fontSize: 'var(--text-sm)',
        color: 'var(--color-text-tertiary)',
        letterSpacing: '0.08em',
      }}
    >
      LOADING…
    </div>
  )
}

export default function App() {
  const location = useLocation()
  const [booted, setBooted] = useState(() => sessionStorage.getItem('dossier_booted') === '1')

  const handleBootComplete = () => {
    sessionStorage.setItem('dossier_booted', '1')
    setBooted(true)
  }

  return (
    <>
      <IntelCursor />
      <AnimatePresence>{!booted && <BootScreen onComplete={handleBootComplete} />}</AnimatePresence>
      <AppShell>
        <ScrollToTop />
        <AnimatePresence mode="wait">
          <Suspense fallback={<LazyFallback />}>
            <Routes location={location} key={location.pathname}>
              <Route index element={<HomePage />} />
              <Route path="about" element={<AboutPage />} />
              <Route path="projects" element={<ProjectsPage />} />
              <Route path="experience" element={<ExperiencePage />} />
              <Route path="interview" element={<InterviewPage />} />
              <Route path="arcade" element={<ArcadePage />} />
              <Route path="contact" element={<ContactPage />} />
              <Route path="workspace" element={<WorkspacePage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </Suspense>
        </AnimatePresence>
      </AppShell>
    </>
  )
}
