import { useRef, useState } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { Link } from 'react-router-dom'
import Container from '../components/Container'
import EcosystemNode from '../components/EcosystemNode'
import SEO from '../components/SEO'

const ecosystemNodes = [
  {
    title: 'PRODUCTS',
    description: 'Premium wellness drinks made with locally sourced ingredients.',
    image:
      '/steps/step1.jpeg',
  },
  {
    title: 'PREMIUM VENUE (GOLF COURSE)',
    description: 'World-class golf experiences in sustainable environments.',
    image:
    '/steps/step2.jpeg',
  },
  {
    title: 'TOURNAMENTS & ACTIVITIES',
    description: 'Engaging golf tournaments and wellness events that inspire and connect.',
    image:
    '/steps/step3.jpeg',
  },
  {
    title: 'COMMUNITY, PEOPLE & WELLBEING',
    description: 'Building communities through wellness, education, and support.',
    image:
    '/steps/step4.jpeg',
  },
  {
    title: 'PLANTING THE SEED FOR FUTURE',
    description: 'Nurturing a sustainable future for generations to come.',
    image:
    '/steps/step5.jpeg',
  },
  {
    title: 'GENERATING FUND TO GIVE BACK',
    description: 'Creating impact and giving back to empower local communities.',
    image:
    '/steps/step6.jpeg',
  },
]

const orbitAngles = [0, 60, 120, 180, 240, 300]

const inputBaseClassName =
  'w-full rounded-xl border border-dark/20 bg-white/60 px-4 py-3 text-base text-dark/90 outline-none backdrop-blur-sm transition duration-300 ease-out placeholder:text-dark/60 focus:border-[#67c7c0] focus:ring-2 focus:ring-[#67c7c0]/30 md:text-lg'

const InputField = ({ id, type = 'text', placeholder }) => {
  return (
    <div>
      <input id={id} name={id} type={type} placeholder={placeholder} className={inputBaseClassName} />
    </div>
  )
}

const revealUp = {
  initial: { opacity: 0, y: 50 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 0.8 },
}

