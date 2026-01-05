import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useForm } from '@formspree/react'
import AnimatedButton from '../components/AnimatedButton'

export default function BookConsultation() {
  const [step, setStep] = useState(1)
  const [selectedDate, setSelectedDate] = useState('')
  const [selectedTime, setSelectedTime] = useState('')
  const [dateError, setDateError] = useState('')
  // Formspree form endpoint
  // Form ID: xldqowwy
  const [state, handleSubmit] = useForm("xldqowwy")
  
  const availableTimes = [
    "09:00 AM", "10:00 AM", "11:30 AM", 
    "01:00 PM", "02:30 PM", "04:00 PM"
  ]

  // Get today's date in YYYY-MM-DD format
  const getTodayDate = () => {
    const today = new Date()
    return today.toISOString().split('T')[0]
  }

  // Check if a date is a weekend (Saturday = 6, Sunday = 0)
  const isWeekend = (dateString: string) => {
    // Parse date string (YYYY-MM-DD) in local time to avoid timezone issues
    const [year, month, day] = dateString.split('-').map(Number)
    const date = new Date(year, month - 1, day) // month is 0-indexed in Date constructor
    const dayOfWeek = date.getDay()
    return dayOfWeek === 0 || dayOfWeek === 6 // Sunday (0) or Saturday (6)
  }

  const handleDateSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const dateValue = e.target.value
    if (dateValue) {
      if (isWeekend(dateValue)) {
        setDateError('Please select a weekday. We are closed on weekends.')
        setSelectedDate('')
      } else {
        setDateError('')
        setSelectedDate(dateValue)
      }
    } else {
      setDateError('')
      setSelectedDate('')
    }
  }

  // Log errors for debugging
  useEffect(() => {
    if (state.errors) {
      console.error('Formspree submission error:', state.errors)
    }
  }, [state.errors])

  if (state.succeeded) {
    return (
        <div className="min-h-screen pt-32 px-6 pb-20 flex items-center justify-center">
            <div className="max-w-3xl w-full">
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-pw-glass border border-pw-glass-border rounded-2xl overflow-hidden shadow-2xl backdrop-blur-xl p-12 text-center"
                >
                  <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-6 border-2 border-green-500/50">
                    <span className="text-4xl text-green-400">✓</span>
                  </div>
                  <h3 className="text-3xl font-bold text-white mb-4">Request Received</h3>
                  <p className="text-pw-text-muted max-w-lg mx-auto mb-8">
                    Thank you for your interest. We have received your request for <strong>{selectedDate}</strong> at <strong>{selectedTime}</strong>. 
                    <br /><br />
                    One of our senior consultants will review your request and send a calendar invitation to your email shortly.
                  </p>
                  <AnimatedButton onClick={() => window.location.href = '/'}>
                    Return Home
                  </AnimatedButton>
                </motion.div>
            </div>
        </div>
    )
  }

  return (
    <div className="min-h-screen pt-32 px-6 pb-20">
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <p className="text-pw-primary font-bold uppercase tracking-widest mb-4">Schedule a Meeting</p>
          <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-6">
            Request a Consultation
          </h1>
          <p className="text-xl text-pw-text-muted max-w-2xl mx-auto">
            Our experts are in high demand. Please request a time slot below, and we will confirm your appointment within 24 hours.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-pw-glass border border-pw-glass-border rounded-2xl overflow-hidden shadow-2xl backdrop-blur-xl p-8 md:p-12"
        >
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
                <p className="text-green-400 font-medium">Form submitted successfully! Your request has been received.</p>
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
                    An error occurred. Please check your connection and try again.
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {step === 1 && (
            <div className="space-y-8">
              <div>
                <h3 className="text-2xl font-bold text-white mb-6">1. Choose a Date & Time</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div>
                    <label className="block text-pw-text-muted text-sm font-bold uppercase tracking-wider mb-3">Select Date</label>
                    <input 
                      type="date" 
                      min={getTodayDate()}
                      value={selectedDate}
                      className={`w-full bg-pw-bg-dark border rounded-lg px-4 py-3 text-white focus:border-pw-primary outline-none transition-colors ${
                        dateError ? 'border-red-500' : 'border-pw-glass-border'
                      }`}
                      onChange={handleDateSelect}
                      onInvalid={(e) => {
                        e.preventDefault()
                        const input = e.target as HTMLInputElement
                        if (input.value && isWeekend(input.value)) {
                          setDateError('Please select a weekday. We are closed on weekends.')
                          setSelectedDate('')
                        }
                      }}
                    />
                    {dateError && (
                      <p className="mt-2 text-sm text-red-400">{dateError}</p>
                    )}
                    <p className="mt-2 text-xs text-pw-text-muted">Business days only (Monday - Friday)</p>
                  </div>
                  <div>
                    <label className="block text-pw-text-muted text-sm font-bold uppercase tracking-wider mb-3">Select Time</label>
                    <div className="grid grid-cols-2 gap-3">
                      {availableTimes.map((time) => (
                        <button
                          key={time}
                          onClick={() => setSelectedTime(time)}
                          className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                            selectedTime === time 
                              ? 'bg-pw-primary text-pw-bg-dark' 
                              : 'bg-pw-bg-dark text-pw-text-muted hover:bg-white/10'
                          }`}
                        >
                          {time}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="flex justify-end pt-6 border-t border-white/10">
                <AnimatedButton 
                  onClick={() => {
                    if (selectedDate && selectedTime) setStep(2)
                    else alert('Please select both a date and time.')
                  }}
                  className={!selectedDate || !selectedTime ? 'opacity-50 cursor-not-allowed' : ''}
                >
                  Next Step
                </AnimatedButton>
              </div>
            </div>
          )}

          {step === 2 && (
            <form onSubmit={handleSubmit} className="space-y-6">
              <h3 className="text-2xl font-bold text-white mb-6">2. Your Details</h3>
              
              {/* Hidden inputs for custom data */}
              <input type="hidden" name="selectedDate" value={selectedDate} />
              <input type="hidden" name="selectedTime" value={selectedTime} />
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-pw-text-muted text-sm font-bold uppercase tracking-wider mb-2">First Name</label>
                  <input required type="text" name="firstName" className="w-full bg-pw-bg-dark border border-pw-glass-border rounded-lg px-4 py-3 text-white focus:border-pw-primary outline-none" />
                </div>
                <div>
                  <label className="block text-pw-text-muted text-sm font-bold uppercase tracking-wider mb-2">Last Name</label>
                  <input required type="text" name="lastName" className="w-full bg-pw-bg-dark border border-pw-glass-border rounded-lg px-4 py-3 text-white focus:border-pw-primary outline-none" />
                </div>
              </div>

              <div>
                <label className="block text-pw-text-muted text-sm font-bold uppercase tracking-wider mb-2">Work Email</label>
                <input required type="email" name="email" className="w-full bg-pw-bg-dark border border-pw-glass-border rounded-lg px-4 py-3 text-white focus:border-pw-primary outline-none" />
              </div>

              <div>
                <label className="block text-pw-text-muted text-sm font-bold uppercase tracking-wider mb-2">Topic of Interest</label>
                <select name="topic" className="w-full bg-pw-bg-dark border border-pw-glass-border rounded-lg px-4 py-3 text-white focus:border-pw-primary outline-none appearance-none">
                  <option value="Strategy Solutions">Strategy Solutions</option>
                  <option value="Digital Transformation">Digital Transformation</option>
                  <option value="Data & Analytics">Data & Analytics</option>
                  <option value="Marketing Growth">Marketing Growth</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div className="flex justify-between items-center pt-6 border-t border-white/10">
                <button 
                  type="button"
                  onClick={() => setStep(1)}
                  className="text-pw-text-muted hover:text-white text-sm font-bold uppercase tracking-wider"
                >
                  ← Back
                </button>
                <AnimatedButton type="submit" disabled={state.submitting}>
                  {state.submitting ? 'Submitting...' : 'Confirm Request'}
                </AnimatedButton>
              </div>
            </form>
          )}
        </motion.div>
      </div>
    </div>
  )
}
