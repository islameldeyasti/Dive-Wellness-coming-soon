import { useState } from 'react'
import { motion } from 'framer-motion'
import Container from '../components/Container'
import SEO from '../components/SEO'
import {
  Activity,
  ArrowRight,
  BookOpenText,
  Brain,
  Car,
  ClipboardCheck,
  Coffee,
  Dumbbell,
  Flower2,
  HeartHandshake,
  HeartPulse,
  Lock,
  Sofa,
  Stethoscope,
  Users,
  Wifi,
} from 'lucide-react'

const inputBaseClassName =
  'w-full rounded-xl border border-dark/20 bg-white/60 px-4 py-3 text-base text-dark/90 outline-none backdrop-blur-sm transition duration-300 ease-out placeholder:text-dark/60 focus:border-[#67c7c0] focus:ring-2 focus:ring-[#67c7c0]/30 md:text-lg'

const InputField = ({ id, type = 'text', placeholder }) => {
  return (
    <div>
      <input id={id} name={id} type={type} placeholder={placeholder} className={inputBaseClassName} />
    </div>
  )
}

const services = [
  {
    title: 'Yoga & Mindfulness',
    description: 'Reconnect breath, strengthen your body, and calm your mind.',
    image: '/Yoga_and_Mindfullness_Dive.jpg',
    Icon: Flower2,
  },
  {
    title: 'Wellness Library',
    description: 'A curated collection of wellness knowledge to inspire and empower.',
    image: '/Wellness_Library_Dive.jpeg',
    Icon: BookOpenText,
  },
  {
    title: 'Personal Training',
    description: 'Personalized training programs to help you move better and get stronger.',
    image: '/Personal_Training_Dive.jpg',
    Icon: Dumbbell,
  },
  {
    title: 'Psychological Well-being',
    description: 'Professional support for mental health, confidence, and clarity.',
    image: '/Psychological_Well-Being_Dive.jpg',
    Icon: Brain,
  },
  {
    title: 'Nutrition Guidance',
    description: 'Expert nutrition advice for a balanced diet and healthy lifestyle.',
    image: '/Nutrition_Guidance_Dive.jpg',
    Icon: HeartHandshake,
  },
  {
    title: 'Physiotherapy & Recovery',
    description: 'Rehabilitate, recover, and restore your movement for pain-free living.',
    image: '/Physiotherapy&Recovery_Dive.jpg',
    Icon: Activity,
  },
  {
    title: 'Meditation Studio',
    description: 'Find stillness with guided sessions for inner peace and balance.',
    image: '/Meditation_Studio_Dive.jpeg',
    Icon: HeartPulse,
  },
  {
    title: 'Holistic Therapies',
    description: 'Ancient healing therapies to restore harmony and energy flow.',
    image: '/Holistic_Therapies_Dive.jpg',
    Icon: Stethoscope,
  },
  {
    title: 'Community & Workshops',
    description: 'Connect, learn, and grow through inspiring events and workshops.',
    image: '/Community & Workshop_Dive.jpeg',
    Icon: Users,
  },
  {
    title: 'Health Assessments',
    description: 'Regular assessments to track your progress and guide your journey.',
    image: '/Health_Assessment_Dive.jpg',
    Icon: ClipboardCheck,
  },
]

const amenities = [
  { label: 'Cafe & Healthy Eats', Icon: Coffee },
  { label: 'Consultation Desk', Icon: HeartHandshake },
  { label: 'Relaxation Lounge', Icon: Sofa },
  { label: 'Health Check Booth', Icon: ClipboardCheck },
  { label: 'Locker Facilities', Icon: Lock },
  { label: 'Free Wi-Fi', Icon: Wifi },
  { label: 'Ample Parking', Icon: Car },
]

