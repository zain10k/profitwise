import { motion } from 'framer-motion'
import AnimatedCard from '../components/AnimatedCard'
import AnimatedButton from '../components/AnimatedButton'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const faqs = [
  {
    category: 'Services',
    questions: [
      {
        question: 'What services does ProfitWise offer?',
        answer: 'We provide six core service areas: strategic planning and growth solutions, digital transformation and automation, data analytics and business intelligence, marketing optimization and customer growth, custom software development, and comprehensive training programs. Each service is designed to address specific business challenges while driving measurable results.'
      },
      {
        question: 'How do you approach strategy development?',
        answer: 'Our strategic approach begins with understanding your unique business context and goals. We analyze market opportunities, assess operational efficiency, identify potential risks, and create actionable roadmaps. Our methodology combines industry expertise with data-driven insights to ensure strategies are both ambitious and achievable.'
      },
      {
        question: 'What is included in Digital Upgrade Services?',
        answer: 'Digital upgrades encompass workflow automation to eliminate manual processes, system integration for seamless data flow, cloud migration for scalability and security, and change management to ensure smooth adoption. We focus on practical technology solutions that deliver immediate value while building long-term capabilities.'
      },
      {
        question: 'Can you help with data analytics and insights?',
        answer: 'Absolutely. We help businesses transform raw data into actionable intelligence through custom dashboards, predictive analytics, and trend analysis. Our solutions enable real-time decision-making, improve data quality and governance, and help you stay ahead of industry developments.'
      }
    ]
  },
  {
    category: 'Working With Us',
    questions: [
      {
        question: 'How does ProfitWise differ from other consultancies?',
        answer: 'What sets us apart is our commitment to simplicity and partnership. While others may deliver complex reports, we focus on practical solutions you can implement immediately. We prioritize your goals, maintain transparent communication, and ensure you understand every recommendation. Our approach is collaborative, not prescriptive.'
      },
      {
        question: 'What is your approach to business growth?',
        answer: 'We believe sustainable growth comes from combining experience with innovation. Our process involves understanding your current state, identifying opportunities, and creating clear pathways forward. We emphasize practical guidance over theoretical frameworks, ensuring every recommendation is actionable and aligned with your resources.'
      },
      {
        question: 'Do you provide ongoing support?',
        answer: 'Yes, we offer continuous support through our training and operational assistance programs. This includes leadership development, team skill-building, change management during transitions, and long-term operational guidance. We\'re committed to your success beyond the initial engagement.'
      },
      {
        question: 'How do you ensure solutions are tailored to our needs?',
        answer: 'Every engagement starts with deep discovery of your specific challenges, goals, and constraints. We don\'t use one-size-fits-all templates. Instead, we build custom solutions that reflect your industry, company culture, and unique situation. Your input shapes every recommendation we make.'
      }
    ]
  },
  {
    category: 'Getting Started',
    questions: [
      {
        question: 'How do I get in touch with ProfitWise?',
        answer: 'You can reach us by email at info@profitwiseconsultants.com, call us at +44 (0) 20 8150 1689, or visit our office at Unit 6A, Firtree House, 4 Creek Road, IG11 0JH. Alternatively, use our contact form to send a detailed message, and we\'ll respond promptly to discuss your needs.'
      },
      {
        question: 'What happens after I contact you?',
        answer: 'After your initial contact, we\'ll schedule a consultation to understand your challenges and objectives. This conversation helps us determine how we can best support you. We\'ll then propose a tailored approach, discuss timelines and investment, and answer any questions before moving forward.'
      },
      {
        question: 'Do you work with businesses of all sizes?',
        answer: 'Yes, we work with organizations ranging from startups to established enterprises. Our solutions are designed to scale and adapt to different business contexts. Whether you\'re building foundational processes or optimizing existing operations, we tailor our approach to your stage and scale.'
      },
      {
        question: 'What industries do you serve?',
        answer: 'Our methodologies apply across diverse sectors. While our core principles remain consistent, we adapt our strategies to industry-specific challenges, regulations, and market dynamics. We bring cross-industry insights that often reveal opportunities others might miss.'
      }
    ]
  }
]

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)
  const navigate = useNavigate()

  const toggleQuestion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  let questionIndex = 0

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
            Frequently Asked Questions
          </motion.p>
          <h1 className="text-5xl md:text-6xl font-extrabold mb-6 heading-primary">
            Got Questions?
          </h1>
          <p className="text-xl max-w-3xl mx-auto text-pw-muted leading-relaxed">
            Find answers to common questions about our services, approach, and how we can help your business grow.
          </p>
        </motion.div>

        {/* FAQ Sections */}
        <div className="space-y-12 mb-20">
          {faqs.map((category, categoryIndex) => (
            <motion.div
              key={categoryIndex}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: categoryIndex * 0.1 }}
            >
              <h2 className="text-3xl font-bold mb-8 heading-primary">
                {category.category}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {category.questions.map((faq, qIndex) => {
                  const currentIndex = questionIndex++
                  const isOpen = openIndex === currentIndex
                  
                  return (
                    <AnimatedCard
                      key={qIndex}
                      delay={0}
                      variant="slideUp"
                      className="!bg-pw-glass hover:!bg-transparent transition-colors duration-300 border border-pw-glass-border cursor-pointer h-full"
                      onClick={() => toggleQuestion(currentIndex)}
                    >
                      <div className="p-6 h-full flex flex-col">
                        <div className="flex items-start justify-between gap-4 mb-4">
                          <h3 className="text-lg font-bold text-pw-text flex-1 group-hover:text-pw-primary transition-colors">
                            {faq.question}
                          </h3>
                          <motion.div
                            animate={{ rotate: isOpen ? 180 : 0 }}
                            transition={{ duration: 0.3 }}
                            className="text-pw-primary text-xl flex-shrink-0 mt-1"
                          >
                            ▼
                          </motion.div>
                        </div>
                        <motion.div
                          initial={false}
                          animate={{
                            height: isOpen ? 'auto' : 0,
                            opacity: isOpen ? 1 : 0,
                            marginTop: isOpen ? 12 : 0
                          }}
                          transition={{ duration: 0.3 }}
                          className="overflow-hidden flex-grow"
                        >
                          <p className="text-pw-muted leading-relaxed text-sm">
                            {faq.answer}
                          </p>
                        </motion.div>
                      </div>
                    </AnimatedCard>
                  )
                })}
              </div>
            </motion.div>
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
            <h3 className="text-2xl font-bold mb-4 heading-primary">
              Still have questions?
            </h3>
            <p className="text-pw-muted mb-6 leading-relaxed">
              We're here to help. Reach out to us and let's discuss how ProfitWise can help you achieve your specific goals.
            </p>
            <AnimatedButton onClick={() => navigate('/contact')}>
              Contact Us
            </AnimatedButton>
          </AnimatedCard>
        </motion.div>
      </div>
    </div>
  )
}
