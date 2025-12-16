import { useParams, Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import AnimatedButton from '../components/AnimatedButton'

// Database of capabilities
const CAPABILITY_DATA: Record<string, any> = {
  'strategy-business-planning': {
    title: "Strategy & Business Planning",
    heroImage: "https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=2070",
    subtitle: "Full Service Page",
    overview: "A strong strategy provides the roadmap for growth, competitive positioning and long-term sustainability. Many organisations operate reactively, without a structured plan, which leads to wasted resources and unclear direction. Our Strategy & Business Planning service helps organisations create clear, actionable and evidence-based strategies that guide every major decision.",
    whatWeDo: [
      "Conduct full organisational analysis (strengths, weaknesses, risks, opportunities)",
      "Facilitate strategic workshops with leadership teams",
      "Develop long-term business plans (1, 3, 5 years)",
      "Create market-entry strategies for new products or regions",
      "Build growth strategies with measurable KPIs",
      "Provide competitive and industry analysis",
      "Help define mission, vision and values",
      "Support implementation and quarterly reviews"
    ],
    whyMatters: [
      "Grows faster",
      "Uses resources more effectively",
      "Makes informed decisions",
      "Handles uncertainty better",
      "Aligns teams with a shared vision"
    ],
    exampleArticle: {
      title: "Why Most Businesses Fail Without a Clear Strategy",
      content: "In today's competitive landscape, businesses lose opportunities not because of lack of talent but because of lack of direction. A strategy acts as a blueprint — identifying core priorities, aligning people, and guiding decisions. Without strategy, growth becomes accidental instead of intentional. With our structured planning process, we help businesses turn goals into systems and actions that deliver measurable results."
    },
    related: ["operations-process-improvement", "market-research-growth"]
  },
  'operations-process-improvement': {
    title: "Operations & Process Improvement",
    heroImage: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2015",
    subtitle: "Full Service Page",
    overview: "Operational efficiency is essential for profitability. Inefficient workflows, outdated processes and duplicated efforts waste time and money. Our Operations & Process Improvement consultancy helps organisations redesign processes, eliminate inefficiencies and operate at optimal performance.",
    whatWeDo: [
      "Process mapping & workflow analysis",
      "Identifying bottlenecks and inefficiencies",
      "Designing lean, efficient processes",
      "Cost-reduction strategies",
      "Supply chain optimisation",
      "Improving service delivery systems",
      "Performance measurement models",
      "Implementing SOPs (Standard Operating Procedures)"
    ],
    whyMatters: [
      "Reduced costs",
      "Faster delivery",
      "Higher quality outcomes",
      "Better customer satisfaction",
      "More productive staff"
    ],
    exampleArticle: {
      title: "The Hidden Cost of Poor Processes in Modern Businesses",
      content: "Many businesses lose up to 25% of productivity due to inefficient processes. Whether it's slow approvals, repeated errors or miscommunication, small delays accumulate into big losses. Our consultancy helps businesses uncover these hidden issues and redesign systems for speed, accuracy and performance."
    },
    related: ["strategy-business-planning", "digital-transformation-technology"]
  },
  'hr-people-development': {
    title: "HR & People Development Consulting",
    heroImage: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?q=80&w=2084",
    subtitle: "Full Service Page",
    overview: "People are the foundation of any successful organisation. HR challenges — poor communication, high turnover, lack of leadership, unclear policies — can damage performance. Our HR & People Development service builds strong organisational cultures where staff feel valued, supported and equipped to excel.",
    whatWeDo: [
      "HR policy development",
      "Performance management systems",
      "Recruitment & talent strategy",
      "Leadership development programmes",
      "Employee engagement improvement",
      "Job roles & organisational structure design",
      "Culture analysis & culture-building initiatives",
      "Conflict resolution & employee relations"
    ],
    whyMatters: [
      "Higher staff retention",
      "Fewer conflicts",
      "Better teamwork",
      "Strong leadership pipelines",
      "Increased productivity"
    ],
    exampleArticle: {
      title: "Why Employee Engagement is the Secret to Long-Term Business Success",
      content: "Employees who feel supported and motivated give significantly better performance. Our HR consulting helps organisations create policies and leadership practices that nurture talent, build trust and encourage excellence."
    },
    related: ["change-management-transformation", "strategy-business-planning"]
  },
  'market-research-growth': {
    title: "Market Research & Growth Consulting",
    heroImage: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070",
    subtitle: "Full Service Page",
    overview: "Understanding the market is key to sustainable growth. Without proper research, businesses risk launching the wrong products, targeting the wrong customers or planning misguided strategies. Our Market Research & Growth Consulting service offers clear insights that drive successful expansion.",
    whatWeDo: [
      "Customer research & segmentation",
      "Competitor analysis",
      "Market opportunity assessment",
      "New market entry strategy",
      "Product positioning & pricing strategy",
      "Customer experience analysis",
      "Growth strategy development",
      "Demand forecasting"
    ],
    whyMatters: [
      "Identify new revenue streams",
      "Outperform competitors",
      "Target the right customers",
      "Improve product offerings",
      "Expand safely and profitably"
    ],
    exampleArticle: {
      title: "Data-Driven Market Research: The Backbone of Modern Business Success",
      content: "Businesses that rely on gut feeling often fail. We help organisations make decisions backed by evidence, customer insights and predictive analysis."
    },
    related: ["strategy-business-planning", "marketing-consultancy"]
  },
  'digital-transformation-technology': {
    title: "Digital Transformation & Technology Consulting",
    heroImage: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=2070",
    subtitle: "Full Service Page",
    overview: "Digital transformation is no longer optional — it's essential. From automation to data systems, the right technology accelerates business performance, enhances customer experience and supports growth. Our Technology Consulting service guides organisations in selecting and implementing solutions that fit their needs.",
    whatWeDo: [
      "Digital transformation roadmap",
      "Technology system selection",
      "Process automation solutions",
      "CRM and ERP implementation support",
      "IT infrastructure review",
      "Cybersecurity & data management planning",
      "Integrating digital tools into operations"
    ],
    whyMatters: [
      "Operate faster",
      "Serve customers better",
      "Reduce manual work",
      "Improve accuracy",
      "Increase efficiency"
    ],
    exampleArticle: {
      title: "Digital Transformation: How Technology Can Rebuild Entire Organisations",
      content: "Companies that embrace technology evolve faster and stay competitive. We help clients choose the right digital tools that align with their goals."
    },
    related: ["operations-process-improvement", "change-management-transformation"]
  },
  'change-management-transformation': {
    title: "Change Management & Business Transformation",
    heroImage: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=2071",
    subtitle: "Full Service Page",
    overview: "Change is challenging for any organisation. Whether it's restructuring, new leadership or shifting business models, transformation requires careful planning and expert guidance. Our Change Management service ensures that change is smooth, strategic and successful.",
    whatWeDo: [
      "Organisational change planning",
      "Leadership alignment & communication strategy",
      "Stakeholder engagement",
      "Training & support during change",
      "Process redesign",
      "Post-change evaluation",
      "Cultural transformation programmes"
    ],
    whyMatters: [
      "Prevents resistance",
      "Aligns teams",
      "Reduces operational disruption",
      "Ensures long-term success"
    ],
    exampleArticle: {
      title: "Why Change Fails in Most Organisations — And How We Fix It",
      content: "Most transformation projects fail because people aren't properly guided. Our structured change model ensures adoption, sustainability and clarity."
    },
    related: ["hr-people-development", "strategy-business-planning"]
  },
  'marketing-consultancy': {
    title: "Marketing Consultancy",
    heroImage: "https://images.unsplash.com/photo-1551434678-e076c223a692?q=80&w=2070",
    subtitle: "Full Service Page",
    overview: "Marketing is at the heart of business growth. In a competitive world, a strong brand and clear messaging determine whether a business is noticed or ignored. Our Marketing Consultancy service helps organisations build powerful brands, reach new customers and accelerate growth.",
    whatWeDo: [
      "Marketing strategy & planning",
      "Brand development & positioning",
      "Social media strategy",
      "Digital marketing strategy (SEO, email, PPC advisory)",
      "Content planning & messaging",
      "Customer targeting & segmentation",
      "Competitor audits",
      "Campaign planning & measurement"
    ],
    whyMatters: [
      "Increase visibility",
      "Attract customers",
      "Build trust",
      "Strengthen their brand",
      "Grow revenue"
    ],
    exampleArticle: {
      title: "Why Marketing Strategy Matters More Than Just Social Media Posts",
      content: "Marketing isn't only about posting content — it's about creating a system that consistently attracts the right audience."
    },
    related: ["market-research-growth", "digital-transformation-technology"]
  },
  'sustainability-esg': {
    title: "Sustainability Strategy & ESG Planning",
    heroImage: "https://images.unsplash.com/photo-1466611653911-95081537e5b7?q=80&w=2070&auto=format&fit=crop",
    subtitle: "Full Service Page",
    overview: "Sustainability is no longer a voluntary initiative — it is a strategic requirement for organisations seeking long-term growth, resilience and competitive advantage. Our Sustainability Services help organisations embed responsible practices into every level of their operations, ensuring they remain compliant, efficient and future-ready.",
    subServices: [
      {
        title: "Sustainability Strategy & ESG Planning",
        description: "Develop full sustainability & ESG strategies, conduct materiality assessments, build sustainability roadmaps, set measurable sustainability KPIs, and develop governance and compliance frameworks."
      },
      {
        title: "Carbon Footprint & Environmental Impact Assessments",
        description: "Carbon footprint calculations, emissions reduction planning, waste and energy efficiency assessments, water usage analysis, and environmental performance reporting."
      },
      {
        title: "ESG Reporting & Regulatory Compliance",
        description: "ESG reporting aligned with GRI, SASB, TCFD, sustainability disclosures and documentation, risk and governance assessments, internal ESG audits, and creation of sustainability performance dashboards."
      },
      {
        title: "Sustainable Operations & Supply Chain Advisory",
        description: "Sustainable procurement strategies, supplier sustainability assessments, circular economy frameworks, operational process redesign, and resource efficiency improvement."
      },
      {
        title: "Sustainability Culture, Training & Engagement",
        description: "Sustainability training workshops, leadership sustainability coaching, staff engagement campaigns, awareness programmes, and culture transformation initiatives."
      },
      {
        title: "Corporate Social Responsibility (CSR) Development",
        description: "CSR strategy development, social value planning, community and charity partnerships, impact measurement and reporting, and ethical business framework creation."
      }
    ],
    insightArticle: {
      title: "Sustainability as a Strategic Driver of Growth",
      content: "In today's competitive landscape, sustainability has become a strategic necessity that shapes how organisations operate, grow and innovate. No longer limited to environmental initiatives, sustainability encompasses ESG performance, ethical governance, employee wellbeing, community impact and efficient operational practices.",
      whyMatters: [
        "Customers prefer brands with ethical practices",
        "Investors are prioritising ESG performance in decision-making",
        "Regulations are tightening across all industries",
        "Climate risks pose financial and operational threats",
        "Employees want workplaces committed to long-term responsibility"
      ],
      benefits: [
        "Innovation — new services, technologies and processes",
        "Cost reduction — through energy and waste efficiency",
        "Brand loyalty — by demonstrating authentic responsibility",
        "Risk management — reducing future operational threats",
        "Competitive differentiation — standing out in saturated markets"
      ],
      whatWeCanDo: [
        "Build responsible and future-proof business models",
        "Strengthen compliance and governance",
        "Enhance market reputation and client trust",
        "Reduce environmental impact",
        "Improve operational efficiency and reduce long-term costs",
        "Engage employees in meaningful cultural transformation",
        "Build sustainability-led innovation opportunities"
      ]
    },
    related: ["strategy-business-planning", "operations-process-improvement"]
  }
}

export default function ServiceDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const service = CAPABILITY_DATA[id || '']

  if (!service) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-white mb-4">Service Not Found</h1>
          <Link to="/services" className="text-pw-primary hover:text-white transition-colors">Return to Services</Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen">
      {/* Hero Section with Background Image */}
      <div className="relative h-[60vh] w-full overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src={service.heroImage} 
            alt={service.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-pw-bg-dark/70" />
          <div className="absolute inset-0 bg-gradient-to-t from-pw-bg-dark via-transparent to-transparent" />
        </div>
        
        <div className="absolute inset-0 flex items-center justify-center px-6">
          <div className="max-w-7xl w-full mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <p className="text-pw-primary font-bold uppercase tracking-widest mb-4">Capabilities</p>
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold leading-tight tracking-tight text-white mb-6 drop-shadow-[0_10px_40px_rgba(0,0,0,0.9)]">
                {service.title}
              </h1>
              <p className="text-xl md:text-2xl text-pw-text-muted max-w-3xl leading-relaxed">
                {service.subtitle}
              </p>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Content Section */}
      <div className="py-24 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-16">
          {/* Main Content */}
          <div className="lg:col-span-2">
            <h2 className="text-3xl font-bold text-white mb-8">Overview</h2>
            <p className="text-lg text-pw-text-muted leading-loose mb-12">
              {service.overview}
            </p>
            
            {service.whatWeDo && (
              <>
                <h3 className="text-2xl font-bold text-white mb-6">What We Do for You</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
                  {service.whatWeDo.map((item: string, i: number) => (
                    <div key={i} className="bg-pw-glass p-6 rounded-xl border border-pw-glass-border flex items-start">
                      <span className="text-pw-primary mr-3 text-xl">•</span>
                      <span className="text-pw-text-muted font-medium">{item}</span>
                    </div>
                  ))}
                </div>
              </>
            )}

            {service.subServices && (
              <>
                <h3 className="text-2xl font-bold text-white mb-6">Our Sustainability Services</h3>
                <div className="space-y-6 mb-12">
                  {service.subServices.map((subService: any, i: number) => (
                    <div key={i} className="bg-pw-glass p-6 rounded-xl border border-pw-glass-border">
                      <h4 className="text-xl font-bold text-white mb-3">{subService.title}</h4>
                      <p className="text-pw-text-muted leading-relaxed">{subService.description}</p>
                    </div>
                  ))}
                </div>
              </>
            )}

            {service.whyMatters && (
              <>
                <h3 className="text-2xl font-bold text-white mb-6">Why This Matters</h3>
                <p className="text-lg text-pw-text-muted mb-4">
                  {service.title.includes('Strategy') ? 'A business with a structured strategy:' : 
                   service.title.includes('Operations') ? 'Improved operations lead to:' :
                   service.title.includes('HR') ? 'Good HR practices lead to:' :
                   service.title.includes('Market Research') ? 'Market insight enables businesses to:' :
                   service.title.includes('Digital') ? 'Digital transformation helps businesses:' :
                   service.title.includes('Change') ? 'Successful change:' :
                   service.title.includes('Marketing') ? 'Strategic marketing helps businesses:' : ''}
                </p>
                <ul className="space-y-3 mb-12">
                  {service.whyMatters.map((item: string, i: number) => (
                    <li key={i} className="text-pw-text-muted flex items-start">
                      <span className="text-pw-primary mr-3 text-xl">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </>
            )}

            {service.exampleArticle && (
              <div className="bg-pw-glass p-8 rounded-2xl border border-pw-glass-border mb-12">
                <h3 className="text-2xl font-bold text-white mb-4">Example Article for This Page</h3>
                <h4 className="text-xl font-bold text-pw-primary mb-4">{service.exampleArticle.title}</h4>
                <p className="text-pw-text-muted leading-relaxed">{service.exampleArticle.content}</p>
              </div>
            )}

            {service.insightArticle && (
              <div className="bg-pw-glass p-8 rounded-2xl border border-pw-glass-border mb-12">
                <h3 className="text-2xl font-bold text-white mb-4">📰 Insight Article: {service.insightArticle.title}</h3>
                <p className="text-pw-text-muted leading-relaxed mb-6">{service.insightArticle.content}</p>
                
                <h4 className="text-xl font-bold text-white mb-4">Why sustainability matters more than ever:</h4>
                <ul className="space-y-2 mb-6">
                  {service.insightArticle.whyMatters.map((item: string, i: number) => (
                    <li key={i} className="text-pw-text-muted flex items-start">
                      <span className="text-pw-primary mr-3">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <h4 className="text-xl font-bold text-white mb-4">Forward-thinking organisations are using sustainability to drive:</h4>
                <ul className="space-y-2 mb-6">
                  {service.insightArticle.benefits.map((item: string, i: number) => (
                    <li key={i} className="text-pw-text-muted flex items-start">
                      <span className="text-pw-primary mr-3">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <p className="text-pw-text-muted leading-relaxed mb-6">
                  Companies that integrate sustainability into their business strategy not only protect their future — they strengthen it.
                </p>

                <h4 className="text-xl font-bold text-white mb-4">📌 What We Can Do for You</h4>
                <p className="text-pw-text-muted mb-4">Our Sustainability Services help clients:</p>
                <ul className="space-y-2">
                  {service.insightArticle.whatWeCanDo.map((item: string, i: number) => (
                    <li key={i} className="text-pw-text-muted flex items-start">
                      <span className="text-pw-primary mr-3">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <p className="text-pw-text-muted mt-6 leading-relaxed">
                  We deliver practical solutions that create measurable impact.
                </p>
              </div>
            )}

            <AnimatedButton onClick={() => navigate('/book-consultation')}>
              Speak with an Expert
            </AnimatedButton>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1 space-y-8">
            <div className="bg-pw-glass p-8 rounded-2xl border border-pw-glass-border">
              <h3 className="text-xl font-bold text-white mb-4">Related Capabilities</h3>
              <div className="flex flex-col space-y-3">
                {service.related && service.related.map((rel: string) => {
                  const relService = CAPABILITY_DATA[rel]
                  if (!relService) return null
                  return (
                    <Link 
                      key={rel} 
                      to={`/services/${rel}`}
                      className="text-pw-text-muted hover:text-pw-primary transition-colors flex items-center justify-between group"
                    >
                      {relService.title}
                      <span className="opacity-0 group-hover:opacity-100 transition-opacity">→</span>
                    </Link>
                  )
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
