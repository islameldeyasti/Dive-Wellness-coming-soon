import { useState } from 'react'
import { motion } from 'framer-motion'
import Container from '../../components/Container'
import { fadeIn, slideUp } from '../../utils/animations'
import { useContactModal } from '../../context/contactModalContext'

const inputBaseClassName =
  'w-full rounded-xl border border-dark/20 bg-white/60 px-4 py-3 text-base text-dark/90 outline-none backdrop-blur-sm transition duration-300 ease-out placeholder:text-dark/60 focus:border-[#67c7c0] focus:ring-2 focus:ring-[#67c7c0]/30 md:text-lg'

const InputField = ({ id, type = 'text', placeholder }) => {
  return (
    <div>
      <input id={id} name={id} type={type} placeholder={placeholder} className={inputBaseClassName} />
    </div>
  )
}

const CTASection = () => {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const { openContactModal } = useContactModal()

  const handleSubmit = (event) => {
    event.preventDefault()
    setIsSubmitting(true)

    window.setTimeout(() => {
      setIsSubmitting(false)
    }, 1000)
  }

  return (
    <section id="impact-hub" className="section-shell relative overflow-hidden">
      <div
        className="absolute inset-0 bg-[url('/cta-bg.webp')] bg-cover bg-center bg-no-repeat"
        aria-hidden="true"
      />
      <Container>
        <div className="relative z-10 grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <motion.div
            className="flex flex-col gap-6"
            variants={slideUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
            <h2 className="max-w-xl text-3xl font-semibold leading-tight tracking-tight text-dark sm:text-4xl md:text-5xl lg:text-6xl">
              Ready to Elevate Your Venue&apos;s Wellness Experience?
            </h2>
            <p className="max-w-xl text-base leading-relaxed text-dark/80 sm:text-lg md:text-xl lg:text-2xl">
              Join Dive Wellness and bring a modern, refreshing experience into your space.
              Designed to fit naturally into active environments and everyday routines.
            </p>

            <div className="mt-2 flex max-w-md flex-col gap-4">
              <button
                type="button"
                onClick={() => openContactModal('Apply for Partnership')}
                className="rounded-full border border-[#9ed6d2] bg-[#67c7c0] px-6 py-2.5 text-base font-medium whitespace-nowrap text-white shadow-[0_8px_20px_rgba(103,199,192,0.45)] transition duration-300 hover:bg-[#53b7b0] sm:px-8 sm:py-3 sm:text-xl md:text-2xl"
              >
                Apply for Partnership
              </button>
              <button
                type="button"
                onClick={() => openContactModal('Access Wholesale Portal')}
                className="rounded-full border border-[#8dbfbc] bg-white/35 px-6 py-2.5 text-base font-medium whitespace-nowrap text-[#5f8f99] backdrop-blur-sm transition duration-300 hover:bg-white/50 sm:px-8 sm:py-3 sm:text-xl md:text-2xl"
              >
                Access Wholesale Portal
              </button>
            </div>
          </motion.div>

          <motion.div
            className="rounded-3xl border border-[#9ed6d2]/60 bg-white/65 p-5 shadow-2xl backdrop-blur-sm sm:p-6 md:p-8"
            variants={fadeIn}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
            <form className="flex flex-col gap-5" onSubmit={handleSubmit}>
              <h3 className="text-2xl font-semibold text-dark sm:text-3xl">Start Your Journey</h3>
              <InputField id="businessName" placeholder="Business Name" />
              <select
                id="venueType"
                name="venueType"
                className={`${inputBaseClassName} appearance-none`}
                defaultValue="Gym / Club / Education / Other"
              >
                <option>Gym / Club / Education / Other</option>
                <option>Gym</option>
                <option>Club</option>
                <option>Education</option>
                <option>Other</option>
              </select>
              <InputField id="contactName" placeholder="Contact Name" />
              <InputField id="emailAddress" type="email" placeholder="Email Address" />
              <textarea
                id="message"
                name="message"
                rows={4}
                placeholder="Message (optional)"
                className={inputBaseClassName}
              />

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
      </Container>
    </section>
  )
}

export default CTASection
