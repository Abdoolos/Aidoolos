import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'

const navLinks = [
  { name: 'Hjem', href: '#hjem' },
  { name: 'Om Meg', href: '#om-meg' },
  { name: 'Ferdigheter', href: '#ferdigheter' },
  { name: 'Prosjekter', href: '#prosjekter' },
  { name: 'AI Demo', href: '#ai-demo' },
  { name: 'Kontakt', href: '#kontakt' },
]

function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled ? 'glass shadow-lg' : 'bg-transparent'
      }`}
    >
      <div className="container-custom">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <a href="#hjem" className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl bg-dark-gray flex items-center justify-center">
              <svg className="w-6 h-6" viewBox="0 0 100 100">
                <circle cx="50" cy="50" r="8" fill="#60A5FA"/>
                <circle cx="25" cy="30" r="4" fill="#9CA3AF"/>
                <circle cx="75" cy="30" r="4" fill="#9CA3AF"/>
                <line x1="50" y1="50" x2="25" y2="30" stroke="#60A5FA" strokeWidth="2"/>
                <line x1="50" y1="50" x2="75" y2="30" stroke="#60A5FA" strokeWidth="2"/>
              </svg>
            </div>
            <span className="font-heading font-bold text-dark-gray text-lg hidden sm:block">
              Ai<span className="text-accent-blue">doolos</span>
            </span>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="link-animated text-dark-gray font-medium hover:text-accent-blue transition-colors"
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* CTA Button */}
          <div className="hidden md:block">
            <a href="#kontakt" className="btn-primary">
              Kontakt Meg
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 text-dark-gray"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden glass border-t border-light-gray"
          >
            <div className="container-custom py-4 flex flex-col gap-4">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-dark-gray font-medium py-2 hover:text-accent-blue transition-colors"
                >
                  {link.name}
                </a>
              ))}
              <a
                href="#kontakt"
                onClick={() => setIsMobileMenuOpen(false)}
                className="btn-primary text-center mt-2"
              >
                Kontakt Meg
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  )
}

export default Navbar
