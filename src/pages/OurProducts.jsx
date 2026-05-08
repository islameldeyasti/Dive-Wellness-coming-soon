import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { Droplets, Leaf, Sparkles, Zap } from 'lucide-react'
import { Link } from 'react-router-dom'
import Container from '../components/Container'
import { useContactModal } from '../context/contactModalContext'
import SEO from '../components/SEO'

const fadeUp = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 0.8 },
}

const benefits = [
  {
    title: 'Hydration',
    text: 'Balanced refreshment that supports your body throughout the day.',
    image:
      '/Hydration.jpeg',
  },
  {
    title: 'Focus',
    text: 'Clean, calm energy for deep work and intentional productivity.',
    image:
      '/Focus.jpeg',
  },
  {
    title: 'Natural Ingredients',
    text: 'Simple ingredient philosophy inspired by wellness-first living.',
    image:
      '/Ingredients.jpeg',
  },
  {
    title: 'Energy Balance',
    text: 'Smoother energy rhythm without sharp highs and crashes.',
    image:
      '/Energy.jpeg',
  },
]

const featuredProducts = [
  {
    title: 'COCONUT WATER',
    tagline: 'Nourish • Focus • Activate',
    bio: 'Naturally hydrating young coconut water enhanced with essential minerals for peak daily performance.',
    productImage: '/COCONUT.jpeg',
    scene: 'from-[#dbf6f4] via-[#c9f0ee] to-[#e8fbfa]',
    glow: 'bg-[#27a6a3]/22',
    benefits: [
      { label: 'Performance', Icon: Zap, note: 'Improves endurance output' },
      { label: 'Recovery', Icon: Sparkles, note: 'Replenishes lost minerals' },
      { label: 'Focus', Icon: Leaf, note: 'Supports mental clarity' },
    ],
    composition: [
      { label: '100% Young Coconut Water', Icon: Droplets },
      { label: 'Natural Hydration', Icon: Leaf },
      { label: 'No Artificial Colours or Flavours', Icon: Sparkles },
    ],
    electrolytes: [
      { symbol: 'Na', label: 'Sodium', note: 'Replenishes fluids' },
      { symbol: 'K', label: 'Potassium', note: 'Supports muscle function' },
      { symbol: 'Mg', label: 'Magnesium', note: 'Reduces fatigue' },
    ],
    cta: 'Nourish & Activate',
  },
  {
    title: 'MATCHA COCO',
    tagline: 'Nourish • Focus • Activate',
    bio: 'A clean matcha-coconut blend that delivers smoother energy, hydration, and focus for long routines.',
    productImage: '/MATCHA.jpeg',
    scene: 'from-[#f5fbf9] via-[#ebf6f1] to-[#edf4ef]',
    glow: 'bg-[#108994]/16',
    benefits: [
      { label: 'Antioxidant', Icon: Sparkles, note: 'Supports daily cellular wellness' },
      { label: 'Clarity', Icon: Leaf, note: 'Promotes calm mental clarity' },
      { label: 'Focus', Icon: Zap, note: 'Sharper sustained attention' },
    ],
    composition: [
      { label: '100% Young Coconut Water', Icon: Droplets },
      { label: 'Natural Hydration', Icon: Leaf },
      { label: 'Made with Real Matcha', Icon: Zap },
    ],
    electrolytes: [
      { symbol: 'Na', label: 'Sodium', note: 'Replenishes fluids' },
      { symbol: 'K', label: 'Potassium', note: 'Supports muscle function' },
      { symbol: 'Mg', label: 'Magnesium', note: 'Reduces fatigue' },
    ],
    cta: 'Focus & Flow',
  },
]

