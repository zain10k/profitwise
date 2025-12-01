import { motion } from 'framer-motion'
import AnimatedButton from '../components/AnimatedButton'

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center px-6 bg-pw-bg-dark">
      <div className="max-w-2xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-9xl font-extrabold text-pw-primary mb-8 opacity-20">404</h1>
          <h2 className="text-4xl font-bold text-white mb-6">Page Not Found</h2>
          <p className="text-xl text-pw-text-muted mb-10 leading-relaxed">
            The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <AnimatedButton onClick={() => window.location.href = '/'}>
              Return Home
            </AnimatedButton>
            <button 
              onClick={() => window.history.back()}
              className="px-8 py-4 rounded-full border border-white/10 hover:bg-white/5 text-white font-bold uppercase tracking-wider text-xs transition-colors"
            >
              Go Back
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

