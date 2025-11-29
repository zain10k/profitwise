import { motion } from 'framer-motion'

export default function StaticBackground() {
  // "Dark Modern Architecture" - conveys stability, growth, and corporate strength.
  // A high-angle shot of modern glass architecture.
  const BACKGROUND_IMAGE = "https://images.unsplash.com/photo-1478760329108-5c3ed9d495a0?q=80&w=2074&auto=format&fit=crop"

  return (
    <div className="fixed inset-0 z-0 overflow-hidden bg-pw-bg-dark">
      {/* Static Image */}
      <motion.div
        initial={{ opacity: 0, scale: 1.1 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        className="absolute inset-0"
      >
        <img 
          src={BACKGROUND_IMAGE} 
          alt="Modern Corporate Architecture"
          className="w-full h-full object-cover opacity-40"
        />
      </motion.div>
      
      {/* Overlays for Texture and Readability */}
      
      {/* 1. Base Darkener - Ensures text pops */}
      <div className="absolute inset-0 bg-pw-bg-dark/80" />
      
      {/* 2. Gold/Warm Tint - Subtle gradient to tie in brand colors */}
      <div className="absolute inset-0 bg-gradient-to-tr from-pw-bg-dark via-transparent to-pw-primary/10 mix-blend-overlay" />
      
      {/* 3. Vignette - Focuses attention to center */}
      <div className="absolute inset-0 bg-radial-gradient-to-t from-pw-bg-dark/90 via-transparent to-transparent" />

      {/* 4. Cinematic Grain - Adds professional polish */}
      <div className="absolute inset-0 opacity-[0.04] pointer-events-none mix-blend-overlay"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`
        }}
      />
    </div>
  )
}


