import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

const inputBaseClassName =
  'w-full rounded-xl border border-dark/20 bg-white/60 px-4 py-3 text-base text-dark/90 outline-none backdrop-blur-sm transition duration-300 ease-out placeholder:text-dark/60 focus:border-[#67c7c0] focus:ring-2 focus:ring-[#67c7c0]/30 md:text-lg'

const InputField = ({ id, type = 'text', placeholder }) => {
  return (
    <div>
      <input id={id} name={id} type={type} placeholder={placeholder} className={inputBaseClassName} />
    </div>
  )
}

const ContactModal = ({ isOpen, onClose, title = 'Start Your Journey' }) => {
  const [isSubmitting, setIsSubmitting] = useState(false)

  useEffect(() => {
    if (!isOpen) return

    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose?.()
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [isOpen, onClose])

  const handleSubmit = (event) => {
    event.preventDefault()
    setIsSubmitting(true)

    window.setTimeout(() => {
      setIsSubmitting(false)
      onClose?.()
    }, 900)
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center px-4">
      <div className="absolute inset-0 bg-black/45 backdrop-blur-sm" onClick={onClose} aria-hidden="true" />
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 20 }}
        transition={{ duration: 0.25 }}
        className="relative z-10 w-full max-w-xl rounded-3xl border border-[#9ed6d2]/60 bg-white/65 p-5 shadow-2xl backdrop-blur-sm sm:p-6 md:p-8"
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-full border border-dark/10 bg-white/80 text-dark/70 transition hover:bg-white hover:text-dark"
          aria-label="Close form"
        >
          ×
        </button>

        <form className="flex flex-col gap-5" onSubmit={handleSubmit}>
          <h3 className="text-2xl font-semibold text-dark sm:text-3xl">{title}</h3>
          <InputField id="businessName" placeholder="Business Name" />
          <select id="venueType" name="venueType" className={`${inputBaseClassName} appearance-none`} defaultValue="Gym / Club / Education / Other">
            <option>Gym / Club / Education / Other</option>
            <option>Gym</option>
            <option>Club</option>
            <option>Education</option>
            <option>Other</option>
          </select>
          <InputField id="contactName" placeholder="Contact Name" />
          <InputField id="emailAddress" type="email" placeholder="Email Address" />
          <textarea id="message" name="message" rows={4} placeholder="Message (optional)" className={inputBaseClassName} />

          <button
            type="submit"
            disabled={isSubmitting}
            className="mt-2 w-full whitespace-nowrap rounded-full bg-gradient-to-r from-[#67c7c0] to-[#7fd6b3] px-6 py-3 text-base font-medium text-white transition duration-300 hover:brightness-95 disabled:cursor-not-allowed disabled:opacity-70 sm:text-xl md:text-2xl"
          >
            {isSubmitting ? 'Sending...' : 'Send Inquiry'}
          </button>
        </form>
      </motion.div>
    </div>
  )
}

export default ContactModal
