import { useEffect, useRef, useState } from 'react'

const LightbulbIcon = () => (
  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
  </svg>
)

const CameraIcon = () => (
  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
  </svg>
)

const ScissorsIcon = () => (
  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <circle cx="6" cy="6" r="3" strokeWidth={1.5} />
    <circle cx="6" cy="18" r="3" strokeWidth={1.5} />
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 4L8.12 15.88M14.47 14.48L20 20M8.12 8.12L12 12" />
  </svg>
)

const TrendingIcon = () => (
  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
  </svg>
)

const steps = [
  {
    number: '01',
    icon: LightbulbIcon,
    title: 'Strategy & Planning',
    description: 'We understand your goals, audience, and craft the perfect plan.',
  },
  {
    number: '02',
    icon: CameraIcon,
    title: 'Production',
    description: 'We shoot, record, and capture using top gear and a cinematic approach.',
  },
  {
    number: '03',
    icon: ScissorsIcon,
    title: 'Editing & Optimization',
    description: 'We edit, polish, and optimize for maximum impact across platforms.',
  },
  {
    number: '04',
    icon: TrendingIcon,
    title: 'Distribution & Growth',
    description: 'We distribute strategically and scale your content for real results.',
  },
]

const headingWords = [
  { text: 'How',  delay: 0.15 },
  { text: 'We',   delay: 0.25 },
  { text: 'Work', delay: 0.35 },
]

export default function Process() {
  const sectionRef = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = sectionRef.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true) },
      { threshold: 0.1 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <section ref={sectionRef} id="process" className="bg-white py-28">
      <div className="w-full px-10 lg:px-20">

        {/* ── Header ── */}
        <div className="text-center mb-20">
          <p
            className={`text-[#F5A623] text-sm font-semibold tracking-[0.2em] uppercase mb-4 ${visible ? 'anim-fade-up' : 'opacity-0'}`}
            style={visible ? { animationDelay: '0.05s' } : undefined}
          >
            Our Process
          </p>

          {/* Word-by-word heading */}
          <h2 className="text-4xl lg:text-5xl font-semibold text-black flex flex-wrap justify-center">
            {headingWords.map((w) => (
              <span
                key={w.text}
                className="overflow-hidden inline-block"
                style={{ marginRight: '0.28em', verticalAlign: 'bottom' }}
              >
                <span
                  className={`inline-block ${visible ? 'anim-word' : 'opacity-0'}`}
                  style={visible ? { animationDelay: `${w.delay}s` } : undefined}
                >
                  {w.text}
                </span>
              </span>
            ))}
          </h2>

          <p
            className={`text-black/50 text-lg mt-5 ${visible ? 'anim-fade-up' : 'opacity-0'}`}
            style={visible ? { animationDelay: '0.48s' } : undefined}
          >
            A simple, proven process that turns ideas into impact.
          </p>
        </div>

        {/* ── Step cards ── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, index) => {
            const Icon = step.icon
            const cardDelay  = 0.2  + index * 0.13
            const iconDelay  = cardDelay + 0.32
            const numDelay   = cardDelay + 0.44

            return (
              /* Outer wrapper: card fall animation */
              <div
                key={step.number}
                className={visible ? 'anim-card-fall' : 'opacity-0'}
                style={visible ? { animationDelay: `${cardDelay}s` } : undefined}
              >
                {/* Inner card: hover effects */}
                <div className="relative rounded-3xl p-10 flex flex-col items-center text-center gap-6 border border-black/8 bg-white transition-all duration-300 hover:scale-[1.02] hover:border-[#F5A623]/80 hover:shadow-xl hover:shadow-[#F5A623]/10 h-full">

                  {/* Step number — stamps in with spring */}
                  <span
                    className={`text-6xl font-bold ${visible ? 'anim-number-stamp' : 'opacity-0'}`}
                    style={{
                      background: 'linear-gradient(to right, #FFD000, #E8920A)',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                      ...(visible ? { animationDelay: `${numDelay}s` } : {}),
                    }}
                  >
                    {step.number}
                  </span>

                  {/* Icon box — spins in */}
                  <div
                    className={`w-16 h-16 rounded-2xl bg-[#FFF5E0] flex items-center justify-center text-[#F5A623] ${visible ? 'anim-icon-spin' : 'opacity-0'}`}
                    style={visible ? { animationDelay: `${iconDelay}s` } : undefined}
                  >
                    <Icon />
                  </div>

                  <h3 className="text-black font-semibold text-xl leading-tight">{step.title}</h3>
                  <p className="text-black/50 text-base leading-relaxed">{step.description}</p>
                </div>
              </div>
            )
          })}
        </div>

      </div>
    </section>
  )
}
