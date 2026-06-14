import { useState, useEffect, useRef } from 'react'

const MicIcon = () => (
  <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
  </svg>
)

const TrendingIcon = () => (
  <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
  </svg>
)

const VideoIcon = () => (
  <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.723v6.554a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
  </svg>
)

const CheckIcon = () => (
  <svg className="w-5 h-5 text-[#F5A623] shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <circle cx="12" cy="12" r="10" strokeWidth={1.5} />
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4" />
  </svg>
)

const services = [
  {
    id: 0,
    icon: MicIcon,
    title: 'Podcasting',
    description: 'Professional podcast production from start to finish.',
    features: [
      'Multi-camera podcasts',
      'Professional audio',
      'Lighting setup',
      'Podcast editing',
      'Reels & shorts',
      'Studio production',
    ],
  },
  {
    id: 1,
    icon: TrendingIcon,
    title: 'Content & Strategy',
    description: 'Strategic content that builds brand awareness and drives growth.',
    features: [
      'Social media management',
      'Branding strategy',
      'Growth strategy',
      'Content planning',
      'Audience targeting',
      'Creative campaigns',
    ],
  },
  {
    id: 2,
    icon: VideoIcon,
    title: 'Production',
    description: 'High-quality production for brands, creators, & agencies.',
    features: [
      'Brand films',
      'Commercial shoots',
      'Travel films',
      'Reels production',
      'YouTube production',
      'Corporate films',
    ],
  },
]

export default function Services() {
  const [activeCard, setActiveCard] = useState(null)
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
    <section ref={sectionRef} id="services" className="bg-black py-28">
      <div className="w-full px-10 lg:px-20">

        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-20 items-end">
          <div>
            {/* Label — fades up */}
            <p
              className={`text-[#F5A623] text-sm font-semibold tracking-[0.2em] uppercase mb-4 ${visible ? 'anim-fade-up' : 'opacity-0'}`}
              style={visible ? { animationDelay: '0.05s' } : undefined}
            >
              What We Do
            </p>
            {/* Heading — mask reveal: text slides up from beneath the overflow clip */}
            <div className="overflow-hidden">
              <h2
                className={`text-6xl lg:text-7xl font-semibold text-white ${visible ? 'anim-text-slide' : 'opacity-0'}`}
                style={visible ? { animationDelay: '0.18s' } : undefined}
              >
                Our Services
              </h2>
            </div>
          </div>

          <div className="lg:flex lg:items-end lg:justify-end">
            <p
              className={`text-white/50 text-lg leading-relaxed max-w-md ${visible ? 'anim-fade-up' : 'opacity-0'}`}
              style={visible ? { animationDelay: '0.35s' } : undefined}
            >
              From ideation to execution, we help brands and creators create, scale, and grow.
            </p>
          </div>
        </div>

        {/* Cards — 3D perspective entrance, staggered */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon
            const isActive = activeCard === service.id
            const cardDelay = 0.28 + index * 0.16

            return (
              /* Outer wrapper carries the entrance animation */
              <div
                key={service.id}
                className={visible ? 'anim-card-3d' : 'opacity-0'}
                style={visible ? { animationDelay: `${cardDelay}s` } : undefined}
              >
                {/* Inner card carries hover effects — separate from animation transform */}
                <div
                  onClick={() => setActiveCard(service.id)}
                  className={`rounded-3xl p-10 cursor-pointer transition-all duration-300 hover:scale-[1.02] h-full ${
                    isActive
                      ? 'border border-[#F5A623]/70 bg-[#1a1610] shadow-[0_0_40px_rgba(245,166,35,0.25),0_0_80px_rgba(245,166,35,0.1)]'
                      : 'border border-white/5 bg-[#141414] hover:border-[#F5A623]/60 hover:shadow-[0_0_40px_rgba(245,166,35,0.25),0_0_80px_rgba(245,166,35,0.1)]'
                  }`}
                >
                  {/* Icon box */}
                  <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-8 ${
                    isActive ? 'bg-[#F5A623]/20 text-[#F5A623]' : 'bg-white/8 text-[#F5A623]'
                  }`}>
                    <Icon />
                  </div>

                  <h3 className="text-white font-semibold text-2xl mb-3">{service.title}</h3>
                  <p className="text-white/50 text-base leading-relaxed mb-8">{service.description}</p>

                  <ul className="flex flex-col gap-4">
                    {service.features.map((f) => (
                      <li key={f} className="flex items-center gap-3">
                        <CheckIcon />
                        <span className="text-white/70 text-base">{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )
          })}
        </div>

      </div>
    </section>
  )
}
