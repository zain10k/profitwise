import { motion } from 'framer-motion'

const regions = [
  {
    name: "North America",
    offices: ["New York", "San Francisco", "Chicago", "Toronto"]
  },
  {
    name: "Europe",
    offices: ["London", "Paris", "Berlin", "Zurich"]
  },
  {
    name: "Asia Pacific",
    offices: ["Singapore", "Tokyo", "Sydney", "Shanghai"]
  },
  {
    name: "Middle East",
    offices: ["Dubai", "Riyadh"]
  }
]

export default function GlobalLocations() {
  return (
    <div className="min-h-screen py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div className="text-center mb-20">
          <p className="text-pw-primary font-bold uppercase tracking-widest mb-4">Global Presence</p>
          <h1 className="text-5xl font-extrabold text-white mb-6">Our Offices</h1>
          <p className="text-xl text-pw-text-muted max-w-3xl mx-auto">
            Serving clients from key business hubs around the world.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Map Placeholder - In a real app, this would be an interactive map */}
          <div className="bg-pw-glass border border-pw-glass-border rounded-3xl h-[400px] flex items-center justify-center relative overflow-hidden">
            <div className="absolute inset-0 opacity-30">
              {/* Abstract Map Dots */}
               <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                <pattern id="dots" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
                  <circle cx="2" cy="2" r="1" fill="#d4a037" />
                </pattern>
                <rect width="100%" height="100%" fill="url(#dots)" />
              </svg>
            </div>
            <span className="text-pw-text-subtle text-lg font-light z-10">Interactive Map Visualization</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            {regions.map((region, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
              >
                <h3 className="text-2xl font-bold text-white mb-4 border-b border-pw-primary/30 pb-2 inline-block">
                  {region.name}
                </h3>
                <ul className="space-y-3">
                  {region.offices.map((office, j) => (
                    <li key={j} className="text-pw-text-muted hover:text-pw-primary cursor-pointer transition-colors flex items-center gap-2">
                      <span className="w-1.5 h-1.5 bg-pw-primary rounded-full" />
                      {office}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}


