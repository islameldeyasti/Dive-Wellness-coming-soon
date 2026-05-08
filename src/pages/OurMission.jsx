import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import Container from '../components/Container'
import { fadeIn, fadeScaleIn, slideUp, staggerContainer } from '../utils/animations'
import { useContactModal } from '../context/contactModalContext'
import SEO from '../components/SEO'

const valueCards = [
  {
    icon: '💚',
    title: 'Human-Centered',
    description: 'Every decision starts with real people and the daily wellness habits they are trying to sustain.',
  },
  {
    icon: '🤝',
    title: 'Community-Led',
    description: 'We collaborate with partners and institutions to create meaningful outcomes at local scale.',
  },
  {
    icon: '🌍',
    title: 'Sustainable Impact',
    description: 'We focus on progress that lasts: healthier routines, stronger systems, and long-term wellbeing.',
  },
]

const pillars = [
  {
    icon: '🎯',
    title: 'Strategic Wellness Design',
    description: 'We map behavior, goals, and context to build wellness programs that actually fit daily life.',
  },
  {
    icon: '⚡',
    title: 'Activation Campaigns',
    description: 'From partnerships to product launches, we turn intention into action through thoughtful experiences.',
  },
  {
    icon: '📈',
    title: 'Measurable Outcomes',
    description: 'We prioritize clear metrics to track engagement, retention, and health-focused progress over time.',
  },
  {
    icon: '🧩',
    title: 'Integrated Ecosystems',
    description: 'We connect products, education, and partner touchpoints into one seamless wellness journey.',
  },
]

const impactStats = [
  { value: 120, suffix: '+', label: 'Partner Venues Enabled' },
  { value: 250000, suffix: '+', label: 'Wellness Interactions Delivered' },
  { value: 35, suffix: '%', label: 'Average Engagement Uplift' },
  { value: 18, suffix: '', label: 'Regions Reached' },
]

const steps = ['Understand', 'Design', 'Deliver', 'Improve']

const StatCard = ({ value, suffix, label }) => {
  const [count, setCount] = useState(0)

  useEffect(() => {
    let start = 0
    const durationMs = 1100
    const frameMs = 16
    const increment = Math.max(1, Math.ceil(value / (durationMs / frameMs)))

    const timer = window.setInterval(() => {
      start += increment
      if (start >= value) {
        setCount(value)
        window.clearInterval(timer)
        return
      }
      setCount(start)
    }, frameMs)

    return () => window.clearInterval(timer)
  }, [value])

  return (
    <motion.div variants={fadeScaleIn} className="rounded-2xl bg-white/75 p-6 text-center shadow-lg backdrop-blur-sm">
      <p className="text-4xl font-bold text-[#1F8F8F] md:text-5xl">
        {count.toLocaleString()}
        {suffix}
      </p>
      <p className="mt-2 text-sm font-medium uppercase tracking-wide text-dark/70">{label}</p>
    </motion.div>
  )
}

