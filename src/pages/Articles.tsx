import { motion } from 'framer-motion'

const articles = [
  {
    title: "Navigating the AI Revolution in Enterprise",
    category: "Technology",
    date: "Oct 12, 2024",
    readTime: "5 min read",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=2070&auto=format&fit=crop",
    excerpt: "How large organizations can adopt generative AI without compromising data security or operational stability."
  },
  {
    title: "The Future of Remote Leadership",
    category: "Management",
    date: "Sep 28, 2024",
    readTime: "7 min read",
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=2070&auto=format&fit=crop",
    excerpt: "Strategies for maintaining company culture and driving productivity in a permanently hybrid world."
  },
  {
    title: "Sustainable Supply Chains: A Strategic Imperative",
    category: "Sustainability",
    date: "Sep 15, 2024",
    readTime: "6 min read",
    image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=2070&auto=format&fit=crop",
    excerpt: "Why ESG compliance is moving from a 'nice-to-have' to a critical component of operational resilience."
  },
  {
    title: "Financial Forecasting in Volatile Markets",
    category: "Finance",
    date: "Aug 30, 2024",
    readTime: "8 min read",
    image: "https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?q=80&w=2070&auto=format&fit=crop",
    excerpt: "Advanced modeling techniques to predict cash flow and manage risk during economic uncertainty."
  }
]

export default function Articles() {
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
            Insights
          </p>
          <h1 className="text-5xl md:text-6xl font-extrabold mb-6 text-white">
            Latest Thinking
          </h1>
          <p className="text-xl max-w-3xl mx-auto text-pw-text-muted leading-relaxed">
            Expert analysis and perspectives on the issues shaping global business.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {articles.map((article, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group cursor-pointer"
            >
              <div className="bg-pw-glass border border-pw-glass-border rounded-2xl overflow-hidden h-full hover:border-pw-primary/40 transition-colors duration-300">
                {/* Image */}
                <div className="h-64 overflow-hidden relative">
                  <div className="absolute inset-0 bg-gradient-to-t from-pw-bg-dark/80 to-transparent z-10" />
                  <img 
                    src={article.image} 
                    alt={article.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute bottom-4 left-4 z-20">
                    <span className="px-3 py-1 bg-pw-primary text-pw-bg-dark text-xs font-bold uppercase tracking-wider rounded-full">
                      {article.category}
                    </span>
                  </div>
                </div>
                
                {/* Content */}
                <div className="p-8">
                  <div className="flex items-center justify-between text-xs text-pw-text-subtle mb-4 uppercase tracking-wider">
                    <span>{article.date}</span>
                    <span>{article.readTime}</span>
                  </div>
                  
                  <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-pw-primary transition-colors">
                    {article.title}
                  </h3>
                  
                  <p className="text-pw-text-muted line-clamp-3 leading-relaxed">
                    {article.excerpt}
                  </p>
                  
                  <div className="mt-6 flex items-center text-pw-primary text-sm font-bold uppercase tracking-widest group-hover:translate-x-2 transition-transform">
                    Read Article <span className="ml-2">→</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}


