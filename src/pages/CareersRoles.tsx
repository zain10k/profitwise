import { motion, AnimatePresence } from 'framer-motion'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import AnimatedButton from '../components/AnimatedButton'

const roles = [
  {
    title: "Intelligence Analyst",
    location: "Hybrid / On-site",
    type: "Full-time",
    salary: "Competitive + Performance Bonus",
    dept: "Intelligence & Analysis",
    expanded: false,
    about: "At Profitwise, we are a growing consultancy and solutions-driven startup focused on helping businesses operate smarter through insight, technology, and strategic guidance. We support organisations in identifying opportunities, managing risks, and making informed decisions, all while strengthening our own internal capabilities as we scale.",
    overview: "We are looking for a proactive and analytical Intelligence Analyst to support our consulting projects and contribute to the firm's growth. This role is ideal for someone who enjoys research, strategic thinking, and turning complex information into clear and actionable insights. You will work closely with consultants to support client engagements, build internal capabilities, and help shape business development efforts.",
    responsibilities: [
      "Conduct focused, high-quality research using open-source data, industry reports, and financial information to support client projects and internal strategy.",
      "Analyse industry trends, competitor activity, customer behaviour, and emerging opportunities to strengthen client strategies and identify growth areas for the consultancy.",
      "Translate complex quantitative and qualitative data into clear insights, summaries, and visual dashboards that guide confident decision-making.",
      "Identify and assess business, regulatory, market, and operational risks. Provide clients and consultants with practical recommendations to mitigate risks or turn them into opportunities.",
      "Work alongside consultants to shape proposals, build strategies, and present business solutions.",
      "Offer insights that directly contribute to measurable improvements in client performance and growth.",
      "Prepare professional, client-ready reports and deliver presentations that clearly communicate key findings and strategic recommendations.",
      "Work hands-on with the team to deliver client work and enhance internal processes.",
      "Support the development of new tools, frameworks, and service offerings as the company expands.",
      "Identify new markets, opportunities, and potential client sectors using research and intelligence.",
      "Contribute ideas that help strengthen our service portfolio and improve Profitwise Consultants' market position."
    ],
    qualifications: [
      "Strong analytical, research, and problem-solving skills.",
      "Ability to interpret data and identify trends or patterns.",
      "Clear written and verbal communication, especially for reporting and presentations.",
      "Comfortable using digital tools such as Excel, dashboards, or research platforms.",
      "High attention to detail and the ability to manage and organise large amounts of information.",
      "Understanding of business, risk, or market analysis (can be developed on the job).",
      "Ability to work independently and handle multiple tasks with accuracy.",
      "A degree in Business, International Management, Engineering, Technology, Data Analysis, or a related field."
    ],
    benefits: [
      "Competitive salary with performance-based bonuses.",
      "A chance to contribute directly to a fast-growing startup where your work has visible impact.",
      "Opportunities to advance into senior analysis, strategy, or service development roles.",
      "Flexible working options (remote/hybrid).",
      "A supportive and collaborative work environment.",
      "Involvement in shaping new intelligence services, tools, and internal systems."
    ]
  },
  {
    title: "Application Developer Intern (Associate Level)",
    location: "Remote / Hybrid",
    type: "Internship (Part-time or Full-time)",
    salary: "Internship",
    dept: "Technology & Development",
    expanded: false,
    about: "We are looking for a motivated and detail-oriented Associate Application Developer Intern to join our development team. This role is ideal for students or early-career developers who want hands-on experience working on real projects for both internal company systems and external client applications. You will work alongside experienced developers and project managers to build, enhance, and support a variety of software solutions.",
    overview: null,
    responsibilities: [
      "Company Projects: Support development of internal applications, tools, dashboards, and automated workflows",
      "Company Projects: Assist in building new product features and enhancing existing internal systems",
      "Company Projects: Contribute to UI/UX improvements for company platforms",
      "Client Services: Participate in developing client applications and technical solutions",
      "Client Services: Help gather client requirements and implement requested features",
      "Client Services: Assist with debugging, testing, and delivering updates for client-facing projects",
      "Client Services: Communicate with project leads to understand client needs and timelines",
      "Client Services: Contribute to documentation for client deliverables",
      "General: Write clean, modular, and maintainable code",
      "General: Collaborate with developers, designers, and project managers",
      "General: Participate in code reviews, sprint planning, and daily stand-ups",
      "General: Troubleshoot and resolve issues in both internal and client systems"
    ],
    qualifications: [
      "Required: Basic knowledge of programming languages (JavaScript, Python, Java, or similar)",
      "Required: Understanding of web development (HTML, CSS, APIs, or frameworks)",
      "Required: Problem-solving mindset and eagerness to learn",
      "Required: Ability to work in a collaborative team environment",
      "Required: Good communication and documentation skills",
      "Preferred: Familiarity with React, Node.js, or any modern framework",
      "Preferred: Experience with Git or version control",
      "Preferred: Basic UI/UX understanding",
      "Preferred: Interest in automation or full-stack development"
    ],
    benefits: [
      "Hands-on experience with real-world client and company projects",
      "Mentorship from experienced developers and team leads",
      "Opportunity to build a strong project portfolio",
      "Flexible work schedule (student-friendly)",
      "Exposure to full development lifecycle—planning to deployment",
      "Letter of recommendation and potential full-time opportunity based on performance"
    ]
  },
  {
    title: "Business Advisory Consultant",
    location: "Unit 6a, 4 Creek Road, Barking, IG11 0JH (UK client travel as required)",
    type: "Full-time",
    salary: null,
    dept: "Consulting",
    expanded: false,
    about: null,
    overview: "The Business Consultant will partner directly with clients to understand their unique business needs, analyse challenges, and deliver high-quality consulting solutions. This client-facing role requires strong advisory skills, clear communication, and the ability to provide actionable recommendations that enhance client performance, efficiency, and growth.",
    responsibilities: [
      "Engage with clients to understand their business objectives, operational requirements, and challenges.",
      "Provide tailored recommendations and expert guidance that enable informed decision-making.",
      "Deliver consultancy solutions that enhance efficiency, profitability, and strategic direction.",
      "Build and maintain trust-based, long-term client relationships.",
      "Serve as the primary point of contact for client queries, support, and project updates.",
      "Analyse client processes, data, and structures to identify inefficiencies, gaps, or opportunities.",
      "Contribute to the development and improvement of Profitwise Consultants' tools, methodologies, and service offerings.",
      "Support internal business development initiatives as required.",
      "Assist in creating new templates, frameworks, or solutions to enhance consultancy services."
    ],
    qualifications: [
      "Strong communication and client-facing skills.",
      "Ability to confidently advise clients at all levels.",
      "Excellent analytical and problem-solving abilities.",
      "High-level report-writing and presentation skills.",
      "Ability to manage multiple projects and deadlines.",
      "Experience in consulting, advisory, or professional services.",
      "Understanding of UK business operations and market trends.",
      "Proficiency with analysis tools (e.g., Power BI, Excel).",
      "A degree in Business, Engineering, Technology, or a related field."
    ],
    benefits: [
      "Professional, client-focused, and service-oriented environment.",
      "Opportunity to work with diverse clients and build long-term relationships.",
      "Support for professional development and growth in consulting.",
      "Competitive compensation package."
    ],
    personalAttributes: [
      "Professional, client-focused, and service-oriented.",
      "Confident, proactive, and solution-driven.",
      "High attention to detail and commitment to quality.",
      "Able to represent Profitwise Consultants Ltd professionally at all times."
    ]
  },
  {
    title: "Marketing and Commercial Manager",
    location: "United Kingdom",
    type: "Full-time, Permanent",
    salary: "£35,000 – £42,000 per annum",
    dept: "Marketing & Commercial",
    expanded: false,
    about: null,
    overview: "The Marketing and Commercial Manager will play a key role in shaping and delivering the company's marketing and commercial strategy. Working closely with the Director, the successful candidate will promote consultancy and business services, identify new growth opportunities, and support client acquisition and retention. This role requires a combination of marketing expertise, commercial awareness, strategic thinking, and strong stakeholder management skills.",
    responsibilities: [
      "Liaise closely with the Director to define the range of consultancy and business services to be promoted and contribute to the development and delivery of marketing and commercial strategies.",
      "Participate in setting revenue, client acquisition, and growth targets, and develop strategies to attract new clients, retain existing clients, and expand service uptake.",
      "Conduct market research on industry trends, client demand, competitor offerings, pricing models, and target sectors to inform service development and commercial decision-making.",
      "Compile and analyse marketing performance data, sales leads, enquiries, and client feedback, producing detailed reports and actionable recommendations for the Director.",
      "Plan, coordinate, and implement integrated marketing campaigns, including digital marketing, website content, online advertising, email marketing, social media, and professional networking activities.",
      "Oversee and coordinate marketing and promotional activities, managing any internal or external resources involved in marketing delivery to ensure objectives are met efficiently.",
      "Build and maintain strong relationships with clients, referral partners, professional networks, and stakeholders to enhance brand awareness and generate new business opportunities.",
      "Support the preparation and negotiation of commercial proposals, consultancy agreements, and service packages, ensuring clear communication of scope, pricing, and deliverables.",
      "Prepare and present regular reports on marketing effectiveness, pipeline development, conversion rates, and overall commercial performance, with recommendations for continuous improvement."
    ],
    qualifications: [
      "Proven experience in a marketing, or business development role.",
      "Strong understanding of marketing strategy, digital marketing, and commercial growth.",
      "Experience conducting market research and analysing performance data.",
      "Excellent communication, reporting, and stakeholder management skills.",
      "Ability to work strategically and collaboratively in a consultancy or professional services environment.",
      "Experience within management consultancy, business services, or a professional services firm.",
      "Relevant professional qualifications in marketing or business."
    ],
    benefits: [
      "Competitive salary package (£35,000 – £42,000 per annum).",
      "Full-time permanent position with 37.5 hours per week.",
      "Opportunity to shape marketing and commercial strategy at a growing consultancy.",
      "Work closely with Director on strategic initiatives.",
      "Professional development opportunities in marketing and commercial management.",
      "Exposure to diverse client base and business development activities."
    ]
  }
]

