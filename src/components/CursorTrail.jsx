import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

function CursorTrail() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [trail, setTrail] = useState([])
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    // Only show on desktop
    const isMobile = window.matchMedia('(max-width: 768px)').matches
    if (isMobile) return

    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY })
      setIsVisible(true)
      
      setTrail((prev) => {
        const newTrail = [...prev, { x: e.clientX, y: e.clientY, id: Date.now() }]
        return newTrail.slice(-8)
      })
    }

    const handleMouseLeave = () => {
      setIsVisible(false)
    }

    window.addEventListener('mousemove', handleMouseMove)
    document.addEventListener('mouseleave', handleMouseLeave)

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      document.removeEventListener('mouseleave', handleMouseLeave)
    }
  }, [])

  // Clean up old trail particles
  useEffect(() => {
    const interval = setInterval(() => {
      setTrail((prev) => prev.slice(-8))
    }, 50)
    return () => clearInterval(interval)
  }, [])

  return (
    <>
      {/* Main cursor */}
      <AnimatePresence>
        {isVisible && (
          <motion.div
            className="fixed pointer-events-none z-50 hidden md:block"
            animate={{ x: mousePosition.x - 8, y: mousePosition.y - 8 }}
            transition={{ type: 'spring', damping: 30, stiffness: 200 }}
          >
            <div className="w-4 h-4 rounded-full bg-accent-blue/60 blur-sm" />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Trail particles */}
      <AnimatePresence>
        {trail.map((point, index) => (
          <motion.div
            key={point.id}
            className="fixed pointer-events-none z-40 hidden md:block"
            initial={{ opacity: 0.6, scale: 1 }}
            animate={{ 
              opacity: 0, 
              scale: 0,
              x: point.x - 3,
              y: point.y - 3
            }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
          >
            <div 
              className="w-2 h-2 rounded-full bg-accent-blue"
              style={{ opacity: (index + 1) / trail.length * 0.4 }}
            />
          </motion.div>
        ))}
      </AnimatePresence>
    </>
  )
}

export default CursorTrail
