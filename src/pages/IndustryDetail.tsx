import { useParams, Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import AnimatedButton from '../components/AnimatedButton'

const INDUSTRY_DATA: Record<string, any> = {
  'consumer-products': {
    title: "Consumer Products & Retail",
    heroImage: "https://images.unsplash.com/photo-1556740738-b6a63e27c4df?q=80&w=2070",
    subtitle: "Navigating shifting behaviors in a digital-first world.",
    content: "Consumer brands face unprecedented volatility. From supply chain disruptions to the rise of direct-to-consumer models, we help companies adapt their value propositions and go-to-market strategies to meet the modern consumer where they are.",
    stats: [
      { label: "Digital Growth", value: "2.5x" },
      { label: "Market Reach", value: "Global" },
      { label: "Efficiency Gain", value: "30%" }
    ],
    related: ["technology-digital-services", "manufacturing-industrial"]
  },
  'technology-digital-services': {
    title: "Technology & Digital Services",
    heroImage: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=2070",
    subtitle: "Scaling platforms and monetizing digital assets.",
    content: "In the fast-paced tech sector, agility is key. We support software companies, digital service providers, and tech platforms in scaling their operations, refining their pricing models, and navigating complex M&A landscapes.",
    stats: [
      { label: "User Growth", value: "3x" },
      { label: "Churn Rate", value: "-10%" },
      { label: "Revenue", value: "+45%" }
    ],
    related: ["startups-emerging-businesses", "professional-services"]
  },
  'manufacturing-industrial': {
    title: "Manufacturing & Industrial",
    heroImage: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=2070",
    subtitle: "Optimizing manufacturing for the Industry 4.0 era.",
    content: "Industrial leaders must balance efficiency with sustainability. We help manufacturers implement smart factory technologies, optimize global supply chains, and transition to green energy sources.",
    stats: [
      { label: "Productivity", value: "+15%" },
      { label: "Energy Use", value: "-30%" },
      { label: "Uptime", value: "99.9%" }
    ],
    related: ["sustainability-esg", "consumer-products"]
  },
  'healthcare-life-sciences': {
    title: "Healthcare & Life Sciences",
    heroImage: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=2070",
    subtitle: "Improving outcomes through operational excellence.",
    content: "We work with providers, payers, and life sciences companies to improve patient outcomes while managing costs. Our expertise spans digital health implementation, clinical trial optimization, and value-based care strategies.",
    stats: [
      { label: "Patient Satisfaction", value: "+25%" },
      { label: "Cost Savings", value: "$50M+" },
      { label: "Time to Market", value: "-20%" }
    ],
    related: ["technology-digital-services", "professional-services"]
  },
  'hospitality-travel': {
    title: "Hospitality & Travel",
    heroImage: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?q=80&w=2070&auto=format&fit=crop",
    subtitle: "Enhancing guest experiences and optimizing operations.",
    content: "The hospitality and travel sectors require exceptional customer experiences and operational efficiency. We help hotels, restaurants, and travel companies optimize their operations, improve guest satisfaction, and adapt to changing market demands.",
    stats: [
      { label: "Guest Satisfaction", value: "+35%" },
      { label: "Operational Efficiency", value: "+20%" },
      { label: "Revenue Growth", value: "+28%" }
    ],
    related: ["consumer-products", "technology-digital-services"]
  },
  'professional-services': {
    title: "Professional Services",
    heroImage: "https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=2070&auto=format&fit=crop",
    subtitle: "Strategic growth and operational excellence for professional service firms.",
    content: "Professional service firms face unique challenges in scaling, talent management, and client retention. We help law firms, consulting companies, and other professional services optimize their operations, improve profitability, and grow sustainably.",
    stats: [
      { label: "Client Retention", value: "+18%" },
      { label: "Profitability", value: "+22%" },
      { label: "Efficiency", value: "+25%" }
    ],
    related: ["startups-emerging-businesses", "technology-digital-services"]
  },
  'startups-emerging-businesses': {
    title: "Startups & Emerging Businesses",
    heroImage: "https://images.unsplash.com/photo-1559136555-9303baea8ebd?q=80&w=2070&auto=format&fit=crop",
    subtitle: "Supporting rapid growth and building sustainable business models.",
    content: "Startups and emerging businesses need agile strategies to scale quickly while building sustainable operations. We help early-stage companies develop growth strategies, optimize operations, secure funding, and navigate the challenges of rapid expansion.",
    stats: [
      { label: "Growth Rate", value: "5x" },
      { label: "Funding Success", value: "85%" },
      { label: "Time to Scale", value: "-40%" }
    ],
    related: ["technology-digital-services", "professional-services"]
  },
  'sustainability-esg': {
    title: "Sustainability & ESG-Focused Sectors",
    heroImage: "https://images.unsplash.com/photo-1466611653911-95081537e5b7?q=80&w=2070&auto=format&fit=crop",
    subtitle: "Transitioning to sustainable practices while maintaining profitability.",
    content: "Sustainability and ESG are no longer optional—they're essential for long-term success. We help organizations across all sectors implement sustainable practices, meet ESG compliance requirements, and build responsible business models that drive both impact and profitability.",
    stats: [
      { label: "Carbon Reduced", value: "1M Tons" },
      { label: "ESG Score", value: "+45%" },
      { label: "ROI", value: "18%" }
    ],
    related: ["manufacturing-industrial", "consumer-products"]
  }
}

export default function IndustryDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const industry = INDUSTRY_DATA[id || '']

  if (!industry) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-white mb-4">Industry Not Found</h1>
          <Link to="/industries" className="text-pw-primary hover:text-white transition-colors">Return to Industries</Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-transparent">
      {/* Hero Section */}
      <div className="relative h-[60vh] w-full overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src={industry.heroImage} 
            alt={industry.title}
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
              <p className="text-pw-primary font-bold uppercase tracking-widest mb-4">Industries</p>
              <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-6">{industry.title}</h1>
              <p className="text-xl md:text-2xl text-pw-text-muted max-w-3xl leading-relaxed">
                {industry.subtitle}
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
            <h2 className="text-3xl font-bold text-white mb-8">Sector Overview</h2>
            <p className="text-lg text-pw-text-muted leading-loose mb-12">
              {industry.content}
            </p>
            
            {/* Impact Stats */}
            <div className="grid grid-cols-3 gap-4 mb-12">
              {industry.stats.map((stat: any, i: number) => (
                <div key={i} className="text-center p-6 bg-pw-glass rounded-xl border border-pw-glass-border">
                  <div className="text-3xl font-bold text-pw-primary mb-2">{stat.value}</div>
                  <div className="text-xs text-pw-text-muted uppercase tracking-wider">{stat.label}</div>
                </div>
              ))}
            </div>

            <AnimatedButton onClick={() => navigate('/book-consultation')}>
              Consult Our Experts
            </AnimatedButton>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1 space-y-8">
            <div className="bg-pw-glass p-8 rounded-2xl border border-pw-glass-border">
              <h3 className="text-xl font-bold text-white mb-4">Related Sectors</h3>
              <div className="flex flex-col space-y-3">
                {industry.related.map((rel: string) => {
                  const relIndustry = INDUSTRY_DATA[rel]
                  if (!relIndustry) return null
                  return (
                    <Link 
                      key={rel} 
                      to={`/industries/${rel}`}
                      className="text-pw-text-muted hover:text-pw-primary transition-colors flex items-center justify-between group"
                    >
                      {relIndustry.title}
                      <span className="opacity-0 group-hover:opacity-100 transition-opacity">→</span>
                    </Link>
                  )
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}


