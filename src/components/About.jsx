import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { User, Code, Brain, Lightbulb } from 'lucide-react'

const highlights = [
  {
    icon: User,
    title: 'Brukersentrert',
    description: 'Fokus på brukeropplevelse i alle prosjekter',
  },
  {
    icon: Brain,
    title: 'AI-drevet',
    description: 'Integrerer maskinlæring i praktiske løsninger',
  },
  {
    icon: Code,
    title: 'Full-stack',
    description: 'Fra frontend til backend og ML-modeller',
  },
  {
    icon: Lightbulb,
    title: 'Innovativ',
    description: 'Alltid på jakt etter nye teknologier',
  },
]

function About() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.2,
  })

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: [0.4, 0, 0.2, 1] },
    },
  }

  return (
    <section id="om-meg" className="section bg-light-gray/30">
      <div className="container-custom">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center"
        >
          {/* Left side - Image/Visual */}
          <motion.div variants={itemVariants} className="relative">
            <div className="relative aspect-square max-w-md mx-auto">
              {/* Background decoration */}
              <div className="absolute inset-4 bg-accent-blue/10 rounded-3xl transform rotate-6" />
              <div className="absolute inset-4 bg-dark-gray/5 rounded-3xl transform -rotate-3" />
              
              {/* Main image container */}
              <div className="relative bg-card-gradient rounded-3xl shadow-card overflow-hidden h-full">
                <img 
                  src="/me2.png" 
                  alt="Profilbilde"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </motion.div>

          {/* Right side - Content */}
          <motion.div variants={itemVariants}>
            <span className="text-accent-blue font-mono text-sm uppercase tracking-wider">
              Om Meg
            </span>
            <h2 className="font-heading font-bold text-3xl md:text-4xl text-dark-gray mt-2 mb-6">
              Kombinerer kreativitet med teknologi
            </h2>
            
            <div className="space-y-4 text-medium-gray leading-relaxed">
              <p>
                Med erfaring i UX-design, dyp læring, og AI-verktøy utvikling, 
                brenner jeg for å skape løsninger som gjør en forskjell. Min bakgrunn 
                kombinerer teknisk ekspertise med en dyp forståelse for brukeropplevelse.
              </p>
              <p>
                Jeg tror på at de beste løsningene oppstår når vi kombinerer 
                menneskesentrert design med kraften i kunstig intelligens. Hver 
                prosjekt er en mulighet til å utforske nye måter å løse problemer på.
              </p>
              <p>
                Når jeg ikke koder, utforsker jeg nye AI-modeller, eksperimenterer 
                med generativ kunst, eller bidrar til open source-prosjekter.
              </p>
            </div>

            {/* Highlight cards */}
            <div className="grid grid-cols-2 gap-4 mt-8">
              {highlights.map((item, index) => (
                <motion.div
                  key={item.title}
                  variants={itemVariants}
                  className="p-4 bg-white rounded-xl shadow-sm border border-light-gray hover:shadow-card hover:border-accent-blue/30 transition-all group"
                >
                  <item.icon 
                    className="w-8 h-8 text-accent-blue mb-2 group-hover:scale-110 transition-transform" 
                  />
                  <h3 className="font-heading font-semibold text-dark-gray">
                    {item.title}
                  </h3>
                  <p className="text-sm text-medium-gray mt-1">
                    {item.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default About
