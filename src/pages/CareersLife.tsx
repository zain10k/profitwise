import { motion } from 'framer-motion'
import AnimatedCard from '../components/AnimatedCard'

const perks = [
  {
    title: "Global Mobility",
    desc: "Opportunities to work across our international offices and gain global exposure."
  },
  {
    title: "Accelerated Growth",
    desc: "Fast-track promotion cycles based on merit, not tenure."
  },
  {
    title: "World-Class Training",
    desc: "Access to our proprietary ProfitWise Academy and external executive education."
  },
  {
    title: "Wellbeing Focus",
    desc: "Comprehensive health benefits, mental health support, and flexible working policies."
  }
]

const pillars = [
  {
    title: "Innovation Lab",
    desc: "Every Friday is dedicated to 'Blue Sky Thinking' where teams prototype new solutions without client constraints."
  },
  {
    title: "Diversity & Inclusion",
    desc: "We actively champion diverse voices through our 5 employee resource groups and mentorship circles."
  },
  {
    title: "Community Impact",
    desc: "Each consultant receives 5 paid days annually to volunteer for causes they are passionate about."
  }
]

const voices = [
  {
    quote: "I joined for the brand, but I stayed for the people. The mentorship I've received here is unmatched in the industry.",
    name: "Elena K.",
    role: "Senior Associate, London"
  },
  {
    quote: "ProfitWise gives you responsibility from Day 1. I was presenting to C-suite executives within my first three months.",
    name: "Marcus T.",
    role: "Strategy Consultant, New York"
  }
]

export default function CareersLife() {
  return (
    <div className="min-h-screen py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-20"
        >
          <p className="text-pw-primary font-bold uppercase tracking-widest mb-4">Culture</p>
          <h1 className="text-5xl md:text-6xl font-extrabold text-white mb-8">Life at ProfitWise</h1>
          <p className="text-xl text-pw-text-muted max-w-3xl mx-auto leading-relaxed">
            We believe high performance is sustainable only when people are supported, challenged, and inspired.
          </p>
        </motion.div>

        {/* Photo Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-24 h-[600px]">
          <div className="md:col-span-2 h-full relative rounded-2xl overflow-hidden group">
            <img 
              src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=2071&auto=format&fit=crop" 
              alt="Team Meeting" 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-pw-bg-dark/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-8">
              <p className="text-white font-bold text-lg">Collaborative Problem Solving</p>
            </div>
          </div>
          <div className="flex flex-col gap-4 h-full">
            <div className="flex-1 relative rounded-2xl overflow-hidden group">
              <img 
                src="https://images.unsplash.com/photo-1531545514256-b1400bc00f31?q=80&w=1974&auto=format&fit=crop" 
                alt="Workshop" 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
            <div className="flex-1 relative rounded-2xl overflow-hidden group">
              <img 
                src="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?q=80&w=2070&auto=format&fit=crop" 
                alt="Social Event" 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
          </div>
        </div>

        {/* Perks Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-32">
          {perks.map((perk, i) => (
            <div key={i} className="flex gap-6">
              <div className="w-12 h-12 rounded-full bg-pw-primary/10 flex items-center justify-center flex-shrink-0 text-pw-primary font-bold text-xl">
                {i + 1}
              </div>
              <div>
                <h3 className="text-xl font-bold text-white mb-2">{perk.title}</h3>
                <p className="text-pw-text-muted leading-relaxed">{perk.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Core Pillars */}
        <div className="mb-32">
          <h2 className="text-3xl font-bold text-white mb-12 text-center">Beyond the Desk</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {pillars.map((pillar, i) => (
              <AnimatedCard 
                key={i} 
                delay={i * 0.1}
                variant="slideUp"
                className="bg-pw-glass border border-pw-glass-border p-8 rounded-2xl"
              >
                <h3 className="text-xl font-bold text-white mb-4 text-pw-primary">{pillar.title}</h3>
                <p className="text-pw-text-muted">{pillar.desc}</p>
              </AnimatedCard>
            ))}
          </div>
        </div>

        {/* Employee Voices */}
        <div className="bg-pw-glass border border-pw-glass-border rounded-3xl p-12">
          <h2 className="text-3xl font-bold text-white mb-12 text-center">Employee Voices</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {voices.map((voice, i) => (
              <div key={i} className="relative">
                <span className="text-6xl text-pw-primary/20 font-serif absolute -top-4 -left-2">"</span>
                <p className="text-lg text-white italic mb-6 relative z-10 pl-6">{voice.quote}</p>
                <div className="pl-6">
                  <p className="font-bold text-pw-primary">{voice.name}</p>
                  <p className="text-sm text-pw-text-muted">{voice.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
