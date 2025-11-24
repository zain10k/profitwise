import { Link, useLocation } from 'react-router-dom'
import { ReactNode, useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import NavButton from './NavButton'
import SaturnBackground from './SaturnBackground'
import Footer from './Footer'
import logoImage from '../assets/business card-01.jpg'

interface LayoutProps {
  children: ReactNode
}

const navLinks = [
  { path: '/', label: 'Home' },
  { path: '/services', label: 'Capabilities' },
  { path: '/about', label: 'About Us' },
  { path: '/contact', label: 'Contact' },
]

export default function Layout({ children }: LayoutProps) {
  const location = useLocation()
  const [isScrolled, setIsScrolled] = useState(false)

  // Update header background on scroll
  useEffect(() => {
    const updateScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', updateScroll)
    return () => window.removeEventListener('scroll', updateScroll)
  }, [])

  // Scroll to top on route change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [location.pathname])

  const handleNavClick = (path: string) => {
    if (location.pathname === path) {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  // Dynamic header styling based on scroll state
  const headerBackground = isScrolled ? 'rgba(10, 8, 6, 0.85)' : 'transparent'
  const headerBorder = isScrolled ? 'rgba(255, 255, 255, 0.08)' : 'transparent'
  const headerBackdrop = isScrolled ? 'blur(16px)' : 'blur(0px)'
  const headerHeight = isScrolled ? '4.5rem' : '6rem'

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-pw-bg text-pw-text selection:bg-pw-primary/30 selection:text-white">
      <SaturnBackground />
      
      <motion.nav
        initial={{ y: -100 }}
        animate={{ 
          y: 0,
          backgroundColor: headerBackground,
          borderBottomColor: headerBorder,
          backdropFilter: headerBackdrop,
          height: headerHeight
        }}
        transition={{ duration: 0.4, ease: 'easeInOut' }}
        className="fixed top-0 left-0 right-0 z-50 border-b border-transparent flex items-center"
      >
        <div className="max-w-7xl mx-auto px-6 w-full">
          <div className="flex justify-between items-center w-full">
            <motion.div
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Link 
                to="/" 
                onClick={() => handleNavClick('/')}
                className="flex items-center gap-3 group relative"
              >
                <div className="relative">
                  <img 
                    src={logoImage} 
                    alt="ProfitWise Consultancy Logo" 
                    className="h-16 sm:h-20 object-contain"
                    style={{
                      maskImage: 'radial-gradient(circle at center, black 30%, transparent 100%)',
                      WebkitMaskImage: 'radial-gradient(circle at center, black 30%, transparent 100%)',
                    }}
                  />
                </div>
                <div className="flex flex-col">
                  <span className="text-xl sm:text-2xl font-bold tracking-wider text-pw-text group-hover:text-pw-primary transition-colors duration-300 leading-none">
                    ProfitWise
                  </span>
                  <span className="text-[10px] uppercase tracking-[0.2em] text-pw-text-muted font-medium leading-tight mt-1">
                    Consultancy
                  </span>
                </div>
              </Link>
            </motion.div>
            
            <div className="hidden md:flex items-center space-x-1">
              {navLinks.map((link) => (
                <NavButton
                  key={link.path}
                  to={link.path}
                  label={link.label}
                  isActive={location.pathname === link.path}
                />
              ))}
              
              {/* Call to Action Button in Navbar */}
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="ml-6 pl-6 border-l border-white/10"
              >
                <Link
                  to="/contact"
                  onClick={() => handleNavClick('/contact')}
                  className="px-5 py-2 rounded-full bg-pw-primary text-pw-bg-dark text-xs font-bold uppercase tracking-wider hover:bg-pw-primary-light transition-colors shadow-lg shadow-pw-primary/20"
                >
                  Get Started
                </Link>
              </motion.div>
            </div>
            
            {/* Mobile Menu - Simplified */}
            <div className="flex md:hidden items-center space-x-4">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => handleNavClick(link.path)}
                  className={`text-xs font-bold uppercase tracking-wider ${
                    location.pathname === link.path
                      ? 'text-pw-primary'
                      : 'text-pw-text-muted'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </motion.nav>
      
      <main className="relative z-10 pt-24">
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
