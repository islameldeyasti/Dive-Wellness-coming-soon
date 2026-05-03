const ecosystemSteps = [
  {
    id: 1,
    title: 'PRODUCTS',
    text: 'Premium wellness drinks made with locally sourced ingredients',
    image:
      'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 2,
    title: 'PREMIUM VENUE GOLF COURSE',
    text: 'World-class golf experiences in sustainable environments',
    image:
      'https://images.unsplash.com/photo-1535131749006-b7f58c99034b?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 3,
    title: 'TOURNAMENTS & ACTIVITIES',
    text: 'Engaging golf tournaments and wellness events',
    image:
      'https://images.unsplash.com/photo-1592919505780-303950717480?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 4,
    title: 'COMMUNITY, PEOPLE & WELLBEING',
    text: 'Building stronger communities through wellness',
    image:
      'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 5,
    title: 'PLANTING THE SEED FOR FUTURE',
    text: 'Nurturing a sustainable future',
    image:
      'https://images.unsplash.com/photo-1464226184884-fa280b87c399?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 6,
    title: 'FUND GENERATION TO GIVE BACK',
    text: 'Creating impact and empowering communities',
    image:
      'https://images.unsplash.com/photo-1579621970795-87facc2f976d?auto=format&fit=crop&w=800&q=80',
  },
]

const nodeAngles = [0, 60, 120, 180, 240, 300]
const orbitSize = 600
const orbitRadius = 280
const nodeTextPositions = [
  'left-full ml-4 top-1/2 -translate-y-1/2 text-left', // 1 right
  'left-1/2 top-full mt-4 -translate-x-[20%] text-left', // 2 bottom-right
  'right-1/2 top-full mt-4 translate-x-[20%] text-right', // 3 bottom-left
  'right-full mr-4 top-1/2 -translate-y-1/2 text-right', // 4 left
  'right-full mr-4 bottom-full mb-4 text-right', // 5 top-left
  'left-full ml-4 bottom-full mb-4 text-left', // 6 top-right
]

const MissionSection = () => {
  return (
    <section id="about" className="relative overflow-hidden py-20">
      <div
        className="absolute inset-0 bg-[url('/steps.webp')] bg-cover bg-center bg-no-repeat opacity-20"
        aria-hidden="true"
      />

    

      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-col items-center px-6">
    

        <div className="relative mt-16 hidden h-[760px] w-full items-center justify-center overflow-visible xl:flex">
          <div className="relative h-[760px] w-[760px] overflow-visible">
            <svg
              viewBox="0 0 600 600"
              className="absolute left-1/2 top-1/2 z-10 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2"
            >
            <defs>
              <marker id="ecosystemArrow" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
                <path d="M0,0 L7,3.5 L0,7 Z" fill="#2c7d70" />
              </marker>
            </defs>
            {nodeAngles.map((angle, idx) => {
              const nextAngle = nodeAngles[(idx + 1) % nodeAngles.length]
              const x1 = 300 + orbitRadius * Math.cos((angle * Math.PI) / 180)
              const y1 = 300 + orbitRadius * Math.sin((angle * Math.PI) / 180)
              const x2 = 300 + orbitRadius * Math.cos((nextAngle * Math.PI) / 180)
              const y2 = 300 + orbitRadius * Math.sin((nextAngle * Math.PI) / 180)
              return (
                <path
                  key={`arc-${angle}`}
                  d={`M ${x1} ${y1} A ${orbitRadius} ${orbitRadius} 0 0 1 ${x2} ${y2}`}
                  fill="none"
                  stroke="rgba(44,125,112,0.58)"
                  strokeWidth="1.8"
                  markerEnd="url(#ecosystemArrow)"
                />
              )
            })}
              <circle cx="300" cy="300" r={orbitRadius} fill="none" stroke="rgba(44,125,112,0.24)" strokeWidth="1.1" />
            </svg>

            <div className="absolute left-1/2 top-1/2 z-30 flex h-[300px] w-[300px] -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full border border-white/80 bg-[radial-gradient(circle,rgba(255,255,255,0.95),rgba(220,240,235,0.6))] px-9 text-center shadow-[0_20px_50px_rgba(0,0,0,0.1)]">
              <div className="mx-auto mb-3 flex h-16 w-16 items-center justify-center rounded-full bg-[#1f8f8f] text-2xl font-bold text-white shadow-lg">
                D
              </div>
              <h3 className="text-[30px] font-bold leading-[1.05] tracking-tight text-[#113c35]">DIVE WELLNESS ECOSYSTEM</h3>
              <p className="mt-3 text-sm leading-6 text-[#264f47]">
                A Vision to Empower Farmers.
                <br />
                Grow Wellness Together.
              </p>
            </div>

            <div
              className="absolute left-1/2 top-1/2 z-20"
              style={{ width: `${orbitSize}px`, height: `${orbitSize}px`, transform: 'translate(-50%, -50%)' }}
            >
              {ecosystemSteps.map((step, idx) => (
                <article
                  key={step.id}
                  className="absolute left-1/2 top-1/2 h-0 w-0 -translate-x-1/2 -translate-y-1/2"
                  style={{
                    transform: `translate(-50%, -50%) rotate(${nodeAngles[idx]}deg) translate(${orbitRadius}px) rotate(-${nodeAngles[idx]}deg)`,
                  }}
                >
                  <div className="group relative">
                    <div className="relative h-[90px] w-[90px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/80 bg-white/75 p-1.5 shadow-[0_10px_25px_rgba(0,0,0,0.08)] transition duration-300 group-hover:scale-105">
                      <img src={step.image} alt={step.title} className="h-full w-full rounded-full object-cover" loading="lazy" />
                      <span className="absolute -right-1 -top-1 inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#1f8f8f] text-xs font-semibold text-white shadow-md">
                        {step.id}
                      </span>
                    </div>
                    <div className={`absolute w-[170px] ${nodeTextPositions[idx]}`}>
                      <h4 className="text-xs font-semibold tracking-wide text-[#173f37]">{step.title}</h4>
                      <p className="mt-1 text-[11px] leading-4 text-[#2a5a51]/90">{step.text}</p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4 xl:hidden">
          {ecosystemSteps.map((step) => (
            <article
              key={`mobile-${step.id}`}
              className="rounded-2xl border border-white/80 bg-white/75 p-4 shadow-[0_12px_30px_rgba(17,88,74,0.14)] backdrop-blur-sm"
            >
              <div className="flex items-center gap-4">
                <div className="relative h-16 w-16 shrink-0 rounded-full border border-white/80 p-1">
                  <img src={step.image} alt={step.title} className="h-full w-full rounded-full object-cover" loading="lazy" />
                  <span className="absolute -right-2 -top-2 inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#1f8f8f] text-xs font-semibold text-white">
                    {step.id}
                  </span>
                </div>
                <div>
                  <h4 className="text-sm font-semibold tracking-wide text-[#173f37]">{step.title}</h4>
                  <p className="mt-1 text-xs leading-5 text-[#2a5a51]/90">{step.text}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default MissionSection
