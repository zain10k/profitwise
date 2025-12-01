import { motion } from 'framer-motion'
import AnimatedButton from '../components/AnimatedButton'

const roles = [
  {
    title: "Strategy Consultant",
    location: "New York, NY",
    type: "Full-time",
    dept: "Strategy"
  },
  {
    title: "Data Scientist",
    location: "London, UK",
    type: "Full-time",
    dept: "Analytics"
  },
  {
    title: "Digital Transformation Manager",
    location: "Singapore",
    type: "Full-time",
    dept: "Digital"
  },
  {
    title: "Associate Consultant",
    location: "Remote / Hybrid",
    type: "Internship",
    dept: "Generalist"
  }
]

export default function CareersRoles() {
  return (
    <div className="min-h-screen py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-20"
        >
          <p className="text-pw-primary font-bold uppercase tracking-widest mb-4">Open Positions</p>
          <h1 className="text-5xl md:text-6xl font-extrabold text-white mb-8">Join Our Team</h1>
          <p className="text-xl text-pw-text-muted max-w-3xl mx-auto leading-relaxed">
            We are looking for exceptional talent to help us solve the world's toughest business problems.
          </p>
        </motion.div>

        <div className="space-y-4">
          {roles.map((role, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-pw-glass border border-pw-glass-border p-8 rounded-2xl flex flex-col md:flex-row md:items-center justify-between hover:border-pw-primary transition-colors cursor-pointer group"
            >
              <div>
                <h3 className="text-2xl font-bold text-white group-hover:text-pw-primary transition-colors mb-2">{role.title}</h3>
                <div className="flex gap-4 text-sm text-pw-text-muted">
                  <span className="bg-white/5 px-3 py-1 rounded-full">{role.dept}</span>
                  <span className="bg-white/5 px-3 py-1 rounded-full">{role.location}</span>
                  <span className="bg-white/5 px-3 py-1 rounded-full">{role.type}</span>
                </div>
              </div>
              <div className="mt-6 md:mt-0">
                <AnimatedButton variant="outline" className="text-sm">
                  View Details
                </AnimatedButton>
              </div>
            </motion.div>
          ))}
        </div>
        
        <div className="mt-20 text-center p-12 bg-pw-glass border border-pw-glass-border rounded-3xl">
          <h3 className="text-2xl font-bold text-white mb-4">Don't see the right role?</h3>
          <p className="text-pw-text-muted mb-8">
            We are always looking for talented individuals. Send us your resume and we'll keep it on file.
          </p>
          <AnimatedButton onClick={() => window.location.href='/contact'}>
            Send General Application
          </AnimatedButton>
        </div>
      </div>
    </div>
  )
}

