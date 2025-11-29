import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import AnimatedButton from '../components/AnimatedButton'

const industries = [
  {
    title: "Consumer Products",
    description: "Navigating shifting consumer behaviors and digital disruption.",
    image: "https://images.unsplash.com/photo-1556740738-b6a63e27c4df?q=80&w=2070&auto=format&fit=crop"
  },
  {
    title: "Financial Services",
    description: "Resilience and innovation in a regulated global market.",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop"
  },
  {
    title: "Healthcare & Life Sciences",
    description: "Improving outcomes through operational excellence and strategy.",
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=2070&auto=format&fit=crop"
  },
  {
    title: "Industrials",
    description: "Optimizing supply chains and manufacturing for the future.",
    image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=2070&auto=format&fit=crop"
  },
  {
    title: "Technology & Media",
    description: "Scaling platforms and monetizing digital assets effectively.",
    image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=2070&auto=format&fit=crop"
  },
  {
    title: "Energy & Sustainability",
    description: "Transitioning to green energy while maintaining profitability.",
    image: "https://images.unsplash.com/photo-1473341304170-5799a233adb2?q=80&w=2069&auto=format&fit=crop"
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

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {industries.map((ind, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="group bg-pw-glass border border-pw-glass-border rounded-2xl overflow-hidden hover:border-pw-primary/50 transition-all"
            >
              <div className="h-48 overflow-hidden relative">
                <div className="absolute inset-0 bg-pw-bg-dark/20 group-hover:bg-transparent transition-colors z-10" />
                <img 
                  src={ind.image} 
                  alt={ind.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>
              <div className="p-8">
                <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-pw-primary transition-colors">
                  {ind.title}
                </h3>
                <p className="text-pw-text-muted mb-6">{ind.description}</p>
                <Link to={`/contact`} className="text-sm font-bold text-pw-primary uppercase tracking-wider hover:text-white transition-colors">
                  Learn More →
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}


