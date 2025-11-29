import { motion } from 'framer-motion'
import AnimatedButton from '../components/AnimatedButton'

const UPCOMING_EVENTS = [
  {
    date: "NOV 15",
    year: "2025",
    type: "Webinar",
    title: "Navigating the 2026 Economic Landscape",
    description: "Join our chief economists as they discuss projected trends, risks, and opportunities for global businesses in the coming year.",
    image: "https://images.unsplash.com/photo-1551818255-e6e10975bc17?q=80&w=2025&auto=format&fit=crop"
  },
  {
    date: "DEC 02",
    year: "2025",
    type: "In-Person",
    location: "London, UK",
    title: "Executive Strategy Summit",
    description: "An exclusive gathering of C-suite leaders to share insights on digital transformation and leadership in the AI era.",
    image: "https://images.unsplash.com/photo-1511578314322-379afb476865?q=80&w=2069&auto=format&fit=crop"
  },
  {
    date: "JAN 10",
    year: "2026",
    type: "Workshop",
    location: "New York, NY",
    title: "Data-Driven Decision Making Masterclass",
    description: "A hands-on workshop for senior managers to learn how to leverage advanced analytics for operational efficiency.",
    image: "https://images.unsplash.com/photo-1544531586-fde5298cdd40?q=80&w=2069&auto=format&fit=crop"
  }
]

const PAST_EVENTS = [
  {
    title: "Sustainability in Supply Chain",
    date: "Oct 2025",
    type: "Webinar Recording"
  },
  {
    title: "The Future of Fintech",
    date: "Sep 2025",
    type: "Panel Discussion"
  },
  {
    title: "AI in Healthcare",
    date: "Aug 2025",
    type: "Whitepaper Launch"
  }
]

export default function Events() {
  return (
    <div className="min-h-screen py-20 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-20 text-center"
        >
          <p className="text-pw-primary font-bold uppercase tracking-widest mb-4">Events & Webinars</p>
          <h1 className="text-5xl md:text-6xl font-extrabold text-white mb-8">
            Connect & Learn
          </h1>
          <p className="text-xl text-pw-text-muted max-w-3xl mx-auto leading-relaxed">
            Engage with our experts and industry peers through our curated series of events, 
            webinars, and workshops designed to keep you ahead of the curve.
          </p>
        </motion.div>

        {/* Upcoming Events */}
        <div className="space-y-12 mb-24">
          <h2 className="text-3xl font-bold text-white border-b border-white/10 pb-6">Upcoming Events</h2>
          
          {UPCOMING_EVENTS.map((event, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group relative bg-pw-glass border border-pw-glass-border rounded-3xl overflow-hidden flex flex-col md:flex-row hover:border-pw-primary/50 transition-all duration-500"
            >
              <div className="md:w-1/3 relative h-64 md:h-auto overflow-hidden">
                <img 
                  src={event.image} 
                  alt={event.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute top-6 left-6 bg-pw-bg-dark/90 backdrop-blur p-4 rounded-xl text-center border border-pw-primary/20">
                  <span className="block text-2xl font-bold text-white">{event.date.split(" ")[1]}</span>
                  <span className="block text-xs font-bold text-pw-primary uppercase tracking-wider">{event.date.split(" ")[0]}</span>
                </div>
              </div>
              
              <div className="md:w-2/3 p-8 md:p-12 flex flex-col justify-center">
                <div className="flex items-center gap-4 mb-4 text-xs font-bold uppercase tracking-widest text-pw-text-subtle">
                  <span className="bg-white/5 px-3 py-1 rounded-full">{event.type}</span>
                  {event.location && <span>📍 {event.location}</span>}
                </div>
                
                <h3 className="text-3xl font-bold text-white mb-4 group-hover:text-pw-primary transition-colors">
                  {event.title}
                </h3>
                
                <p className="text-pw-text-muted mb-8 leading-relaxed max-w-2xl">
                  {event.description}
                </p>
                
                <div>
                  <AnimatedButton variant="outline">Register Now</AnimatedButton>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Past Events / On Demand */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="md:col-span-3">
             <h2 className="text-3xl font-bold text-white border-b border-white/10 pb-6 mb-8">On Demand</h2>
          </div>
          {PAST_EVENTS.map((event, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-pw-glass border border-pw-glass-border p-8 rounded-2xl hover:bg-pw-glass-light transition-colors cursor-pointer"
            >
              <div className="flex justify-between items-start mb-4">
                <span className="text-xs font-bold text-pw-primary uppercase tracking-wider">{event.type}</span>
                <span className="text-xs text-pw-text-subtle">{event.date}</span>
              </div>
              <h3 className="text-xl font-bold text-white mb-2">{event.title}</h3>
              <p className="text-sm text-pw-text-muted mt-4 flex items-center gap-2 group-hover:text-pw-primary transition-colors">
                Watch Recording <span>→</span>
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}


