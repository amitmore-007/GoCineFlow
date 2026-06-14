import { useState, useEffect } from 'react'

const testimonials = [
  {
    id: 1,
    name: 'Sneha Iyer',
    role: 'Marketing Head, Zepto',
    initials: 'SI',
    quote: 'Their content strategy and execution helped us reach new audiences. Highly recommend!',
  },
  {
    id: 2,
    name: 'Rahul Mehta',
    role: 'Brand Manager, Tata 1mg',
    initials: 'RM',
    quote: 'The team understands storytelling at a deep level. Every frame they delivered was intentional and impactful.',
  },
  {
    id: 3,
    name: 'Ananya Desai',
    role: 'Content Lead, Decathlon India',
    initials: 'AD',
    quote: 'From strategy to execution, they handled everything seamlessly. Our travel film campaign exceeded all KPIs.',
  },
]

const DURATION = 380

function TestimonialSlide({ t }) {
  return (
    <div>
      <svg className="w-10 h-8 text-[#F5A623] mb-7" fill="currentColor" viewBox="0 0 45 35">
        <path d="M0 35V21.4C0 9.4 7.6 2 22.8 0l1.8 3.6C16 5.4 12 9.8 12 15.4h9V35H0zm25 0V21.4C25 9.4 32.6 2 47.8 0l1.8 3.6C41 5.4 37 9.8 37 15.4h9V35H25z" />
      </svg>

      <p className="text-white text-xl lg:text-2xl font-light leading-relaxed mb-10">
        "{t.quote}"
      </p>

      <div className="flex items-center gap-4">
        <div className="w-12 h-12 rounded-full bg-[#F5A623]/20 border border-[#F5A623]/30 flex items-center justify-center shrink-0">
          <span className="text-[#F5A623] font-bold text-sm">{t.initials}</span>
        </div>
        <div>
          <p className="text-white font-semibold text-base">{t.name}</p>
          <p className="text-white/40 text-sm mt-0.5">{t.role}</p>
        </div>
      </div>
    </div>
  )
}

export default function Testimonials() {
  const [current, setCurrent] = useState(0)
  const [prev, setPrev] = useState(null)
  const [dir, setDir] = useState('next')
  const [busy, setBusy] = useState(false)

  const goTo = (index) => {
    if (busy || index === current) return
    setDir(index > current ? 'next' : 'prev')
    setPrev(current)
    setCurrent(index)
    setBusy(true)
    setTimeout(() => {
      setPrev(null)
      setBusy(false)
    }, DURATION)
  }

  const navigate = (delta) => {
    goTo((current + delta + testimonials.length) % testimonials.length)
  }

  useEffect(() => {
    const timer = setInterval(() => navigate(1), 4000)
    return () => clearInterval(timer)
  }, [current, busy])

  return (
    <section id="testimonials" className="bg-black py-28">
      <style>{`
        @keyframes tSlideInRight  { from { transform: translateX(70px); opacity: 0 } to { transform: translateX(0); opacity: 1 } }
        @keyframes tSlideInLeft   { from { transform: translateX(-70px); opacity: 0 } to { transform: translateX(0); opacity: 1 } }
        @keyframes tSlideOutLeft  { from { transform: translateX(0); opacity: 1 } to { transform: translateX(-70px); opacity: 0 } }
        @keyframes tSlideOutRight { from { transform: translateX(0); opacity: 1 } to { transform: translateX(70px);  opacity: 0 } }
      `}</style>

      <div className="w-full px-10 lg:px-20">

        {/* Header */}
        <div className="text-center mb-14">
          <p className="text-[#F5A623] text-sm font-semibold tracking-[0.2em] uppercase mb-4">
            Testimonials
          </p>
          <h2 className="text-4xl lg:text-5xl font-semibold text-white">
            Loved by Brands & Creators
          </h2>
        </div>

        {/* Card */}
        <div className="max-w-4xl mx-auto">
          <div
            className="relative overflow-hidden rounded-3xl border border-white/5 px-12 py-12 lg:px-16 lg:py-14"
            style={{ background: 'radial-gradient(ellipse at 80% 50%, #1f1e14 0%, #141414 65%)' }}
          >
            {/* Outgoing slide */}
            {prev !== null && (
              <div
                key={`out-${prev}`}
                className="absolute inset-0 px-12 py-12 lg:px-16 lg:py-14"
                style={{
                  animation: `${dir === 'next' ? 'tSlideOutLeft' : 'tSlideOutRight'} ${DURATION}ms ease forwards`,
                }}
              >
                <TestimonialSlide t={testimonials[prev]} />
              </div>
            )}

            {/* Incoming slide */}
            <div
              key={`in-${current}`}
              style={
                prev !== null
                  ? { animation: `${dir === 'next' ? 'tSlideInRight' : 'tSlideInLeft'} ${DURATION}ms ease forwards` }
                  : undefined
              }
            >
              <TestimonialSlide t={testimonials[current]} />
            </div>
          </div>

          {/* Controls */}
          <div className="flex items-center justify-center gap-5 mt-8">
            <button
              onClick={() => navigate(-1)}
              className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/50 hover:text-white hover:bg-white/10 transition-all duration-200"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>

            <div className="flex items-center gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => goTo(i)}
                  className={`rounded-full transition-all duration-300 ${
                    i === current
                      ? 'w-6 h-2.5 bg-[#F5A623]'
                      : 'w-2.5 h-2.5 bg-white/20 hover:bg-white/40'
                  }`}
                />
              ))}
            </div>

            <button
              onClick={() => navigate(1)}
              className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/50 hover:text-white hover:bg-white/10 transition-all duration-200"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>

      </div>
    </section>
  )
}