const ProductHighlight = ({ product, reverse = false, onOpenModal }) => {
  return (
  <motion.article
    variants={{
      hidden: { opacity: 0, y: 28 },
      visible: { opacity: 1, y: 0, transition: { duration: 0.72, ease: 'easeOut', when: 'beforeChildren', staggerChildren: 0.08 } },
    }}
    className="relative isolate overflow-hidden"
  >
    <div className="pointer-events-none absolute inset-0 bg-white" aria-hidden="true" />

    <div className={`relative z-10 grid grid-cols-1 items-start gap-10 px-6 py-8 sm:px-8 sm:py-10 lg:grid-cols-2 lg:items-stretch lg:gap-12 lg:px-16 lg:py-12 ${
      reverse ? 'lg:[&>*:first-child]:order-2 lg:[&>*:last-child]:order-1' : ''
    }`}>
      <motion.div className="w-full lg:flex lg:h-full lg:justify-self-center">
        <motion.div
          variants={{ hidden: { opacity: 0, scale: 0.9 }, visible: { opacity: 1, scale: 1, transition: { duration: 0.72 } } }}
          className="relative flex w-full items-center justify-center lg:h-full"
        >
          <motion.img
            src={product.productImage}
            alt={product.title}
            className="relative z-10 w-full max-w-[640px] drop-shadow-[0_38px_52px_rgba(11,47,43,0.24)] lg:h-full lg:w-full lg:max-w-none lg:object-contain"
            loading="lazy"
          />
        </motion.div>

      </motion.div>

      <motion.div
        variants={{ hidden: { opacity: 0, x: 20 }, visible: { opacity: 1, x: 0, transition: { duration: 0.66, staggerChildren: 0.07 } } }}
        className="w-full space-y-7 lg:max-w-[640px] lg:justify-self-center"
      >
        <motion.div variants={{ hidden: { opacity: 0, y: 8 }, visible: { opacity: 1, y: 0, transition: { duration: 0.5 } } }}>
          <h3 className="text-4xl font-extrabold leading-[0.92] tracking-tight text-[#10383b] sm:text-5xl lg:text-6xl">{product.title}</h3>
          <p className="mt-2 text-base font-semibold tracking-[0.1em] text-[#108994] sm:text-lg">{product.tagline}</p>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-[#4c6365] sm:text-lg">{product.bio}</p>
        </motion.div>

        <motion.div variants={{ hidden: { opacity: 0, y: 8 }, visible: { opacity: 1, y: 0, transition: { duration: 0.5, staggerChildren: 0.05 } } }}>
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#2d6164] sm:text-base">Natural composition</p>
          <div className="mt-2 grid grid-cols-1 gap-3 rounded-2xl bg-white p-4 shadow-[0_8px_24px_rgba(28,83,79,0.12)] sm:grid-cols-3">
            {product.composition.map((item) => (
              <motion.span key={item.label} variants={{ hidden: { opacity: 0, y: 6 }, visible: { opacity: 1, y: 0, transition: { duration: 0.45 } } }} className="inline-flex min-h-[132px] flex-col items-center justify-center gap-3 rounded-xl border border-[#e2ece8] bg-white px-4 py-4 text-center text-sm font-medium text-[#234e52] sm:text-base">
                <item.Icon className="h-12 w-12 text-[#108994]" />
                {item.label}
              </motion.span>
            ))}
          </div>
        </motion.div>

        <motion.div variants={{ hidden: { opacity: 0, y: 8 }, visible: { opacity: 1, y: 0, transition: { duration: 0.5, staggerChildren: 0.05 } } }}>
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#2d6164] sm:text-base">Key Electrolytes</p>
          <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
            {product.electrolytes.map((item) => (
              <motion.div key={item.symbol} variants={{ hidden: { opacity: 0, y: 6 }, visible: { opacity: 1, y: 0, transition: { duration: 0.45 } } }} className="rounded-2xl bg-[#f3faf8] px-4 py-3 text-center text-sm font-medium text-[#2e5f62] sm:text-base">
                <span className="mx-auto inline-flex h-20 w-20 items-center justify-center rounded-full border-2 border-[#108994]/50 bg-[#f8fffd] text-[34px] font-bold leading-none tracking-normal text-[#165254] shadow-[inset_0_0_0_6px_rgba(16,137,148,0.14)]">
                  {item.symbol}
                </span>
                <p className="mt-2 text-sm font-semibold uppercase tracking-[0.06em] text-[#245a5d] sm:text-base">{item.label}</p>
                <p className="mt-1 text-xs leading-tight text-[#5f7a7c] sm:text-sm">{item.note}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div variants={{ hidden: { opacity: 0, y: 8 }, visible: { opacity: 1, y: 0, transition: { duration: 0.5, staggerChildren: 0.05 } } }}>
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#2d6164] sm:text-base">Core Benefits</p>
          <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
            {product.benefits.map((item) => (
              <motion.div key={item.label} variants={{ hidden: { opacity: 0, y: 6 }, visible: { opacity: 1, y: 0, transition: { duration: 0.45 } } }} whileHover={{ scale: 1.03, y: -2, boxShadow: '0 10px 24px rgba(16,137,148,0.2)' }} transition={{ duration: 0.3 }} className="rounded-xl border border-[#e4efea] bg-[#f8fcfb] px-4 py-3 text-sm font-medium text-[#1f4e51] sm:text-base">
                <div className="inline-flex items-center gap-3">
                  <item.Icon className="h-9 w-9 text-[#108994]" />
                  <span>{item.label}</span>
                </div>
                <p className="mt-2 text-xs text-[#5d787a] sm:text-sm">{item.note}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

      </motion.div>
    </div>
    <motion.div
      variants={{ hidden: { opacity: 0, y: 8 }, visible: { opacity: 1, y: 0, transition: { duration: 0.5 } } }}
      className="relative z-10 flex justify-center px-6 pb-6 sm:px-8 sm:pb-8 lg:px-16 lg:pb-10"
    >
      <motion.button
        whileHover={{ scale: 1.04, y: -2, boxShadow: '0 16px 32px rgba(16,137,148,0.36)' }}
        whileTap={{ scale: 0.98 }}
        type="button"
        onClick={() => onOpenModal?.(product.cta)}
        className="rounded-full bg-gradient-to-r from-[#108994] to-[#35b78f] px-6 py-2.5 text-sm font-semibold text-white shadow-[0_12px_28px_rgba(16,137,148,0.28)] transition duration-700 hover:brightness-105 sm:px-7 sm:py-3 sm:text-base"
      >
        {product.cta}
      </motion.button>
    </motion.div>
  </motion.article>
  )
}

const OurProducts = () => {
  const reduceMotion = useReducedMotion()
  const heroRef = useRef(null)
  const { openContactModal } = useContactModal()

  const { scrollYProgress: heroProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  })
  const heroY = useTransform(heroProgress, [0, 1], reduceMotion ? ['0%', '0%'] : ['0%', '20%'])

  return (
    <div className="bg-[#f6f8f7] text-[#2f3e41]">
      <SEO
        title="Our Products"
        description="Explore Dive Wellness functional beverages, including Coconut Water and Matcha Coco, formulated for hydration, focus, recovery, and clean energy."
        path="/products"
        image="/COCONUT.jpeg"
        keywords="coconut water, matcha coco, functional beverages, hydration drink, focus drink, Dive Wellness products"
      />
      <section ref={heroRef} className="relative flex h-[500px] items-center overflow-hidden md:h-screen">
        <motion.div
          style={{ y: heroY }}
          className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(143,196,184,0.45),transparent_40%),radial-gradient(circle_at_80%_30%,rgba(188,218,226,0.45),transparent_35%),linear-gradient(135deg,#f3f6f4_0%,#e4efe9_45%,#d8e9f0_100%)]"
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-[url('/bg-hero.jpeg')] bg-cover bg-center opacity-[0.5]" aria-hidden="true" />

        <Container className="relative z-10">
          <motion.div
            initial={fadeUp.initial}
            whileInView={fadeUp.whileInView}
            transition={fadeUp.transition}
            viewport={{ once: true, amount: 0.3 }}
            className="mx-auto max-w-4xl text-center"
          >
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#2f8f8c]">Dive Wellness</p>
            <h1 className="mt-4 text-3xl font-bold leading-tight text-[#203336] sm:text-4xl md:text-5xl lg:text-6xl">Nourish. Focus. Activate.</h1>
            <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed opacity-80 sm:text-lg">
              Crafted for modern routines, our products support hydration, clarity, and balanced everyday performance.
            </p>
            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <motion.a
                href="#featured-products"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
                className="rounded-full whitespace-nowrap bg-[#2f8f8c] px-5 py-2.5 font-semibold text-white shadow-xl transition hover:bg-[#257978] md:px-6 md:py-3"
              >
                Explore Products
              </motion.a>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
                type="button"
                onClick={() => openContactModal('Find Your Routine')}
                className="rounded-full whitespace-nowrap border border-[#2f8f8c]/40  px-5 py-2.5 font-semibold text-[#2f8f8c] shadow-sm transition hover:bg-white md:px-6 md:py-3"
              >
                Find Your Routine
              </motion.button>
            </div>
          </motion.div>
        </Container>
      </section>

      <section id="featured-products" className="relative overflow-hidden bg-white py-16 md:py-20 lg:py-24">

        <motion.div
          variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.16 } } }}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="mt-12 space-y-10 md:space-y-12 lg:space-y-14"
        >
          {featuredProducts.map((product, idx) => (
            <ProductHighlight
              key={product.title}
              product={product}
              reverse={idx % 2 === 1}
              onOpenModal={openContactModal}
            />
          ))}
        </motion.div>
      </section>

      <section className="relative overflow-hidden py-20 md:py-24 lg:py-28">
        <div className="absolute inset-0 bg-[url('/bg-middle.jpeg')] bg-cover bg-center" aria-hidden="true" />
        <div className="absolute inset-0 bg-[linear-gradient(145deg,rgba(8,42,45,0.84)_0%,rgba(9,54,59,0.78)_42%,rgba(7,30,32,0.88)_100%)]" aria-hidden="true" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_28%,rgba(16,137,148,0.3),transparent_36%),radial-gradient(circle_at_82%_24%,rgba(145,233,211,0.16),transparent_30%)]" aria-hidden="true" />
        <div className="pointer-events-none absolute left-[-5%] top-[8%] h-72 w-72 rounded-full bg-[#108994]/28 blur-3xl" aria-hidden="true" />
        <div className="pointer-events-none absolute right-[2%] top-[14%] h-56 w-56 rounded-full bg-[#7be0c6]/20 blur-3xl" aria-hidden="true" />

        <Container className="relative z-10">
          <motion.div
            {...fadeUp}
            viewport={{ once: true, amount: 0.2 }}
            className="mx-auto max-w-4xl text-center"
          >
            <div className="mx-auto h-[2px] w-20 rounded-full bg-gradient-to-r from-transparent via-[#89e3cd] to-transparent" />
            <h2 className="mt-6 text-4xl font-semibold leading-[0.95] tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl">
              Why Our Products
            </h2>
            <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg">
              Premium wellness beverages crafted for hydration, clean focus, and elevated daily performance.
            </p>
          </motion.div>

          <motion.div
            variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.12 } } }}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-4"
          >
            {benefits.map((benefit) => (
              <motion.article
                key={benefit.title}
                variants={{
                  hidden: { opacity: 0, y: 22 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.65 } },
                }}
                whileHover={{ y: -8, scale: 1.015 }}
                className="group relative min-h-[360px] overflow-hidden rounded-[34px] border border-white/30 shadow-[0_24px_44px_rgba(0,0,0,0.3)]"
              >
                <motion.img
                  src={benefit.image}
                  alt={benefit.title}
                  whileHover={{ scale: 1.09 }}
                  transition={{ duration: 0.65, ease: 'easeOut' }}
                  className="absolute inset-0 h-full w-full object-cover"
                  loading="lazy"
                />
                <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(5,30,34,0.22)_0%,rgba(4,28,31,0.55)_45%,rgba(4,24,27,0.86)_100%)]" />
                <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_70%_20%,rgba(137,227,205,0.24),transparent_42%)]" />
                <div className="pointer-events-none absolute -bottom-10 left-1/2 h-28 w-40 -translate-x-1/2 rounded-full bg-[#108994]/38 blur-2xl transition duration-500 group-hover:bg-[#108994]/55" />

                <div className="absolute inset-x-4 bottom-4 rounded-[26px] border border-white/35 bg-white/12 p-5 backdrop-blur-xl">
                  <h3 className="text-2xl font-semibold text-white">{benefit.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white">{benefit.text}</p>
                </div>
              </motion.article>
            ))}
          </motion.div>
        </Container>
      </section>

    
      <section className="relative py-16 md:py-20 lg:py-24">
        <div className="absolute inset-0 bg-gradient-to-r from-[#e3f0eb] via-[#d6e8eb] to-[#cee4da]" aria-hidden="true" />
        <Container className="relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true, amount: 0.25 }}
            className="mx-auto max-w-4xl rounded-2xl bg-white/75 p-10 text-center shadow-xl backdrop-blur-sm"
          >
            <h2 className="text-3xl font-bold sm:text-4xl md:text-5xl lg:text-6xl">Choose Better Fuel for Your Day</h2>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed opacity-80 sm:text-lg">
              For your wellness essentials and to discover routines that support energy, focus, and balance.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
             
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
    </div>
  )
}

export default OurProducts
