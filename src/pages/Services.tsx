import { motion } from 'framer-motion'
import { useEffect } from 'react'
import AnimatedButton from '../components/AnimatedButton'
import AnimatedCard from '../components/AnimatedCard'
import { useNavigate } from 'react-router-dom'

// Placeholder images for services using corporate/business aesthetic
const IMAGES = {
  strategy: "https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=2070&auto=format&fit=crop",
  digital: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=2070&auto=format&fit=crop",
  data: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop",
  marketing: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2015&auto=format&fit=crop",
  custom: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=2070&auto=format&fit=crop",
  training: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?q=80&w=2070&auto=format&fit=crop"
}

const services = [
  {
    title: 'Smart Strategy Solutions',
    description: 'Build future-focused strategies that drive growth.',
    image: IMAGES.strategy,
    features: [
      'Identify new expansion opportunities',
      'Optimize operations for speed and efficiency',
      'Detect risks early to stay prepared',
      'Strategic roadmap development'
    ],
  },
  {
    title: 'Digital Upgrade Services',
    description: 'Modernize your business with seamless digital integration.',
    image: IMAGES.digital,
    features: [
      'Automate repetitive tasks for smoother workflows',
      'Integrate systems for seamless operations',
      'Shift to secure, scalable cloud platforms',
      'Host innovation sessions for team adoption'
    ],
  },
  {
    title: 'Data & Insights Services',
    description: 'Use predictive analytics to guide smarter decisions.',
    image: IMAGES.data,
    features: [
      'Access clear, real-time performance dashboards',
      'Maintain accurate, secure, and reliable data',
      'Track industry trends to stay ahead',
      'Data-driven decision making'
    ],
  },
  {
    title: 'Marketing & Growth',
    description: 'Understand customer behavior for targeted growth.',
    image: IMAGES.marketing,
    features: [
      'Strengthen and streamline the sales funnel',
      'Build a powerful and consistent digital presence',
      'Craft compelling brand stories that convert',
      'Customer behavior analysis'
    ],
  },
  {
    title: 'Custom Solutions',
    description: 'Develop tailored software and tools for unique needs.',
    image: IMAGES.custom,
    features: [
      'Implement AI-driven solutions',
      'Ensure systems work together smoothly',
      'Create reporting tools for easy insights',
      'Bespoke software development'
    ],
  },
  {
    title: 'Training & Support',
    description: 'Equip leaders and teams for long-term success.',
    image: IMAGES.training,
    features: [
      'Equip leaders with modern leadership skills',
      'Train teams to work confidently with data',
      'Guide organizations through digital transitions',
      'Ongoing operational support'
    ],
  },
]

export default function Services() {
  const navigate = useNavigate()

  // Scroll to service if hash is present
  useEffect(() => {
    const hash = window.location.hash.replace('#', '')
    if (hash) {
      setTimeout(() => {
        const element = document.getElementById(hash)
        if (element) {
          const headerOffset = 180
          const elementPosition = element.getBoundingClientRect().top
          const offsetPosition = elementPosition + window.pageYOffset - headerOffset

          window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth'
          })
        }
      }, 100)
    }
  }, [])

  return (
    <div className="min-h-screen px-6 py-20">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="tracking-[0.3em] uppercase text-sm text-pw-primary font-bold mb-4"
          >
            Our Capabilities
          </motion.p>
          <h1 className="text-5xl md:text-6xl font-extrabold mb-6 heading-primary">
            Comprehensive Solutions
          </h1>
          <p className="text-xl max-w-3xl mx-auto text-pw-muted leading-relaxed">
            Designed to help your business grow with clarity and confidence.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {services.map((service, index) => {
            // Generate ID that matches Home page links
            let serviceId = ''
            if (service.title === 'Smart Strategy Solutions') {
              serviceId = 'smart-strategy'
            } else if (service.title === 'Digital Upgrade Services') {
              serviceId = 'digital-upgrade'
            } else if (service.title === 'Marketing & Growth') {
              serviceId = 'marketing-growth'
            } else {
              serviceId = service.title.toLowerCase()
                .replace(/\s+/g, '-')
                .replace(/&/g, '')
                .replace(/[^a-z0-9-]/g, '')
            }
            
            return (
              <AnimatedCard
                key={index}
                id={serviceId}
                delay={index * 0.1}
                variant="slideUp"
                className="group overflow-hidden h-full !bg-pw-glass hover:!bg-transparent transition-colors duration-500 scroll-mt-44"
                style={{ backdropFilter: 'blur(10px)' }}
              >
              <div className="h-full flex flex-col">
                {/* Image Header */}
                <div className="relative h-48 overflow-hidden">
                  <img 
                    src={service.image} 
                    alt={service.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                </div>

                <div className="p-8 flex-grow flex flex-col">
                  <div className="flex items-center gap-3 mb-4">
                  <div 
                      className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold"
                    style={{ backgroundColor: 'var(--pw-primary)', color: 'var(--pw-bg-dark)' }}
                  >
                      {index + 1}
                    </div>
                    <h3 className="text-xl font-bold text-pw-text group-hover:text-pw-primary transition-colors">
                      {service.title}
                    </h3>
                  </div>
                  
                  <p className="mb-6 text-pw-muted text-sm leading-relaxed flex-grow">
                    {service.description}
                  </p>
                  
                  <ul className="space-y-3 mb-8 border-t border-white/5 pt-6">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start text-xs text-pw-muted">
                        <span className="mr-2 text-pw-primary flex-shrink-0 mt-0.5">●</span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                  
                  <AnimatedButton
                    variant="outline"
                    className="w-full mt-auto text-xs"
                    onClick={() => navigate('/contact')}
                  >
                    Get Started
                  </AnimatedButton>
                </div>
                </div>
              </AnimatedCard>
            )
          })}
        </div>

        {/* CTA */}
        <div className="max-w-4xl mx-auto text-center">
            <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
            className="p-12 rounded-3xl border border-pw-glass-border bg-pw-glass backdrop-blur-xl"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6 heading-primary">
              Ready to Transform Your Business?
            </h2>
            <p className="text-lg text-pw-muted mb-8 max-w-2xl mx-auto">
              Let's discuss how ProfitWise can help you achieve your specific goals.
            </p>
              <AnimatedButton onClick={() => navigate('/contact')}>
              Contact Us
              </AnimatedButton>
            </motion.div>
          </div>
      </div>
    </div>
  )
}
