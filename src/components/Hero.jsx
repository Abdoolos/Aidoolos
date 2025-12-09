import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { ChevronDown, Download, Mail, Briefcase } from 'lucide-react'

const roles = ['UX Designer', 'Deep Learning Utvikler', 'AI-verktøy Skaper']

const nodes = [
  { id: 1, label: 'UX Design', x: -180, y: -60, description: 'Brukersentrert design og prototyping' },
  { id: 2, label: 'Deep Learning', x: -180, y: 60, description: 'Nevrale nettverk og dyp læring' },
  { id: 3, label: 'Machine Learning', x: 180, y: -60, description: 'Maskinlæring og dataanalyse' },
  { id: 4, label: 'AI Utvikling', x: 180, y: 60, description: 'Intelligente verktøy og løsninger' },
]

function Hero() {
  const [currentRole, setCurrentRole] = useState(0)
  const [hoveredNode, setHoveredNode] = useState(null)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentRole((prev) => (prev + 1) % roles.length)
    }, 3000)
    return () => clearInterval(interval)
  }, [])

  // Snake path: UX -> DL -> Center -> ML -> AI
  const snakePath = [
    { from: 'ux', to: 'dl' },      // UX to Deep Learning
    { from: 'dl', to: 'center' },  // Deep Learning to Center
    { from: 'center', to: 'ml' },  // Center to Machine Learning
    { from: 'ml', to: 'ai' },      // Machine Learning to AI
  ]

  return (
    <section id="hjem" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-hero-gradient" />

      <div className="container-custom relative z-10 pt-32 md:pt-40">
        <div className="flex flex-col items-center text-center">
          {/* Neural Network Visualization */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
            className="relative mb-44"
          >
            {/* SVG for snake connection lines */}
            <svg
              className="absolute pointer-events-none"
              style={{ width: '500px', height: '280px', left: '-190px', top: '-80px' }}
              viewBox="0 0 500 280"
            >
              <defs>
                <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#60A5FA" />
                  <stop offset="50%" stopColor="#818CF8" />
                  <stop offset="100%" stopColor="#60A5FA" />
                </linearGradient>
              </defs>
              
              {/* Complete snake path: UX (top-left) -> DL (bottom-left) -> Center -> ML (top-right) -> AI (bottom-right) */}
              <path
                d="M 70 80 
                   L 70 180 
                   Q 70 220, 130 220 
                   L 250 140 
                   Q 310 80, 370 80 
                   L 430 80 
                   L 430 180"
                stroke="url(#lineGradient)"
                strokeWidth="3"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="neural-line"
              />
              
              {/* Animated signal dots along the complete path */}
              <circle r="6" fill="#60A5FA">
                <animate attributeName="opacity" values="1;0.5;1" dur="2s" repeatCount="indefinite" />
                <animateMotion
                  dur="5s"
                  repeatCount="indefinite"
                  path="M 70 80 L 70 180 Q 70 220, 130 220 L 250 140 Q 310 80, 370 80 L 430 80 L 430 180"
                />
              </circle>
              <circle r="6" fill="#818CF8">
                <animate attributeName="opacity" values="1;0.5;1" dur="2s" repeatCount="indefinite" />
                <animateMotion
                  dur="5s"
                  repeatCount="indefinite"
                  begin="2.5s"
                  path="M 70 80 L 70 180 Q 70 220, 130 220 L 250 140 Q 310 80, 370 80 L 430 80 L 430 180"
                />
              </circle>
            </svg>

            {/* Center node - Profile image */}
            <motion.div
              className="relative w-[120px] h-[120px] rounded-2xl bg-dark-gray shadow-card overflow-hidden"
              animate={{ boxShadow: ['0 0 20px rgba(96, 165, 250, 0.3)', '0 0 40px rgba(96, 165, 250, 0.5)', '0 0 20px rgba(96, 165, 250, 0.3)'] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <img 
                src="/myimage.jpg" 
                alt="Profilbilde"
                className="w-full h-full object-cover"
              />
            </motion.div>

            {/* Skill nodes positioned along the snake path */}
            {nodes.map((node) => (
              <motion.div
                key={node.id}
                className="absolute"
                style={{
                  left: `calc(50% + ${node.x}px - 50px)`,
                  top: `calc(50% + ${node.y}px - 18px)`,
                }}
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3 + node.id * 0.15, duration: 0.5 }}
                onMouseEnter={() => setHoveredNode(node.id)}
                onMouseLeave={() => setHoveredNode(null)}
                whileHover={{ scale: 1.1 }}
              >
                <div className="relative">
                  <div className="px-4 py-2 bg-gradient-to-r from-dark-gray to-near-black rounded-xl shadow-card border border-accent-blue/30 cursor-pointer transition-all hover:shadow-glow hover:border-accent-blue">
                    <span className="text-sm font-medium text-white whitespace-nowrap">
                      {node.label}
                    </span>
                  </div>
                  
                  {/* Tooltip */}
                  {hoveredNode === node.id && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="absolute top-full left-1/2 -translate-x-1/2 mt-2 px-3 py-2 bg-accent-blue text-white text-xs rounded-lg whitespace-nowrap z-20"
                    >
                      {node.description}
                      <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-accent-blue rotate-45" />
                    </motion.div>
                  )}
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Text content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="max-w-3xl"
          >
            <h1 className="font-heading font-bold text-3xl md:text-4xl lg:text-5xl text-dark-gray mb-3 leading-tight">
              Vi bygger og integrerer AI-systemer
            </h1>
            
            <div className="h-10 mb-4 overflow-hidden">
              <motion.p
                key={currentRole}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="text-lg md:text-xl text-medium-gray font-medium"
              >
                med presisjon i{' '}
                <span className="text-accent-blue font-semibold">{roles[currentRole]}</span>
              </motion.p>
            </div>

            <p className="text-base text-medium-gray mb-6 max-w-xl mx-auto leading-relaxed">
              Vi designer og implementerer nevrale nettverk med høy presisjon, 
              og skaper skreddersydde AI-integrasjoner som transformerer virksomheter.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <motion.a
                href="#prosjekter"
                className="px-5 py-2.5 bg-gradient-to-r from-dark-gray to-near-black text-white rounded-xl font-medium flex items-center gap-2 shadow-lg hover:shadow-glow transition-all"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Briefcase size={18} />
                Se Mine Prosjekter
              </motion.a>
              
              <motion.a
                href="#kontakt"
                className="px-5 py-2.5 bg-accent-blue text-white rounded-xl font-medium flex items-center gap-2 shadow-lg hover:bg-accent-blue/90 transition-all"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Mail size={18} />
                Kontakt Meg
              </motion.a>
              
              <motion.a
                href="#"
                className="px-5 py-2.5 border-2 border-dark-gray/20 text-dark-gray rounded-xl font-medium flex items-center gap-2 hover:border-accent-blue hover:text-accent-blue transition-all"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Download size={18} />
                Last Ned CV
              </motion.a>
            </div>
          </motion.div>

          {/* Scroll indicator - minimal */}
          <motion.a
            href="#om-meg"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5 }}
            className="absolute bottom-6 left-1/2 -translate-x-1/2 text-medium-gray/50 hover:text-accent-blue transition-colors"
          >
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <ChevronDown size={20} />
            </motion.div>
          </motion.a>
        </div>
      </div>
    </section>
  )
}

export default Hero
