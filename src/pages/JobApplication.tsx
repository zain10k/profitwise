import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useLocation, useNavigate } from 'react-router-dom'
import { useForm } from '@formspree/react'
import AnimatedCard from '../components/AnimatedCard'
import AnimatedButton from '../components/AnimatedButton'

export default function JobApplication() {
  const location = useLocation()
  const navigate = useNavigate()
  const position = new URLSearchParams(location.search).get('position') || ''

  // Formspree form endpoint
  // Form ID: xqargqoj
  const [state, handleSubmit] = useForm("xqargqoj")

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    location: '',
    eligibleToWork: '',
    commutableDistance: '',
    position: position,
    hearAbout: '',
    currentlyEmployed: '',
    noticePeriod: '',
    employmentType: '',
    salaryExpectations: '',
    whyWorkHere: '',
    attractedToPosition: '',
    companyValues: '',
    lookingFor: '',
    cv: null as File | null
  })

  const [cvFileName, setCvFileName] = useState('')
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle')

  // Update submit status based on Formspree state
  useEffect(() => {
    if (state.succeeded) {
      setSubmitStatus('success')
      // Reset form after showing success message
      setTimeout(() => {
        setFormData({
          fullName: '',
          email: '',
          phone: '',
          location: '',
          eligibleToWork: '',
          commutableDistance: '',
          position: '',
          hearAbout: '',
          currentlyEmployed: '',
          noticePeriod: '',
          employmentType: '',
          salaryExpectations: '',
          whyWorkHere: '',
          attractedToPosition: '',
          companyValues: '',
          lookingFor: '',
          cv: null
        })
        setCvFileName('')
        setSubmitStatus('idle')
      }, 3000)
    } else if (state.errors) {
      setSubmitStatus('error')
    }
  }, [state.succeeded, state.errors])

  // Log errors for debugging
  useEffect(() => {
    if (state.errors) {
      console.error('Formspree submission error:', state.errors)
      // Log the error object to see the structure
      console.error('Error details:', JSON.stringify(state.errors, null, 2))
    }
  }, [state.errors])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      // Check file size (25MB limit - Formspree's maximum)
      const maxSize = 25 * 1024 * 1024 // 25MB in bytes
      if (file.size > maxSize) {
        alert('File size exceeds 25MB limit. Please choose a smaller file.')
        e.target.value = '' // Reset the input
        return
      }
      
      setFormData({
        ...formData,
        cv: file
      })
      setCvFileName(file.name)
    }
  }

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setSubmitStatus('idle')
    
    // Debug: Log form data before submission
    console.log('Submitting form with data:', {
      ...formData,
      cv: formData.cv ? `${formData.cv.name} (${(formData.cv.size / 1024 / 1024).toFixed(2)} MB)` : 'No file'
    })
    
    // Check if file is present
    if (!formData.cv) {
      console.warn('No CV file selected')
    }
    
    try {
      // Formspree's handleSubmit will automatically serialize the form
      // Make sure all inputs have proper name attributes
      const result = await handleSubmit(e)
      console.log('Form submission result:', result)
    } catch (error) {
      console.error('Form submission error:', error)
      setSubmitStatus('error')
    }
  }

  return (
    <div className="min-h-screen py-20 px-6">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <p className="text-pw-primary font-bold uppercase tracking-widest mb-4">Apply Now</p>
          <h1 className="text-5xl md:text-6xl font-extrabold text-white mb-6">Job Application</h1>
          <p className="text-xl text-pw-text-muted max-w-2xl mx-auto leading-relaxed">
            We're excited to learn more about you. Please fill out the form below to apply for a position at ProfitWise.
          </p>
        </motion.div>

        <AnimatedCard delay={0.2} variant="slideUp" className="!bg-pw-glass backdrop-blur-xl border border-pw-glass-border">
          <form onSubmit={onSubmit} className="p-8 md:p-12" encType="multipart/form-data">
            
            {/* Success Message Indicator */}
            <AnimatePresence>
              {submitStatus === 'success' && (
                <motion.div
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="mb-6 p-4 rounded-lg bg-green-500/20 border border-green-500/50 flex items-center gap-3"
                >
                  <div className="w-6 h-6 rounded-full bg-green-500 flex items-center justify-center flex-shrink-0">
                    <span className="text-white text-sm font-bold">✓</span>
                  </div>
                  <p className="text-green-400 font-medium">Application submitted successfully! We will review your submission and get back to you soon.</p>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Error Message Indicator */}
            <AnimatePresence>
              {submitStatus === 'error' && (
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
                    <p className="text-red-400 font-medium mb-2">Failed to submit application. Please try again.</p>
                    <p className="text-red-300 text-sm mb-2">
                      {state.errors && JSON.stringify(state.errors).includes('Failed to fetch') 
                        ? 'Network error: Please check your internet connection. If the file is large, try a smaller file or try again later.'
                        : 'Please check the browser console for error details. Common issues: email not verified, domain not whitelisted, or file size too large.'}
                    </p>
                    <details className="mt-2 text-xs text-red-300/80">
                      <summary className="cursor-pointer">View error details</summary>
                      <pre className="mt-2 p-2 bg-red-900/20 rounded overflow-auto text-xs">
                        {JSON.stringify(state.errors, null, 2)}
                      </pre>
                    </details>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
            
            {/* Personal Information Section */}
            <div className="mb-12">
              <h2 className="text-2xl font-bold text-white mb-6 pb-4 border-b border-white/10">Personal Information</h2>
              
              <div className="space-y-6">
                <div>
                  <label htmlFor="fullName" className="label-pw text-xs uppercase tracking-wide font-bold mb-2 block">
                    Full name *
                  </label>
                  <input
                    type="text"
                    id="fullName"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    required
                    className="input-pw w-full bg-pw-bg/50 border-pw-glass-border focus:border-pw-primary transition-colors rounded-lg px-4 py-3 text-pw-text"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="email" className="label-pw text-xs uppercase tracking-wide font-bold mb-2 block">
                      Email address *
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
                    <label htmlFor="phone" className="label-pw text-xs uppercase tracking-wide font-bold mb-2 block">
                      Phone number *
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      className="input-pw w-full bg-pw-bg/50 border-pw-glass-border focus:border-pw-primary transition-colors rounded-lg px-4 py-3 text-pw-text"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="location" className="label-pw text-xs uppercase tracking-wide font-bold mb-2 block">
                    Current location (city/state) *
                  </label>
                  <input
                    type="text"
                    id="location"
                    name="location"
                    value={formData.location}
                    onChange={handleChange}
                    required
                    placeholder="e.g., London, UK"
                    className="input-pw w-full bg-pw-bg/50 border-pw-glass-border focus:border-pw-primary transition-colors rounded-lg px-4 py-3 text-pw-text"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="eligibleToWork" className="label-pw text-xs uppercase tracking-wide font-bold mb-2 block">
                      Are you legally eligible to work in the UK? *
                    </label>
                    <select
                      id="eligibleToWork"
                      name="eligibleToWork"
                      value={formData.eligibleToWork}
                      onChange={handleChange}
                      required
                      className="input-pw w-full bg-pw-bg/50 border-pw-glass-border focus:border-pw-primary transition-colors rounded-lg px-4 py-3 text-pw-text appearance-none cursor-pointer"
                    >
                      <option value="">Select an option</option>
                      <option value="yes">Yes</option>
                      <option value="no">No</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="commutableDistance" className="label-pw text-xs uppercase tracking-wide font-bold mb-2 block">
                      Do you live within a commutable distance of our office location? *
                    </label>
                    <select
                      id="commutableDistance"
                      name="commutableDistance"
                      value={formData.commutableDistance}
                      onChange={handleChange}
                      required
                      className="input-pw w-full bg-pw-bg/50 border-pw-glass-border focus:border-pw-primary transition-colors rounded-lg px-4 py-3 text-pw-text appearance-none cursor-pointer"
                    >
                      <option value="">Select an option</option>
                      <option value="yes">Yes</option>
                      <option value="no">No</option>
                      <option value="remote">I prefer remote work</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>

            {/* Application Details Section */}
            <div className="mb-12">
              <h2 className="text-2xl font-bold text-white mb-6 pb-4 border-b border-white/10">Application Details</h2>
              
              <div className="space-y-6">
                <div>
                  <label htmlFor="position" className="label-pw text-xs uppercase tracking-wide font-bold mb-2 block">
                    Which position are you applying for? *
                  </label>
                  <select
                    id="position"
                    name="position"
                    value={formData.position}
                    onChange={handleChange}
                    required
                    className="input-pw w-full bg-pw-bg/50 border-pw-glass-border focus:border-pw-primary transition-colors rounded-lg px-4 py-3 text-pw-text appearance-none cursor-pointer"
                  >
                    <option value="">Select a position</option>
                    <option value="Intelligence Analyst">Intelligence Analyst</option>
                    <option value="Application Developer Intern (Associate Level)">Application Developer Intern (Associate Level)</option>
                    <option value="Advertising & Marketing Associate">Advertising & Marketing Associate</option>
                    <option value="General Application">General Application</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="hearAbout" className="label-pw text-xs uppercase tracking-wide font-bold mb-2 block">
                    How did you hear about this opportunity? *
                  </label>
                  <select
                    id="hearAbout"
                    name="hearAbout"
                    value={formData.hearAbout}
                    onChange={handleChange}
                    required
                    className="input-pw w-full bg-pw-bg/50 border-pw-glass-border focus:border-pw-primary transition-colors rounded-lg px-4 py-3 text-pw-text appearance-none cursor-pointer"
                  >
                    <option value="">Select an option</option>
                    <option value="Company Website">Company Website</option>
                    <option value="LinkedIn">LinkedIn</option>
                    <option value="Job Board">Job Board</option>
                    <option value="Referral">Referral</option>
                    <option value="Social Media">Social Media</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="currentlyEmployed" className="label-pw text-xs uppercase tracking-wide font-bold mb-2 block">
                      Are you currently employed? *
                    </label>
                    <select
                      id="currentlyEmployed"
                      name="currentlyEmployed"
                      value={formData.currentlyEmployed}
                      onChange={handleChange}
                      required
                      className="input-pw w-full bg-pw-bg/50 border-pw-glass-border focus:border-pw-primary transition-colors rounded-lg px-4 py-3 text-pw-text appearance-none cursor-pointer"
                    >
                      <option value="">Select an option</option>
                      <option value="yes">Yes</option>
                      <option value="no">No</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="noticePeriod" className="label-pw text-xs uppercase tracking-wide font-bold mb-2 block">
                      What is your notice period/when can you start? *
                    </label>
                    <input
                      type="text"
                      id="noticePeriod"
                      name="noticePeriod"
                      value={formData.noticePeriod}
                      onChange={handleChange}
                      required
                      placeholder="e.g., 2 weeks, 1 month, Immediately"
                      className="input-pw w-full bg-pw-bg/50 border-pw-glass-border focus:border-pw-primary transition-colors rounded-lg px-4 py-3 text-pw-text"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="employmentType" className="label-pw text-xs uppercase tracking-wide font-bold mb-2 block">
                      What type of employment are you seeking? *
                    </label>
                    <select
                      id="employmentType"
                      name="employmentType"
                      value={formData.employmentType}
                      onChange={handleChange}
                      required
                      className="input-pw w-full bg-pw-bg/50 border-pw-glass-border focus:border-pw-primary transition-colors rounded-lg px-4 py-3 text-pw-text appearance-none cursor-pointer"
                    >
                      <option value="">Select an option</option>
                      <option value="Full-time">Full-time</option>
                      <option value="Part-time">Part-time</option>
                      <option value="Contract">Contract</option>
                      <option value="Internship">Internship</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="salaryExpectations" className="label-pw text-xs uppercase tracking-wide font-bold mb-2 block">
                      What are your salary expectations?
                    </label>
                    <input
                      type="text"
                      id="salaryExpectations"
                      name="salaryExpectations"
                      value={formData.salaryExpectations}
                      onChange={handleChange}
                      placeholder="e.g., £30,000 - £40,000"
                      className="input-pw w-full bg-pw-bg/50 border-pw-glass-border focus:border-pw-primary transition-colors rounded-lg px-4 py-3 text-pw-text"
                    />
                  </div>
                </div>

                {/* CV Upload */}
                <div>
                  <label htmlFor="cv" className="label-pw text-xs uppercase tracking-wide font-bold mb-2 block">
                    Upload your CV/Resume (PDF, DOC, DOCX - Max 25MB) - Optional
                  </label>
                  <div className="relative">
                    <input
                      type="file"
                      id="cv"
                      name="cv"
                      accept=".pdf,.doc,.docx"
                      onChange={handleFileChange}
                      className="hidden"
                    />
                    <label
                      htmlFor="cv"
                      className="flex items-center justify-center w-full px-4 py-3 border-2 border-dashed border-pw-glass-border rounded-lg cursor-pointer hover:border-pw-primary transition-colors bg-pw-bg/30"
                    >
                      <span className="text-pw-text-muted text-sm">
                        {cvFileName || 'Click to upload or drag and drop'}
                      </span>
                    </label>
                  </div>
                  {cvFileName && (
                    <p className="mt-2 text-sm text-pw-primary">
                      Selected: {cvFileName}
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* Motivation & Fit Section */}
            <div className="mb-12">
              <h2 className="text-2xl font-bold text-white mb-6 pb-4 border-b border-white/10">Motivation & Fit</h2>
              
              <div className="space-y-6">
                <div>
                  <label htmlFor="whyWorkHere" className="label-pw text-xs uppercase tracking-wide font-bold mb-2 block">
                    Why do you want to work for our company? *
                  </label>
                  <textarea
                    id="whyWorkHere"
                    name="whyWorkHere"
                    value={formData.whyWorkHere}
                    onChange={handleChange}
                    required
                    rows={4}
                    className="input-pw w-full bg-pw-bg/50 border-pw-glass-border focus:border-pw-primary transition-colors rounded-lg px-4 py-3 text-pw-text resize-none"
                  />
                </div>

                <div>
                  <label htmlFor="attractedToPosition" className="label-pw text-xs uppercase tracking-wide font-bold mb-2 block">
                    What attracted you to this specific position? *
                  </label>
                  <textarea
                    id="attractedToPosition"
                    name="attractedToPosition"
                    value={formData.attractedToPosition}
                    onChange={handleChange}
                    required
                    rows={4}
                    className="input-pw w-full bg-pw-bg/50 border-pw-glass-border focus:border-pw-primary transition-colors rounded-lg px-4 py-3 text-pw-text resize-none"
                  />
                </div>

                <div>
                  <label htmlFor="companyValues" className="label-pw text-xs uppercase tracking-wide font-bold mb-2 block">
                    Which of our company values do you identify with most and why? *
                  </label>
                  <textarea
                    id="companyValues"
                    name="companyValues"
                    value={formData.companyValues}
                    onChange={handleChange}
                    required
                    rows={4}
                    className="input-pw w-full bg-pw-bg/50 border-pw-glass-border focus:border-pw-primary transition-colors rounded-lg px-4 py-3 text-pw-text resize-none"
                  />
                </div>

                <div>
                  <label htmlFor="lookingFor" className="label-pw text-xs uppercase tracking-wide font-bold mb-2 block">
                    What are you looking for in your next role? *
                  </label>
                  <textarea
                    id="lookingFor"
                    name="lookingFor"
                    value={formData.lookingFor}
                    onChange={handleChange}
                    required
                    rows={4}
                    className="input-pw w-full bg-pw-bg/50 border-pw-glass-border focus:border-pw-primary transition-colors rounded-lg px-4 py-3 text-pw-text resize-none"
                  />
                </div>
              </div>
            </div>

            {/* Submit Button */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-6 pt-6 border-t border-white/10">
              <p className="text-xs text-pw-text-muted">
                * Indicates required fields
              </p>
              <div className="flex gap-4">
                <AnimatedButton 
                  type="button"
                  variant="outline"
                  onClick={() => navigate('/careers/roles')}
                  className="px-8"
                >
                  Cancel
                </AnimatedButton>
                <AnimatedButton 
                  type="submit" 
                  className="px-8"
                  disabled={state.submitting}
                >
                  {state.submitting ? 'Submitting...' : 'Submit Application'}
                </AnimatedButton>
              </div>
            </div>
          </form>
        </AnimatedCard>
      </div>
    </div>
  )
}