const MissionPage = () => {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const reduceMotion = useReducedMotion()
  const heroRef = useRef(null)
  const purposeRef = useRef(null)
  const ecosystemRef = useRef(null)

  const { scrollYProgress: heroProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  })
  const { scrollYProgress: purposeProgress } = useScroll({
    target: purposeRef,
    offset: ['start end', 'end start'],
  })

  const heroParallaxY = useTransform(heroProgress, [0, 1], reduceMotion ? ['0%', '0%'] : ['0%', '24%'])
  const purposeImageY = useTransform(purposeProgress, [0, 1], reduceMotion ? [0, 0] : [-24, 24])

  const handleSubmit = (event) => {
    event.preventDefault()
    setIsSubmitting(true)

    window.setTimeout(() => {
      setIsSubmitting(false)
      setIsModalOpen(false)
    }, 1000)
  }

  return (
    <div className="bg-[#f5f6f3] text-[#364246]" style={{ scrollBehavior: 'smooth' }}>
      <SEO
        title="Our Mission"
        description="Learn Dive Wellness mission to build healthier, balanced lifestyles through integrated wellness experiences, community, and sustainable impact."
        path="/mission"
        image="/mission.webp"
        keywords="wellness mission, Dive Wellness mission, sustainable wellness, balanced lifestyle, wellness ecosystem"
      />
      <section ref={heroRef} className="relative flex h-[500px] items-center overflow-hidden md:h-screen">
        <motion.div
          style={{ y: heroParallaxY }}
          className="absolute inset-0 bg-[url('/mission.webp')] bg-cover bg-bottom"
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/65 via-black/45 to-transparent" aria-hidden="true" />

        <Container className="relative z-10">
          <motion.div
            initial={revealUp.initial}
            whileInView={revealUp.whileInView}
            transition={revealUp.transition}
            viewport={{ once: true, amount: 0.35 }}
            className="mx-auto max-w-4xl px-4 text-center text-white sm:px-6"
          >
            <h1 className="text-3xl font-bold leading-tight text-white sm:text-4xl md:text-5xl lg:text-6xl">Our Mission Is a Healthier, More Balanced Tomorrow</h1>
            <motion.p
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.18 }}
              viewport={{ once: true, amount: 0.35 }}
              className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-white opacity-80 sm:text-lg"
            >
              We design experiences that help people build consistent wellness habits across body, mind, and lifestyle.
            </motion.p>
            <motion.a
              href="#ecosystem"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
              className="mt-10 inline-flex whitespace-nowrap rounded-full bg-[#8ebfb7] px-5 py-2.5 font-semibold text-white shadow-xl transition hover:bg-[#7faea7] md:px-6 md:py-3"
            >
              Discover the Mission
            </motion.a>
          </motion.div>
        </Container>
      </section>

      <section id="ecosystem" ref={ecosystemRef} className="relative overflow-hidden py-20 md:py-24 lg:py-28">
        <div className="absolute inset-0 bg-[url('/echo.webp')] bg-cover bg-center opacity-60" aria-hidden="true" />
        <div className="absolute inset-0 bg-[#123b35]/20" aria-hidden="true" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#edf8ea]/86 via-[#e5f1e8]/90 to-[#dce9e1]/95" aria-hidden="true" />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,233,178,0.68)_0%,rgba(222,243,229,0.3)_42%,transparent_75%)]" aria-hidden="true" />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_56%,rgba(6,33,28,0.2)_100%)]" aria-hidden="true" />
        <div className="pointer-events-none absolute -left-20 top-14 h-80 w-80 rounded-full bg-[#7aceb3]/25 blur-3xl" aria-hidden="true" />
        <div className="pointer-events-none absolute -right-20 bottom-12 h-80 w-80 rounded-full bg-[#f4cc76]/30 blur-3xl" aria-hidden="true" />

        <Container className="relative z-10">
          <div className="mx-auto max-w-4xl text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[#2f8f8c]">Dive Wellness Ecosystem</p>
          </div>

          <div className="relative mt-10 hidden min-h-[760px] items-center justify-center md:flex lg:min-h-[860px]">
            <motion.div
              variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.12, delayChildren: 0.15 } } }}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              className="relative h-[640px] w-[640px] lg:h-[760px] lg:w-[760px]"
              style={{ '--orbit-radius': 'clamp(225px, 25vw, 310px)' }}
            >
              <div className="absolute inset-[10%] rounded-full border border-[#53b39a]/20" />

              <svg className="pointer-events-none absolute inset-0 h-full w-full" viewBox="0 0 100 100" aria-hidden="true">
                <defs>
                  <linearGradient id="ecosystemOrbit" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="rgba(72,169,145,0.55)" />
                    <stop offset="100%" stopColor="rgba(244,206,123,0.62)" />
                  </linearGradient>
                </defs>
                <motion.circle
                  cx="50"
                  cy="50"
                  r="41.2"
                  fill="none"
                  stroke="url(#ecosystemOrbit)"
                  strokeWidth="0.4"
                  strokeDasharray="1.4 2.1"
                  animate={reduceMotion ? undefined : { strokeDashoffset: [0, -48] }}
                  transition={reduceMotion ? undefined : { duration: 20, repeat: Infinity, ease: 'linear' }}
                />
                {orbitAngles.map((angle, idx) => (
                  <motion.path
                    key={angle}
                    d={`M50 50 L${50 + 41.2 * Math.cos(((angle - 90) * Math.PI) / 180)} ${50 + 41.2 * Math.sin(((angle - 90) * Math.PI) / 180)}`}
                    fill="none"
                    stroke="url(#ecosystemOrbit)"
                    strokeWidth="0.35"
                    strokeDasharray="1.1 1.7"
                    animate={reduceMotion ? undefined : { strokeDashoffset: [0, -18] }}
                    transition={reduceMotion ? undefined : { duration: 9, repeat: Infinity, ease: 'linear', delay: idx * 0.25 }}
                  />
                ))}
              </svg>

              <div className="absolute left-1/2 top-1/2 z-20 h-[310px] w-[310px] -translate-x-1/2 -translate-y-1/2 rounded-full lg:h-[360px] lg:w-[360px]">
                <motion.div
                  animate={reduceMotion ? undefined : { scale: [1, 1.08, 1], opacity: [0.42, 0.7, 0.42] }}
                  transition={reduceMotion ? undefined : { duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                  className="pointer-events-none absolute inset-[-18%] rounded-full bg-[radial-gradient(circle,rgba(251,216,133,0.62)_0%,rgba(108,202,170,0.34)_44%,transparent_72%)] blur-2xl"
                />
                <div className="absolute inset-[3%] rounded-full border border-[#f4cb75]/55" />
                <div className="absolute inset-[10%] rounded-full border border-[#64bfa7]/35" />
                <div className="absolute inset-[16%] rounded-full border border-white/40 bg-white/12 backdrop-blur-xl shadow-[0_0_65px_rgba(247,205,120,0.35)]" />
                <div className="absolute inset-[19%] rounded-full bg-[radial-gradient(circle,rgba(255,239,199,0.7)_0%,rgba(255,239,199,0.25)_45%,transparent_78%)]" />

                <div className="absolute inset-0 z-30 flex flex-col items-center justify-center text-center">
                  <img src="/Dive_logo.svg" alt="Dive Wellness logo" className="h-16 w-auto sm:h-20" />
                  <h3 className="mt-4 text-3xl font-bold tracking-wide text-[#153f38]">DIVE WELLNESS</h3>
                  <p className="mt-1 text-lg font-semibold uppercase tracking-[0.24em] text-[#2f8f8c]">Ecosystem</p>
                  <p className="mx-auto mt-4 max-w-[230px] text-sm leading-relaxed text-[#28594f]">
                    A Vision to Empower Farmers. Grow wellness together.
                  </p>
                </div>
              </div>

              <div className="absolute inset-0">
                {ecosystemNodes.map((node, index) => (
                  <div
                    key={node.title}
                    className="absolute left-1/2 top-1/2 z-30"
                    style={{
                      transform: `translate(-50%, -50%) rotate(${orbitAngles[index]}deg) translateY(calc(var(--orbit-radius) * -1)) rotate(-${orbitAngles[index]}deg)`,
                    }}
                  >
                    <EcosystemNode node={node} index={index} />
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          <motion.div
            variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.1 } } }}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="mt-10 space-y-4 md:hidden"
          >
            <div className="rounded-2xl border border-white/30 bg-white/20 p-6 text-center shadow-[0_0_48px_rgba(253,221,141,0.38)] backdrop-blur-xl">
              <img src="/Dive_logo.svg" alt="Dive Wellness logo" className="mx-auto h-14 w-auto" />
              <h3 className="mt-3 text-2xl font-bold tracking-wide text-[#153f38]">DIVE WELLNESS</h3>
              <p className="mt-1 text-sm font-semibold uppercase tracking-[0.2em] text-[#2f8f8c]">Ecosystem</p>
              <p className="mx-auto mt-3 max-w-[280px] text-sm leading-relaxed text-[#28594f]">
                A Vision to Empower Farmers. Grow wellness together.
              </p>
            </div>

            {ecosystemNodes.map((node, index) => (
              <EcosystemNode key={node.title} node={node} index={index} mobile />
            ))}
          </motion.div>
        </Container>
      </section>

      <section className="relative py-16 md:py-20 lg:py-24">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1485727749690-d091e8284ef3?auto=format&fit=crop&w=1700&q=80')] bg-cover bg-center opacity-[0.18]" aria-hidden="true" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#f5f6f3]/95 via-[#f5f6f3]/90 to-[#f5f6f3]" aria-hidden="true" />

        <Container className="relative z-10">
          <div className="grid items-center gap-6 md:gap-8 lg:grid-cols-2">
            <motion.div
              ref={purposeRef}
              style={{ y: purposeImageY }}
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true, amount: 0.25 }}
              className="overflow-hidden rounded-2xl shadow-xl"
            >
              <img
                src="https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=1500&q=80"
                alt="Purpose section wellness scene"
                className="h-[440px] w-full object-cover"
                loading="lazy"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true, amount: 0.25 }}
              className="rounded-2xl bg-white/75 p-8 shadow-xl backdrop-blur-sm"
            >
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#2f8f8c]">Purpose</p>
              <h2 className="mt-4 text-3xl font-bold sm:text-4xl md:text-5xl lg:text-6xl">Wellness That Works In Everyday Life</h2>
              <p className="mt-5 text-base leading-relaxed opacity-80 sm:text-lg">
                Our purpose is to bridge aspiration and action, transforming wellness from occasional effort into a sustainable way of living.
              </p>
            </motion.div>
          </div>
        </Container>
      </section>

      <section className="relative py-16 md:py-20 lg:py-24">
        <div className="absolute inset-0 bg-gradient-to-r from-[#e6efea] via-[#d7e7ea] to-[#c6dde2]" aria-hidden="true" />
        <Container className="relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true, amount: 0.3 }}
            className="mx-auto max-w-4xl rounded-2xl bg-white/80 p-10 text-center shadow-xl backdrop-blur-sm"
          >
            <h2 className="text-3xl font-bold sm:text-4xl md:text-5xl lg:text-6xl">Join Us In Building Lasting Wellbeing</h2>
            <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed opacity-80 sm:text-lg">
              Discover programs, partnerships, and solutions that elevate wellness for people, teams, and communities.
            </p>
            <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <button
                type="button"
                onClick={() => setIsModalOpen(true)}
                className="whitespace-nowrap rounded-full bg-[#2f8f8c] px-5 py-2.5 font-semibold text-white shadow-xl transition hover:shadow-[0_0_28px_rgba(47,143,140,0.45)] md:px-6 md:py-3"
              >
                Start With Us
              </button>
              <Link
                to="/#impact-hub"
                className="whitespace-nowrap rounded-full border border-[#2f8f8c] px-5 py-2.5 font-semibold text-[#2f8f8c] transition hover:bg-[#2f8f8c] hover:text-white md:px-6 md:py-3"
              >
                Talk To Our Team
              </Link>
            </div>
          </motion.div>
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

export default MissionPage
