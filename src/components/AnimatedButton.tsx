import { ReactNode } from 'react'
import { motion } from 'framer-motion'

interface AnimatedButtonProps {
  children: ReactNode
  onClick?: () => void
  variant?: 'primary' | 'secondary' | 'outline'
  className?: string
  type?: 'button' | 'submit' | 'reset'
  disabled?: boolean
}

export default function AnimatedButton({
  children,
  onClick,
  variant = 'primary',
  className = '',
  type = 'button',
  disabled = false,
}: AnimatedButtonProps) {
  // Use CSS variables for colors to ensure consistency
  const baseClasses = 'relative px-8 py-3 rounded-full font-semibold text-sm tracking-wide uppercase transition-all duration-300 overflow-hidden group'

  // Define styles using the CSS variables from index.css
  // Primary: Gold background, Dark text
  // Secondary: Dark background, Gold text
  // Outline: Transparent background, Gold border/text
  
  const getVariantStyles = () => {
    switch (variant) {
      case 'primary':
        return {
          background: 'var(--pw-primary)',
          color: 'var(--pw-bg-dark)',
          boxShadow: '0 4px 14px 0 rgba(212, 160, 55, 0.39)',
        }
      case 'secondary':
        return {
          background: 'var(--pw-glass)',
          color: 'var(--pw-primary)',
          border: '1px solid var(--pw-primary)',
        }
      case 'outline':
        return {
          background: 'transparent',
          color: 'var(--pw-primary)',
          border: '1px solid var(--pw-primary)',
        }
      default:
        return {}
    }
  }

  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={disabled}
      whileHover={disabled ? {} : { scale: 1.02, y: -2 }}
      whileTap={disabled ? {} : { scale: 0.98 }}
      className={`${baseClasses} ${className} ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
      style={getVariantStyles()}
    >
      {/* Hover Glow Effect */}
      <motion.div
        className="absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity duration-300"
        style={{
          background: 'linear-gradient(to top, var(--pw-primary-light), transparent)',
        }}
          />
      
      {/* Text content with arrow on primary */}
      <span className="relative z-10 flex items-center justify-center gap-2">
        {children}
        {variant === 'primary' && (
          <motion.span
            initial={{ x: 0 }}
            whileHover={{ x: 3 }}
            className="inline-block"
          >
            →
          </motion.span>
        )}
      </span>
    </motion.button>
  )
}
