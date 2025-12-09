import React from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

const showcaseImages = [
  {
    id: 'pr1',
    label: 'Før – Generelle kampanjer',
    description: 'Tilfeldige kampanjer uten målretting',
    image: '/pr1.png',
  },
  {
    id: 'pr2',
    label: 'Før – Svak Funnel',
    description: 'Høy kundefrafall og lav konvertering',
    image: '/pr2.png',
  },
  {
    id: 'pr3',
    label: 'Etter – Smart AI Agent',
    description: 'Intelligent segmentering og optimalisering',
    image: '/pr3.png',
  },
  {
    id: 'pr4',
    label: 'Etter – Sterke resultater',
    description: 'Høy ROAS og lav CPA',
    image: '/pr4.png',
  },
]

// Simple Two Lines Animation - one between top images, one between bottom images
function NeuralPathAnimation({ isVisible }) {
  return (
    <div className="absolute inset-0 pointer-events-none z-10" style={{ opacity: isVisible ? 1 : 0, transition: 'opacity 0.5s' }}>
      {/* Line between pr1 and pr2 (top row) */}
      <div 
        className="absolute left-1/2 -translate-x-1/2"
        style={{ 
          top: 'calc(18.75% - 1px)', // Middle of top row (aspect 4:3 means height is 75% of half width)
          width: '48px',
          height: '2px',
        }}
      >
        {/* Glowing line background */}
        <div className="absolute inset-0 bg-accent-blue/20 blur-sm rounded-full" />
        {/* Main line */}
        <div className="absolute inset-0 bg-gradient-to-r from-accent-blue/40 via-accent-blue to-accent-blue/40 rounded-full" />
        {/* Animated pulse */}
        <div 
          className="absolute top-1/2 -translate-y-1/2 w-3 h-3 bg-accent-blue rounded-full shadow-lg animate-pulse-horizontal-1"
          style={{ 
            boxShadow: '0 0 10px rgba(96, 165, 250, 0.8), 0 0 20px rgba(96, 165, 250, 0.4)',
          }}
        />
      </div>

      {/* Line between pr3 and pr4 (bottom row) */}
      <div 
        className="absolute left-1/2 -translate-x-1/2"
        style={{ 
          bottom: 'calc(18.75% - 1px)', // Middle of bottom row
          width: '48px',
          height: '2px',
        }}
      >
        {/* Glowing line background */}
        <div className="absolute inset-0 bg-accent-blue/20 blur-sm rounded-full" />
        {/* Main line */}
        <div className="absolute inset-0 bg-gradient-to-r from-accent-blue/40 via-accent-blue to-accent-blue/40 rounded-full" />
        {/* Animated pulse */}
        <div 
          className="absolute top-1/2 -translate-y-1/2 w-3 h-3 bg-accent-blue rounded-full shadow-lg animate-pulse-horizontal-2"
          style={{ 
            boxShadow: '0 0 10px rgba(96, 165, 250, 0.8), 0 0 20px rgba(96, 165, 250, 0.4)',
          }}
        />
      </div>
    </div>
  )
}

