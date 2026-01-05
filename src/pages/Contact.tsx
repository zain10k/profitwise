import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useForm } from '@formspree/react'
import AnimatedCard from '../components/AnimatedCard'
import AnimatedButton from '../components/AnimatedButton'

const contactMethods = [
  {
    icon: '📞',
    title: 'Office No.',
    value: '+44 (0) 20 8150 1689',
    desc: 'Call us during business hours.',
    link: null,
  },
  {
    icon: '📧',
    title: 'Email Address',
    value: 'info@profitwiseconsultants.com',
    desc: 'Send us an email anytime.',
    link: null,
  },
  {
    icon: '📍',
    title: 'Headquarters',
    value: 'Unit 6A, Firtree House, 4 Creek Road, IG11 0JH',
    desc: 'Visit our main office.',
    link: 'https://maps.app.goo.gl/zzh3fEKVDSgMVUPK6?g_st=com.google.maps.preview.copy',
  },
  {
    icon: '💼',
    title: 'LinkedIn',
    value: 'Connect with us on LinkedIn',
    desc: 'Follow our company updates.',
    link: 'https://www.linkedin.com/company/profitwise-consultants-ltd/posts/?feedView=all',
  },
]

export default function Contact() {
  // Formspree form endpoint
  // Form ID: movgpdbq
  const [state, handleSubmit] = useForm("movgpdbq");

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    company: '',
    role: '',
    subject: '',
    message: '',
  })

  // Log errors when they occur
  useEffect(() => {
    if (state.errors) {
      console.error('Formspree submission error:', state.errors);
    }
  }, [state.errors]);

  if (state.succeeded) {
    return (
      <div className="min-h-screen px-6 py-20 flex items-center justify-center">
        <div className="max-w-2xl w-full">
          <AnimatedCard className="!bg-pw-glass backdrop-blur-xl border border-green-500/50 p-12 text-center">
            <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-6 border-2 border-green-500/50">
              <span className="text-4xl text-green-400">✓</span>
            </div>
            <h3 className="text-3xl font-bold text-white mb-4">Message Sent!</h3>
            <p className="text-pw-text-muted mb-8 leading-relaxed">
              Thank you for reaching out. We have received your inquiry and will be in touch shortly.
            </p>
            <AnimatedButton onClick={() => window.location.href='/'}>
              Back to Home
            </AnimatedButton>
          </AnimatedCard>
        </div>
      </div>
    )
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  return (
    <div className="min-h-screen px-6 py-20">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-24"
        >
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="tracking-[0.3em] uppercase text-sm text-pw-primary font-bold mb-4"
          >
            Contact Us
          </motion.p>
          <h1 className="text-5xl md:text-6xl font-extrabold mb-6 heading-primary">
            Get in Touch
          </h1>
          <p className="text-xl max-w-3xl mx-auto text-pw-muted leading-relaxed">
            Connect with our experts to discuss how we can help your business achieve sustainable growth.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Sidebar / Contact Info */}
          <div className="lg:col-span-4 space-y-8">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h3 className="text-2xl font-bold mb-6 text-pw-text">Connect With Us</h3>
              <p className="text-pw-muted mb-8 leading-relaxed">
                Whether you have a specific challenge or want to learn more about our capabilities, our team is ready to assist you.
              </p>
            </motion.div>

            {contactMethods.map((method, index) => (
                <AnimatedCard 
                  key={index} 
                  delay={index * 0.15}
                variant="slideLeft"
                className="!bg-pw-glass hover:!bg-transparent transition-colors duration-300 border-none"
                >
                  <div className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="text-2xl mt-1">{method.icon}</div>
                    <div>
                      <h4 className="text-lg font-bold text-pw-primary mb-1">
                      {method.title}
                      </h4>
                      <p className="text-sm text-pw-muted mb-2">{method.desc}</p>
                    {method.link ? (
                      <a
                        href={method.link}
                          className="text-pw-text hover:text-pw-primary transition-colors font-medium"
                      >
                        {method.value}
                      </a>
                    ) : (
                        <p className="whitespace-pre-line text-pw-text font-medium">
                        {method.value}
                      </p>
                    )}
                    </div>
                  </div>
                  </div>
                </AnimatedCard>
            ))}
          </div>

          {/* Main Form Area */}
          <div className="lg:col-span-8">
            <AnimatedCard delay={0.2} variant="slideRight" className="h-full !bg-pw-glass backdrop-blur-xl border border-pw-glass-border">
              <form onSubmit={handleSubmit} className="p-8 md:p-12">
                <h3 className="text-2xl font-bold mb-8 text-pw-text">Send a Message</h3>
                
                {/* Success Message Indicator */}
                <AnimatePresence>
                  {state.succeeded && (
                    <motion.div
                      initial={{ opacity: 0, y: -20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -20 }}
                      className="mb-6 p-4 rounded-lg bg-green-500/20 border border-green-500/50 flex items-center gap-3"
                    >
                      <div className="w-6 h-6 rounded-full bg-green-500 flex items-center justify-center flex-shrink-0">
                        <span className="text-white text-sm font-bold">✓</span>
                      </div>
                      <p className="text-green-400 font-medium">Form submitted successfully! Your message has been received.</p>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Error Message Indicator */}
                <AnimatePresence>
                  {state.errors && (
                    <motion.div
                      initial={{ opacity: 0, y: -20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -20 }}
                      className="mb-6 p-4 rounded-lg bg-red-500/20 border border-red-500/50 flex items-start gap-3"
                    >
                      <div className="w-6 h-6 rounded-full bg-red-500 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <span className="text-white text-sm font-bold">✕</span>
                      </div>
                      <div className="flex-1">
                        <p className="text-red-400 font-medium mb-2">Failed to submit form. Please try again.</p>
                        <p className="text-red-300 text-sm">
                          {state.errors && Array.isArray(state.errors) 
                            ? state.errors.map((e: any) => e.message).join(', ') 
                            : (state.errors as any)?.message || 'An error occurred. Please check your connection and try again.'}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  <div>
                    <label htmlFor="firstName" className="label-pw text-xs uppercase tracking-wide font-bold mb-2 block">
                      First Name *
                    </label>
                    <input
                      type="text"
                      id="firstName"
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleChange}
                      required
                      className="input-pw w-full bg-pw-bg/50 border-pw-glass-border focus:border-pw-primary transition-colors rounded-lg px-4 py-3 text-pw-text"
                    />
                  </div>
                  <div>
                    <label htmlFor="lastName" className="label-pw text-xs uppercase tracking-wide font-bold mb-2 block">
                      Last Name *
                      </label>
                      <input
                        type="text"
                      id="lastName"
                      name="lastName"
                      value={formData.lastName}
                        onChange={handleChange}
                        required
                      className="input-pw w-full bg-pw-bg/50 border-pw-glass-border focus:border-pw-primary transition-colors rounded-lg px-4 py-3 text-pw-text"
                      />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  <div>
                    <label htmlFor="email" className="label-pw text-xs uppercase tracking-wide font-bold mb-2 block">
                      Business Email *
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                      className="input-pw w-full bg-pw-bg/50 border-pw-glass-border focus:border-pw-primary transition-colors rounded-lg px-4 py-3 text-pw-text"
                    />
                  </div>
                  <div>
                    <label htmlFor="company" className="label-pw text-xs uppercase tracking-wide font-bold mb-2 block">
                      Company
                    </label>
                    <input
                      type="text"
                      id="company"
                      name="company"
                      value={formData.company}
                      onChange={handleChange}
                      className="input-pw w-full bg-pw-bg/50 border-pw-glass-border focus:border-pw-primary transition-colors rounded-lg px-4 py-3 text-pw-text"
                    />
                  </div>
                  </div>
                  
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  <div>
                    <label htmlFor="role" className="label-pw text-xs uppercase tracking-wide font-bold mb-2 block">
                      Job Title
                    </label>
                    <input
                      type="text"
                      id="role"
                      name="role"
                      value={formData.role}
                      onChange={handleChange}
                      className="input-pw w-full bg-pw-bg/50 border-pw-glass-border focus:border-pw-primary transition-colors rounded-lg px-4 py-3 text-pw-text"
                    />
                  </div>
                  <div>
                    <label htmlFor="subject" className="label-pw text-xs uppercase tracking-wide font-bold mb-2 block">
                      Inquiry Type *
                    </label>
                    <select
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      required
                      className="input-pw w-full bg-pw-bg/50 border-pw-glass-border focus:border-pw-primary transition-colors rounded-lg px-4 py-3 text-pw-text appearance-none cursor-pointer"
                    >
                      <option value="">Select an option</option>
                      <option value="General Inquiry">General Inquiry</option>
                      <option value="Services">Services & Capabilities</option>
                      <option value="Partnership">Partnership Opportunities</option>
                      <option value="Careers">Careers</option>
                      <option value="Media">Media & Press</option>
                    </select>
                  </div>
                </div>
                
                <div className="mb-8">
                  <label htmlFor="message" className="label-pw text-xs uppercase tracking-wide font-bold mb-2 block">
                    How can we help you? *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={6}
                    className="input-pw w-full bg-pw-bg/50 border-pw-glass-border focus:border-pw-primary transition-colors rounded-lg px-4 py-3 text-pw-text resize-none"
                    />
                </div>
                  
                <div className="flex items-center justify-between">
                  <p className="text-xs text-pw-muted hidden md:block">
                    * Indicates required fields
                  </p>
                    <AnimatedButton 
                      type="submit" 
                      className="w-full md:w-auto px-10"
                      disabled={state.submitting}
                    >
                    {state.submitting ? 'Sending...' : 'Submit Inquiry'}
                    </AnimatedButton>
                </div>
              </form>
            </AnimatedCard>
          </div>
        </div>
        
        {/* Office Hours */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-24 p-12 rounded-3xl border border-pw-glass-border bg-pw-glass backdrop-blur-sm"
        >
          <h3 className="text-2xl font-bold mb-6 text-pw-text text-center">Office Hours</h3>
          <div className="max-w-2xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
              <div className="text-center p-4 bg-pw-bg-dark/50 rounded-lg border border-pw-glass-border">
                <p className="text-pw-primary font-bold text-sm mb-2">Monday</p>
                <p className="text-pw-text-muted text-sm">9:00 AM - 5:30 PM</p>
              </div>
              <div className="text-center p-4 bg-pw-bg-dark/50 rounded-lg border border-pw-glass-border">
                <p className="text-pw-primary font-bold text-sm mb-2">Tuesday</p>
                <p className="text-pw-text-muted text-sm">9:00 AM - 5:30 PM</p>
              </div>
              <div className="text-center p-4 bg-pw-bg-dark/50 rounded-lg border border-pw-glass-border">
                <p className="text-pw-primary font-bold text-sm mb-2">Wednesday</p>
                <p className="text-pw-text-muted text-sm">9:00 AM - 5:30 PM</p>
              </div>
              <div className="text-center p-4 bg-pw-bg-dark/50 rounded-lg border border-pw-glass-border">
                <p className="text-pw-primary font-bold text-sm mb-2">Thursday</p>
                <p className="text-pw-text-muted text-sm">9:00 AM - 5:30 PM</p>
              </div>
              <div className="text-center p-4 bg-pw-bg-dark/50 rounded-lg border border-pw-glass-border">
                <p className="text-pw-primary font-bold text-sm mb-2">Friday</p>
                <p className="text-pw-text-muted text-sm">9:00 AM - 5:30 PM</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
