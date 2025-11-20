import { motion } from 'framer-motion'
import AnimatedCard from '../components/AnimatedCard'
import AnimatedButton from '../components/AnimatedButton'
import { useNavigate } from 'react-router-dom'

const services = [
  {
    title: 'Financial Analytics',
    description: 'Comprehensive financial reporting and analytics to track your business performance in real-time.',
    features: ['Real-time dashboards', 'Custom reports', 'Data visualization', 'Export capabilities'],
    price: '$99/mo',
    gradient: 'from-blue-500 to-cyan-500',
    popular: false,
  },
  {
    title: 'Business Planning',
    description: 'Advanced planning tools to forecast, budget, and strategize for your business growth.',
    features: ['Forecasting models', 'Budget planning', 'Scenario analysis', 'Goal tracking'],
    price: '$199/mo',
    gradient: 'from-purple-500 to-pink-500',
    popular: true,
  },
  {
    title: 'Enterprise Suite',
    description: 'Complete financial management solution with all features and dedicated support.',
    features: ['All features included', 'Priority support', 'Custom integrations', 'Dedicated manager'],
    price: '$499/mo',
    gradient: 'from-orange-500 to-red-500',
    popular: false,
  },
]

const additionalServices = [
  {
    icon: '📈',
    title: 'Market Analysis',
    description: 'Deep insights into market trends and competitive analysis',
  },
  {
    icon: '💳',
    title: 'Payment Processing',
    description: 'Seamless payment integration and transaction management',
  },
  {
    icon: '🔐',
    title: 'Security Audit',
    description: 'Comprehensive security assessment and compliance checks',
  },
  {
    icon: '🎓',
    title: 'Training & Support',
    description: 'Expert training sessions and 24/7 customer support',
  },
]

export default function Services() {
  const navigate = useNavigate()

  return (
    <div className="min-h-screen px-4 sm:px-6 lg:px-8 py-20">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 dark:text-white mb-6">
            Our <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Services</span>
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            Choose the perfect plan for your business needs
          </p>
        </motion.div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <AnimatedCard
                delay={index * 0.1}
                className={service.popular ? 'ring-2 ring-blue-500 relative' : ''}
              >
                {service.popular && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-4 py-1 rounded-full text-sm font-semibold"
                  >
                    Most Popular
                  </motion.div>
                )}
                <div className="p-8">
                  <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${service.gradient} mb-6 flex items-center justify-center text-2xl font-bold text-white`}>
                    {service.title.charAt(0)}
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">
                    {service.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-6">
                    {service.description}
                  </p>
                  <div className="mb-6">
                    <span className="text-4xl font-bold text-gray-900 dark:text-white">
                      {service.price}
                    </span>
                  </div>
                  <ul className="space-y-3 mb-8">
                    {service.features.map((feature, idx) => (
                      <motion.li
                        key={idx}
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 + idx * 0.05 }}
                        className="flex items-center text-gray-600 dark:text-gray-400"
                      >
                        <span className="text-green-500 mr-2">✓</span>
                        {feature}
                      </motion.li>
                    ))}
                  </ul>
                  <AnimatedButton
                    variant={service.popular ? 'primary' : 'outline'}
                    className="w-full"
                    onClick={() => navigate('/contact')}
                  >
                    Get Started
                  </AnimatedButton>
                </div>
              </AnimatedCard>
            </motion.div>
          ))}
        </div>

        {/* Additional Services */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white text-center mb-12">
            Additional Services
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {additionalServices.map((service, index) => (
              <AnimatedCard key={index} delay={index * 0.1}>
                <div className="p-6 text-center">
                  <motion.div
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.6 }}
                    className="text-5xl mb-4"
                  >
                    {service.icon}
                  </motion.div>
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
                    {service.title}
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {service.description}
                  </p>
                </div>
              </AnimatedCard>
            ))}
          </div>
        </motion.div>

        {/* CTA */}
        <AnimatedCard delay={0.2}>
          <div className="p-12 text-center">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4"
            >
              Need a Custom Solution?
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-lg text-gray-600 dark:text-gray-400 mb-8"
            >
              We can create a tailored package that fits your specific business requirements
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
            >
              <AnimatedButton onClick={() => navigate('/contact')}>
                Contact Sales
              </AnimatedButton>
            </motion.div>
          </div>
        </AnimatedCard>
      </div>
    </div>
  )
}

