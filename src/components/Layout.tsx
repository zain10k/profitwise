import { Link, useLocation } from 'react-router-dom'
import { ReactNode } from 'react'
import { motion } from 'framer-motion'
import NavButton from './NavButton'
import SaturnBackground from './SaturnBackground'
import Footer from './Footer'

interface LayoutProps {
  children: ReactNode
}

const navLinks = [
  { path: '/', label: 'Home' },
  { path: '/about', label: 'About' },
  { path: '/services', label: 'Services' },
  { path: '/contact', label: 'Contact' },
]

export default function Layout({ children }: LayoutProps) {
  const location = useLocation()

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-pw-bg text-pw-text">
      <SaturnBackground />
      
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="fixed top-0 left-0 right-0 z-50 border-b border-white/5 backdrop-blur-xl shadow-[0_10px_50px_rgba(0,0,0,0.35)]"
        style={{ backgroundColor: 'var(--pw-glass)' }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16 sm:h-20">
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Link to="/" className="flex items-center text-xl sm:text-2xl font-bold tracking-[0.2em] sm:tracking-[0.3em] text-pw-primary">
                ProfitWise Consultancy
              </Link>
            </motion.div>
            
            <div className="hidden sm:flex items-center space-x-2 md:space-x-3">
              {navLinks.map((link) => (
                <NavButton
                  key={link.path}
                  to={link.path}
                  label={link.label}
                  isActive={location.pathname === link.path}
                />
              ))}
            </div>
            
            {/* Mobile Menu - Simple version */}
            <div className="flex sm:hidden items-center space-x-1">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`px-2 py-1 text-xs font-medium transition-colors ${
                    location.pathname === link.path
                      ? 'text-pw-primary'
                      : 'text-pw-subtle hover:text-pw-primary'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </motion.nav>
      
      <main className="relative z-10 pt-16 sm:pt-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          {children}
        </motion.div>
      </main>
      
      <Footer />
    </div>
  )
}
