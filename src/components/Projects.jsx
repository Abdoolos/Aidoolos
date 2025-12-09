import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { ExternalLink, Github, ArrowRight } from 'lucide-react'

const projects = [
  {
    id: 1,
    title: 'AI Bildegenerator',
    description: 'En webapplikasjon som bruker deep learning for å generere unike bilder basert på tekstbeskrivelser.',
    image: '/projects/ai-generator.jpg',
    tags: ['React', 'Python', 'TensorFlow', 'FastAPI'],
    category: 'ai',
    link: '#',
    github: '#',
  },
  {
    id: 2,
    title: 'UX Dashboard',
    description: 'Et omfattende dashboard for å analysere brukeratferd og optimalisere brukeropplevelsen.',
    image: '/projects/ux-dashboard.jpg',
    tags: ['Next.js', 'TypeScript', 'D3.js', 'Tailwind'],
    category: 'design',
    link: '#',
    github: '#',
  },
  {
    id: 3,
    title: 'Chatbot Assistent',
    description: 'En intelligent chatbot bygget med NLP for kundeservice og automatisering.',
    image: '/projects/chatbot.jpg',
    tags: ['Python', 'PyTorch', 'NLP', 'React'],
    category: 'ai',
    link: '#',
    github: '#',
  },
  {
    id: 4,
    title: 'E-handel Plattform',
    description: 'Fullstack e-handelsløsning med personaliserte anbefalinger drevet av ML.',
    image: '/projects/ecommerce.jpg',
    tags: ['Next.js', 'Node.js', 'PostgreSQL', 'ML'],
    category: 'dev',
    link: '#',
    github: '#',
  },
  {
    id: 5,
    title: 'Designsystem',
    description: 'Et skalerbart designsystem med komponenter, tokens og dokumentasjon.',
    image: '/projects/design-system.jpg',
    tags: ['Figma', 'React', 'Storybook', 'CSS'],
    category: 'design',
    link: '#',
    github: '#',
  },
  {
    id: 6,
    title: 'Prediktiv Analyse',
    description: 'ML-modell for å forutsi kundeadferd og optimalisere markedsføring.',
    image: '/projects/predictive.jpg',
    tags: ['Python', 'Scikit-learn', 'Pandas', 'Flask'],
    category: 'ai',
    link: '#',
    github: '#',
  },
]

const filters = [
  { id: 'all', name: 'Alle' },
  { id: 'ai', name: 'AI/ML' },
  { id: 'design', name: 'Design' },
  { id: 'dev', name: 'Utvikling' },
]

function Projects() {
  const [activeFilter, setActiveFilter] = useState('all')
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const filteredProjects = activeFilter === 'all'
    ? projects
    : projects.filter((p) => p.category === activeFilter)

  return (
    <section id="prosjekter" className="section bg-light-gray/30">
      <div className="container-custom">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="text-accent-blue font-mono text-sm uppercase tracking-wider">
            Prosjekter
          </span>
          <h2 className="font-heading font-bold text-3xl md:text-4xl text-dark-gray mt-2">
            Utvalgte Arbeider
          </h2>
          <p className="text-medium-gray mt-4 max-w-2xl mx-auto">
            Et utvalg av prosjekter som viser min ekspertise innen UX-design, 
            AI-utvikling og fullstack-løsninger.
          </p>
        </motion.div>

        {/* Filter buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2 }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {filters.map((filter) => (
            <button
              key={filter.id}
              onClick={() => setActiveFilter(filter.id)}
              className={`px-5 py-2 rounded-full font-medium transition-all ${
                activeFilter === filter.id
                  ? 'bg-dark-gray text-white'
                  : 'bg-white text-dark-gray border border-light-gray hover:border-accent-blue'
              }`}
            >
              {filter.name}
            </button>
          ))}
        </motion.div>

        {/* Projects grid */}
        <motion.div layout className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="project-card group bg-card-gradient rounded-2xl overflow-hidden border border-light-gray"
              >
                {/* Image container */}
                <div className="relative aspect-[4/3] overflow-hidden bg-dark-gray">
                  {/* Placeholder with neural network pattern */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <svg className="w-full h-full opacity-30" viewBox="0 0 400 300">
                      {/* Neural network pattern */}
                      {[...Array(4)].map((_, row) =>
                        [...Array(5)].map((_, col) => (
                          <g key={`${row}-${col}`}>
                            <circle
                              cx={50 + col * 80}
                              cy={50 + row * 70}
                              r="6"
                              fill="#60A5FA"
                            />
                            {col < 4 && (
                              <line
                                x1={50 + col * 80}
                                y1={50 + row * 70}
                                x2={50 + (col + 1) * 80}
                                y2={50 + row * 70}
                                stroke="#9CA3AF"
                                strokeWidth="1"
                              />
                            )}
                            {row < 3 && (
                              <line
                                x1={50 + col * 80}
                                y1={50 + row * 70}
                                x2={50 + col * 80}
                                y2={50 + (row + 1) * 70}
                                stroke="#9CA3AF"
                                strokeWidth="1"
                              />
                            )}
                          </g>
                        ))
                      )}
                    </svg>
                  </div>
                  
                  {/* Overlay on hover */}
                  <div className="absolute inset-0 bg-dark-gray/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4">
                    <a
                      href={project.link}
                      className="w-12 h-12 rounded-full bg-white flex items-center justify-center text-dark-gray hover:bg-accent-blue hover:text-white transition-colors"
                      aria-label="Se prosjekt"
                    >
                      <ExternalLink size={20} />
                    </a>
                    <a
                      href={project.github}
                      className="w-12 h-12 rounded-full bg-white flex items-center justify-center text-dark-gray hover:bg-accent-blue hover:text-white transition-colors"
                      aria-label="Se kode"
                    >
                      <Github size={20} />
                    </a>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="font-heading font-semibold text-xl text-dark-gray group-hover:text-accent-blue transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-medium-gray text-sm mt-2 line-clamp-2">
                    {project.description}
                  </p>
                  
                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mt-4">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 bg-light-gray/50 text-medium-gray text-xs rounded-full font-mono"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Link */}
                  <a
                    href={project.link}
                    className="inline-flex items-center gap-2 mt-4 text-accent-blue font-medium text-sm group/link"
                  >
                    Se Prosjekt
                    <ArrowRight size={16} className="group-hover/link:translate-x-1 transition-transform" />
                  </a>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* View all button */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.8 }}
          className="text-center mt-12"
        >
          <a href="#" className="btn-secondary inline-flex items-center gap-2">
            Se Alle Prosjekter
            <ArrowRight size={20} />
          </a>
        </motion.div>
      </div>
    </section>
  )
}

export default Projects
