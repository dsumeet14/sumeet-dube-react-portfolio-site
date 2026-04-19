import { useState } from 'react'
import { useLocation } from 'react-router-dom'
import Navbar from './Navbar'
import MobileNav from './MobileNav'
import Footer from './Footer'
import FloatingChatButton from '../shared/FloatingChatButton'

export default function AppShell({ children }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const { pathname } = useLocation()
  const isInterview = pathname === '/interview'

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100dvh' }}>
      <Navbar onMenuToggle={() => setMenuOpen(true)} />
      <MobileNav isOpen={menuOpen} onClose={() => setMenuOpen(false)} />
      <main style={{ flex: 1, display: isInterview ? 'flex' : undefined, flexDirection: isInterview ? 'column' : undefined, minHeight: isInterview ? 0 : undefined, overflow: isInterview ? 'hidden' : undefined }}>
        {children}
      </main>
      <Footer />
      <FloatingChatButton />
    </div>
  )
}
