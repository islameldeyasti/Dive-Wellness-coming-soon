import { motion } from 'framer-motion'
import Container from '../../components/Container'
import { fadeIn, slideUp, staggerContainer } from '../../utils/animations'

const HeroSection = () => {
  return (
    <section id="home" className="section-shell relative flex min-h-[86vh] items-center overflow-hidden bg-cover bg-center md:h-[92vh]">
      <div
        className="absolute inset-0 z-0 bg-[url('/hero3.webp')] bg-cover bg-[position:58%_center] bg-no-repeat md:bg-center"
        aria-hidden="true"
      />
      <div
        className="absolute inset-y-0 left-0 z-10 w-full bg-gradient-to-r from-[#0f9fb1c2]/65 via-[#0f9fb1c2]/42 to-transparent md:w-[45%] md:from-[#0f9fb1c2]/52 md:via-[#0f9fb1c2]/30"
        aria-hidden="true"
      />


      <Container>
        <motion.div
          className="relative z-20 mx-auto flex h-full w-full max-w-5xl flex-col items-center justify-center gap-4 px-4 text-center antialiased sm:px-6 lg:ml-[-12px] lg:items-start lg:text-left xl:max-w-6xl"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <motion.h1
            variants={slideUp}
            className="mb-2 text-5xl font-bold leading-[1.06] tracking-tight text-[#ffffff] drop-shadow-[0_2px_10px_rgba(0,0,0,0.18)] sm:text-6xl md:text-7xl md:leading-[1.05] lg:text-8xl lg:leading-[1.04] xl:text-[5.75rem] xl:leading-[1.02]"
          >
            Building the Global
            <br />
            Wellness Platform.
            <br />
            Growing from Southeast Asia.
          </motion.h1>

          <motion.p variants={fadeIn} className="mt-3 max-w-lg text-base text-white/90 sm:mt-4 sm:max-w-2xl sm:text-lg md:max-w-3xl md:text-xl lg:text-2xl">
            Integrated model: premium venue partnership, functional products, community engagement, and measurable social impact
          </motion.p>

          <motion.p
            variants={fadeIn}
            className="mt-4 text-2xl font-semibold tracking-[0.1em] text-white drop-shadow-[0_1px_8px_rgba(0,0,0,0.14)] sm:mt-5 sm:text-3xl md:text-4xl lg:text-5xl"
          >
            Coming Soon
          </motion.p>

          <motion.div
            variants={{
              hidden: { opacity: 0, y: 18 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: 'easeOut', delay: 0.15 } },
            }}
            className="relative z-10 mt-6 flex w-full flex-col items-center gap-3 sm:w-auto sm:flex-row sm:gap-4"
          >
       
          </motion.div>
        </motion.div>
      </Container>
    </section>
  )
}

export default HeroSection
