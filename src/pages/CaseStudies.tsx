import { motion } from 'framer-motion'
import AnimatedButton from '../components/AnimatedButton'

const cases = [
  {
    title: "Supply Chain Optimization",
    client: "Global Manufacturing Corp",
    sector: "Industrial",
    result: "25% Cost Reduction",
    image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=2070&auto=format&fit=crop",
    description: "Redesigned the entire logistics network for a Fortune 500 manufacturer, implementing AI-driven forecasting to reduce waste and improve delivery times."
  },
  {
    title: "Market Entry Strategy",
    client: "FinTech Startup",
    sector: "Financial Services",
    result: "2M+ User Acquisition",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop",
    description: "Developed a comprehensive go-to-market strategy for a new digital banking platform, focusing on underbanked demographics in Southeast Asia."
  },
  {
    title: "Digital Transformation",
    client: "Regional Healthcare Provider",
    sector: "Healthcare",
    result: "90% Paperless Ops",
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=2070&auto=format&fit=crop",
    description: "Migrated legacy systems to a secure cloud infrastructure, enabling real-time patient data access and significantly improving care coordination."
  },
  {
    title: "Merger Integration",
    client: "Telecommunications Giant",
    sector: "Telecom",
    result: "Seamless Transition",
    image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=2070&auto=format&fit=crop",
    description: "Managed the operational integration of two major telecom entities, harmonizing cultures and systems with zero downtime for customers."
  }
]

export default function CaseStudies() {
  return (
    <div className="min-h-screen py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <p className="tracking-[0.3em] uppercase text-sm text-pw-primary font-bold mb-4">
            Our Work
          </p>
          <h1 className="text-5xl md:text-6xl font-extrabold mb-6 text-white">
            Case Studies
          </h1>
          <p className="text-xl max-w-3xl mx-auto text-pw-text-muted leading-relaxed">
            Real-world examples of how we help organizations solve complex challenges.
          </p>
        </motion.div>

        <div className="space-y-12">
          {cases.map((study, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group relative bg-pw-glass border border-pw-glass-border rounded-3xl overflow-hidden hover:border-pw-primary/50 transition-all duration-500"
            >
              <div className="flex flex-col md:flex-row h-full">
                {/* Image Section */}
                <div className="md:w-2/5 relative h-64 md:h-auto overflow-hidden">
                  <div className="absolute inset-0 bg-pw-primary/20 mix-blend-overlay z-10 group-hover:bg-transparent transition-colors duration-500" />
                  <img 
                    src={study.image} 
                    alt={study.title}
                    className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
                  />
                </div>

                {/* Content Section */}
                <div className="md:w-3/5 p-8 md:p-12 flex flex-col justify-center">
                  <div className="flex items-center gap-4 mb-4 text-xs font-bold uppercase tracking-widest">
                    <span className="text-pw-primary">{study.sector}</span>
                    <span className="w-1 h-1 bg-pw-text-subtle rounded-full" />
                    <span className="text-pw-text-subtle">{study.result}</span>
                  </div>
                  
                  <h3 className="text-3xl font-bold text-white mb-4 group-hover:text-pw-primary transition-colors">
                    {study.title}
                  </h3>
                  
                  <p className="text-pw-text-muted mb-8 leading-relaxed">
                    {study.description}
                  </p>
                  
                  <div>
                    <AnimatedButton variant="outline" className="text-sm">
                      View Case Study
                    </AnimatedButton>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}


