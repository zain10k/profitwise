import { motion } from 'framer-motion'
import AnimatedButton from '../components/AnimatedButton'
import AnimatedCard from '../components/AnimatedCard'
import { useNavigate } from 'react-router-dom'

// Placeholder images from Unsplash for a corporate aesthetic
const IMAGES = {
  strategy: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=2070&auto=format&fit=crop",
  digital: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=2070&auto=format&fit=crop",
  growth: "https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=2070&auto=format&fit=crop",
  meeting: "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?q=80&w=2070&auto=format&fit=crop"
}

const featuredServices = [
  {
    title: 'Smart Strategy Solutions',
    description: 'Build future-focused strategies that drive growth and identify new expansion opportunities.',
    image: IMAGES.strategy,
    link: '/services#smart-strategy'
  },
  {
    title: 'Digital Upgrade Services',
    description: 'Modernize your business with seamless digital integration and automated workflows.',
    image: IMAGES.digital,
    link: '/services#digital-upgrade'
  },
  {
    title: 'Marketing & Growth',
    description: 'Understand customer behavior and craft compelling brand stories that convert.',
    image: IMAGES.growth,
    link: '/services#marketing-growth'
  }
]

export default function Home() {
  const navigate = useNavigate()

  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* Hero Section */}
      <section className="relative flex min-h-[90vh] items-center px-6 py-16 sm:px-12">
        <div className="max-w-7xl mx-auto w-full">
          <div className="space-y-8 z-10 max-w-4xl">
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="tracking-[0.3em] uppercase text-sm text-pw-primary font-bold"
              style={{
                textShadow: '0 0 10px rgba(212, 160, 55, 0.8), 0 0 20px rgba(212, 160, 55, 0.6), 0 0 30px rgba(212, 160, 55, 0.4)'
              }}
            >
              ProfitWise Consultancy
            </motion.p>
            
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.1 }}
              className="text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-extrabold leading-[1.1] tracking-wide"
            >
              <span className="text-transparent bg-gradient-to-r from-[#d4a037] via-[#eac97e] to-[#d4a037] bg-clip-text block">
                Wisdom-Powered Business Solutions.
              </span>
            </motion.h1>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.2 }}
              className="text-xl text-pw-muted leading-relaxed max-w-xl border-l-2 border-pw-primary pl-6"
            >
              Harness experience, insight, and innovation to drive your business forward.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.4 }}
              className="flex flex-wrap gap-4 pt-4"
            >
              <AnimatedButton onClick={() => navigate('/services')}>
                Our Services
              </AnimatedButton>
              <AnimatedButton variant="outline" onClick={() => navigate('/about')}>
                About Us
              </AnimatedButton>
            </motion.div>
          </div>
          
          {/* Empty div to balance grid if needed, or used for hero graphic placement */}
          <div className="hidden lg:block"></div>
        </div>
        
        {/* Scroll Indicator */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="absolute bottom-10 left-1/2 transform -translate-x-1/2 text-pw-muted text-sm tracking-widest uppercase"
        >
          Scroll to Explore
        </motion.div>
      </section>

      {/* Featured Capabilities Section - Transparent Background */}
      <section className="relative px-6 py-24 sm:px-12 border-t border-white/5 bg-transparent">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4 heading-primary">
              Our Capabilities
            </h2>
            <div className="h-1 w-20 bg-pw-primary rounded-full"></div>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredServices.map((service, index) => (
              <AnimatedCard
                key={index}
                delay={index * 0.15}
                variant="slideUp"
                className="group overflow-hidden h-full !bg-pw-glass hover:!bg-transparent transition-colors duration-500"
                style={{ backdropFilter: 'blur(10px)' }}
              >
                <div className="h-full flex flex-col">
                  {/* Image Container */}
                  <div className="relative h-48 overflow-hidden">
                    {/* Removed the overlay that was making it b&w/tinted */}
                    <img 
                      src={service.image} 
                      alt={service.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                  </div>
                  
                  <div className="p-8 flex-grow flex flex-col">
                    <h3 className="text-xl font-bold mb-3 text-pw-text group-hover:text-pw-primary transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-pw-muted text-sm leading-relaxed mb-6 flex-grow">
                      {service.description}
                    </p>
                    <button
                      onClick={() => navigate(service.link)}
                      className="text-pw-primary font-semibold text-sm uppercase tracking-wide flex items-center gap-2 hover:text-pw-primary-light transition-colors cursor-pointer"
                    >
                      Learn More <span className="transform transition-transform group-hover:translate-x-1">→</span>
                    </button>
                  </div>
                </div>
              </AnimatedCard>
            ))}
          </div>
          
          <div className="mt-12 text-center">
            <AnimatedButton variant="outline" onClick={() => navigate('/services')}>
              View All Services
            </AnimatedButton>
          </div>
        </div>
      </section>

      {/* "Why Choose Us" - Split Layout */}
      <section className="relative px-6 py-24 sm:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Text Side */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl md:text-4xl font-bold mb-6 heading-primary">
                Why Choose ProfitWise?
              </h2>
              <p className="text-lg text-pw-muted mb-8 leading-relaxed">
                In a fast-changing world, you need more than tools—you need a trusted partner. We combine strategic thinking, modern technology, and data-driven insights to help you make smarter decisions.
              </p>
              
              <div className="space-y-6">
                {[
                  { title: 'People First', desc: 'Your goals shape our direction.' },
                  { title: 'Simplicity Matters', desc: 'Turning complex challenges into clear solutions.' },
                  { title: 'Growth Through Guidance', desc: 'We teach, empower, and walk with you.' }
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full bg-pw-glass border border-pw-glass-border flex items-center justify-center flex-shrink-0 text-pw-primary font-bold">
                      {i + 1}
                    </div>
                    <div>
                      <h4 className="text-lg font-bold text-pw-text">{item.title}</h4>
                      <p className="text-sm text-pw-muted">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Image Side */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <div className="absolute -inset-4 border-2 border-pw-primary/20 rounded-3xl transform rotate-3"></div>
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <div className="absolute inset-0 bg-pw-primary/10 mix-blend-multiply z-10"></div>
                <img 
                  src={IMAGES.meeting}
                  alt="Team meeting" 
                  className="w-full h-full object-cover"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Impact / Vision Banner */}
      <section className="relative px-6 py-32 sm:px-12 overflow-hidden">
        <div className="absolute inset-0 bg-pw-primary/10 backdrop-blur-sm z-0"></div>
        <div className="max-w-5xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-5xl font-bold mb-8 heading-primary leading-tight">
              "We transform challenges into opportunities <br/> and ideas into meaningful results."
            </h2>
            <AnimatedButton onClick={() => navigate('/contact')}>
              Partner With Us
            </AnimatedButton>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
