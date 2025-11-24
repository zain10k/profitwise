import { motion } from 'framer-motion'
import AnimatedCard from '../components/AnimatedCard'

// Placeholder images for team and about sections
const IMAGES = {
  team1: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=1888&auto=format&fit=crop",
  team2: "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=1887&auto=format&fit=crop",
  team3: "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=1961&auto=format&fit=crop",
  office: "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2069&auto=format&fit=crop"
}

const team = [
  {
    name: 'Sarah Johnson',
    role: 'CEO & Founder',
    description: '10+ years in fintech strategy.',
    image: IMAGES.team1
  },
  {
    name: 'Michael Chen',
    role: 'CTO',
    description: 'Former Google engineer.',
    image: IMAGES.team2
  },
  {
    name: 'Emily Rodriguez',
    role: 'Head of Design',
    description: 'Award-winning product designer.',
    image: IMAGES.team3
  },
]

const coreValues = [
  {
    title: 'Wisdom in Action',
    desc: 'Experience, insight, and understanding guide every decision we help you make.',
  },
  {
    title: 'People First',
    desc: 'Your goals shape our direction. We listen, support, and partner with you at every step.',
  },
  {
    title: 'Simplicity Matters',
    desc: 'We turn complex challenges into clear, practical solutions.',
  },
  {
    title: 'Growth Through Guidance',
    desc: 'We don’t just advise—we teach, empower, and walk with you through the journey.',
  },
  {
    title: 'Integrity Always',
    desc: 'Honesty, transparency, and trust form the foundation of our relationships.',
  },
  {
    title: 'Innovation with Purpose',
    desc: 'We bring modern tools and fresh ideas that strengthen your business, not complicate it.',
  },
]

export default function About() {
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
            Who We Are
          </motion.p>
          <h1 className="text-5xl md:text-6xl font-extrabold mb-6 heading-primary">
            About ProfitWise
          </h1>
          <p className="text-xl max-w-3xl mx-auto text-pw-muted leading-relaxed">
            Helping businesses grow with clarity, confidence, and practical guidance.
          </p>
        </motion.div>

        {/* Story Section - Split Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
            className="space-y-6 text-lg leading-relaxed text-pw-muted"
          >
            <h2 className="text-3xl font-bold mb-6 heading-primary">Our Story</h2>
            <p>
              ProfitWise Consultancy is dedicated to helping businesses grow with clarity, confidence, and practical guidance. In a fast-changing world, organizations need more than tools—they need a trusted partner who simplifies challenges and turns opportunities into real results.
                </p>
                <p>
              We combine strategic thinking, modern technology, and data-driven insights to help businesses improve performance, streamline operations, and make smarter decisions. Our solutions are simple, effective, and tailored to your needs.
                </p>
            <div className="border-l-4 border-pw-primary pl-6 py-2 my-6">
              <p className="text-pw-text italic font-medium">
                "Growth should feel achievable. With the right guidance, every challenge becomes manageable—and every business can build the future it deserves."
              </p>
            </div>
              </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="absolute -top-4 -right-4 w-full h-full border-2 border-pw-primary/20 rounded-2xl"></div>
            <div className="relative rounded-2xl overflow-hidden h-[500px]">
              <img 
                src={IMAGES.office}
                alt="Modern office"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-pw-bg via-transparent to-transparent opacity-60"></div>
            </div>
          </motion.div>
        </div>

        {/* Vision & Mission Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-24">
          <AnimatedCard delay={0.2} variant="slideUp" className="h-full p-10 border-t-4 border-pw-primary">
            <h3 className="text-2xl font-bold mb-4 text-pw-text">Vision Statement</h3>
            <p className="text-pw-muted text-lg leading-relaxed">
              To empower every business with clarity, confidence, and smart guidance—transforming challenges into opportunities and ideas into meaningful results.
            </p>
          </AnimatedCard>

          <AnimatedCard delay={0.3} variant="slideUp" className="h-full p-10 border-t-4 border-pw-primary">
            <h3 className="text-2xl font-bold mb-4 text-pw-text">Mission Statement</h3>
            <p className="text-pw-muted text-lg leading-relaxed">
              Our mission is to make business growth simple, smart, and achievable. Through clear insights and practical solutions, we help teams make better decisions and build long-term success.
            </p>
          </AnimatedCard>
        </div>

        {/* Values Grid */}
        <div className="mb-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold heading-primary mb-4">Core Values</h2>
            <div className="h-1 w-20 bg-pw-primary rounded-full mx-auto"></div>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {coreValues.map((value, index) => (
              <AnimatedCard 
                key={index} 
                delay={index * 0.1}
                variant="scale"
                className="h-full hover:border-pw-primary/50 transition-colors duration-300"
              >
                <div className="p-8 h-full flex flex-col">
                  <div className="text-pw-primary/20 text-6xl font-bold mb-4 -ml-2">
                    0{index + 1}
                  </div>
                  <h3 className="text-xl font-bold mb-3 text-pw-text">
                    {value.title}
                  </h3>
                  <p className="text-pw-muted text-sm leading-relaxed">
                    {value.desc}
                  </p>
                </div>
              </AnimatedCard>
            ))}
          </div>
        </div>

        {/* Team Section */}
        {/* <div className="mb-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
            className="text-center mb-16"
        >
            <h2 className="text-4xl font-bold heading-primary mb-4">
              Leadership Team
          </h2>
            <p className="text-pw-muted">Experts dedicated to your success</p>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {team.map((member, index) => (
              <motion.div
                  key={index} 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                className="group"
                >
                <div className="relative overflow-hidden rounded-xl mb-6 aspect-[3/4]">
                  <img 
                    src={member.image} 
                    alt={member.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-pw-bg-dark via-transparent to-transparent opacity-80"></div>
                  <div className="absolute bottom-0 left-0 p-6 w-full">
                    <h3 className="text-xl font-bold text-pw-text mb-1">
                      {member.name}
                    </h3>
                    <p className="text-pw-primary text-sm font-medium uppercase tracking-wider">
                      {member.role}
                    </p>
                  </div>
          </div>
                <p className="text-pw-muted text-sm">
                  {member.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div> */}
      </div>
    </div>
  )
}
