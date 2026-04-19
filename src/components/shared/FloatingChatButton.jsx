import { MessageSquare } from 'lucide-react'
import { useNavigate, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'motion/react'
import { useReducedMotion } from '../../hooks/useReducedMotion'

export default function FloatingChatButton() {
  const navigate = useNavigate()
  const { pathname } = useLocation()
  const reducedMotion = useReducedMotion()

  // Hide on interview page — already there
  const visible = pathname !== '/interview'

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          key="fab"
          onClick={() => navigate('/interview')}
          aria-label="Chat with AI Sumeet"
          title="Interview AI Sumeet"
          initial={reducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.6, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={reducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.6, y: 20 }}
          transition={{ duration: 0.25 }}
          whileHover={reducedMotion ? {} : { scale: 1.08 }}
          whileTap={reducedMotion ? {} : { scale: 0.95 }}
          style={{
            position: 'fixed',
            bottom: '1.5rem',
            right: '1.5rem',
            zIndex: 900,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: '52px',
            height: '52px',
            borderRadius: '50%',
            background: 'var(--color-accent-primary)',
            color: 'var(--color-bg-primary)',
            boxShadow: '0 4px 20px rgba(0,0,0,0.25)',
            border: 'none',
            cursor: 'pointer',
          }}
        >
          <MessageSquare size={22} />
        </motion.button>
      )}
    </AnimatePresence>
  )
}
