import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

// Match the IDs in Layout.tsx routes to ensure deep linking works
const industries = [
  {
    id: 'consumer-products',
    title: "Consumer Products & Retail",
    description: "Navigating shifting consumer behaviors and digital disruption in retail markets.",
    image: "https://images.unsplash.com/photo-1556740738-b6a63e27c4df?q=80&w=2070&auto=format&fit=crop"
  },
  {
    id: 'technology-digital-services',
    title: "Technology & Digital Services",
    description: "Scaling platforms, digital transformation, and monetizing digital assets effectively.",
    image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=2070&auto=format&fit=crop"
  },
  {
    id: 'manufacturing-industrial',
    title: "Manufacturing & Industrial",
    description: "Optimizing supply chains, manufacturing processes, and industrial operations for the future.",
    image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=2070&auto=format&fit=crop"
  },
  {
    id: 'healthcare-life-sciences',
    title: "Healthcare & Life Sciences",
    description: "Improving outcomes through operational excellence and strategic healthcare solutions.",
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=2070&auto=format&fit=crop"
  },
  {
    id: 'hospitality-travel',
    title: "Hospitality & Travel",
    description: "Enhancing guest experiences and optimizing operations in the hospitality and travel sectors.",
    image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?q=80&w=2070&auto=format&fit=crop"
  },
  {
    id: 'professional-services',
    title: "Professional Services",
    description: "Strategic growth and operational excellence for professional service firms.",
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=2070&auto=format&fit=crop"
  },
  {
    id: 'startups-emerging-businesses',
    title: "Startups & Emerging Businesses",
    description: "Supporting rapid growth, scaling operations, and building sustainable business models.",
    image: "https://images.unsplash.com/photo-1559136555-9303baea8ebd?q=80&w=2070&auto=format&fit=crop"
  },
  {
    id: 'sustainability-esg',
    title: "Sustainability & ESG-Focused Sectors",
    description: "Transitioning to sustainable practices while maintaining profitability and compliance.",
    image: "https://images.unsplash.com/photo-1466611653911-95081537e5b7?q=80&w=2070&auto=format&fit=crop"
  }
]

export default function Industries() {
  return (
    <div className="min-h-screen py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-16"
        >
          <p className="text-pw-primary font-bold uppercase tracking-widest mb-4">Expertise</p>
          <h1 className="text-5xl md:text-6xl font-extrabold text-white mb-8">Industries We Serve</h1>
          <p className="text-xl text-pw-text-muted max-w-3xl leading-relaxed">
            We bring deep sector expertise to help you navigate complex market dynamics. 
            Our specialized teams understand the unique challenges and opportunities within your industry.
          </p>
        </motion.div>

        {/* Tight Grid Layout matching Services Page */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-1">
          {industries.map((ind, i) => (
            <Link 
              to={`/industries/${ind.id}`}
              key={i}
              className="group relative h-80 overflow-hidden block"
            >
              {/* Background Image */}
              <img 
                src={ind.image} 
                alt={ind.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-pw-bg-dark/50 to-pw-bg-dark/20 group-hover:via-pw-bg-dark/40 transition-all duration-500" />
              
              {/* Content */}
              <div className="absolute inset-0 p-8 flex flex-col justify-end">
                <div className="w-12 h-1 bg-pw-primary mb-6 transform origin-left scale-x-100 group-hover:scale-x-150 transition-transform" />
                
                <h3 className="text-2xl font-bold text-white group-hover:text-pw-primary transition-colors mb-3">
                  {ind.title}
                </h3>
                
                <p className="text-pw-text-muted text-sm opacity-90 leading-relaxed">
                  {ind.description}
                </p>

                <div className="mt-6 flex items-center text-xs font-bold text-white uppercase tracking-widest opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                  View Sector <span className="ml-2">→</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
