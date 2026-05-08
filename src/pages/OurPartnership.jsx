import { useId, useRef, useState } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { Check, Dumbbell, Flag, GraduationCap } from 'lucide-react'
import { Link } from 'react-router-dom'
import Container from '../components/Container'
import { fadeScaleIn } from '../utils/animations'
import { useContactModal } from '../context/contactModalContext'
import SEO from '../components/SEO'

const reveal = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 0.8 },
}

const segmentCards = [
  {
    title: 'Golf & Country Clubs',
    subtitle: 'Enhancing the Player Experience',
    Icon: Flag,
    image: '/golf.jpeg',
    bullets: [
      'Integrated tournament experiences within venue operations',
      'Increased member engagement and on-site activity',
      'Access to premium regional wellness networks',
      'Branded activations and hospitality-ready experiences',
    ],
  },
  {
    title: 'Fitness & Boutique Gyms',
    subtitle: 'Driving Engagement & Growth',
    Icon: Dumbbell,
    image: '/fitness.jpeg',
    bullets: [
      'Member engagement through programs and recurring challenges',
      'Greater visibility through co-branded marketing campaigns',
      'Elevated positioning through premium wellness alignment',
      'New revenue opportunities through integrated product offerings',
    ],
  },
  {
    title: 'Educational Institutions',
    subtitle: 'Building Healthier Environments',
    Icon: GraduationCap,
    image: '/Educattional.jpeg',
    bullets: [
      'Stronger daily wellness habits for students and staff',
      'Campus engagement through structured wellbeing activations',
      'Healthy environment positioning for modern institutions',
      'Long-term opportunities for youth lifestyle development',
    ],
  },
]

const partnershipSteps = [
  {
    title: 'Connect',
    blurb: 'Align on goals, audience, and the partnership model that fits your venue and brand.',
    image: '/connect.jpeg',
  },
  {
    title: 'Integrate',
    blurb: 'Launch co-branded touchpoints, programs, and retail moments with a clear rollout plan.',
    image: '/Integrate.jpeg',
  },
  {
    title: 'Activate',
    blurb: 'Turn on campaigns, events, and on-site experiences that drive engagement and repeat visits.',
    image: '/Activate.jpeg',
  },
  {
    title: 'Grow',
    blurb: 'Scale reach, revenue, and loyalty with data-backed iteration across your partnership.',
    image: '/Growth_Pathway_1.jpg',
  },
]

const partnerReasonCards = [
  {
    title: 'Customer Engagement',
    description: 'Create premium wellness touchpoints that keep members emotionally connected to your venue.',
    image:
      '/Engagement.jpeg',
  },
  {
    title: 'Revenue Growth',
    description: 'Unlock high-value recurring revenue through curated offerings, events, and wellness-led experiences.',
    image:
      '/Growth_Pathway_2.jpg',
  },
  {
    title: 'Brand Elevation',
    description: 'Position your business as a globally relevant lifestyle destination with modern premium wellness identity.',
    image:
      '/Elevation.jpeg',
  },
  {
    title: 'Signature Experiences',
    description: 'Deliver immersive programs your audience remembers, from curated activations to holistic wellbeing journeys.',
    image:
      '/Signature.jpeg',
  },
]

