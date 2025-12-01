import { useState } from 'react'
import { motion } from 'framer-motion'
import AnimatedButton from '../components/AnimatedButton'

export default function BookConsultation() {
  const [step, setStep] = useState(1)
  const [selectedDate, setSelectedDate] = useState('')
  const [selectedTime, setSelectedTime] = useState('')
  
  const availableTimes = [
    "09:00 AM", "10:00 AM", "11:30 AM", 
    "01:00 PM", "02:30 PM", "04:00 PM"
  ]

  const handleDateSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSelectedDate(e.target.value)
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setStep(3)
  }

  return (
    <div className="min-h-screen bg-pw-bg-dark pt-32 px-6 pb-20">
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
          {step === 1 && (
            <div className="space-y-8">
              <div>
                <h3 className="text-2xl font-bold text-white mb-6">1. Choose a Date & Time</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div>
                    <label className="block text-pw-text-muted text-sm font-bold uppercase tracking-wider mb-3">Select Date</label>
                    <input 
                      type="date" 
                      className="w-full bg-pw-bg-dark border border-pw-glass-border rounded-lg px-4 py-3 text-white focus:border-pw-primary outline-none transition-colors"
                      onChange={handleDateSelect}
                    />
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
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-pw-text-muted text-sm font-bold uppercase tracking-wider mb-2">First Name</label>
                  <input required type="text" className="w-full bg-pw-bg-dark border border-pw-glass-border rounded-lg px-4 py-3 text-white focus:border-pw-primary outline-none" />
                </div>
                <div>
                  <label className="block text-pw-text-muted text-sm font-bold uppercase tracking-wider mb-2">Last Name</label>
                  <input required type="text" className="w-full bg-pw-bg-dark border border-pw-glass-border rounded-lg px-4 py-3 text-white focus:border-pw-primary outline-none" />
                </div>
              </div>

              <div>
                <label className="block text-pw-text-muted text-sm font-bold uppercase tracking-wider mb-2">Work Email</label>
                <input required type="email" className="w-full bg-pw-bg-dark border border-pw-glass-border rounded-lg px-4 py-3 text-white focus:border-pw-primary outline-none" />
              </div>

              <div>
                <label className="block text-pw-text-muted text-sm font-bold uppercase tracking-wider mb-2">Topic of Interest</label>
                <select className="w-full bg-pw-bg-dark border border-pw-glass-border rounded-lg px-4 py-3 text-white focus:border-pw-primary outline-none appearance-none">
                  <option>Strategy Solutions</option>
                  <option>Digital Transformation</option>
                  <option>Data & Analytics</option>
                  <option>Marketing Growth</option>
                  <option>Other</option>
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
                <AnimatedButton type="submit">
                  Confirm Request
                </AnimatedButton>
              </div>
            </form>
          )}

          {step === 3 && (
            <div className="text-center py-12">
              <div className="w-20 h-20 bg-pw-primary/20 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-4xl">✓</span>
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
            </div>
          )}
        </motion.div>
      </div>
    </div>
  )
}
