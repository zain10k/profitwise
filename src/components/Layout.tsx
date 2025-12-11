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
      { label: 'Strategy & Business Planning', path: '/services/strategy-business-planning' },
      { label: 'Operations & Process Improvement', path: '/services/operations-process-improvement' },
      { label: 'HR & People Development', path: '/services/hr-people-development' },
      { label: 'Market Research & Growth', path: '/services/market-research-growth' },
      { label: 'Digital Transformation & Technology', path: '/services/digital-transformation-technology' },
      { label: 'Change Management & Transformation', path: '/services/change-management-transformation' },
      { label: 'Marketing Consultancy', path: '/services/marketing-consultancy' },
      { label: 'Sustainability & ESG', path: '/services/sustainability-esg' },
    ]
  },
  { 
    type: 'dropdown', 
    label: 'Industries', 
    path: '/industries',
    items: [
      { label: 'Consumer Products & Retail', path: '/industries/consumer-products' },
      { label: 'Technology & Digital Services', path: '/industries/technology-digital-services' },
      { label: 'Manufacturing & Industrial', path: '/industries/manufacturing-industrial' },
      { label: 'Healthcare & Life Sciences', path: '/industries/healthcare-life-sciences' },
      { label: 'Hospitality & Travel', path: '/industries/hospitality-travel' },
      { label: 'Professional Services', path: '/industries/professional-services' },
      { label: 'Startups & Emerging Businesses', path: '/industries/startups-emerging-businesses' },
      { label: 'Sustainability & ESG-Focused Sectors', path: '/industries/sustainability-esg' },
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
      { label: 'Open Roles', path: '/careers/roles' },
      { label: 'Life at ProfitWise', path: '/careers/life' },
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
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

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
    setIsMobileMenuOpen(false)
  }, [location.pathname, location.hash])

  const handleNavClick = (path: string) => {
    if (location.pathname === path && !path.includes('#')) {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
    setIsMobileMenuOpen(false)
  }

  // Dynamic header styling based on scroll state
  const headerBackground = isScrolled || isMobileMenuOpen ? 'rgba(10, 8, 6, 0.95)' : 'transparent'
  const headerBorder = isScrolled || isMobileMenuOpen ? 'rgba(255, 255, 255, 0.08)' : 'transparent'
  const headerBackdrop = isScrolled || isMobileMenuOpen ? 'blur(16px)' : 'blur(0px)'
  const headerHeight = isScrolled ? '4.5rem' : '6rem'

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-pw-bg text-pw-text selection:bg-pw-primary/30 selection:text-white font-sans antialiased">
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
                <Link
                  to="/contact"
                  onClick={() => handleNavClick('/contact')}
                  className="px-6 py-2.5 rounded-full bg-pw-primary text-pw-bg-dark text-xs font-bold uppercase tracking-wider hover:bg-pw-primary-light transition-colors shadow-lg shadow-pw-primary/20"
                >
                  Get Started
                </Link>
              </motion.div>
            </div>
            
            {/* Mobile Menu Toggle */}
            <div className="flex lg:hidden items-center">
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="p-2 text-white hover:text-pw-primary transition-colors focus:outline-none"
                aria-label="Toggle Menu"
              >
                <div className="w-6 h-5 relative flex flex-col justify-between">
                  <motion.span 
                    animate={{ rotate: isMobileMenuOpen ? 45 : 0, y: isMobileMenuOpen ? 9 : 0 }}
                    className="w-full h-0.5 bg-current origin-left transition-all duration-300"
                  />
                  <motion.span 
                    animate={{ opacity: isMobileMenuOpen ? 0 : 1 }}
                    className="w-full h-0.5 bg-current transition-all duration-300"
                  />
                  <motion.span 
                    animate={{ rotate: isMobileMenuOpen ? -45 : 0, y: isMobileMenuOpen ? -9 : 0 }}
                    className="w-full h-0.5 bg-current origin-left transition-all duration-300"
                  />
                </div>
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu Overlay */}
        <motion.div
          initial={false}
          animate={{ 
            height: isMobileMenuOpen ? '100vh' : 0,
            opacity: isMobileMenuOpen ? 1 : 0
          }}
          transition={{ duration: 0.3, ease: 'easeInOut' }}
          className="lg:hidden absolute top-full left-0 right-0 bg-pw-bg-dark border-t border-white/10 overflow-y-auto overflow-x-hidden"
          style={{ height: isMobileMenuOpen ? 'calc(100vh - 4.5rem)' : 0 }}
        >
          <div className="px-6 py-8 flex flex-col space-y-6 pb-32">
            {navStructure.map((item, index) => (
              <div key={index} className="border-b border-white/5 pb-6 last:border-0">
                {item.type === 'dropdown' ? (
                  <div className="space-y-4">
                    <Link
                      to={item.path || '#'}
                      onClick={() => handleNavClick(item.path || '#')}
                      className="text-xl font-bold text-white block"
                    >
                      {item.label}
                    </Link>
                    <div className="pl-4 border-l border-white/10 space-y-3">
                      {item.items?.map((subItem, subIndex) => (
                        <Link
                          key={subIndex}
                          to={subItem.path}
                          onClick={() => handleNavClick(subItem.path)}
                          className="block text-pw-text-muted hover:text-pw-primary transition-colors text-sm"
                        >
                          {subItem.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                ) : (
                  <Link
                    to={item.path || '/'}
                    onClick={() => handleNavClick(item.path || '/')}
                    className="text-xl font-bold text-white block"
                  >
                    {item.label}
                  </Link>
                )}
              </div>
            ))}
            
            <div className="pt-6">
              <Link
                to="/contact"
                onClick={() => handleNavClick('/contact')}
                className="block w-full text-center py-4 rounded-lg bg-pw-primary text-pw-bg-dark font-bold uppercase tracking-wider hover:bg-pw-primary-light transition-colors"
              >
                Get Started
              </Link>
            </div>
          </div>
        </motion.div>
      </motion.nav>
      
      <main className="relative z-10 pt-24 min-h-[calc(100vh-80px)] flex flex-col">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex-grow"
        >
          {children}
        </motion.div>
      </main>
      
      <Footer />
      <CookieBanner />
    </div>
  )
}
