import { ReactNode, CSSProperties } from 'react'
import { motion } from 'framer-motion'

interface AnimatedCardProps {
  children: ReactNode
  className?: string
  style?: CSSProperties
  delay?: number
  onClick?: () => void
  variant?: 'slideUp' | 'slideLeft' | 'slideRight' | 'scale' | 'rotate'
  id?: string
}

const variants = {
  slideUp: {
    initial: { opacity: 0, y: 60, scale: 0.9 },
    animate: { opacity: 1, y: 0, scale: 1 },
  },
  slideLeft: {
    initial: { opacity: 0, x: -60, rotate: -5, scale: 0.9 },
    animate: { opacity: 1, x: 0, rotate: 0, scale: 1 },
  },
  slideRight: {
    initial: { opacity: 0, x: 60, rotate: 5, scale: 0.9 },
    animate: { opacity: 1, x: 0, rotate: 0, scale: 1 },
  },
  scale: {
    initial: { opacity: 0, scale: 0.5 },
    animate: { opacity: 1, scale: 1 },
  },
  rotate: {
    initial: { opacity: 0, rotate: -180, scale: 0.8 },
    animate: { opacity: 1, rotate: 0, scale: 1 },
  },
}

export default function AnimatedCard({
  children,
  className = '',
  style,
  delay = 0,
  onClick,
  variant = 'slideUp',
  id,
}: AnimatedCardProps) {
  const animationVariant = variants[variant]

  return (
    <motion.div
      id={id}
      initial={animationVariant.initial}
      whileInView={animationVariant.animate}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ 
        duration: 0.6, 
        delay,
        ease: [0.16, 1, 0.3, 1], // Custom easing for smooth animation
        type: 'spring',
        stiffness: 100,
        damping: 15,
      }}
      whileHover={{ 
        scale: 1.03,
        y: -10,
        rotate: variant === 'rotate' ? 2 : 0,
        transition: { duration: 0.3 }
      }}
      onClick={onClick}
      className={`backdrop-blur-sm rounded-2xl shadow-lg hover:shadow-2xl transition-shadow border ${className}`}
      style={{ 
        backgroundColor: 'rgba(28, 20, 1, 0.6)',
        borderColor: 'rgba(195, 132, 29, 0.2)',
        ...style
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = 'rgba(195, 132, 29, 0.4)'
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = 'rgba(195, 132, 29, 0.2)'
      }}
    >
      {children}
    </motion.div>
  )
}
