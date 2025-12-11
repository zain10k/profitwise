import { motion } from 'framer-motion'
import { Link, useNavigate } from 'react-router-dom'
import AnimatedButton from '../components/AnimatedButton'

// Matches the routes defined in Layout.tsx / App.tsx
const SERVICES = [
  {
    id: 'strategy-business-planning',
    title: "Strategy & Business Planning",
    description: "Create clear, actionable and evidence-based strategies that guide every major decision.",
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=2070"
  },
  {
    id: 'operations-process-improvement',
    title: "Operations & Process Improvement",
    description: "Redesign processes, eliminate inefficiencies and operate at optimal performance.",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2015"
  },
  {
    id: 'hr-people-development',
    title: "HR & People Development",
    description: "Build strong organisational cultures where staff feel valued, supported and equipped to excel.",
    image: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?q=80&w=2084"
  },
  {
    id: 'market-research-growth',
    title: "Market Research & Growth",
    description: "Clear insights that drive successful expansion and identify new revenue streams.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070"
  },
  {
    id: 'digital-transformation-technology',
    title: "Digital Transformation & Technology",
    description: "Select and implement solutions that accelerate performance and enhance customer experience.",
    image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=2070"
  },
  {
    id: 'change-management-transformation',
    title: "Change Management & Transformation",
    description: "Ensure that change is smooth, strategic and successful.",
    image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=2071"
  },
  {
    id: 'marketing-consultancy',
    title: "Marketing Consultancy",
    description: "Build powerful brands, reach new customers and accelerate growth.",
    image: "https://images.unsplash.com/photo-1551434678-e076c223a692?q=80&w=2070"
  },
  {
    id: 'sustainability-esg',
    title: "Sustainability & ESG",
    description: "Embed responsible practices into every level of operations for long-term growth and resilience.",
    image: "https://images.unsplash.com/photo-1466611653911-95081537e5b7?q=80&w=2070&auto=format&fit=crop"
  }
]

export default function Services() {
  const navigate = useNavigate()
  return (
    <div className="min-h-screen py-20 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-16 text-center md:text-left"
        >
          <p className="text-pw-primary font-bold uppercase tracking-widest mb-4">Our Capabilities</p>
          <h1 className="text-5xl md:text-6xl font-extrabold text-white mb-8">
            ProfitWise Portfolio of Services
          </h1>
          <p className="text-xl text-pw-text-muted max-w-3xl leading-relaxed">
            Our services have been designed to offer end-to-end advisory to ambitious entrepreneurs 
            and fast-growth businesses. We combine deep industry expertise with rigorous analysis.
          </p>
        </motion.div>

        {/* Grid of Services */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-1">
          {SERVICES.map((service, i) => (
            <Link 
              to={`/services/${service.id}`} 
              key={i} 
              className="group relative h-80 overflow-hidden block"
            >
              {/* Background Image */}
              <img 
                src={service.image} 
                alt={service.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-pw-bg-dark/50 to-pw-bg-dark/20 group-hover:via-pw-bg-dark/40 transition-all duration-500" />
              
              {/* Content */}
              <div className="absolute inset-0 p-8 flex flex-col justify-end">
                <div className="w-12 h-1 bg-pw-primary mb-6 transform origin-left scale-x-100 group-hover:scale-x-150 transition-transform" />
                
                <h3 className="text-2xl font-bold text-white group-hover:text-pw-primary transition-colors mb-3">
                  {service.title}
                </h3>
                
                <p className="text-pw-text-muted text-sm opacity-90 leading-relaxed">
                  {service.description}
                </p>

                <div className="mt-6 flex items-center text-xs font-bold text-white uppercase tracking-widest opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                  Learn More <span className="ml-2">→</span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* CTA Section */}
        <div className="mt-24 text-center bg-pw-glass border border-pw-glass-border rounded-3xl p-12">
          <h2 className="text-3xl font-bold text-white mb-4">Hello results.</h2>
          <p className="text-lg text-pw-text-muted mb-8">
            We'll solve your business challenges fast.
          </p>
          <AnimatedButton onClick={() => navigate('/book-consultation')}>
            Book a Consultation
          </AnimatedButton>
        </div>
      </div>
    </div>
  )
}
