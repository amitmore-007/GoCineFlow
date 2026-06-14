import { useEffect, useRef, useState } from 'react'

const SparklesIcon = () => (
  <svg className="w-5 h-5 text-[#E8950A]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
  </svg>
)

const TargetIcon = () => (
  <svg className="w-5 h-5 text-[#E8950A]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <circle cx="12" cy="12" r="9" strokeWidth={1.5} />
    <circle cx="12" cy="12" r="5" strokeWidth={1.5} />
    <circle cx="12" cy="12" r="1.5" fill="currentColor" />
  </svg>
)

const CubeIcon = () => (
  <svg className="w-5 h-5 text-[#E8950A]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
  </svg>
)

const TeamIcon = () => (
  <svg className="w-5 h-5 text-[#E8950A]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857m0 0a5.002 5.002 0 00-9.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
  </svg>
)

const LightningIcon = () => (
  <svg className="w-5 h-5 text-[#E8950A]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
  </svg>
)

const ChartIcon = () => (
  <svg className="w-5 h-5 text-[#E8950A]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
  </svg>
)

const features = [
  { id: 1, icon: SparklesIcon, title: 'Cinematic Quality',      desc: 'Top-notch equipment, creative vision, & detail-oriented production.' },
  { id: 2, icon: TargetIcon,   title: 'Strategic Approach',     desc: 'Every piece of content is backed by strategy and research.' },
  { id: 3, icon: CubeIcon,     title: 'End-to-End Solutions',   desc: 'From concept to distribution, we handle everything seamlessly.' },
  { id: 4, icon: TeamIcon,     title: 'Creator-Led Team',       desc: 'We understand creators because we are creators.' },
  { id: 5, icon: LightningIcon,title: 'Fast Delivery',          desc: 'Fast, flexible, and deadline-focused production.' },
  { id: 6, icon: ChartIcon,    title: 'Results Driven',         desc: 'We focus on content that connects, converts, and grows your business.' },
]

// Row-first stagger with column offset for 2-col grid
const cardDelay = (index, baseDelay = 0.3, rowStep = 0.14, colStep = 0.1) => {
  const row = Math.floor(index / 2)
  const col = index % 2
  return baseDelay + row * rowStep + col * colStep
}

const headingLines = [
  { text: "We Don't Just Create", delay: 0.15 },
  { text: 'Content,',             delay: 0.28 },
]

export default function WhyUs() {
  const sectionRef            = useRef(null)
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
    <section ref={sectionRef} id="why-us" className="bg-white py-28">
      <div className="w-full px-10 lg:px-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-14 items-center">

          {/* ── Left — line-by-line heading reveal ── */}
          <div>
            <p
              className={`text-[#F5A623] text-sm font-semibold tracking-[0.2em] uppercase mb-6 ${visible ? 'anim-fade-up' : 'opacity-0'}`}
              style={visible ? { animationDelay: '0.05s' } : undefined}
            >
              Why Choose Us
            </p>

            <h2 className="text-4xl lg:text-5xl font-semibold text-black leading-[1.15]">
              {/* Lines 1 & 2 — each clipped in its own overflow:hidden row */}
              {headingLines.map(({ text, delay }) => (
                <span key={text} className="overflow-hidden block">
                  <span
                    className={`block ${visible ? 'anim-text-slide' : 'opacity-0'}`}
                    style={visible ? { animationDelay: `${delay}s` } : undefined}
                  >
                    {text}
                  </span>
                </span>
              ))}

              {/* Line 3 — contains the golden dot */}
              <span className="overflow-hidden block">
                <span
                  className={`block ${visible ? 'anim-text-slide' : 'opacity-0'}`}
                  style={visible ? { animationDelay: '0.41s' } : undefined}
                >
                  We Create Impact<span className="text-[#F5A623]">.</span>
                </span>
              </span>
            </h2>
          </div>

          {/* ── Right — 2×3 feature grid with clip-path wipe ── */}
          <div className="grid grid-cols-2 gap-4">
            {features.map((feature, index) => {
              const Icon = feature.icon
              return (
                <div
                  key={feature.id}
                  className={`rounded-2xl border border-gray-100 bg-white p-6 transition-all duration-300 hover:border-[#F5A623] hover:shadow-[0_0_0_1px_#F5A623,0_8px_32px_rgba(245,166,35,0.2)] hover:scale-[1.03] ${visible ? 'anim-clip-wipe' : 'opacity-0'}`}
                  style={visible ? { animationDelay: `${cardDelay(index)}s` } : undefined}
                >
                  <div className="w-11 h-11 rounded-xl bg-[#FEF3C7] flex items-center justify-center mb-5">
                    <Icon />
                  </div>
                  <h3 className="text-gray-900 font-semibold text-base mb-2">{feature.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{feature.desc}</p>
                </div>
              )
            })}
          </div>

        </div>
      </div>
    </section>
  )
}
