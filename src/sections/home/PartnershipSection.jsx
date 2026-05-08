import { motion } from 'framer-motion'
import { Check, Dumbbell, Flag, GraduationCap } from 'lucide-react'
import Container from '../../components/Container'
import { fadeIn, fadeScaleIn, staggerContainer } from '../../utils/animations'
import { useContactModal } from '../../context/contactModalContext'

const partners = [
  {
    title: 'Golf & Country Clubs',
    subtitle: 'Enhancing the Player Experience',
    bullets: [
      'Integrated tournament experiences within club operations',
      'Increased member engagement and on-site activity',
      'Access to premium regional networks',
      'Branded activations and wellness-driven experiences',
    ],
    image: '/golf.jpeg',
    Icon: Flag,
  },
  {
    title: 'Fitness & Boutique Gyms',
    subtitle: 'Driving Engagement & Growth',
    bullets: [
      'Member engagement through challenges and events',
      'Increased visibility through brand campaigns',
      'Elevated positioning with a premium wellness brand',
      'New revenue opportunities through product integration',
    ],
    image: '/fitness.jpeg',
    Icon: Dumbbell,
  },
  {
    title: 'Educational Institutions',
    subtitle: 'Building Healthier Environments',
    bullets: [
      'Supporting healthier daily habits',
      'Enhancing school engagement and activities',
      'Structured wellness-focused initiatives',
      'Opportunities for student development and recognition',
    ],
    image: '/Educattional.jpeg',
    Icon: GraduationCap,
  },
]

const PartnerCard = ({ title, subtitle, bullets, image, Icon, onCta }) => {
  return (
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
}

const PartnershipSection = () => {
  const { openContactModal } = useContactModal()

  return (
    <section id="partnership" className="relative overflow-hidden py-8 md:py-12 lg:py-16">
      <div
        className="absolute inset-0 bg-[url('/partnership-bg.webp')] bg-cover bg-center bg-no-repeat"
        aria-hidden="true"
      />

      <Container>
        <motion.div
          className="relative z-10 flex flex-col gap-10 md:gap-12"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
          variants={staggerContainer}
        >
          <motion.div className="mx-auto max-w-3xl text-center" variants={fadeIn}>
            <h2 className="text-3xl font-semibold tracking-tight text-dark sm:text-4xl md:text-6xl lg:text-7xl">
              Where Premium Brands Gather
            </h2>
          </motion.div>

          <motion.div className="grid grid-cols-1 gap-8 md:gap-7 lg:grid-cols-3 lg:gap-8" variants={staggerContainer}>
            {partners.map((partner) => (
              <PartnerCard key={partner.title} {...partner} onCta={() => openContactModal('Partner With Us')} />
            ))}
          </motion.div>

          <motion.div className="flex flex-col items-center gap-3" variants={fadeIn}>
            <button
              type="button"
              onClick={() => openContactModal('Download Partnership Brochure')}
              className="rounded-full whitespace-nowrap bg-[#67c7c0] px-6 py-2.5 text-base font-semibold text-white shadow-[0_8px_20px_rgba(63,191,181,0.45)] transition duration-300 hover:bg-[#53b7b0] sm:px-8 sm:text-xl md:px-10 md:py-3 md:text-2xl"
            >
              Download Partnership Brochure
            </button>
            <button
              type="button"
              onClick={() => openContactModal('View Global Presence')}
              className="text-base text-dark/70 transition duration-300 hover:text-dark sm:text-lg md:text-xl"
            >
              View Global Presence ↗
            </button>
          </motion.div>
        </motion.div>
      </Container>
    </section>
  )
}

export default PartnershipSection