const StepFlowConnector = () => {
  const raw = useId()
  const id = raw.replace(/:/g, '')
  const gradV = `flow-v-${id}`
  const gradH = `flow-h-${id}`
  const glow = `flow-glow-${id}`

  return (
    <>
      {/* Mobile: flowing S-ribbon + midpoint node */}
      <div className="flex w-full justify-center py-1 lg:hidden" aria-hidden="true">
        <svg className="w-14 text-[#16a2b0]" viewBox="0 0 56 88" fill="none" style={{ height: 88 }}>
          <defs>
            <linearGradient id={gradV} x1="28" y1="0" x2="28" y2="88" gradientUnits="userSpaceOnUse">
              <stop stopColor="#16a2b0" stopOpacity="0.15" />
              <stop offset="0.42" stopColor="#16a2b0" stopOpacity="0.95" />
              <stop offset="0.58" stopColor="#2f8f8c" stopOpacity="0.85" />
              <stop offset="1" stopColor="#16a2b0" stopOpacity="0.2" />
            </linearGradient>
            <radialGradient id={glow} cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#16a2b0" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#16a2b0" stopOpacity="0" />
            </radialGradient>
          </defs>
          <ellipse cx="28" cy="44" rx="18" ry="22" fill={`url(#${glow})`} />
          <motion.path
            d="M28 4 C40 22, 16 36, 28 44 C40 52, 16 66, 28 84"
            stroke={`url(#${gradV})`}
            strokeWidth="2.75"
            strokeLinecap="round"
            fill="none"
            strokeDasharray="5 11"
            initial={{ strokeDashoffset: 0 }}
            animate={{ strokeDashoffset: -48 }}
            transition={{ duration: 3.2, repeat: Infinity, ease: 'linear' }}
          />
          <circle cx="28" cy="44" r="6" className="fill-white" stroke="#16a2b0" strokeWidth="2.25" />
          <circle cx="28" cy="44" r="2.5" fill="#16a2b0" opacity="0.85" />
        </svg>
      </div>

      {/* Desktop: arched bridge + pulse node */}
      <div className="relative hidden w-[56px] shrink-0 self-center lg:flex lg:min-h-[min(100%,200px)] lg:items-center lg:justify-center" aria-hidden="true">
        <svg className="h-[104px] w-[56px] overflow-visible" viewBox="0 0 56 104" fill="none">
          <defs>
            <linearGradient id={gradH} x1="0" y1="52" x2="56" y2="52" gradientUnits="userSpaceOnUse">
              <stop stopColor="#16a2b0" stopOpacity="0.12" />
              <stop offset="0.35" stopColor="#16a2b0" stopOpacity="0.85" />
              <stop offset="0.65" stopColor="#2f8f8c" stopOpacity="0.75" />
              <stop offset="1" stopColor="#16a2b0" stopOpacity="0.12" />
            </linearGradient>
          </defs>
          <path
            d="M4 58 Q28 14, 52 58"
            stroke={`url(#${gradH})`}
            strokeWidth="1.35"
            strokeLinecap="round"
            fill="none"
            opacity="0.45"
          />
          <motion.path
            d="M2 58 Q28 18, 54 58"
            stroke={`url(#${gradH})`}
            strokeWidth="2.6"
            strokeLinecap="round"
            fill="none"
            strokeDasharray="6 12"
            initial={{ strokeDashoffset: 0 }}
            animate={{ strokeDashoffset: -54 }}
            transition={{ duration: 3.4, repeat: Infinity, ease: 'linear' }}
          />
          <motion.circle
            cx="28"
            cy="58"
            r="11"
            fill="#16a2b0"
            animate={{ opacity: [0.06, 0.2, 0.06], r: [9, 12, 9] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
          />
          <circle cx="28" cy="58" r="6.5" className="fill-white" stroke="#16a2b0" strokeWidth="2.25" />
          <circle cx="28" cy="58" r="2.75" fill="#16a2b0" />
        </svg>
      </div>
    </>
  )
}

const inputBaseClassName =
  'w-full rounded-xl border border-dark/20 bg-white/60 px-4 py-3 text-base text-dark/90 outline-none backdrop-blur-sm transition duration-300 ease-out placeholder:text-dark/60 focus:border-[#67c7c0] focus:ring-2 focus:ring-[#67c7c0]/30 md:text-lg'

const InputField = ({ id, type = 'text', placeholder }) => {
  return (
    <div>
      <input id={id} name={id} type={type} placeholder={placeholder} className={inputBaseClassName} />
    </div>
  )
}

const Dot = ({ className }) => (
  <span className={`absolute h-2.5 w-2.5 rounded-full bg-[#8fd2ca] shadow-[0_0_16px_rgba(143,210,202,0.9)] ${className}`} />
)

const SegmentCard = ({ title, subtitle, bullets, image, Icon, onCta }) => (
  <motion.article
    variants={fadeScaleIn}
    className="group flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-[0_12px_40px_rgba(22,162,176,0.12)] ring-1 ring-[#16a2b0]/12 transition duration-300 ease-out hover:-translate-y-1 hover:shadow-[0_20px_48px_rgba(22,162,176,0.18)]"
  >
    <div className="relative h-[168px] w-full shrink-0 overflow-hidden sm:h-[188px] md:h-[200px]">
      <img src={image} alt={title} className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]" loading="lazy" />
    </div>

    <div className="relative flex flex-1 flex-col rounded-b-2xl bg-white px-5 pb-7 pt-12 text-center sm:px-6 sm:pb-8 sm:pt-14">
      <div className="absolute left-1/2 top-0 z-10 flex h-[52px] w-[52px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-[3px] border-white bg-[#16a2b0] shadow-[0_8px_24px_rgba(22,162,176,0.35)] sm:h-14 sm:w-14">
        <Icon className="h-6 w-6 text-white sm:h-7 sm:w-7" strokeWidth={2} aria-hidden="true" />
      </div>

      <h3 className="text-lg font-bold leading-snug text-[#16a2b0] sm:text-xl">{title}</h3>
      <p className="mt-2 text-sm leading-snug text-[#5c6d6a] sm:text-base">{subtitle}</p>

      <ul className="mt-5 space-y-2.5 text-left">
        {bullets.map((bullet) => (
          <li key={bullet} className="flex gap-3 text-sm leading-relaxed text-[#3d4f4c] sm:text-[15px]">
            <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#16a2b0] sm:h-5 sm:w-5">
              <Check className="h-3 w-3 text-white" strokeWidth={3} aria-hidden="true" />
            </span>
            <span>{bullet}</span>
          </li>
        ))}
      </ul>

      <button
        type="button"
        onClick={onCta}
        className="mx-auto mt-7 w-fit whitespace-nowrap rounded-full border border-[#16a2b0] bg-white px-6 py-2.5 text-sm font-semibold text-[#16a2b0] transition duration-300 hover:bg-[#16a2b0] hover:text-white sm:px-8 sm:text-base"
      >
        Read More
      </button>
    </div>
  </motion.article>
)

const OurPartnership = () => {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const reduceMotion = useReducedMotion()
  const heroRef = useRef(null)
  const { openContactModal } = useContactModal()
  const globalRef = useRef(null)

  const { scrollYProgress: heroProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  })
  const { scrollYProgress: globalProgress } = useScroll({
    target: globalRef,
    offset: ['start end', 'end start'],
  })

  const heroY = useTransform(heroProgress, [0, 1], reduceMotion ? ['0%', '0%'] : ['0%', '20%'])
  const globalY = useTransform(globalProgress, [0, 1], reduceMotion ? ['0%', '0%'] : ['-12%', '12%'])

  const handleSubmit = (event) => {
    event.preventDefault()
    setIsSubmitting(true)

    window.setTimeout(() => {
      setIsSubmitting(false)
      setIsModalOpen(false)
    }, 1000)
  }

  return (
    <div className="bg-[#f4f7f5] text-[#334244]">
      <SEO
        title="Partnership Opportunities"
        description="Partner with Dive Wellness to drive customer engagement, unlock new revenue streams, and deliver premium wellness experiences at your venue."
        path="/partnership"
        image="/partnership.jpeg"
        keywords="wellness partnership, venue partnership, premium wellness brand collaboration, Dive Wellness partners"
      />
      <section ref={heroRef} className="relative flex h-[500px] items-center overflow-hidden md:h-screen">
        <motion.div
          style={{ y: heroY }}
          className="absolute inset-0 bg-[radial-gradient(ellipse_120%_95%_at_18%_18%,rgba(28,72,68,0.62),transparent_58%),radial-gradient(ellipse_110%_90%_at_82%_22%,rgba(32,68,78,0.55),transparent_52%),linear-gradient(135deg,#9fb5b0_0%,#7d9490_38%,#5a726e_72%,#3d524e_100%)]"
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-[url('/partnership.jpeg')] bg-cover bg-center opacity-[0.7]" aria-hidden="true" />

        <Container className="relative z-10">
          <motion.div
            initial={reveal.initial}
            whileInView={reveal.whileInView}
            transition={reveal.transition}
            viewport={{ once: true, amount: 0.3 }}
            className="mx-auto max-w-4xl text-center"
          >
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[#2f8f8c]">Partnership Opportunities</p>
            <h1 className="mt-4 text-3xl font-bold leading-tight text-white sm:text-4xl md:text-5xl lg:text-6xl">Elevate Your Venue</h1>
            <p className="mx-auto mt-6 max-w-3xl text-white leading-relaxed opacity-80 sm:text-lg">
              Partner with Dive Wellness to unlock new growth, engagement, and premium experiences that customers remember.
            </p>
            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
                type="button"
                onClick={() => setIsModalOpen(true)}
                className="rounded-full whitespace-nowrap bg-[#2f8f8c] px-5 py-2.5 font-semibold text-white shadow-xl transition hover:bg-[#267476] md:px-6 md:py-3"
              >
                Become a Partner
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
                type="button"
                onClick={() => openContactModal('Download Brochure')}
                className="rounded-full whitespace-nowrap border border-[#2f8f8c]/40 bg-white/70 px-5 py-2.5 font-semibold text-[#2f8f8c] transition hover:bg-white md:px-6 md:py-3"
              >
                Download Brochure
              </motion.button>
            </div>
          </motion.div>
        </Container>
      </section>

      <section className="relative py-16 md:py-20 lg:py-24">
        <div className="absolute inset-0 bg-[linear-gradient(140deg,#f5fbf9_0%,#eaf6f3_40%,#e6f2ef_100%)]" aria-hidden="true" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_20%,rgba(47,166,166,0.2),transparent_38%),radial-gradient(circle_at_80%_25%,rgba(164,229,215,0.2),transparent_35%)]" aria-hidden="true" />
        <div className="pointer-events-none absolute -left-20 top-10 h-72 w-72 rounded-full bg-[#2fa6a6]/20 blur-3xl" aria-hidden="true" />
        <div className="pointer-events-none absolute right-4 bottom-10 h-64 w-64 rounded-full bg-white/70 blur-3xl" aria-hidden="true" />
        <Container className="relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75 }}
            viewport={{ once: true, amount: 0.25 }}
            className="mx-auto max-w-4xl text-center"
          >
            <div className="mx-auto h-[2px] w-24 rounded-full bg-gradient-to-r from-transparent via-[#2fa6a6] to-transparent" />
            <h2 className="mt-5 text-3xl font-semibold leading-tight text-[#1f4247] sm:text-4xl md:text-5xl lg:text-6xl">Why Partner With Us?</h2>
            <p className="mx-auto mt-4 max-w-3xl text-base leading-relaxed text-[#3d6368] sm:text-lg">
              We help ambitious venues elevate their positioning with premium wellness experiences, stronger retention, and measurable business outcomes.
            </p>
          </motion.div>

          <motion.div
            variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.1 } } }}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-4"
          >
            {partnerReasonCards.map((card) => (
              <motion.article
                key={card.title}
                variants={{
                  hidden: { opacity: 0, y: 24 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
                }}
                whileHover={{ y: -8, scale: 1.015 }}
                className="group relative min-h-[390px] overflow-hidden rounded-[34px] border border-white/55 shadow-[0_24px_44px_rgba(20,82,86,0.2)]"
              >
                <motion.img
                  src={card.image}
                  alt={card.title}
                  className="absolute inset-0 h-full w-full object-cover"
                  whileHover={{ scale: 1.08 }}
                  transition={{ duration: 0.75, ease: 'easeOut' }}
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(9,44,47,0.2)_0%,rgba(9,44,47,0.48)_45%,rgba(9,33,36,0.82)_100%)]" />
                <div className="pointer-events-none absolute -bottom-10 left-1/2 h-28 w-44 -translate-x-1/2 rounded-full bg-[#2fa6a6]/38 blur-2xl" />
                <div className="absolute inset-x-4 bottom-4 rounded-[26px] border border-white/35 bg-white/12 p-5 backdrop-blur-xl">
                  <h3 className="text-xl font-semibold text-white">{card.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/90">{card.description}</p>
                </div>
              </motion.article>
            ))}
          </motion.div>
        </Container>
      </section>

      <section className="relative py-16 md:py-20 lg:py-24">
        <div className="absolute inset-0 bg-[url('/partnership-bg.webp')] bg-cover bg-center" aria-hidden="true" />
        <Dot className="left-[12%] top-[22%]" />
        <Dot className="left-[33%] top-[35%]" />
        <Dot className="left-[57%] top-[26%]" />
        <Dot className="left-[73%] top-[44%]" />
        <Dot className="left-[86%] top-[31%]" />

        <Container className="relative z-10">
          <motion.div
            {...reveal}
            viewport={{ once: true, amount: 0.2 }}
            className="mx-auto max-w-3xl rounded-2xl border border-white/20 bg-[#132d30]/85 px-6 py-5 text-center text-white backdrop-blur-sm"
          >
            <h2 className="text-3xl font-bold text-white sm:text-4xl md:text-5xl lg:text-6xl">Partnership Segments</h2>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-white sm:text-lg">
              We tailor collaboration models for venues that want stronger engagement and higher-value experiences.
            </p>
          </motion.div>

          <motion.div
            variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.14 } } }}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="mt-12 grid grid-cols-1 gap-8 md:gap-7 lg:grid-cols-3 lg:gap-8"
          >
            {segmentCards.map((card) => (
              <SegmentCard key={card.title} {...card} onCta={() => openContactModal('Partnership Details')} />
            ))}
          </motion.div>
        </Container>
      </section>

      <section ref={globalRef} className="relative overflow-hidden py-16 md:py-20 lg:py-24">
        <motion.div
          style={{ y: globalY }}
          className="absolute inset-0 bg-white "
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-[#10373b]/78 via-[#1f5a60]/60 to-[#9cc6cf]/45" aria-hidden="true" />
        <Dot className="left-[18%] top-[28%]" />
        <Dot className="left-[41%] top-[34%]" />
        <Dot className="left-[61%] top-[25%]" />
        <Dot className="left-[79%] top-[38%]" />

        <Container className="relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true, amount: 0.3 }}
            className="mx-auto max-w-4xl rounded-2xl bg-black/25 p-10 text-center text-white shadow-xl backdrop-blur-[2px]"
          >
            <h2 className="text-3xl font-bold sm:text-4xl md:text-5xl lg:text-6xl">A Growing Global Network</h2>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed opacity-80 sm:text-lg">
              Our ecosystem continues to expand across markets, creating scalable partnership opportunities with measurable business outcomes.
            </p>
            <div className="mt-9 grid grid-cols-1 gap-4 sm:grid-cols-3">
              {[
                ['Malaysia', 'Headquarter'],
                ['Bahrain', 'Operation'],
                ['Oman', '2027'],
              ].map(([value, label]) => (
                <div key={label} className="rounded-xl border border-white/25 bg-white/10 p-4">
                  <p className="text-3xl font-bold">{value}</p>
                  <p className="mt-1 text-white/85">{label}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </Container>
      </section>

      <section className="relative overflow-hidden py-16 md:py-20 lg:py-24">
        <div
          className="absolute inset-0 bg-[url('/partnership_bg.jpeg')] bg-cover bg-center bg-no-repeat"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-b from-[#f4f7f5]/90 via-[#eef3f0]/82 to-[#e5ebe8]/88"
          aria-hidden="true"
        />

        <Container className="relative z-10">
          <motion.div {...reveal} viewport={{ once: true, amount: 0.25 }} className="text-center">
            <h2 className="text-3xl font-bold text-[#1f3436] drop-shadow-sm sm:text-4xl md:text-5xl lg:text-6xl">
              How Partnership Works
            </h2>
          </motion.div>
          <motion.div
            variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.14 } } }}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
            className="mt-12 flex flex-col items-center gap-0 lg:flex-row lg:flex-nowrap lg:items-stretch lg:justify-center lg:gap-0"
          >
            {partnershipSteps.map((step, idx) => {
              const isLast = idx === partnershipSteps.length - 1
              return (
                <motion.div
                  key={step.title}
                  variants={{
                    hidden: { opacity: 0, y: 26 },
                    visible: { opacity: 1, y: 0, transition: { duration: 0.72, ease: 'easeOut' } },
                  }}
                  className="flex w-full max-w-md flex-col items-center lg:w-auto lg:max-w-none lg:flex-row lg:items-center"
                >
                  <article className="group relative flex w-full max-w-md flex-col overflow-hidden rounded-2xl border border-[#16a2b0]/20 bg-white/95 shadow-[0_18px_48px_rgba(22,162,176,0.14)] backdrop-blur-md transition duration-300 ease-out hover:-translate-y-1 hover:border-[#16a2b0]/38 hover:shadow-[0_22px_52px_rgba(22,162,176,0.22)] lg:w-[min(100%,260px)] xl:w-[272px]">
                    <div className="relative h-[132px] w-full shrink-0 overflow-hidden sm:h-[148px]">
                      <img
                        src={step.image}
                        alt={step.title}
                        className="h-full w-full object-cover transition duration-700 ease-out group-hover:scale-[1.04]"
                        loading="lazy"
                      />
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-black/5 to-transparent" aria-hidden="true" />
                    </div>

                    <div className="relative z-10 flex justify-center">
                      <span className="absolute left-1/2 top-0 z-10 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-[3px] border-white bg-[#16a2b0] text-xs font-bold tracking-wide text-white shadow-[0_6px_20px_rgba(22,162,176,0.45)] sm:h-12 sm:w-12 sm:text-sm">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                    </div>

                    <div className="flex flex-1 flex-col items-center px-5 pb-7 pt-8 text-center sm:px-6 sm:pb-8 sm:pt-9">
                      <h3 className="text-xl font-bold tracking-tight text-[#1f3436] sm:text-2xl">{step.title}</h3>
                      <p className="mx-auto mt-2.5 max-w-[280px] text-sm leading-relaxed text-[#4a5f5c] sm:text-[15px]">{step.blurb}</p>
                    </div>
                  </article>

                  {!isLast ? <StepFlowConnector /> : null}
                </motion.div>
              )
            })}
          </motion.div>
        </Container>
      </section>

      <section className="relative py-16 md:py-20 lg:py-24">
        <div className="absolute inset-0 bg-gradient-to-r from-[#dcebe7] via-[#cde1e6] to-[#bdd9d3]" aria-hidden="true" />
        <Container className="relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true, amount: 0.25 }}
            className="mx-auto max-w-4xl rounded-2xl bg-white/80 p-10 text-center shadow-xl backdrop-blur-sm"
          >
            <h2 className="text-3xl font-bold sm:text-4xl md:text-5xl lg:text-6xl">Let’s Build Something Exceptional Together</h2>
            <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed opacity-80 sm:text-lg">
              Align your venue with a premium wellness brand built for growth, loyalty, and standout customer experiences.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <button
                type="button"
                onClick={() => setIsModalOpen(true)}
                className="rounded-full whitespace-nowrap bg-[#2f8f8c] px-5 py-2.5 font-semibold text-white shadow-xl transition hover:shadow-[0_0_28px_rgba(47,143,140,0.45)] md:px-6 md:py-3"
              >
                Become a Partner
              </button>
              <Link
                to="/#impact-hub"
                className="rounded-full whitespace-nowrap border border-[#2f8f8c]/45 px-5 py-2.5 font-semibold text-[#2f8f8c] transition hover:bg-[#2f8f8c] hover:text-white md:px-6 md:py-3"
              >
                Contact Us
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

export default OurPartnership
