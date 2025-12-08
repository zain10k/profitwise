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

  const handleParentClick = () => {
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
            initial={{ opacity: 0, y: 12, x: "-50%" }}
            animate={{ opacity: 1, y: 0, x: "-50%" }}
            exit={{ opacity: 0, y: 10, x: "-50%" }}
            transition={{ duration: 0.18 }}
            className="absolute left-1/2 top-full z-20 min-w-[220px] rounded-xl border border-white/10 mt-2 overflow-hidden ring-1 ring-black/5 backdrop-blur-xl bg-black/80 shadow-2xl"
            style={{
              boxShadow: "0 10px 40px -10px rgba(212, 160, 55, 0.2)",
            }}
          >
            <div className="py-1.5 px-1.5 flex flex-col">
              {items.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`
                    relative block px-4 py-2.5 text-sm rounded-lg
                    font-medium tracking-wide
                    transition-all duration-200
                    ${
                      location.pathname === item.path
                        ? 'text-pw-primary bg-white/10'
                        : 'text-gray-300 hover:text-white hover:bg-white/5'
                    }
                  `}
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
