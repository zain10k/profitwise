import { motion } from 'framer-motion'

const testimonials = [
  {
    quote: "ProfitWise completely transformed our operational efficiency. Their strategic insights were invaluable.",
    author: "Sarah Jenkins",
    role: "CEO, TechStream Solutions",
    company: "TechStream"
  },
  {
    quote: "The depth of analysis provided by the team was impressive. We saw a 40% increase in ROI within two quarters.",
    author: "Michael Chen",
    role: "Director of Operations",
    company: "Global Logistics Inc."
  },
  {
    quote: "A partner that truly understands the nuances of the modern market. Highly recommended for any growth-stage firm.",
    author: "Elena Rodriguez",
    role: "VP of Strategy",
    company: "Nexus Finance"
  },
  {
    quote: "Their approach to digital transformation is pragmatic yet visionary. They helped us navigate a complex migration seamlessly.",
    author: "David Park",
    role: "CTO",
    company: "Innovate Health"
  },
  {
    quote: "ProfitWise brings a level of professionalism and expertise that is rare to find. They are true extensions of our team.",
    author: "Jennifer Wu",
    role: "Founder",
    company: "Wu Capital"
  },
  {
    quote: "We were stuck in a plateau until ProfitWise identified key market opportunities we had overlooked.",
    author: "Robert Thorne",
    role: "Managing Director",
    company: "Thorne Industries"
  }
]

export default function Testimonials() {
  return (
    <div className="min-h-screen py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <p className="tracking-[0.3em] uppercase text-sm text-pw-primary font-bold mb-4">
            Client Success
          </p>
          <h1 className="text-5xl md:text-6xl font-extrabold mb-6 text-white">
            What Our Partners Say
          </h1>
          <p className="text-xl max-w-3xl mx-auto text-pw-text-muted leading-relaxed">
            Trusted by industry leaders to deliver measurable results and strategic clarity.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-pw-glass border border-pw-glass-border p-8 rounded-2xl backdrop-blur-sm hover:border-pw-primary/30 transition-colors duration-300"
            >
              <div className="mb-6 text-pw-primary text-4xl">"</div>
              <p className="text-lg text-pw-text-muted mb-6 italic leading-relaxed">
                {item.quote}
              </p>
              <div>
                <h4 className="text-white font-bold">{item.author}</h4>
                <p className="text-sm text-pw-primary mt-1">{item.role}</p>
                <p className="text-xs text-pw-text-subtle mt-1 uppercase tracking-wider">{item.company}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}