const ImpactHub = () => {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = (event) => {
    event.preventDefault()
    setIsSubmitting(true)

    window.setTimeout(() => {
      setIsSubmitting(false)
      setIsModalOpen(false)
    }, 1000)
  }

  return (
    <div className="bg-[#F5F5F5] text-[#4A4A4A]">
      <SEO
        title="Impact Hub"
        description="Discover the Dive Wellness Impact Hub: yoga, personal training, nutrition guidance, meditation, and holistic wellbeing programs in a modern lifestyle space."
        path="/impact-hub"
        image="/Wellness_Library_Dive.jpeg"
        keywords="impact hub, wellness center, yoga mindfulness, nutrition guidance, meditation studio, Dive Wellness"
      />
      {/* SECTION 1: HERO */}
      <section className="relative overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-bottom"
          style={{ backgroundImage: "url('/banner.webp')" }}
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/40 to-[#1F8F8F]/80" aria-hidden="true" />
        <Container>
          <div className="relative z-10 flex h-[500px] items-center py-10 md:min-h-[74vh] md:h-auto md:py-24">
            <div className="mx-auto max-w-3xl px-4 text-center text-white sm:px-6">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#3FBFB5]">Holistic Wellness Destination</p>
              <h1 className="mt-4 text-3xl font-bold leading-tight text-[#FFFFFF] sm:text-4xl md:text-5xl lg:text-6xl">Discover Your Strongest and Calmest Self</h1>
            
              <button
                type="button"
                onClick={() => setIsModalOpen(true)}
                className="mt-8 inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-[#3FBFB5] px-5 py-2.5 text-sm font-semibold uppercase tracking-wide text-white transition duration-300 hover:scale-105 hover:bg-[#2FA6A6] md:px-6 md:py-3"
              >
                Start Your Journey
                <ArrowRight size={16} />
              </button>
            </div>
          </div>
        </Container>
      </section>

      {/* SECTION 2 + 3: IMPACT HUB FUTURE EXPERIENCE */}
      <section className="relative overflow-hidden py-16 md:py-20 lg:py-24">
        <div className="absolute inset-0 bg-[url('/Wellness_Library_Dive.jpeg')] bg-cover bg-center opacity-[0.14]" aria-hidden="true" />
        <div className="absolute inset-0 bg-[linear-gradient(140deg,#f4fbfa_0%,#eaf6f2_42%,#e5f2ef_100%)]" aria-hidden="true" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_18%,rgba(47,166,166,0.24),transparent_40%),radial-gradient(circle_at_80%_24%,rgba(173,233,215,0.2),transparent_36%)]" aria-hidden="true" />
        <div className="pointer-events-none absolute -left-20 top-8 h-72 w-72 rounded-full bg-[#2FA6A6]/22 blur-3xl" aria-hidden="true" />
        <div className="pointer-events-none absolute right-4 top-20 h-56 w-56 rounded-full bg-white/70 blur-3xl" aria-hidden="true" />

        <Container className="relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true, amount: 0.2 }}
            className="mx-auto max-w-4xl text-center"
          >
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#2FA6A6]">The Impact Hub in the future</p>
            <h2 className="mt-4 text-3xl font-semibold leading-tight text-[#1f3e44] sm:text-4xl md:text-5xl lg:text-6xl">
              A Modern Space Built for Everyday Wellbeing
            </h2>
            <p className="mx-auto mt-5 max-w-3xl text-base leading-relaxed text-[#3d5f63]/90 sm:text-lg">
              From movement and mindfulness to recovery and community support, every program is crafted to help you feel better and live with intention.
            </p>
          </motion.div>

          <motion.div
            variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.08 } } }}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-5"
          >
            {services.map((service, idx) => (
              <motion.article
                key={service.title}
                variants={{
                  hidden: { opacity: 0, y: 24 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
                }}
                whileHover={{ y: -7, scale: 1.01 }}
                className={`group relative overflow-hidden rounded-[30px] border border-white/55 bg-white/15 shadow-[0_20px_40px_rgba(20,82,86,0.18)] backdrop-blur-xl ${
                  idx % 2 === 1 ? 'xl:translate-y-4' : ''
                }`}
              >
                <div className="relative h-56 overflow-hidden">
                  <motion.img
                    src={service.image}
                    alt={service.title}
                    className="h-full w-full object-cover"
                    loading="lazy"
                    whileHover={{ scale: 1.08 }}
                    transition={{ duration: 0.7, ease: 'easeOut' }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#113f43]/78 via-[#1f7278]/18 to-transparent" />
                  <span className="absolute left-4 top-4 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/60 bg-white/22 text-white shadow-[0_8px_20px_rgba(0,0,0,0.25)] backdrop-blur-md">
                    <service.Icon size={19} />
                  </span>
                </div>

                <div className="p-5">
                  <h3 className="text-xl font-semibold text-[#1f4549]">{service.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#355c60]/90">{service.description}</p>
                </div>
              </motion.article>
            ))}
          </motion.div>
        </Container>
      </section>

      {/* SECTION 4: PREMIUM FEATURES / AMENITIES */}
      <section className="border-y border-[#3FBFB5]/20 bg-[#FFFFFF] py-12">
        <Container>
          <h3 className="text-center text-2xl font-bold text-[#1F8F8F] md:text-3xl">Premium Amenities</h3>
          <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4 lg:grid-cols-7">
            {amenities.map((item) => (
              <div
                key={item.label}
                className="flex flex-col items-center rounded-xl bg-[#F5F5F5] px-3 py-4 text-center transition duration-300 hover:bg-[#2FA6A6] hover:text-white"
              >
                <item.Icon size={18} />
                <p className="mt-2 text-xs font-semibold uppercase tracking-wide">{item.label}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* SECTION 5: FOOTER CTA */}
      <section className="bg-gradient-to-r from-[#2FA6A6] to-[#1F8F8F] py-16 md:py-20 lg:py-24 text-white">
        <Container>
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#FFFFFF]">Live Better Every Day</p>
            <h3 className="mt-3 text-3xl font-bold sm:text-4xl md:text-5xl lg:text-6xl">Build Your Wellness Routine with Expert Guidance</h3>
            <p className="mt-4 text-base leading-relaxed text-white/90 sm:text-lg">
              Join a supportive ecosystem designed to keep your body energized, your mind clear, and your goals on track.
            </p>
            <button
              type="button"
              onClick={() => setIsModalOpen(true)}
              className="mt-7 inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-white/40 px-5 py-2.5 text-sm font-semibold uppercase tracking-wide transition hover:bg-white hover:text-[#1F8F8F] md:px-6 md:py-3"
            >
              Explore Membership
              <ArrowRight size={16} />
            </button>
          </div>
        </Container>
      </section>

      {isModalOpen ? (
        <div className="fixed inset-0 z-[120] flex items-center justify-center px-4">
          <div className="absolute inset-0 bg-black/45 backdrop-blur-sm" onClick={() => setIsModalOpen(false)} aria-hidden="true" />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.25 }}
            className="relative z-10 w-full max-w-xl rounded-3xl border border-[#9ed6d2]/60 bg-white/65 p-5 shadow-2xl backdrop-blur-sm sm:p-6 md:p-8"
          >
            <button
              type="button"
              onClick={() => setIsModalOpen(false)}
              className="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-full border border-dark/10 bg-white/80 text-dark/70 transition hover:bg-white hover:text-dark"
              aria-label="Close form"
            >
              ×
            </button>

            <form className="flex flex-col gap-5" onSubmit={handleSubmit}>
              <h3 className="text-2xl font-semibold text-dark sm:text-3xl">Start Your Journey</h3>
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
      ) : null}
    </div>
  )
}

export default ImpactHub