function AIMarketingShowcase() {
  const [ref, inView] = useInView({
    threshold: 0.2,
    triggerOnce: false,
  })

  return (
    <section className="py-20 bg-pure-white relative overflow-hidden">
      <div className="container-custom">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="text-accent-blue font-mono text-sm uppercase tracking-wider">
            Case Study
          </span>
          <h2 className="font-heading font-bold text-3xl md:text-4xl text-dark-gray mt-2">
            AI-Markedsføringsagent
          </h2>
          <p className="text-medium-gray mt-4 max-w-2xl mx-auto">
            Se hvordan AI-agenten transformerer markedsføringsprosessen fra generelle kampanjer 
            til en selvoptimaliserende maskin.
          </p>
        </motion.div>

        {/* 2x2 Grid with Neural Path Animation */}
        <div className="relative max-w-4xl mx-auto">
          
          {/* Neural Path Animation - lines between images */}
          <NeuralPathAnimation isVisible={inView} />

          {/* Image Grid - fixed with larger gaps */}
          <div className="grid grid-cols-2 gap-8 md:gap-12" style={{ rowGap: '4rem' }}>
            {showcaseImages.map((image, index) => (
              <div
                key={image.id}
                className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-lg"
              >
                {/* Project image */}
                <img 
                  src={image.image} 
                  alt={image.label}
                  className="absolute inset-0 w-full h-full object-cover"
                />

                {/* Label overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-dark-gray/80 via-transparent to-transparent">
                  <div className="absolute bottom-0 left-0 right-0 p-4">
                    <span className={`text-xs font-mono uppercase tracking-wider
                      ${index < 2 ? 'text-red-300' : 'text-green-300'}
                    `}>
                      {index < 2 ? 'Før' : 'Etter'}
                    </span>
                    <h4 className="text-white font-semibold mt-1">
                      {image.label}
                    </h4>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Explanatory Text Section - Always visible */}
        <div className="max-w-3xl mx-auto mt-16 text-center">
          <h3 className="font-heading font-semibold text-xl text-dark-gray mb-6">
            AI-Markedsføringsagent – Før og Etter
          </h3>
          
          <div className="grid md:grid-cols-2 gap-8 text-left">
            {/* Before */}
            <div className="bg-gray-50 rounded-xl p-6 border border-gray-200">
              <div className="flex items-center gap-2 mb-4">
                <span className="w-3 h-3 rounded-full bg-red-400"></span>
                <span className="font-mono text-sm text-red-500 uppercase">Før</span>
              </div>
              <p className="text-medium-gray leading-relaxed">
                Vi kjørte generelle kampanjer med høye kostnader og lite innsikt i hvilke 
                brukere som faktisk konverterte. Markedsføringsbudsjettet ble spredt tynt 
                over brede målgrupper, og funnel hadde betydelig frafall i hvert steg.
              </p>
              <div className="flex flex-wrap gap-2 mt-4">
                <span className="px-3 py-1 bg-red-100 text-red-600 text-xs rounded-full">
                  Høy CPA
                </span>
                <span className="px-3 py-1 bg-red-100 text-red-600 text-xs rounded-full">
                  Lav konvertering
                </span>
                <span className="px-3 py-1 bg-red-100 text-red-600 text-xs rounded-full">
                  Ingen innsikt
                </span>
              </div>
            </div>

            {/* After */}
            <div className="bg-gradient-to-br from-blue-50 to-gray-50 rounded-xl p-6 border border-accent-blue/20">
              <div className="flex items-center gap-2 mb-4">
                <span className="w-3 h-3 rounded-full bg-green-400"></span>
                <span className="font-mono text-sm text-green-600 uppercase">Etter</span>
              </div>
              <p className="text-medium-gray leading-relaxed">
                Etter at AI-agenten ble trent på historiske data og brukeratferd, kunne vi 
                målrette kampanjer mot de mest verdifulle segmentene og optimalisere hele 
                markedsføringsreisen automatisk.
              </p>
              <div className="flex flex-wrap gap-2 mt-4">
                <span className="px-3 py-1 bg-green-100 text-green-600 text-xs rounded-full font-semibold">
                  +200% konvertering
                </span>
                <span className="px-3 py-1 bg-green-100 text-green-600 text-xs rounded-full font-semibold">
                  -40% CPA
                </span>
                <span className="px-3 py-1 bg-green-100 text-green-600 text-xs rounded-full font-semibold">
                  4.2x ROAS
                </span>
              </div>
            </div>
          </div>

          {/* One-liner summary */}
          <p className="mt-8 text-lg text-dark-gray font-medium italic border-l-4 border-accent-blue pl-4 text-left">
            "Fra generelle kampanjer til en selvoptimaliserende AI-drevet markedsføringsmaskin."
          </p>
        </div>
      </div>
    </section>
  )
}

export default AIMarketingShowcase
