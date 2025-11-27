import { Link, useLocation } from 'react-router-dom'
import { ReactNode, useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import NavButton from './NavButton'
import NavDropdown from './NavDropdown'
import StaticBackground from './StaticBackground'
import Footer from './Footer'
import CookieBanner from './CookieBanner'
import logoImage from '../assets/tabLogo.png'

interface LayoutProps {
  children: ReactNode
}

// Extensive Navigation Structure matching L.E.K. depth
const navStructure = [
  { 
    type: 'dropdown', 
    label: 'Capabilities', 
    path: '/services',
    items: [
      { label: 'Strategy Solutions', path: '/services/strategy-solutions' },
      { label: 'Digital Transformation', path: '/services/digital-transformation' },
      { label: 'Data & Analytics', path: '/services/data-analytics' },
      { label: 'Marketing Growth', path: '/services/marketing-growth' },
      { label: 'Mergers & Acquisitions', path: '/services/mergers-acquisitions' },
      { label: 'Sustainability', path: '/services/sustainability' },
    ]
  },
  { 
    type: 'dropdown', 
    label: 'Industries', 
    path: '/industries',
    items: [
      { label: 'Consumer Products', path: '/industries/consumer-products' },
      { label: 'Financial Services', path: '/industries/financial-services' },
      { label: 'Healthcare & Life Sciences', path: '/industries/healthcare-life-sciences' },
      { label: 'Industrials', path: '/industries/industrials' },
      { label: 'Technology & Media', path: '/industries/technology-media' },
      { label: 'Energy', path: '/industries/energy' },
    ]
  },
  { 
    type: 'dropdown', 
    label: 'Insights', 
    path: '/articles',
    items: [
      { label: 'Latest Articles', path: '/articles' },
      { label: 'Case Studies', path: '/case-studies' },
      { label: 'Events & Webinars', path: '/events' },
      { label: 'Client Testimonials', path: '/testimonials' },
      { label: 'Resources / Reports', path: '/resources' },
    ]
  },
  { 
    type: 'dropdown', 
    label: 'Careers', 
    path: '/careers',
    items: [
      { label: 'Why Join Us', path: '/careers' },
      { label: 'Open Roles', path: '/careers' },
      { label: 'Life at ProfitWise', path: '/careers' },
    ]
  },
  { 
    type: 'dropdown', 
    label: 'About', 
    path: '/about',
    items: [
      { label: 'Who We Are', path: '/about' },
      { label: 'Leadership', path: '/leadership' },
      { label: 'Global Locations', path: '/locations' },
      { label: 'Contact Us', path: '/contact' },
    ]
  }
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
    if (!location.hash) {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }, [location.pathname, location.hash])

  const handleNavClick = (path: string) => {
    if (location.pathname === path && !path.includes('#')) {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  // Dynamic header styling based on scroll state
  const headerBackground = isScrolled ? 'rgba(10, 8, 6, 0.95)' : 'transparent'
  const headerBorder = isScrolled ? 'rgba(255, 255, 255, 0.08)' : 'transparent'
  const headerBackdrop = isScrolled ? 'blur(16px)' : 'blur(0px)'
  const headerHeight = isScrolled ? '4.5rem' : '6rem'

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-pw-bg text-pw-text selection:bg-pw-primary/30 selection:text-white">
      <StaticBackground />
      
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
                className="flex items-center group relative"
              >
                <img 
                  src={logoImage} 
                  alt="ProfitWise Consultancy Logo" 
                  className="h-16 sm:h-20 object-contain"
                />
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
            
            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center space-x-2">
              {navStructure.map((item, index) => (
                item.type === 'dropdown' ? (
                  <NavDropdown
                    key={index}
                    label={item.label}
                    items={item.items || []}
                    basePath={item.path}
                  />
                ) : (
                  <NavButton
                    key={item.path}
                    to={item.path || '/'}
                    label={item.label}
                    isActive={location.pathname === item.path}
                  />
                )
              ))}
              
              {/* Call to Action Button in Navbar */}
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="ml-4 pl-4 border-l border-white/10 flex items-center gap-4"
              >
                {/* Search Icon Placeholder */}
                <button className="text-pw-text-muted hover:text-pw-primary transition-colors">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </button>

                <Link
                  to="/contact"
                  onClick={() => handleNavClick('/contact')}
                  className="px-5 py-2 rounded-full bg-pw-primary text-pw-bg-dark text-xs font-bold uppercase tracking-wider hover:bg-pw-primary-light transition-colors shadow-lg shadow-pw-primary/20"
                >
                  Get Started
                </Link>
              </motion.div>
            </div>
            
            {/* Mobile Menu - Simplified (Flattened for access) */}
            <div className="flex lg:hidden items-center space-x-4">
               {/* Just showing top level for now to save space, or use a hamburger menu in future */}
              <Link to="/services" className="text-xs font-bold uppercase text-pw-text-muted">Services</Link>
              <Link to="/contact" className="text-xs font-bold uppercase text-pw-primary">Contact</Link>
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
      <CookieBanner />
    </div>
  )
}
