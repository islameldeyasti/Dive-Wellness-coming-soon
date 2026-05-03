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
          className="relative z-20 mx-auto flex h-full w-full max-w-4xl flex-col items-center justify-center gap-4 px-4 text-center antialiased sm:px-6 lg:ml-[-12px] lg:items-start lg:text-left"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <motion.h1
            variants={slideUp}
            className="mb-2 text-4xl font-bold leading-[1.05] tracking-tight text-[#ffffff] drop-shadow-[0_2px_8px_rgba(0,0,0,0.16)] sm:text-5xl md:text-7xl lg:text-[70px]"
          >
       Building the Global Wellness Platform, 
           <br />
           Growing from Southeast Asia
          </motion.h1>

          <motion.p variants={fadeIn} className="mt-2 max-w-md text-sm text-white/85 sm:max-w-xl sm:text-base md:max-w-2xl md:text-xl">
            Integrated model: premium venue partnership, functional products, community engagement, and measurable social impact
          </motion.p>

          <motion.p
            variants={fadeIn}
            className="mt-3 text-lg font-semibold tracking-[0.12em] text-white drop-shadow-[0_1px_6px_rgba(0,0,0,0.12)] sm:mt-4 sm:text-xl md:text-2xl"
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
