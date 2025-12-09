import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

const skills = [
  { name: 'UX Design', level: 95, category: 'design' },
  { name: 'UI Design', level: 90, category: 'design' },
  { name: 'Figma', level: 92, category: 'design' },
  { name: 'Deep Learning', level: 88, category: 'ai' },
  { name: 'TensorFlow', level: 85, category: 'ai' },
  { name: 'PyTorch', level: 82, category: 'ai' },
  { name: 'React/Next.js', level: 90, category: 'dev' },
  { name: 'Python', level: 88, category: 'dev' },
  { name: 'TypeScript', level: 85, category: 'dev' },
  { name: 'Node.js', level: 80, category: 'dev' },
]

const categories = [
  { id: 'all', name: 'Alle' },
  { id: 'design', name: 'Design' },
  { id: 'ai', name: 'AI/ML' },
  { id: 'dev', name: 'Utvikling' },
]

function Skills() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  return (
    <section id="ferdigheter" className="section">
      <div className="container-custom">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="text-accent-blue font-mono text-sm uppercase tracking-wider">
            Ferdigheter
          </span>
          <h2 className="font-heading font-bold text-3xl md:text-4xl text-dark-gray mt-2">
            Teknisk Ekspertise
          </h2>
          <p className="text-medium-gray mt-4 max-w-2xl mx-auto">
            Mine ferdigheter spenner fra brukersentrert design til avansert maskinlæring,
            med fokus på å skape helhetlige løsninger.
          </p>
        </motion.div>

        {/* Skills visualization */}
        <div className="max-w-4xl mx-auto">
          {/* Neural network training style header */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.3 }}
            className="flex items-center gap-4 mb-8 p-4 bg-dark-gray rounded-xl"
          >
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-green-400 animate-pulse" />
              <span className="text-white font-mono text-sm">Trening aktiv</span>
            </div>
            <div className="flex-1 h-px bg-medium-gray/30" />
            <span className="text-medium-gray font-mono text-sm">
              Epoch: ∞ | Accuracy: Optimizing...
            </span>
          </motion.div>

          {/* Skills bars */}
          <div className="space-y-6">
            {skills.map((skill, index) => (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, x: -30 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.1 * index, duration: 0.5 }}
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs text-medium-gray w-8">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span className="font-medium text-dark-gray">{skill.name}</span>
                    <span className={`text-xs px-2 py-0.5 rounded-full ${
                      skill.category === 'design' ? 'bg-purple-100 text-purple-600' :
                      skill.category === 'ai' ? 'bg-blue-100 text-blue-600' :
                      'bg-green-100 text-green-600'
                    }`}>
                      {skill.category === 'design' ? 'Design' :
                       skill.category === 'ai' ? 'AI/ML' : 'Dev'}
                    </span>
                  </div>
                  <span className="font-mono text-accent-blue font-semibold">
                    {skill.level}%
                  </span>
                </div>
                
                {/* Progress bar */}
                <div className="relative h-3 bg-light-gray rounded-full overflow-hidden">
                  <motion.div
                    className="absolute inset-y-0 left-0 rounded-full"
                    style={{
                      background: 'linear-gradient(90deg, #9CA3AF 0%, #60A5FA 50%, #9CA3AF 100%)',
                      backgroundSize: '200% 100%',
                    }}
                    initial={{ width: 0 }}
                    animate={inView ? { 
                      width: `${skill.level}%`,
                      backgroundPosition: ['0% 0%', '100% 0%', '0% 0%']
                    } : {}}
                    transition={{ 
                      width: { delay: 0.2 + index * 0.1, duration: 1.5, ease: [0.4, 0, 0.2, 1] },
                      backgroundPosition: { duration: 3, repeat: Infinity, ease: 'linear' }
                    }}
                  />
                  
                  {/* Animated particles on the bar */}
                  <motion.div
                    className="absolute inset-y-0 w-2 bg-white/50 rounded-full blur-sm"
                    initial={{ left: 0 }}
                    animate={inView ? { left: `${skill.level - 2}%` } : {}}
                    transition={{ delay: 0.2 + index * 0.1, duration: 1.5, ease: [0.4, 0, 0.2, 1] }}
                  />
                </div>
              </motion.div>
            ))}
          </div>

          {/* Training metrics */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 1.5 }}
            className="mt-12 grid grid-cols-3 gap-4"
          >
            {[
              { label: 'Prosjekter', value: '50+' },
              { label: 'År Erfaring', value: '5+' },
              { label: 'Teknologier', value: '20+' },
            ].map((stat) => (
              <div
                key={stat.label}
                className="text-center p-6 bg-card-gradient rounded-xl border border-light-gray"
              >
                <div className="font-heading font-bold text-3xl text-dark-gray">
                  {stat.value}
                </div>
                <div className="text-medium-gray text-sm mt-1">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default Skills