export default function CareersRoles() {
  const navigate = useNavigate()
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null)

  const toggleExpand = (index: number) => {
    setExpandedIndex(expandedIndex === index ? null : index)
  }

  return (
    <div className="min-h-screen py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-20"
        >
          <p className="text-pw-primary font-bold uppercase tracking-widest mb-4">Open Positions</p>
          <h1 className="text-5xl md:text-6xl font-extrabold text-white mb-8">Join Our Team</h1>
          <p className="text-xl text-pw-text-muted max-w-3xl mx-auto leading-relaxed">
            We are looking for exceptional talent to help us solve the world's toughest business problems.
          </p>
        </motion.div>

        <div className="space-y-4">
          {roles.map((role, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-pw-glass border border-pw-glass-border rounded-2xl overflow-hidden hover:border-pw-primary transition-colors"
            >
              {/* Job Header - Always Visible */}
              <div 
                className="p-8 cursor-pointer"
                onClick={() => toggleExpand(i)}
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-white mb-3">{role.title}</h3>
                    <div className="flex flex-wrap gap-3 text-sm text-pw-text-muted">
                      <span className="bg-white/5 px-3 py-1 rounded-full">{role.dept}</span>
                      <span className="bg-white/5 px-3 py-1 rounded-full">{role.location}</span>
                      <span className="bg-white/5 px-3 py-1 rounded-full">{role.type}</span>
                      {role.salary && role.salary !== "Internship" && (
                        <span className="bg-white/5 px-3 py-1 rounded-full">{role.salary}</span>
                      )}
                    </div>
                  </div>
                  <motion.div
                    animate={{ rotate: expandedIndex === i ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                    className="text-pw-primary text-2xl flex-shrink-0"
                  >
                    ▼
                  </motion.div>
                </div>
              </div>

              {/* Expanded Details */}
              <AnimatePresence>
                {expandedIndex === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="px-8 pb-8 border-t border-white/10 pt-8 space-y-8">
                      {/* About Us / About the Role */}
                      {role.about && (
                        <div>
                          <h4 className="text-xl font-bold text-white mb-3">
                            {role.overview ? "About Us" : "About the Role"}
                          </h4>
                          <p className="text-pw-text-muted leading-relaxed">{role.about}</p>
                        </div>
                      )}

                      {/* Role Overview */}
                      {role.overview && (
                        <div>
                          <h4 className="text-xl font-bold text-white mb-3">Role Overview</h4>
                          <p className="text-pw-text-muted leading-relaxed">{role.overview}</p>
                        </div>
                      )}

                      {/* Key Responsibilities */}
                      <div>
                        <h4 className="text-xl font-bold text-white mb-4">Key Responsibilities</h4>
                        <ul className="space-y-2">
                          {role.responsibilities.map((responsibility, idx) => (
                            <li key={idx} className="text-pw-text-muted leading-relaxed flex items-start">
                              <span className="text-pw-primary mr-2 mt-1">•</span>
                              <span>{responsibility}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Skills & Qualifications / Requirements */}
                      <div>
                        <h4 className="text-xl font-bold text-white mb-4">
                          {role.qualifications.some(q => q.includes("Master's degree")) ? "Requirements" : "Skills & Qualifications"}
                        </h4>
                        <ul className="space-y-2">
                          {role.qualifications.map((qualification, idx) => {
                            const isPreferred = qualification.startsWith("Preferred:");
                            const isRequired = qualification.startsWith("Required:");
                            const text = qualification.replace(/^(Required:|Preferred:)\s*/, "");
                            return (
                              <li key={idx} className={`leading-relaxed flex items-start ${isPreferred ? 'text-pw-text-subtle' : 'text-pw-text-muted'}`}>
                                <span className="text-pw-primary mr-2 mt-1">•</span>
                                <span>
                                  {isRequired && <span className="font-semibold">Required: </span>}
                                  {isPreferred && <span className="font-semibold">Preferred: </span>}
                                  {text}
                                </span>
                              </li>
                            );
                          })}
                        </ul>
                      </div>

                      {/* What We Offer / Why This Role? */}
                      <div>
                        <h4 className="text-xl font-bold text-white mb-4">
                          {role.benefits.length === 1 && role.benefits[0].includes("Ideally positioned") ? "Why This Role?" : "What We Offer"}
                        </h4>
                        {role.benefits.length === 1 && role.benefits[0].includes("Ideally positioned") ? (
                          <p className="text-pw-text-muted leading-relaxed">{role.benefits[0]}</p>
                        ) : (
                          <ul className="space-y-2">
                            {role.benefits.map((benefit, idx) => (
                              <li key={idx} className="text-pw-text-muted leading-relaxed flex items-start">
                                <span className="text-pw-primary mr-2 mt-1">•</span>
                                <span>{benefit}</span>
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>

                      {/* Personal Attributes */}
                      {(role as any).personalAttributes && (
                        <div>
                          <h4 className="text-xl font-bold text-white mb-4">Personal Attributes</h4>
                          <ul className="space-y-2">
                            {(role as any).personalAttributes.map((attribute: string, idx: number) => (
                              <li key={idx} className="text-pw-text-muted leading-relaxed flex items-start">
                                <span className="text-pw-primary mr-2 mt-1">•</span>
                                <span>{attribute}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {/* Apply Button */}
                      <div className="pt-4">
                        <AnimatedButton onClick={() => navigate(`/apply?position=${encodeURIComponent(role.title)}`)}>
                          Apply for this Position
                        </AnimatedButton>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
        
        <div className="mt-20 text-center p-12 bg-pw-glass border border-pw-glass-border rounded-3xl">
          <h3 className="text-2xl font-bold text-white mb-4">Don't see the right role?</h3>
          <p className="text-pw-text-muted mb-8">
            We are always looking for talented individuals. Send us your resume and we'll keep it on file.
          </p>
          <AnimatedButton onClick={() => navigate('/apply?position=General Application')}>
            Send General Application
          </AnimatedButton>
        </div>
      </div>
    </div>
  )
}