const OurMission = () => {
  const { openContactModal } = useContactModal()

  return (
    <div className="bg-light">
      <SEO
        title="Our Mission"
        description="Dive Wellness mission focuses on human-centered, community-led wellness with measurable outcomes and sustainable long-term impact."
        path="/our-mission"
        image="/hero2.webp"
      />
      <section className="relative flex h-[500px] items-center overflow-hidden md:min-h-[88vh] md:h-auto">
        <div className="absolute inset-0 bg-[url('/hero2.webp')] bg-cover bg-center bg-no-repeat" aria-hidden="true" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/65 via-black/55 to-black/45" aria-hidden="true" />

        <Container>
          <motion.div
            className="relative z-10 mx-auto max-w-4xl text-center"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
          >
            <motion.p variants={fadeIn} className="text-sm font-semibold uppercase tracking-[0.2em] text-white/70">
              Our Purpose
            </motion.p>
            <motion.h1 variants={slideUp} className="mt-3 text-3xl font-bold leading-tight text-white sm:text-4xl md:text-5xl lg:text-6xl">
              Our Mission
            </motion.h1>
            <motion.p variants={fadeIn} className="mt-4 text-lg text-white/85 sm:text-xl md:text-2xl">
              Building healthier futures by turning everyday choices into meaningful, lasting impact.
            </motion.p>
            <motion.p variants={fadeIn} className="mx-auto mt-4 max-w-3xl text-base leading-relaxed text-white/80 sm:text-lg">
              We help people and organizations embed wellness into real life through thoughtful design,
              trusted partnerships, and measurable outcomes.
            </motion.p>
            <motion.div variants={fadeIn} className="mt-8">
              <button
                type="button"
                className="inline-flex items-center justify-center whitespace-nowrap rounded-full bg-accent px-5 py-2.5 font-semibold text-white transition-all duration-300 hover:scale-105 hover:bg-[#35a79f] md:px-6 md:py-3"
              >
                Start Your Journey
              </button>
            </motion.div>
          </motion.div>
        </Container>
      </section>

      <section className="section-shell py-16 md:py-20 lg:py-24">
        <Container>
          <motion.div
            className="flex flex-col gap-6 md:gap-8"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
          >
            <motion.div variants={fadeIn} className="mx-auto max-w-3xl text-center">
              <h2 className="text-3xl font-bold text-dark sm:text-4xl md:text-5xl lg:text-6xl">Why We Exist</h2>
              <p className="mt-4 text-base leading-relaxed text-dark/75 sm:text-lg">
                Wellness should feel accessible, engaging, and integrated into everyday routines, not
                disconnected from real life.
              </p>
            </motion.div>
            <motion.div variants={staggerContainer} className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {valueCards.map((card) => (
                <motion.article
                  key={card.title}
                  variants={fadeScaleIn}
                  className="glass-panel rounded-2xl p-6 shadow-lg transition duration-300 hover:-translate-y-1"
                >
                  <p className="text-3xl">{card.icon}</p>
                  <h3 className="mt-4 text-2xl font-semibold text-dark">{card.title}</h3>
                  <p className="mt-3 text-base text-dark/80">{card.description}</p>
                </motion.article>
              ))}
            </motion.div>
          </motion.div>
        </Container>
      </section>

      <section className="section-shell bg-white/60 py-16 md:py-20 lg:py-24">
        <Container>
          <motion.div
            className="flex flex-col gap-6 md:gap-8"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
          >
            <motion.div variants={fadeIn} className="text-center">
              <h2 className="text-3xl font-bold text-dark sm:text-4xl md:text-5xl lg:text-6xl">What We Do</h2>
            </motion.div>
            <motion.div variants={staggerContainer} className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {pillars.map((pillar) => (
                <motion.article key={pillar.title} variants={fadeScaleIn} className="rounded-2xl bg-white p-6 shadow-lg">
                  <p className="text-3xl">{pillar.icon}</p>
                  <h3 className="mt-4 text-2xl font-semibold text-dark">{pillar.title}</h3>
                  <p className="mt-3 text-base text-dark/80">{pillar.description}</p>
                </motion.article>
              ))}
            </motion.div>
          </motion.div>
        </Container>
      </section>

      <section className="section-shell py-16 md:py-20 lg:py-24">
        <Container>
          <motion.div
            className="flex flex-col gap-6 md:gap-8"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
          >
            <motion.div variants={fadeIn} className="text-center">
              <h2 className="text-3xl font-bold text-dark sm:text-4xl md:text-5xl lg:text-6xl">Our Impact</h2>
            </motion.div>
            <motion.div variants={staggerContainer} className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
              {impactStats.map((stat) => (
                <StatCard key={stat.label} {...stat} />
              ))}
            </motion.div>
          </motion.div>
        </Container>
      </section>

      <section className="section-shell bg-white/60 py-16 md:py-20 lg:py-24">
        <Container>
          <motion.div
            className="flex flex-col gap-6 md:gap-8"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
          >
            <motion.div variants={fadeIn} className="text-center">
              <h2 className="text-3xl font-bold text-dark sm:text-4xl md:text-5xl lg:text-6xl">How We Work</h2>
            </motion.div>
            <motion.div variants={staggerContainer} className="grid grid-cols-1 gap-6 md:grid-cols-4">
              {steps.map((step, index) => (
                <motion.div
                  key={step}
                  variants={fadeScaleIn}
                  className="rounded-2xl border border-accent/20 bg-white p-6 text-center shadow-sm"
                >
                  <p className="text-sm font-semibold uppercase tracking-wide text-accent">Step {index + 1}</p>
                  <h3 className="mt-3 text-2xl font-semibold text-dark">{step}</h3>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </Container>
      </section>

      <section className="section-shell py-16 md:py-20 lg:py-24">
        <Container>
          <motion.div
            className="grid grid-cols-1 items-center gap-8 lg:grid-cols-2"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
          >
            <motion.div variants={fadeScaleIn} className="overflow-hidden rounded-3xl shadow-xl">
              <img src="/mission.webp" alt="Wellness vision" className="h-full w-full object-cover" />
            </motion.div>
            <motion.div variants={fadeIn} className="space-y-5">
              <h2 className="text-3xl font-bold text-dark sm:text-4xl md:text-5xl lg:text-6xl">Our Vision</h2>
              <p className="text-base leading-relaxed text-dark/80 sm:text-lg">
                We envision a world where wellness is not an occasional effort but a shared, natural
                part of daily life. By uniting communities, organizations, and better systems, we are
                building a healthier future that is inclusive, resilient, and sustainable.
              </p>
            </motion.div>
          </motion.div>
        </Container>
      </section>

      <section className="section-shell bg-gradient-to-r from-[#1F8F8F] via-[#2FA6A6] to-[#3FBFB5] py-16 md:py-20 lg:py-24 text-white">
        <Container>
          <motion.div
            className="flex flex-col items-center gap-6 text-center"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
            <motion.h2 variants={slideUp} className="text-3xl font-bold sm:text-4xl md:text-5xl lg:text-6xl">
              Join us in building a healthier future
            </motion.h2>
            <motion.div variants={fadeIn}>
              <button
                type="button"
                onClick={() => openContactModal('Partner With Us')}
                className="rounded-full whitespace-nowrap bg-white px-5 py-2.5 font-semibold text-[#1F8F8F] transition-all duration-300 hover:scale-105 hover:bg-white/90 md:px-6 md:py-3"
              >
                Partner With Us
              </button>
            </motion.div>
          </motion.div>
        </Container>
      </section>
    </div>
  )
}

export default OurMission
