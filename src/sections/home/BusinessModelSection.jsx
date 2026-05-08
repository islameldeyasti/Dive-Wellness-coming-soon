import { useEffect, useState } from 'react'
import { Handshake, Leaf, ShoppingCart, TrendingUp } from 'lucide-react'

const SLIDE_INTERVAL_MS = 3800

const brand = {
  ribbon: 'bg-[#16a2b0]',
  ribbonFold: 'bg-[#118896]',
  iconCircle: 'bg-[#16a2b0]',
  title: 'text-[#16a2b0]',
  body: 'text-[#28594f]',
}

const modelCards = [
  {
    icon: Handshake,
    title: 'B2B Venue Partnerships',
    description:
      'Strategic partnerships with premium venues that expand reach, strengthen brand trust, and create repeat high-value demand.',
    images: ['/B2B Venue Partnership_1.jpg', '/B2B Venue Partnership_2.jpg'],
    number: '01',
  },
  {
    icon: ShoppingCart,
    title: 'B2C Direct Sales',
    description:
      'Direct-to-consumer channels across wellness touchpoints that improve margins, build loyalty, and accelerate product adoption.',
    images: ['/B2C Direct Sales_1.jpg', '/B2C Direct Sales_2.jpg', '/B2C Direct Sales_3.jpg'],
    number: '02',
  },
  {
    icon: Leaf,
    title: 'Impact & Sustainability',
    description:
      'A measurable impact layer where revenue growth supports farmer empowerment, local sourcing, and long-term community wellbeing.',
    images: ['/impact_sustainability_1.jpeg', '/impact_sustainability_2.jpeg'],
    number: '03',
  },
  {
    icon: TrendingUp,
    title: 'Growth Pathway',
    description:
      'A phased expansion model combining partnerships, product innovation, and ecosystem flywheel effects for scalable regional growth.',
    images: ['/Growth_Pathway_1.jpg', '/Growth_Pathway_2.jpg'],
    number: '04',
  },
]

const CardImageSlider = ({ images, startIndex = 0 }) => {
  const n = images.length
  const extended = n > 1 ? [...images, images[0]] : images
  const slideCount = extended.length
  const [active, setActive] = useState(startIndex % n)
  const [instant, setInstant] = useState(false)

  const slideShiftPct = (100 * active) / slideCount

  useEffect(() => {
    if (n <= 1) return undefined
    const id = window.setInterval(() => {
      setActive((prev) => (prev < n ? prev + 1 : prev))
    }, SLIDE_INTERVAL_MS)
    return () => window.clearInterval(id)
  }, [n])

  const handleTransitionEnd = () => {
    if (active !== n) return
    setInstant(true)
    setActive(0)
    requestAnimationFrame(() => {
      requestAnimationFrame(() => setInstant(false))
    })
  }

  return (
    <div className="relative h-full w-full overflow-hidden">
      <div
        className={`flex h-full will-change-transform ${instant ? '' : 'transition-transform duration-700 ease-out'}`}
        style={{
          width: `${slideCount * 100}%`,
          transform: `translateX(-${slideShiftPct}%)`,
        }}
        onTransitionEnd={handleTransitionEnd}
      >
        {extended.map((src, i) => (
          <div key={`slide-${i}-${src}`} className="relative h-full shrink-0 overflow-hidden" style={{ width: `${100 / slideCount}%` }}>
            <img
              src={src}
              alt=""
              className="absolute inset-0 h-full w-full object-cover"
              loading={i === 0 ? 'lazy' : 'eager'}
              draggable={false}
              aria-hidden="true"
            />
          </div>
        ))}
      </div>
    </div>
  )
}

const BusinessModelSection = () => {
  return (
    <section id="business-model" className="relative bg-[#f1f4f2] py-12 md:py-16 lg:py-24">
      <div className="relative mx-auto w-full max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="text-2xl font-semibold tracking-tight text-dark sm:text-3xl md:text-4xl lg:text-5xl">
            Purpose-Driven. Performance-Focused. Profits with Impact
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-7 sm:gap-8 md:grid-cols-2 lg:gap-10">
          {modelCards.map((card, cardIndex) => (
            <article
              key={card.title}
              className="group relative overflow-hidden rounded-2xl bg-white shadow-[0_12px_40px_rgba(22,162,176,0.14)] ring-1 ring-[#16a2b0]/15 transition duration-300 hover:-translate-y-1 hover:shadow-[0_20px_50px_rgba(22,162,176,0.22)]"
            >
              <div className="relative h-[132px] w-full overflow-hidden sm:h-[148px] md:h-[156px]">
                <div className="absolute inset-0 transition duration-500 ease-out will-change-transform group-hover:scale-[1.03]">
                  <CardImageSlider images={card.images} startIndex={cardIndex % card.images.length} />
                </div>
                <div className="pointer-events-none absolute inset-0 z-[2] bg-gradient-to-t from-black/20 to-transparent" aria-hidden="true" />

                <div className="absolute left-0 top-4 z-20 sm:top-5">
                  <div className="relative">
                    <div
                      className={`relative ${brand.ribbon} py-2.5 pl-5 pr-10 text-base font-bold tracking-[0.12em] text-white shadow-[3px_4px_14px_rgba(0,0,0,0.22)]`}
                      style={{ clipPath: 'polygon(0 0, 100% 0, calc(100% - 10px) 100%, 0 100%)' }}
                    >
                      {card.number}
                    </div>
                    <div
                      className={`absolute left-0 top-full h-2 w-3 ${brand.ribbonFold}`}
                      style={{ clipPath: 'polygon(0 0, 100% 0, 100% 100%)' }}
                      aria-hidden="true"
                    />
                  </div>
                </div>
              </div>

              <div className="relative z-10 flex justify-center px-4">
                <div
                  className={`absolute left-1/2 top-0 z-10 flex h-[52px] w-[52px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-[3px] border-white shadow-[0_8px_24px_rgba(22,162,176,0.38)] sm:h-14 sm:w-14 ${brand.iconCircle}`}
                >
                  <card.icon className="h-6 w-6 text-white sm:h-7 sm:w-7" strokeWidth={2} aria-hidden="true" />
                </div>
              </div>

              <div className="relative bg-white px-5 pb-8 pt-10 text-center sm:px-7 sm:pb-9 sm:pt-11">
                <h3 className={`text-sm font-bold uppercase leading-snug tracking-wide sm:text-base ${brand.title}`}>{card.title}</h3>
                <p className={`mx-auto mt-3 max-w-md text-sm leading-relaxed sm:text-[15px] ${brand.body}`}>{card.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default BusinessModelSection
