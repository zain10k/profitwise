import { motion } from 'framer-motion'
import AnimatedCard from '../components/AnimatedCard'

const stats = [
  { number: '10K+', label: 'Active Users' },
  { number: '50+', label: 'Countries' },
  { number: '99.9%', label: 'Uptime' },
  { number: '24/7', label: 'Support' },
]

const team = [
  {
    name: 'Sarah Johnson',
    role: 'CEO & Founder',
    description: '10+ years in fintech',
    gradient: 'from-blue-500 to-cyan-500',
  },
  {
    name: 'Michael Chen',
    role: 'CTO',
    description: 'Former Google engineer',
    gradient: 'from-purple-500 to-pink-500',
  },
  {
    name: 'Emily Rodriguez',
    role: 'Head of Design',
    description: 'Award-winning designer',
    gradient: 'from-orange-500 to-red-500',
  },
]

export default function About() {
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
            About <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">ProfitWise</span>
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            We're on a mission to empower businesses with intelligent financial tools
          </p>
        </motion.div>

        {/* Story Section */}
        <div className="mb-20">
          <AnimatedCard delay={0.1}>
            <div className="p-8 md:p-12">
              <motion.h2
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="text-3xl font-bold text-gray-900 dark:text-white mb-6"
              >
                Our Story
              </motion.h2>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="space-y-4 text-lg text-gray-600 dark:text-gray-400 leading-relaxed"
              >
                <p>
                  Founded in 2020, ProfitWise was born from a simple observation: businesses
                  struggle with financial management and growth planning. We set out to create
                  a platform that makes complex financial operations simple and accessible.
                </p>
                <p>
                  Today, we serve thousands of businesses worldwide, helping them make data-driven
                  decisions, optimize their finances, and achieve sustainable growth. Our team of
                  experts combines cutting-edge technology with deep financial expertise to deliver
                  solutions that truly make a difference.
                </p>
                <p>
                  We believe that every business, regardless of size, deserves access to enterprise-grade
                  financial tools. That's why we've built ProfitWise to be powerful yet intuitive,
                  comprehensive yet affordable.
                </p>
              </motion.div>
            </div>
          </AnimatedCard>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-20">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.5 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.05 }}
              className="text-center"
            >
              <AnimatedCard delay={index * 0.1}>
                <div className="p-6">
                  <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 + 0.3 }}
                    className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-2"
                  >
                    {stat.number}
                  </motion.div>
                  <div className="text-gray-600 dark:text-gray-400 font-medium">
                    {stat.label}
                  </div>
                </div>
              </AnimatedCard>
            </motion.div>
          ))}
        </div>

        {/* Team Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white text-center mb-12">
            Our Team
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {team.map((member, index) => (
              <AnimatedCard key={index} delay={index * 0.1}>
                <div className="p-8 text-center">
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    className={`w-24 h-24 mx-auto mb-4 rounded-full bg-gradient-to-br ${member.gradient} flex items-center justify-center text-4xl font-bold text-white shadow-lg`}
                  >
                    {member.name.charAt(0)}
                  </motion.div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                    {member.name}
                  </h3>
                  <p className="text-blue-600 dark:text-blue-400 font-semibold mb-2">
                    {member.role}
                  </p>
                  <p className="text-gray-600 dark:text-gray-400 text-sm">
                    {member.description}
                  </p>
                </div>
              </AnimatedCard>
            ))}
          </div>
        </motion.div>

        {/* Values */}
        <AnimatedCard delay={0.2}>
          <div className="p-8 md:p-12">
            <motion.h2
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-3xl font-bold text-gray-900 dark:text-white mb-8"
            >
              Our Values
            </motion.h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { title: 'Innovation', desc: 'We constantly push boundaries to deliver cutting-edge solutions' },
                { title: 'Integrity', desc: 'We build trust through transparency and honest communication' },
                { title: 'Excellence', desc: 'We strive for perfection in every feature and interaction' },
              ].map((value, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="text-center"
                >
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                    {value.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400">
                    {value.desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </AnimatedCard>
      </div>
    </div>
  )
}
