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

export default function Careers() {
  return (
    <div className="min-h-screen py-20 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Hero Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <p className="text-pw-primary font-bold uppercase tracking-widest mb-4">Join Us</p>
            <h1 className="text-5xl md:text-6xl font-extrabold text-white mb-6">
              Build the Future of Business
            </h1>
            <p className="text-xl text-pw-text-muted leading-relaxed mb-8">
              At ProfitWise, you won't just watch from the sidelines. You'll work on high-impact projects 
              that shape industries and transform organizations. We value curiosity, rigour, and bold thinking.
            </p>
            <AnimatedButton>View Open Positions</AnimatedButton>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="relative h-[500px] rounded-3xl overflow-hidden"
          >
            <img 
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=2070&auto=format&fit=crop" 
              alt="Team collaboration"
              className="w-full h-full object-cover"
            />
          </motion.div>
        </div>

        {/* Values Section */}
        <div className="mb-24">
          <h2 className="text-3xl font-bold text-white mb-12 text-center">Why ProfitWise?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: "Global Impact", desc: "Work with Fortune 500 clients on their most critical challenges." },
              { title: "Continuous Learning", desc: "Access world-class training and mentorship programs." },
              { title: "Inclusive Culture", desc: "Be part of a diverse team that values every perspective." }
            ].map((val, i) => (
              <div key={i} className="bg-pw-glass p-8 rounded-2xl border border-pw-glass-border">
                <h3 className="text-xl font-bold text-white mb-4">{val.title}</h3>
                <p className="text-pw-text-muted">{val.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Open Roles */}
        <div>
          <h2 className="text-3xl font-bold text-white mb-8">Open Roles</h2>
          <div className="space-y-4">
            {roles.map((role, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="bg-pw-glass border border-pw-glass-border p-6 rounded-xl flex flex-col md:flex-row md:items-center justify-between hover:border-pw-primary transition-colors cursor-pointer group"
              >
                <div>
                  <h3 className="text-xl font-bold text-white group-hover:text-pw-primary transition-colors">{role.title}</h3>
                  <div className="flex gap-4 mt-2 text-sm text-pw-text-subtle">
                    <span>{role.dept}</span>
                    <span>•</span>
                    <span>{role.location}</span>
                    <span>•</span>
                    <span>{role.type}</span>
                  </div>
                </div>
                <div className="mt-4 md:mt-0">
                  <span className="text-pw-primary text-sm font-bold uppercase tracking-wider">Apply Now →</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}


