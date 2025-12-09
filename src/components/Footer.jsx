import { motion } from 'framer-motion'
import { Heart, ArrowUp } from 'lucide-react'

const footerLinks = [
  {
    title: 'Navigasjon',
    links: [
      { name: 'Hjem', href: '#hjem' },
      { name: 'Om Meg', href: '#om-meg' },
      { name: 'Ferdigheter', href: '#ferdigheter' },
      { name: 'Prosjekter', href: '#prosjekter' },
    ],
  },
  {
    title: 'Ressurser',
    links: [
      { name: 'AI Demo', href: '#ai-demo' },
      { name: 'Kontakt', href: '#kontakt' },
      { name: 'CV', href: '#' },
      { name: 'Blog', href: '#' },
    ],
  },
  {
    title: 'Sosiale Medier',
    links: [
      { name: 'LinkedIn', href: '#' },
      { name: 'GitHub', href: '#' },
      { name: 'Twitter', href: '#' },
      { name: 'Dribbble', href: '#' },
    ],
  },
]

function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="bg-dark-gray text-white">
      <div className="container-custom py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <a href="#hjem" className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center">
                <svg className="w-6 h-6" viewBox="0 0 100 100">
                  <circle cx="50" cy="50" r="8" fill="#60A5FA"/>
                  <circle cx="25" cy="30" r="4" fill="#9CA3AF"/>
                  <circle cx="75" cy="30" r="4" fill="#9CA3AF"/>
                  <line x1="50" y1="50" x2="25" y2="30" stroke="#60A5FA" strokeWidth="2"/>
                  <line x1="50" y1="50" x2="75" y2="30" stroke="#60A5FA" strokeWidth="2"/>
                </svg>
              </div>
              <span className="font-heading font-bold text-lg">
                Neural<span className="text-accent-blue">Portfolio</span>
              </span>
            </a>
            <p className="text-medium-gray leading-relaxed max-w-sm">
              Jeg bygger intelligente løsninger som kombinerer UX-design og AI. 
              La oss skape noe fantastisk sammen.
            </p>
            
            {/* Newsletter */}
            <div className="mt-6">
              <p className="text-sm text-medium-gray mb-3">
                Abonner på nyhetsbrevet mitt
              </p>
              <form className="flex gap-2">
                <input
                  type="email"
                  placeholder="din@epost.no"
                  className="flex-1 px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder:text-medium-gray focus:outline-none focus:border-accent-blue"
                />
                <button
                  type="submit"
                  className="px-4 py-2 bg-accent-blue text-white rounded-lg hover:bg-accent-blue/80 transition-colors"
                >
                  Abonner
                </button>
              </form>
            </div>
          </div>

          {/* Links */}
          {footerLinks.map((section) => (
            <div key={section.title}>
              <h3 className="font-heading font-semibold mb-4">{section.title}</h3>
              <ul className="space-y-3">
                {section.links.map((link) => (
                  <li key={link.name}>
                    <a
                      href={link.href}
                      className="text-medium-gray hover:text-accent-blue transition-colors"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="mt-16 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-medium-gray text-sm flex items-center gap-1">
            © {new Date().getFullYear()} NeuralPortfolio. Laget med{' '}
            <Heart size={14} className="text-red-400 fill-red-400" /> i Norge
          </p>
          
          <div className="flex items-center gap-6">
            <a href="#" className="text-medium-gray hover:text-white text-sm transition-colors">
              Personvern
            </a>
            <a href="#" className="text-medium-gray hover:text-white text-sm transition-colors">
              Vilkår
            </a>
            
            {/* Scroll to top */}
            <motion.button
              onClick={scrollToTop}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-accent-blue transition-colors"
              aria-label="Scroll til toppen"
            >
              <ArrowUp size={20} />
            </motion.button>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
