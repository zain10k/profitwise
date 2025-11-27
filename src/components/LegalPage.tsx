import { motion } from 'framer-motion'

export default function LegalPage({ title, content }: { title: string, content: React.ReactNode }) {
  return (
    <div className="min-h-screen py-24 px-6 bg-pw-bg-dark">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12 pb-8 border-b border-white/10"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">{title}</h1>
          <p className="text-pw-text-muted">Last Updated: November 28, 2025</p>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="prose prose-invert prose-gold max-w-none text-pw-text-muted"
        >
          {content}
        </motion.div>
      </div>
    </div>
  )
}

