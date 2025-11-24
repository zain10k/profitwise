import { motion } from 'framer-motion'
import AnimatedCard from '../components/AnimatedCard'
import AnimatedButton from '../components/AnimatedButton'
import { useNavigate } from 'react-router-dom'

const IMAGES = {
  values: "https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=2070&auto=format&fit=crop",
  strategy: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=2070&auto=format&fit=crop",
  services: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=2070&auto=format&fit=crop",
  approach: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=2070&auto=format&fit=crop"
}

const resources = [
  {
    title: 'Our Guiding Principles',
    description: 'The fundamental beliefs that shape how we work with clients and deliver results.',
    image: IMAGES.values,
    content: [
      {
        value: 'Wisdom in Action',
        description: 'Every recommendation we make is grounded in real-world experience and deep understanding of business dynamics.'
      },
      {
        value: 'People First',
        description: 'Your objectives and challenges drive our approach. We build solutions around your needs, not our preferences.'
      },
      {
        value: 'Simplicity Matters',
        description: 'Complex problems deserve clear solutions. We break down challenges into manageable, actionable steps.'
      },
      {
        value: 'Growth Through Guidance',
        description: 'We empower your team with knowledge and tools, ensuring you can sustain improvements long after we\'ve completed our work.'
      },
      {
        value: 'Integrity Always',
        description: 'Transparent communication and honest assessments form the foundation of every client relationship.'
      },
      {
        value: 'Innovation with Purpose',
        description: 'We leverage cutting-edge tools and methodologies, but only when they genuinely solve your problems.'
      }
    ]
  },
  {
    title: 'Our Strategic Foundation',
    description: 'Understanding the core beliefs that drive our mission and shape our client engagements.',
    image: IMAGES.strategy,
    content: [
      {
        value: 'Our Vision',
        description: 'We envision a business landscape where every organization has access to clear guidance and practical tools needed to thrive. We aim to transform obstacles into stepping stones and ideas into tangible outcomes.'
      },
      {
        value: 'Our Mission',
        description: 'We simplify the path to business growth. By providing actionable insights and practical solutions, we enable teams to make informed decisions and create sustainable success.'
      }
    ]
  },
  {
    title: 'Comprehensive Service Portfolio',
    description: 'An overview of our capabilities and how each service area addresses specific business needs.',
    image: IMAGES.services,
    content: [
      {
        value: 'Smart Strategy Solutions',
        description: 'Develop forward-looking strategies that identify growth opportunities, streamline operations, mitigate risks, and create clear action plans for sustainable expansion.'
      },
      {
        value: 'Digital Upgrade Services',
        description: 'Transform your operations through intelligent automation, seamless system integration, secure cloud infrastructure, and effective change management.'
      },
      {
        value: 'Data & Insights Services',
        description: 'Transform information into competitive advantage with intuitive dashboards, reliable data management, market intelligence, and evidence-based decision frameworks.'
      },
      {
        value: 'Marketing & Growth',
        description: 'Accelerate customer acquisition and retention through optimized sales processes, strong digital presence, compelling brand narratives, and customer behavior insights.'
      },
      {
        value: 'Custom Solutions',
        description: 'Build specialized tools and systems tailored to your unique requirements, including AI integration, system connectivity, and custom reporting capabilities.'
      },
      {
        value: 'Training & Support',
        description: 'Develop organizational capabilities through leadership development, data literacy programs, digital transformation support, and ongoing operational assistance.'
      }
    ]
  },
  {
    title: 'What Makes Us Different',
    description: 'Key differentiators that set our approach apart and create lasting value for our clients.',
    image: IMAGES.approach,
    content: [
      {
        value: 'Client-Centered Approach',
        description: 'Your goals and constraints shape every recommendation. We listen actively, adapt continuously, and ensure solutions fit your unique context.'
      },
      {
        value: 'Practical Solutions',
        description: 'We prioritize actionable recommendations over theoretical frameworks. Every solution is designed to be implementable with your current resources.'
      },
      {
        value: 'Empowerment Focus',
        description: 'Beyond delivering results, we ensure your team understands the why and how, building internal capabilities for sustained success.'
      },
      {
        value: 'Integrated Methodology',
        description: 'We combine strategic thinking, modern technology, and data analytics to create comprehensive solutions that address multiple business dimensions simultaneously.'
      }
    ]
  }
]

export default function Resources() {
  const navigate = useNavigate()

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
            Resources & Insights
          </motion.p>
          <h1 className="text-5xl md:text-6xl font-extrabold mb-6 heading-primary">
            Knowledge Hub
          </h1>
          <p className="text-xl max-w-3xl mx-auto text-pw-muted leading-relaxed">
            Explore our principles, strategic foundation, service capabilities, and unique approach to understand how we can help your business grow.
          </p>
        </motion.div>

        {/* Resources Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8 mb-20">
          {resources.map((resource, index) => (
            <AnimatedCard
              key={index}
              delay={index * 0.1}
              variant="slideUp"
              className="group overflow-hidden h-full !bg-pw-glass hover:!bg-transparent transition-colors duration-500"
              style={{ backdropFilter: 'blur(10px)' }}
            >
              <div className="h-full flex flex-col">
                {/* Image Container */}
                <div className="relative h-48 overflow-hidden">
                  <img 
                    src={resource.image} 
                    alt={resource.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                </div>

                <div className="p-8 flex-grow flex flex-col">
                  <h3 className="text-xl font-bold mb-3 text-pw-text group-hover:text-pw-primary transition-colors">
                    {resource.title}
                  </h3>
                  <p className="text-pw-muted text-sm leading-relaxed mb-6">
                    {resource.description}
                  </p>

                  <div className="space-y-4 flex-grow">
                    {resource.content.map((item, itemIndex) => (
                      <div key={itemIndex} className="border-l-2 border-pw-primary/30 pl-4 py-2">
                        <h4 className="text-sm font-bold text-pw-primary mb-1">
                          {item.value}
                        </h4>
                        <p className="text-xs text-pw-muted leading-relaxed">
                          {item.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </AnimatedCard>
          ))}
        </div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto text-center"
        >
          <AnimatedCard delay={0.2} variant="slideUp" className="p-12 !bg-pw-glass border border-pw-glass-border">
            <h3 className="text-3xl md:text-4xl font-bold mb-6 heading-primary">
              Ready to Transform Your Business?
            </h3>
            <p className="text-lg text-pw-muted mb-8 max-w-2xl mx-auto">
              Let's discuss how ProfitWise can help you achieve your specific goals. Harness experience, insight, and innovation to drive your business forward.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <AnimatedButton onClick={() => navigate('/contact')}>
                Contact Us
              </AnimatedButton>
              <AnimatedButton variant="outline" onClick={() => navigate('/services')}>
                View Services
              </AnimatedButton>
            </div>
          </AnimatedCard>
        </motion.div>
      </div>
    </div>
  )
}
