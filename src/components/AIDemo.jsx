import { useState } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Sparkles, RefreshCw, Copy, Check } from 'lucide-react'

// Simple text analyzer demo
function AIDemo() {
  const [inputText, setInputText] = useState('')
  const [analysis, setAnalysis] = useState(null)
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [copied, setCopied] = useState(false)
  
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const analyzeText = () => {
    if (!inputText.trim()) return
    
    setIsAnalyzing(true)
    
    // Simulate AI analysis
    setTimeout(() => {
      const words = inputText.trim().split(/\s+/)
      const sentences = inputText.split(/[.!?]+/).filter(s => s.trim())
      const characters = inputText.length
      const avgWordLength = words.reduce((acc, w) => acc + w.length, 0) / words.length
      
      // Simple sentiment analysis simulation
      const positiveWords = ['god', 'flott', 'fantastisk', 'bra', 'utmerket', 'glad', 'lykkelig', 'kjærlighet']
      const negativeWords = ['dårlig', 'trist', 'sint', 'lei', 'feil', 'problem', 'vanskelig']
      
      const lowerText = inputText.toLowerCase()
      const positiveCount = positiveWords.filter(w => lowerText.includes(w)).length
      const negativeCount = negativeWords.filter(w => lowerText.includes(w)).length
      
      let sentiment = 'Nøytral'
      let sentimentScore = 50
      if (positiveCount > negativeCount) {
        sentiment = 'Positiv'
        sentimentScore = 70 + Math.min(positiveCount * 10, 30)
      } else if (negativeCount > positiveCount) {
        sentiment = 'Negativ'
        sentimentScore = 30 - Math.min(negativeCount * 10, 20)
      }

      // Reading level estimation
      let readingLevel = 'Enkel'
      if (avgWordLength > 6) readingLevel = 'Avansert'
      else if (avgWordLength > 4.5) readingLevel = 'Middels'

      setAnalysis({
        wordCount: words.length,
        sentenceCount: sentences.length,
        characterCount: characters,
        avgWordLength: avgWordLength.toFixed(1),
        sentiment,
        sentimentScore,
        readingLevel,
        readingTime: Math.ceil(words.length / 200), // ~200 words per minute
      })
      
      setIsAnalyzing(false)
    }, 1500)
  }

  const copyResults = () => {
    if (!analysis) return
    const text = `Tekstanalyse:
- Ord: ${analysis.wordCount}
- Setninger: ${analysis.sentenceCount}
- Tegn: ${analysis.characterCount}
- Gjennomsnittlig ordlengde: ${analysis.avgWordLength}
- Sentiment: ${analysis.sentiment} (${analysis.sentimentScore}%)
- Lesenivå: ${analysis.readingLevel}
- Lesetid: ~${analysis.readingTime} min`
    
    navigator.clipboard.writeText(text)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const reset = () => {
    setInputText('')
    setAnalysis(null)
  }

  return (
    <section id="ai-demo" className="section">
      <div className="container-custom">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="text-accent-blue font-mono text-sm uppercase tracking-wider">
            Interaktiv Demo
          </span>
          <h2 className="font-heading font-bold text-3xl md:text-4xl text-dark-gray mt-2">
            AI Tekstanalysator
          </h2>
          <p className="text-medium-gray mt-4 max-w-2xl mx-auto">
            Prøv denne enkle AI-drevne tekstanalysatoren. Skriv inn tekst på norsk 
            og få innsikt om sentiment, lesbarhet og mer.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.3 }}
          className="max-w-4xl mx-auto"
        >
          <div className="bg-card-gradient rounded-2xl border border-light-gray shadow-card overflow-hidden">
            {/* Header */}
            <div className="flex items-center gap-3 px-6 py-4 border-b border-light-gray bg-dark-gray">
              <div className="flex gap-2">
                <div className="w-3 h-3 rounded-full bg-red-400" />
                <div className="w-3 h-3 rounded-full bg-yellow-400" />
                <div className="w-3 h-3 rounded-full bg-green-400" />
              </div>
              <span className="text-white font-mono text-sm">tekstanalysator.ai</span>
            </div>

            <div className="p-6 md:p-8">
              <div className="grid md:grid-cols-2 gap-6">
                {/* Input */}
                <div>
                  <label className="block text-dark-gray font-medium mb-2">
                    Skriv inn tekst
                  </label>
                  <textarea
                    value={inputText}
                    onChange={(e) => setInputText(e.target.value)}
                    placeholder="Skriv eller lim inn tekst her for analyse..."
                    className="w-full h-48 p-4 bg-white border-2 border-light-gray rounded-xl resize-none focus:outline-none focus:border-accent-blue transition-colors"
                  />
                  
                  <div className="flex gap-3 mt-4">
                    <button
                      onClick={analyzeText}
                      disabled={!inputText.trim() || isAnalyzing}
                      className="btn-primary flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {isAnalyzing ? (
                        <>
                          <RefreshCw size={18} className="animate-spin" />
                          Analyserer...
                        </>
                      ) : (
                        <>
                          <Sparkles size={18} />
                          Analyser
                        </>
                      )}
                    </button>
                    
                    <button
                      onClick={reset}
                      className="px-4 py-2 text-medium-gray hover:text-dark-gray transition-colors"
                    >
                      Nullstill
                    </button>
                  </div>
                </div>

                {/* Results */}
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label className="text-dark-gray font-medium">Resultater</label>
                    {analysis && (
                      <button
                        onClick={copyResults}
                        className="text-medium-gray hover:text-accent-blue transition-colors flex items-center gap-1 text-sm"
                      >
                        {copied ? <Check size={16} /> : <Copy size={16} />}
                        {copied ? 'Kopiert!' : 'Kopier'}
                      </button>
                    )}
                  </div>
                  
                  <div className="h-48 p-4 bg-light-gray/30 rounded-xl border border-light-gray overflow-y-auto">
                    {!analysis && !isAnalyzing && (
                      <div className="h-full flex items-center justify-center text-medium-gray text-sm">
                        Resultatene vises her etter analyse
                      </div>
                    )}
                    
                    {isAnalyzing && (
                      <div className="h-full flex flex-col items-center justify-center gap-3">
                        <div className="relative w-12 h-12">
                          <div className="absolute inset-0 border-4 border-light-gray rounded-full" />
                          <div className="absolute inset-0 border-4 border-accent-blue rounded-full border-t-transparent animate-spin" />
                        </div>
                        <span className="text-medium-gray text-sm">Analyserer tekst...</span>
                      </div>
                    )}
                    
                    {analysis && !isAnalyzing && (
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="space-y-3"
                      >
                        {/* Sentiment bar */}
                        <div>
                          <div className="flex justify-between text-sm mb-1">
                            <span className="text-dark-gray font-medium">Sentiment</span>
                            <span className={`font-mono ${
                              analysis.sentiment === 'Positiv' ? 'text-green-500' :
                              analysis.sentiment === 'Negativ' ? 'text-red-500' :
                              'text-medium-gray'
                            }`}>
                              {analysis.sentiment}
                            </span>
                          </div>
                          <div className="h-2 bg-light-gray rounded-full overflow-hidden">
                            <motion.div
                              initial={{ width: 0 }}
                              animate={{ width: `${analysis.sentimentScore}%` }}
                              transition={{ duration: 0.8 }}
                              className={`h-full rounded-full ${
                                analysis.sentiment === 'Positiv' ? 'bg-green-400' :
                                analysis.sentiment === 'Negativ' ? 'bg-red-400' :
                                'bg-accent-blue'
                              }`}
                            />
                          </div>
                        </div>

                        {/* Stats grid */}
                        <div className="grid grid-cols-2 gap-2 mt-4">
                          {[
                            { label: 'Ord', value: analysis.wordCount },
                            { label: 'Setninger', value: analysis.sentenceCount },
                            { label: 'Tegn', value: analysis.characterCount },
                            { label: 'Snitt ordlengde', value: analysis.avgWordLength },
                            { label: 'Lesenivå', value: analysis.readingLevel },
                            { label: 'Lesetid', value: `~${analysis.readingTime} min` },
                          ].map((stat) => (
                            <div
                              key={stat.label}
                              className="p-2 bg-white rounded-lg border border-light-gray"
                            >
                              <div className="text-xs text-medium-gray">{stat.label}</div>
                              <div className="font-mono font-semibold text-dark-gray">
                                {stat.value}
                              </div>
                            </div>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Info note */}
          <p className="text-center text-medium-gray text-sm mt-6">
            Dette er en forenklet demo. Faktiske AI-modeller gir mer nøyaktige resultater.
          </p>
        </motion.div>
      </div>
    </section>
  )
}

export default AIDemo
