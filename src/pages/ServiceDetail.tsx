import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import AnimatedButton from '../components/AnimatedButton'

// Database of capabilities
const CAPABILITY_DATA: Record<string, any> = {
  'strategy-solutions': {
    title: "Strategy Solutions",
    heroImage: "https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=2070",
    subtitle: "Defining the roadmap for sustainable growth.",
    content: "We help organizations identify their distinct advantages and build strategies that are resilient to disruption. From corporate strategy to business unit tactics, we provide the clarity needed to act with confidence.",
    features: ["Market Entry Strategy", "Growth Strategy", "Corporate Portfolio Strategy", "Strategic Planning"],
    related: ["digital-transformation", "mergers-acquisitions"]
  },
  'digital-transformation': {
    title: "Digital Transformation",
    heroImage: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=2070",
    subtitle: "Reimagining business for the digital age.",
    content: "Digital is no longer a department; it's the fabric of modern business. We guide clients through complex digital migrations, legacy system modernization, and the adoption of AI-driven workflows.",
    features: ["Cloud Migration", "Process Automation", "Digital Customer Experience", "Agile Transformation"],
    related: ["data-analytics", "strategy-solutions"]
  },
  'data-analytics': {
    title: "Data & Analytics",
    heroImage: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070",
    subtitle: "Turning information into competitive advantage.",
    content: "In a world awash with data, insights are scarce. Our advanced analytics team builds predictive models and data infrastructures that empower decision-makers with real-time intelligence.",
    features: ["Predictive Modeling", "Business Intelligence", "Data Governance", "AI Implementation"],
    related: ["digital-transformation", "marketing-growth"]
  },
  'marketing-growth': {
    title: "Marketing & Growth",
    heroImage: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2015",
    subtitle: "Accelerating customer acquisition and retention.",
    content: "We combine creative strategy with rigorous performance marketing to optimize the entire customer lifecycle. Our approach ensures that every marketing dollar drives measurable value.",
    features: ["Brand Strategy", "Customer Acquisition", "Loyalty Programs", "Sales Force Effectiveness"],
    related: ["data-analytics", "strategy-solutions"]
  },
  'mergers-acquisitions': {
    title: "Mergers & Acquisitions",
    heroImage: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=2071",
    subtitle: "Maximizing value throughout the deal lifecycle.",
    content: "From target screening to post-merger integration, we support clients at every stage of the transaction. Our focus is on realizing synergies and minimizing operational disruption.",
    features: ["Due Diligence", "Valuation", "Integration Planning", "Divestitures"],
    related: ["strategy-solutions", "financial-services"]
  },
  'sustainability': {
    title: "Sustainability",
    heroImage: "https://images.unsplash.com/photo-1466611653911-95081537e5b7?q=80&w=2070&auto=format&fit=crop",
    subtitle: "Building a resilient and responsible future.",
    content: "Sustainability is now a core driver of value. We help clients navigate the transition to net-zero, ensuring regulatory compliance while uncovering new opportunities for efficiency and innovation.",
    features: ["ESG Strategy", "Decarbonization", "Supply Chain Resilience", "Social Impact"],
    related: ["energy", "strategy-solutions"]
  }
}

export default function ServiceDetail() {
  const { id } = useParams()
  const service = CAPABILITY_DATA[id || '']

  if (!service) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-white mb-4">Service Not Found</h1>
          <Link to="/services" className="text-pw-primary hover:text-white transition-colors">Return to Services</Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-pw-bg-dark">
      {/* Hero Section with Background Image */}
      <div className="relative h-[60vh] w-full overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src={service.heroImage} 
            alt={service.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-pw-bg-dark/70" />
          <div className="absolute inset-0 bg-gradient-to-t from-pw-bg-dark via-transparent to-transparent" />
        </div>
        
        <div className="absolute inset-0 flex items-center justify-center px-6">
          <div className="max-w-7xl w-full mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <p className="text-pw-primary font-bold uppercase tracking-widest mb-4">Capabilities</p>
              <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-6">{service.title}</h1>
              <p className="text-xl md:text-2xl text-pw-text-muted max-w-3xl leading-relaxed">
                {service.subtitle}
              </p>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Content Section */}
      <div className="py-24 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-16">
          {/* Main Content */}
          <div className="lg:col-span-2">
            <h2 className="text-3xl font-bold text-white mb-8">Overview</h2>
            <p className="text-lg text-pw-text-muted leading-loose mb-12">
              {service.content}
            </p>
            
            <h3 className="text-2xl font-bold text-white mb-6">Key Focus Areas</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
              {service.features.map((feature: string, i: number) => (
                <div key={i} className="bg-pw-glass p-6 rounded-xl border border-pw-glass-border flex items-start">
                  <span className="text-pw-primary mr-3 text-xl">•</span>
                  <span className="text-pw-text-muted font-medium">{feature}</span>
                </div>
              ))}
            </div>

            <AnimatedButton onClick={() => window.location.href='/book-consultation'}>
              Speak with an Expert
            </AnimatedButton>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1 space-y-8">
            <div className="bg-pw-glass p-8 rounded-2xl border border-pw-glass-border">
              <h3 className="text-xl font-bold text-white mb-4">Related Capabilities</h3>
              <div className="flex flex-col space-y-3">
                {service.related.map((rel: string) => {
                  const relService = CAPABILITY_DATA[rel]
                  if (!relService) return null
                  return (
                    <Link 
                      key={rel} 
                      to={`/services/${rel}`}
                      className="text-pw-text-muted hover:text-pw-primary transition-colors flex items-center justify-between group"
                    >
                      {relService.title}
                      <span className="opacity-0 group-hover:opacity-100 transition-opacity">→</span>
                    </Link>
                  )
                })}
              </div>
            </div>

            <div className="bg-gradient-to-br from-pw-primary/20 to-pw-glass p-8 rounded-2xl border border-pw-glass-border">
              <h3 className="text-xl font-bold text-white mb-4">Download Report</h3>
              <p className="text-sm text-pw-text-muted mb-6">
                Get our latest industry insights on {service.title.toLowerCase()}.
              </p>
              <button className="w-full py-3 bg-pw-primary text-pw-bg-dark font-bold uppercase tracking-wider text-xs rounded-lg hover:bg-pw-primary-light transition-colors">
                Download PDF
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}


