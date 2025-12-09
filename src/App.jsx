import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import AIMarketingShowcase from './components/AIMarketingShowcase'
import AIDemo from './components/AIDemo'
import Contact from './components/Contact'
import Footer from './components/Footer'
import ParticleBackground from './components/ParticleBackground'
import CursorTrail from './components/CursorTrail'

function App() {
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 1500)
    return () => clearTimeout(timer)
  }, [])

  return (
    <div className="relative min-h-screen bg-pure-white">
      <CursorTrail />
      <ParticleBackground />
      
      <AnimatePresence mode="wait">
        {isLoading ? (
          <motion.div
            key="loader"
            className="fixed inset-0 z-50 flex items-center justify-center bg-pure-white"
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            <motion.div
              className="relative"
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              <div className="w-16 h-16 rounded-2xl bg-dark-gray flex items-center justify-center">
                <svg className="w-8 h-8" viewBox="0 0 100 100">
                  <circle cx="50" cy="50" r="8" fill="#60A5FA"/>
                  <circle cx="25" cy="30" r="4" fill="#9CA3AF"/>
                  <circle cx="75" cy="30" r="4" fill="#9CA3AF"/>
                  <circle cx="25" cy="70" r="4" fill="#9CA3AF"/>
                  <circle cx="75" cy="70" r="4" fill="#9CA3AF"/>
                  <line x1="50" y1="50" x2="25" y2="30" stroke="#60A5FA" strokeWidth="2" className="neural-line"/>
                  <line x1="50" y1="50" x2="75" y2="30" stroke="#60A5FA" strokeWidth="2" className="neural-line"/>
                  <line x1="50" y1="50" x2="25" y2="70" stroke="#60A5FA" strokeWidth="2" className="neural-line"/>
                  <line x1="50" y1="50" x2="75" y2="70" stroke="#60A5FA" strokeWidth="2" className="neural-line"/>
                </svg>
              </div>
            </motion.div>
          </motion.div>
        ) : (
          <motion.div
            key="content"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            <Navbar />
            <main>
              <Hero />
              <AIMarketingShowcase />
              <About />
              <Skills />
              <Projects />
              <AIDemo />
              <Contact />
            </main>
            <Footer />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default App
