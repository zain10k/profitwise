import { motion } from 'framer-motion'

const leaders = [
  {
    name: "James Sterling",
    role: "Chief Executive Officer",
    bio: "Former Partner at top-tier strategy firm with 20+ years experience in digital transformation.",
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=2070&auto=format&fit=crop"
  },
  {
    name: "Sarah Chen",
    role: "Head of Analytics",
    bio: "PhD in Data Science from MIT. Leads our AI and predictive modeling initiatives.",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=2069&auto=format&fit=crop"
  },
  {
    name: "Marcus Thorne",
    role: "Managing Director, EMEA",
    bio: "Expert in cross-border M&A and organizational restructuring.",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=2070&auto=format&fit=crop"
  },
  {
    name: "Elena Rodriguez",
    role: "Head of Strategy",
    bio: "Specializes in market entry strategies for emerging markets.",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=2061&auto=format&fit=crop"
  }
]

export default function Leadership() {
  return (
    <div className="min-h-screen py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div className="text-center mb-20">
          <p className="text-pw-primary font-bold uppercase tracking-widest mb-4">Our Team</p>
          <h1 className="text-5xl font-extrabold text-white mb-6">Leadership</h1>
          <p className="text-xl text-pw-text-muted max-w-3xl mx-auto">
            Guided by industry veterans committed to delivering exceptional value.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {leaders.map((leader, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="group"
            >
              <div className="h-80 overflow-hidden rounded-2xl mb-6 relative">
                <div className="absolute inset-0 bg-gradient-to-t from-pw-bg-dark via-transparent to-transparent opacity-60" />
                <img 
                  src={leader.image} 
                  alt={leader.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 grayscale group-hover:grayscale-0"
                />
              </div>
              <h3 className="text-xl font-bold text-white mb-1">{leader.name}</h3>
              <p className="text-pw-primary text-sm font-bold uppercase tracking-wider mb-3">{leader.role}</p>
              <p className="text-sm text-pw-text-muted leading-relaxed">{leader.bio}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}


