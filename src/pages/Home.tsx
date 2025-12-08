import { motion } from 'framer-motion'
import AnimatedButton from '../components/AnimatedButton'
import { Link } from 'react-router-dom'

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Section - Corporate Impact */}
      <div className="relative h-[85vh] flex items-center justify-center px-6 overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
            <img 
              src="https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2069&auto=format&fit=crop" 
              alt="Corporate Architecture" 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-pw-bg-dark/60 via-pw-bg-dark/40 to-transparent" />
        </div>

        <div className="max-w-7xl w-full mx-auto relative z-10 text-center md:text-left">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl"
          >
            <p className="text-pw-primary font-bold uppercase tracking-widest mb-4">Strategy • Growth • Innovation</p>
            <h1 className="text-5xl md:text-7xl font-extrabold leading-tight mb-8 tracking-tight text-white">
              Unlock Better <br />
              <span className="text-pw-primary">
                Growth
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-pw-text-muted mb-10 max-w-2xl leading-relaxed">
              We combine deep industry expertise with rigorous analysis to help leaders build sustainable, profitable businesses.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <AnimatedButton onClick={() => window.location.href='/contact'}>
                Start Your Transformation
              </AnimatedButton>
              <Link to="/services" className="px-8 py-4 rounded-full border border-pw-glass-border hover:bg-pw-glass-light transition-colors font-bold uppercase tracking-wider text-xs flex items-center justify-center text-white">
                Explore Capabilities
              </Link>
            </div>
          </motion.div>
        </div>
      </div>

      {/* What's New / Insights Grid (Simon-Kucher Style) */}
      <div className="bg-transparent py-24 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-4xl font-bold text-white mb-4">Latest Insights</h2>
              <p className="text-pw-text-muted max-w-2xl">Leading thinking on pricing, marketing, and commercial strategy.</p>
            </div>
            <Link to="/articles" className="text-pw-primary text-sm font-bold uppercase tracking-wider hover:text-white transition-colors hidden md:block">
              View All Insights →
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Featured Large Article */}
            <div className="md:col-span-2 relative group cursor-pointer rounded-none overflow-hidden h-[500px] bg-pw-glass border border-pw-glass-border">
              <div className="h-3/5 overflow-hidden">
                 <img 
                  src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070" 
                  alt="Data Analytics"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="p-8 h-2/5 flex flex-col justify-center bg-pw-bg-dark border-t border-pw-primary/20">
                <span className="text-pw-primary text-xs font-bold uppercase tracking-widest mb-3">Featured Report</span>
                <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-pw-primary transition-colors">
                  The Future of Pricing: AI-Driven Dynamic Models
                </h3>
                <p className="text-pw-text-muted line-clamp-2">
                  How leading firms are using artificial intelligence to optimize pricing in real-time without alienating customers.
                </p>
              </div>
            </div>

            {/* Side Articles */}
            <div className="flex flex-col gap-8">
              <div className="bg-pw-bg-dark border border-pw-glass-border p-8 h-full hover:border-pw-primary/30 transition-colors cursor-pointer group flex flex-col">
                <span className="text-pw-primary text-xs font-bold uppercase tracking-widest mb-3 block">Sustainability</span>
                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-pw-primary transition-colors">
                  Green Premium or Green Discount?
                </h3>
                <p className="text-sm text-pw-text-muted mb-4 flex-grow">
                  Analyzing consumer willingness to pay for sustainable products in 2025.
                </p>
                 <span className="text-xs font-bold uppercase tracking-wider text-white group-hover:text-pw-primary">Read More →</span>
              </div>
              <div className="bg-pw-bg-dark border border-pw-glass-border p-8 h-full hover:border-pw-primary/30 transition-colors cursor-pointer group flex flex-col">
                <span className="text-pw-primary text-xs font-bold uppercase tracking-widest mb-3 block">Healthcare</span>
                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-pw-primary transition-colors">
                  Value-Based Care Models
                </h3>
                <p className="text-sm text-pw-text-muted mb-4 flex-grow">
                  Transitioning from fee-for-service to outcome-based reimbursement.
                </p>
                <span className="text-xs font-bold uppercase tracking-wider text-white group-hover:text-pw-primary">Read More →</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Industries We Serve - "Our Industries" Block */}
      <div className="py-24 px-6 bg-transparent">
        <div className="max-w-7xl mx-auto">
          <div className="mb-16 text-center md:text-left">
            <h2 className="text-4xl font-bold text-white mb-6">Industries We Serve</h2>
            <p className="text-xl text-pw-text-muted max-w-3xl">
              Deep expertise across sectors allows us to provide tailored, actionable strategies.
            </p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-1">
            {[
              { name: "Consumer Products", img: "https://images.unsplash.com/photo-1556740738-b6a63e27c4df?q=80&w=2070", desc: "Retail, Fashion, FMCG" },
              { name: "Financial Services", img: "https://images.unsplash.com/photo-1559526324-4b87b5e36e44?q=80&w=2071", desc: "Banking, Insurance, Fintech" },
              { name: "Industrials", img: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=2070", desc: "Manufacturing, Logistics" },
              { name: "Healthcare", img: "https://images.unsplash.com/photo-1516549655169-df83a0774514?q=80&w=2070", desc: "Pharma, MedTech, Providers" },
              { name: "Technology", img: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=2070", desc: "Software, Media, Telecom" },
              { name: "Energy", img: "https://images.unsplash.com/photo-1466611653911-95081537e5b7?q=80&w=2070", desc: "Oil & Gas, Renewables, Utilities" }
            ].map((ind, i) => (
              <Link to="/industries" key={i} className="group relative h-80 overflow-hidden block">
                <img 
                  src={ind.img} 
                  alt={ind.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-pw-bg-dark/50 to-pw-bg-dark/20 group-hover:via-pw-bg-dark/40 transition-all duration-500" />
                <div className="absolute inset-0 p-8 flex flex-col justify-end">
                  <h3 className="text-2xl font-bold text-white group-hover:text-pw-primary transition-colors mb-2">
                    {ind.name}
                  </h3>
                  <p className="text-pw-text-muted text-sm opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                    {ind.desc}
                  </p>
                  <div className="w-8 h-1 bg-pw-primary mt-4 transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Value Proposition - "How We Help" */}
      <div className="py-24 bg-white/5">
        <div className="max-w-7xl mx-auto px-6">
             <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                <div>
                    <h2 className="text-4xl font-bold text-white mb-8">Better Growth Starts Here</h2>
                    <p className="text-lg text-pw-text-muted mb-8 leading-relaxed">
                        ProfitWise is a global consultancy focused on unlocking better growth that drives measurable revenue and profit for our clients.
                    </p>
                    <p className="text-lg text-pw-text-muted mb-8 leading-relaxed">
                         We achieve this by optimizing every lever of your commercial strategy – product, price, innovation, marketing, and sales.
                    </p>
                    <Link to="/about" className="text-pw-primary font-bold uppercase tracking-wider hover:text-white transition-colors">
                        More About Us →
                    </Link>
                </div>
                <div className="grid grid-cols-2 gap-4">
                    <div className="bg-pw-bg-dark p-8 border-l-4 border-pw-primary">
                        <h4 className="text-4xl font-bold text-white mb-2">100%</h4>
                        <p className="text-sm text-pw-text-muted uppercase tracking-wider">Focus on Growth</p>
                    </div>
                    <div className="bg-pw-bg-dark p-8 border-l-4 border-pw-primary">
                        <h4 className="text-4xl font-bold text-white mb-2">50+</h4>
                        <p className="text-sm text-pw-text-muted uppercase tracking-wider">Global Offices</p>
                    </div>
                    <div className="bg-pw-bg-dark p-8 border-l-4 border-pw-primary">
                        <h4 className="text-4xl font-bold text-white mb-2">30Y</h4>
                        <p className="text-sm text-pw-text-muted uppercase tracking-wider">Track Record</p>
                    </div>
                    <div className="bg-pw-bg-dark p-8 border-l-4 border-pw-primary">
                        <h4 className="text-4xl font-bold text-white mb-2">500bps</h4>
                        <p className="text-sm text-pw-text-muted uppercase tracking-wider">Avg. Profit Incr.</p>
                    </div>
                </div>
             </div>
        </div>
      </div>

      {/* CTA Section - "Join Us" Style */}
      <div className="relative py-32 px-6 text-center overflow-hidden">
        <div className="absolute inset-0 z-0">
             <img 
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=2070" 
              alt="Team" 
              className="w-full h-full object-cover"
            />
             <div className="absolute inset-0 bg-pw-bg-dark/40" />
        </div>
        
        <div className="relative z-10 max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Ready to unlock your potential?</h2>
          <p className="text-xl text-pw-text-muted mb-10 max-w-2xl mx-auto">
            Whether you are a client seeking growth or a professional seeking a career, we want to hear from you.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <AnimatedButton onClick={() => window.location.href='/contact'}>
                Contact Our Experts
            </AnimatedButton>
             <Link to="/careers" className="px-8 py-4 rounded-full border border-white/20 hover:bg-white/10 transition-colors font-bold uppercase tracking-wider text-xs flex items-center justify-center text-white">
                Join Our Team
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
