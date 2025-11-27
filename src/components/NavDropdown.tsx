import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { useState } from 'react'

interface DropdownItem {
  label: string
  path: string
}

interface NavDropdownProps {
  label: string
  items: DropdownItem[]
  basePath?: string // Optional base path if clicking the header does something
}

export default function NavDropdown({ label, items, basePath }: NavDropdownProps) {
  const [isOpen, setIsOpen] = useState(false)
  const location = useLocation()
  
  // Check if any child is active
  const isActive = items.some(item => location.pathname === item.path) || (basePath && location.pathname === basePath)

  const handleParentClick = (e: React.MouseEvent) => {
    if (basePath && location.pathname === basePath) {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  return (
    <div 
      className="relative group"
      onMouseEnter={() => setIsOpen(true)}
      onMouseLeave={() => setIsOpen(false)}
    >
      {/* Trigger Button */}
      <div className="relative px-4 py-6 cursor-pointer">
        <div className="flex items-center gap-1">
          {basePath ? (
            <Link 
              to={basePath}
              onClick={handleParentClick}
              className={`text-xs font-bold uppercase tracking-widest transition-colors duration-300 ${
                isActive ? 'text-pw-primary' : 'text-pw-text-muted group-hover:text-pw-text'
              }`}
            >
              {label}
            </Link>
          ) : (
            <span
              className={`text-xs font-bold uppercase tracking-widest transition-colors duration-300 ${
                isActive ? 'text-pw-primary' : 'text-pw-text-muted group-hover:text-pw-text'
              }`}
            >
              {label}
            </span>
          )}
          
          {/* Simple caret */}
          <svg 
            className={`w-3 h-3 transition-transform duration-300 ${isOpen ? 'rotate-180 text-pw-primary' : 'text-pw-text-muted'}`}
            fill="none" 
            viewBox="0 0 24 24" 
            stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </div>

        {/* Active Indicator Line */}
        {isActive && (
          <motion.div
            layoutId="navbar-active"
            className="absolute top-0 left-0 right-0 h-[2px] bg-pw-primary shadow-[0_0_10px_rgba(212,160,55,0.5)]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
          />
        )}
      </div>

      {/* Dropdown Content */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.2 }}
            className="absolute top-full left-0 w-56 bg-pw-bg-dark/95 backdrop-blur-md border border-pw-glass-border rounded-xl overflow-hidden shadow-2xl py-2"
          >
            {items.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`block px-6 py-3 text-sm transition-colors hover:bg-pw-glass-light ${
                  location.pathname === item.path 
                    ? 'text-pw-primary font-semibold' 
                    : 'text-pw-text-muted hover:text-white'
                }`}
              >
                {item.label}
              </Link>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
