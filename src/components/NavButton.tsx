import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

interface NavButtonProps {
  to: string
  label: string
  isActive: boolean
}

export default function NavButton({ to, label, isActive }: NavButtonProps) {
  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      transition={{ type: 'spring', stiffness: 400, damping: 17 }}
    >
      <Link
        to={to}
        className="relative px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 group"
      >
        {/* Underline effect on hover */}
        <motion.div
          className="absolute bottom-0 left-0 right-0 h-0.5 origin-left"
          style={{ backgroundColor: 'rgba(195, 132, 29, 1)' }}
          initial={{ scaleX: 0 }}
          animate={{ scaleX: isActive ? 1 : 0 }}
          whileHover={{ scaleX: 1 }}
          transition={{ duration: 0.3, ease: 'easeOut' }}
        />

        {/* Subtle background on hover */}
        <motion.div
          className="absolute inset-0 rounded-lg opacity-0 group-hover:opacity-100"
          style={{ backgroundColor: 'rgba(28, 20, 1, 0.5)' }}
          transition={{ duration: 0.2 }}
        />

        {/* Text */}
        <span
          className="relative z-10 font-medium"
          style={{
            color: isActive 
              ? 'rgba(195, 132, 29, 1)' 
              : 'rgba(195, 132, 29, 0.7)',
            fontWeight: isActive ? 600 : 400
          }}
          onMouseEnter={(e) => {
            if (!isActive) e.currentTarget.style.color = 'rgba(195, 132, 29, 1)'
          }}
          onMouseLeave={(e) => {
            if (!isActive) e.currentTarget.style.color = 'rgba(195, 132, 29, 0.7)'
          }}
        >
          {label}
        </span>

        {/* Pop-out shadow effect */}
        <motion.div
          className="absolute inset-0 rounded-lg shadow-lg opacity-0 group-hover:opacity-100 -z-10"
          initial={{ scale: 0.95 }}
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.2 }}
        />
      </Link>
    </motion.div>
  )
}
