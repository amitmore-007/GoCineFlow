import { useEffect, useRef, useState } from 'react'

// Replace with actual Cloudinary URLs once uploaded
const team = [
  {
    id: 1,
    name: 'Shakti Kale',
    role: 'Co-Founder & Creative Director',
    bio: 'Visionary filmmaker with 10+ years in cinematic storytelling.',
    image: 'https://res.cloudinary.com/dp3pjvvvy/image/upload/v1779286495/about-portrait_tox06n.png',
    initials: 'SK',
  },
  {
    id: 2,
    name: 'Roshan Bhise',
    role: 'Co-Founder & Strategy Lead',
    bio: 'Strategic mind behind brand growth and content excellence.',
    image: 'https://res.cloudinary.com/dp3pjvvvy/image/upload/v1779286495/about-portrait_tox06n.png',
    initials: 'RB',
  },
]

const headingWords = [
  { text: 'The',        delay: 0.15 },
  { text: 'Minds',      delay: 0.25 },
  { text: 'Behind',     delay: 0.35 },
  { text: 'GoCineflow', delay: 0.45, special: true },
]

export default function About() {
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
    <section ref={sectionRef} id="about" className="bg-black py-16 lg:py-28">
      <div className="w-full px-5 sm:px-8 lg:px-20">

        {/* ── Header ── */}
        <div className="text-center mb-12 lg:mb-20">
          <p
            className={`text-sm font-semibold tracking-widest uppercase text-[#F5A623] mb-5 ${visible ? 'anim-fade-up' : 'opacity-0'}`}
            style={visible ? { animationDelay: '0.05s' } : undefined}
          >
            Meet the Team
          </p>

          {/* Word-by-word heading */}
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold leading-tight flex flex-wrap justify-center">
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
                  {w.special ? (
                    <>
                      <span className="text-white">Go</span>
                      <span className="text-[#F5A623]">Cine</span>
                      <span className="text-white">flow</span>
                    </>
                  ) : (
                    <span className="text-white">{w.text}</span>
                  )}
                </span>
              </span>
            ))}
          </h2>

          {/* Golden separator line */}
          <div
            className={`mx-auto mt-6 h-px w-52 bg-linear-to-r from-transparent via-[#F5A623] to-transparent ${visible ? 'anim-line-grow' : 'opacity-0'}`}
            style={visible ? { animationDelay: '0.6s' } : undefined}
          />
        </div>

        {/* ── Team cards ── */}
        <div className="flex flex-wrap justify-center gap-6 sm:gap-10">
          {team.map((member, index) => {
            const isLeft = index === 0
            return (
              <div
                key={member.id}
                className={visible ? (isLeft ? 'anim-flip-left' : 'anim-flip-right') : 'opacity-0'}
                style={visible ? { animationDelay: `${0.35 + index * 0.18}s` } : undefined}
              >
                <div className="w-full sm:w-md lg:w-lg rounded-3xl border border-white/5 overflow-hidden cursor-pointer transition-all duration-300 hover:scale-[1.02] hover:border-[#F5A623]/60 hover:shadow-[0_0_40px_rgba(245,166,35,0.25),0_0_80px_rgba(245,166,35,0.1)]">

                  {/* Photo */}
                  <div className="relative bg-[#1a1a1a]" style={{ aspectRatio: '4/3' }}>
                    {member.image ? (
                      <>
                        <img
                          src={member.image}
                          alt={member.name}
                          className="w-full h-full object-cover scale-110 -translate-y-6"
                        />
                        <div className="absolute inset-0 bg-linear-to-t from-[#141414] via-transparent to-transparent" />
                      </>
                    ) : (
                      <div className="w-full h-full flex items-end bg-linear-to-b from-[#2a2a2a] to-[#111]">
                        <div className="w-full p-7 bg-linear-to-t from-black/90 to-transparent">
                          <h3 className="text-white font-semibold text-2xl">{member.name}</h3>
                          <p className="text-[#F5A623] text-base font-medium mt-1.5">{member.role}</p>
                          <p className="text-white/50 text-base mt-3 leading-relaxed">{member.bio}</p>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Info */}
                  {member.image && (
                    <div className="bg-[#141414] p-6 sm:p-7">
                      <h3 className="text-white font-semibold text-xl sm:text-2xl">{member.name}</h3>
                      <p className="text-[#F5A623] text-sm sm:text-base font-medium mt-1.5">{member.role}</p>
                      <p className="text-white/50 text-sm sm:text-base mt-3 leading-relaxed">{member.bio}</p>
                    </div>
                  )}
                </div>
              </div>
            )
          })}
        </div>

      </div>
    </section>
  )
}
