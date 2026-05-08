import { motion } from 'framer-motion'
import Container from '../../components/Container'
import { fadeIn, staggerContainer } from '../../utils/animations'
import { useContactModal } from '../../context/contactModalContext'

const products = [
  {
    title: 'Original Coconut Water',
    subtitle: 'The Hydration Edge',
    description:
      'A refreshing option for active days and post-activity recovery.',
    bullets: ['After workouts', 'During outdoor activities', 'Active daily routines'],
    image: '/blue.webp',
    buttonLabel: 'Nourish & Activate',
  },
  {
    title: 'Matcha Coco',
    subtitle: 'The Focus Boost',
    description:
      'A smooth and balanced option for moments that require clarity and calm energy.',
    bullets: ['Work sessions', 'Study time', 'Focus-heavy tasks'],
    image: '/green.webp',
    buttonLabel: 'Focus',
  },
]

const ProductCard = ({ title, subtitle, description, bullets, image, buttonLabel, onCta }) => {
  return (
    <motion.article
      variants={fadeIn}
      className="group relative min-h-[380px] overflow-hidden rounded-2xl shadow-xl transition duration-300 ease-out hover:-translate-y-1 hover:shadow-2xl md:min-h-[420px]"
    >
      <img
        src={image}
        alt={title}
        className="absolute inset-0 h-full w-full object-cover transition duration-500 ease-out group-hover:scale-105"
      />

      <div className="relative z-10 flex h-full max-w-full flex-col p-5 sm:p-6 md:max-w-[62%] md:p-8">
        <h3 className="text-xl font-semibold leading-tight text-dark sm:text-2xl">{title}</h3>
        <p className="mt-1 text-lg font-medium text-dark/90 sm:text-xl">{subtitle}</p>

        <p className="mt-4 text-base leading-relaxed text-dark/85 sm:mt-5 sm:text-lg">{description}</p>
        <ul className="mt-4 list-disc space-y-1 pl-5 text-sm text-dark/85 sm:text-base">
          {bullets.map((bullet) => (
            <li key={bullet}>{bullet}</li>
          ))}
        </ul>

        <button
          type="button"
          onClick={onCta}
          className="mt-auto w-fit whitespace-nowrap rounded-full bg-[#3FBFB5] px-4 py-2 text-base font-semibold text-white transition duration-300 hover:bg-[#35a79f] sm:px-5 sm:text-lg"
        >
          {buttonLabel}
        </button>
      </div>
    </motion.article>
  )
}

const ProductsSection = () => {
  const { openContactModal } = useContactModal()

  return (
    <section id="products" className="relative overflow-hidden py-8 md:py-12 lg:py-16">
      <div className="absolute inset-0 bg-[url('/bg2.webp')] bg-cover bg-center bg-no-repeat" aria-hidden="true" />
      <Container>
        <motion.div
          className="relative z-10 flex flex-col gap-10 md:gap-12"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
          variants={staggerContainer}
        >
          <motion.div className="text-center" variants={fadeIn}>
            <p className="text-2xl text-dark/85 md:text-3xl">Dive Wellness</p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight text-dark sm:text-4xl md:text-5xl lg:text-6xl">
              Nourish. Focus. Activate.
            </h2>
            <p className="mt-3 text-sm font-medium text-dark/70 md:text-base">
              Engineered and Designed to Support Lifestyle
            </p>
          </motion.div>

          <motion.div className="grid grid-cols-1 gap-6 lg:grid-cols-2" variants={staggerContainer}>
            {products.map((product) => (
              <ProductCard key={product.title} {...product} onCta={() => openContactModal('Explore Products')} />
            ))}
          </motion.div>

          <motion.div className="flex flex-col items-center gap-3" variants={fadeIn}>
            <button
              type="button"
              onClick={() => openContactModal('Explore the Collection')}
              className="rounded-full whitespace-nowrap bg-[#5f8f99] px-6 py-2.5 text-base font-semibold text-white transition duration-300 hover:bg-[#4f7f88] sm:px-8 sm:py-3 sm:text-xl"
            >
              Explore the Collection
            </button>
            <button
              type="button"
              onClick={() => openContactModal('Find Your Routine')}
              className="rounded-full border border-dark/30 bg-white/60 px-6 py-2 text-sm font-medium text-dark/70 backdrop-blur-sm transition duration-300 hover:bg-white"
            >
              Find Your Routine
            </button>
          </motion.div>
        </motion.div>
      </Container>
    </section>
  )
}

export default ProductsSection
