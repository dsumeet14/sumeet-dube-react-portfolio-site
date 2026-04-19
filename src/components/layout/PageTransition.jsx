import { motion } from 'motion/react'
import { useMediaQuery } from '../../hooks/useMediaQuery'

export default function PageTransition({ children }) {
  const isMobile = useMediaQuery('(max-width: 767px)')
  const yOffset = isMobile ? 0 : 20
  const duration = isMobile ? 0.2 : 0.3

  return (
    <motion.div
      className="classified-stamp"
      initial={{ opacity: 0, y: yOffset }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration, ease: 'easeOut' }}
      style={{ overflow: 'hidden' }}
    >
      {children}
    </motion.div>
  )
}
