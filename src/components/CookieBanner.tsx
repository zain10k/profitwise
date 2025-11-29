import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import AnimatedButton from './AnimatedButton'

export default function CookieBanner() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    // Check if user has already made a choice
    const consent = localStorage.getItem('pw-cookie-consent')
    if (!consent) {
      // Show banner after a small delay
      const timer = setTimeout(() => setIsVisible(true), 1500)
      return () => clearTimeout(timer)
    }
  }, [])

  const handleAccept = () => {
    localStorage.setItem('pw-cookie-consent', 'accepted')
    setIsVisible(false)
  }

  const handleDecline = () => {
    localStorage.setItem('pw-cookie-consent', 'declined')
    setIsVisible(false)
  }

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          className="fixed bottom-6 left-6 right-6 md:left-auto md:right-6 md:max-w-md z-50"
        >
          <div className="bg-pw-bg-dark border border-pw-glass-border p-6 rounded-2xl shadow-2xl shadow-black/50 backdrop-blur-xl">
            <h4 className="text-white font-bold mb-2">We value your privacy</h4>
            <p className="text-sm text-pw-text-muted mb-6 leading-relaxed">
              We use cookies to enhance your browsing experience, serve personalized ads or content, and analyze our traffic. By clicking "Accept All", you consent to our use of cookies.
            </p>
            <div className="flex gap-3">
              <AnimatedButton 
                onClick={handleAccept}
                className="flex-1 py-2 text-xs"
              >
                Accept All
              </AnimatedButton>
              <button 
                onClick={handleDecline}
                className="flex-1 px-4 py-2 rounded-full border border-white/10 text-pw-text-muted text-xs font-bold uppercase tracking-wider hover:bg-white/5 transition-colors"
              >
                Decline
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}


