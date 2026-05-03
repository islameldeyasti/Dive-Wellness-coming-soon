import { motion } from 'framer-motion'

const EcosystemNode = ({ node, index, className = '', mobile = false, floating = false }) => {
  if (mobile) {
    return (
      <motion.article
        variants={{
          hidden: { opacity: 0, y: 24, scale: 0.96 },
          visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.55, ease: 'easeOut' } },
        }}
        whileHover={{
          scale: 1.02,
          boxShadow: '0 0 30px rgba(248, 203, 112, 0.35), 0 12px 28px rgba(13, 51, 43, 0.2)',
        }}
        className={`relative overflow-hidden rounded-2xl border border-white/20 bg-white/10 p-4 shadow-[0_14px_35px_rgba(13,51,43,0.2)] backdrop-blur-xl ${className}`}
      >
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#93d8bb]/15 via-transparent to-[#f6cd78]/15" />
        <span className="absolute left-3 top-3 z-20 inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#0f6251] text-xs font-bold text-white">
          {index + 1}
        </span>
        <div className="relative z-10 flex items-start gap-4">
          <div className="relative mt-1 shrink-0 rounded-full p-[3px]">
            <div className="absolute inset-0 rounded-full bg-gradient-to-br from-[#f8d487] via-white/70 to-[#68bfa7]" />
            <img src={node.image} alt={node.title} className="relative h-20 w-20 rounded-full border-2 border-white/85 object-cover" loading="lazy" />
          </div>
          <div>
            <h3 className="text-base font-bold uppercase tracking-wide text-[#123d35]">{node.title}</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-[#2a5a50]">{node.description}</p>
          </div>
        </div>
      </motion.article>
    )
  }

  return (
    <motion.article
      variants={{
        hidden: { opacity: 0, y: 24, scale: 0.92 },
        visible: {
          opacity: 1,
          y: 0,
          scale: 1,
          transition: { duration: 0.58, ease: 'easeOut' },
        },
      }}
      animate={
        floating
          ? {
              y: [-8, 8, -8],
            }
          : undefined
      }
      transition={
        floating
          ? {
              duration: 6 + index * 0.45,
              repeat: Infinity,
              ease: 'easeInOut',
            }
          : undefined
      }
      whileHover={{
        scale: 1.05,
        y: -6,
      }}
      className={`group relative flex w-fit flex-col items-center ${className}`}
    >
      <span className="absolute -left-1 top-1 z-30 inline-flex h-7 w-7 items-center justify-center rounded-full border border-white/45 bg-[#0f6251] text-xs font-bold text-white shadow-[0_0_16px_rgba(15,98,81,0.5)]">
        {index + 1}
      </span>

      <div className="relative rounded-full p-[5px]">
        <div className="pointer-events-none absolute inset-0 rounded-full bg-gradient-to-br from-[#f7d38b] via-[#ffffff] to-[#66bda6]" />
        <div className="pointer-events-none absolute -inset-3 rounded-full bg-[radial-gradient(circle,rgba(248,211,139,0.45)_0%,rgba(113,204,171,0.22)_42%,transparent_75%)] blur-md" />
        <div className="relative overflow-hidden rounded-full border-2 border-white/85 shadow-[0_0_34px_rgba(248,211,133,0.5)]">
          <img src={node.image} alt={node.title} className="h-[104px] w-[104px] object-cover transition duration-300 group-hover:scale-110 lg:h-[114px] lg:w-[114px]" loading="lazy" />
        </div>
      </div>

      <div className="relative mt-3 max-w-[200px] rounded-xl border border-white/25 bg-white/12 px-3 py-2 text-center shadow-[0_14px_28px_rgba(10,35,30,0.2)] backdrop-blur-xl">
        <div className="pointer-events-none absolute inset-0 rounded-xl bg-gradient-to-br from-white/12 via-transparent to-[#8ed0b3]/20" />
        <h3 className="relative z-10 text-xs font-bold uppercase leading-tight tracking-wide text-[#103e35] lg:text-sm">{node.title}</h3>
        <p className="relative z-10 mt-1 text-[11px] leading-relaxed text-[#28594f] lg:text-sm">{node.description}</p>
      </div>
    </motion.article>
  )
}

export default EcosystemNode
