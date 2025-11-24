import { Link, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'

interface NavButtonProps {
  to: string
  label: string
  isActive: boolean
}

export default function NavButton({ to, label, isActive }: NavButtonProps) {
  const location = useLocation()

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    // If we're already on this page, scroll to top
    if (location.pathname === to) {
      e.preventDefault()
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  return (
    <Link
      to={to}
      onClick={handleClick}
      className="relative px-5 py-2.5 group"
    >
      {/* Text with updated styling */}
      <span
        className={`relative z-10 text-xs font-bold uppercase tracking-widest transition-colors duration-300 ${
          isActive ? 'text-pw-primary' : 'text-pw-text-muted group-hover:text-pw-text'
        }`}
      >
        {label}
      </span>

      {/* Top highlight bar (active state) */}
      {isActive && (
        <motion.div
          layoutId="navbar-active"
          className="absolute top-0 left-0 right-0 h-[2px] bg-pw-primary shadow-[0_0_10px_rgba(212,160,55,0.5)]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
        />
      )}

      {/* Hover effect - subtle glow */}
      <div className="absolute inset-0 bg-pw-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-md" />
    </Link>
  )
}
