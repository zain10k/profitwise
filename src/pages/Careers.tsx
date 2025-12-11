import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import AnimatedButton from '../components/AnimatedButton'

export default function Careers() {
  const navigate = useNavigate()

  return (
    <div className="min-h-screen py-20 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Hero Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <p className="text-pw-primary font-bold uppercase tracking-widest mb-4">Why Join Us</p>
            <h1 className="text-5xl md:text-6xl font-extrabold text-white mb-6">
              Build the Future of Business
            </h1>
            <p className="text-xl text-pw-text-muted leading-relaxed mb-8">
              At ProfitWise, you won't just watch from the sidelines. You'll work on high-impact projects 
              that shape industries and transform organizations. We value curiosity, rigour, and bold thinking.
            </p>
            <AnimatedButton onClick={() => navigate('/careers/roles')}>
              View Open Positions
            </AnimatedButton>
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
      </div>
    </div>
  )
}
