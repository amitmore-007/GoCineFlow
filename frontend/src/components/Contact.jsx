import { useEffect, useRef, useState } from 'react'

export default function Contact() {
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
    <section ref={sectionRef} id="contact" className="relative bg-black py-16 lg:py-28 overflow-hidden">
      {/* Ambient top glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[500px] bg-[#F5A623]/4 rounded-full blur-[140px] pointer-events-none" />

      <div className="w-full px-5 sm:px-8 lg:px-20">
        {/* Section label */}
        <p
          className={`text-[#F5A623] text-sm font-semibold tracking-[0.2em] uppercase mb-4 ${visible ? 'anim-fade-up' : 'opacity-0'}`}
          style={visible ? { animationDelay: '0.05s' } : undefined}
        >
          Get In Touch
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 xl:gap-28 items-start">

          {/* ── Left ── */}
          <div
            className={visible ? 'anim-flip-left' : 'opacity-0'}
            style={visible ? { animationDelay: '0.2s' } : undefined}
          >
            <h2 className="text-3xl sm:text-4xl lg:text-6xl font-semibold text-white leading-[1.1] mb-5 lg:mb-6">
              Let's Build Something<br />
              <span className="text-[#F5A623]">Cinematic</span> Together
            </h2>
            <p className="text-white/50 text-base lg:text-lg leading-relaxed mb-8 lg:mb-12 max-w-[420px]">
              Ready to transform your brand story? Book a strategy call and let's explore what's possible.
            </p>

            {/* Contact details */}
            <div className="flex flex-col gap-4 sm:gap-5 mb-10 lg:mb-14">
              <a href="mailto:hello@gocineflow.com" className="group flex items-center gap-4 sm:gap-5">
                <div className="w-11 h-11 sm:w-[52px] sm:h-[52px] rounded-2xl bg-[#F5A623]/10 border border-[#F5A623]/20 flex items-center justify-center shrink-0 group-hover:bg-[#F5A623]/20 group-hover:border-[#F5A623]/40 transition-all duration-300">
                  <svg className="w-4 h-4 sm:w-5 sm:h-5 text-[#F5A623]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <p className="text-white/30 text-xs font-semibold tracking-[0.15em] uppercase mb-1">Email Us</p>
                  <p className="text-white/75 text-sm sm:text-base font-medium group-hover:text-white transition-colors duration-200">hello@gocineflow.com</p>
                </div>
              </a>

              <div className="flex items-center gap-4 sm:gap-5">
                <div className="w-11 h-11 sm:w-[52px] sm:h-[52px] rounded-2xl bg-[#F5A623]/10 border border-[#F5A623]/20 flex items-center justify-center shrink-0">
                  <svg className="w-4 h-4 sm:w-5 sm:h-5 text-[#F5A623]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div>
                  <p className="text-white/30 text-xs font-semibold tracking-[0.15em] uppercase mb-1">Location</p>
                  <p className="text-white/75 text-sm sm:text-base font-medium">Mumbai, India</p>
                </div>
              </div>
            </div>

            {/* Stats strip */}
            <div className="grid grid-cols-3 gap-4 sm:gap-6 pt-8 lg:pt-10 border-t border-white/[0.07]">
              {[
                { value: '50+',  label: 'Brands Worked With' },
                { value: '3+',   label: 'Years in Production' },
                { value: '500+', label: 'Videos Delivered' },
              ].map(({ value, label }) => (
                <div key={label}>
                  <p className="text-[#F5A623] text-2xl sm:text-3xl font-semibold mb-1">{value}</p>
                  <p className="text-white/35 text-xs sm:text-sm leading-snug">{label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* ── Right — form card ── */}
          <div
            className={`rounded-3xl border border-white/[0.07] bg-[#0c0c0c] p-6 sm:p-8 lg:p-10 relative overflow-hidden ${visible ? 'anim-flip-right' : 'opacity-0'}`}
            style={visible ? { animationDelay: '0.38s' } : undefined}
          >
            <div className="absolute -top-24 -right-24 w-64 h-64 bg-[#F5A623]/5 rounded-full blur-[80px] pointer-events-none" />

            <div className="relative">
              <h3 className="text-white text-lg sm:text-xl font-semibold mb-1">Send Us a Message</h3>
              <p className="text-white/35 text-sm mb-6 sm:mb-8">We'll get back to you within 24 hours.</p>

              <form className="flex flex-col gap-3 sm:gap-4" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                  <input type="text"   placeholder="Your Name"
                    className="bg-white/[0.04] border border-white/[0.08] rounded-2xl px-4 sm:px-5 py-3.5 sm:py-4 text-white text-sm sm:text-base placeholder-white/25 focus:outline-none focus:border-[#F5A623]/50 focus:bg-[#F5A623]/[0.03] transition-all duration-200" />
                  <input type="email"  placeholder="Email Address"
                    className="bg-white/[0.04] border border-white/[0.08] rounded-2xl px-4 sm:px-5 py-3.5 sm:py-4 text-white text-sm sm:text-base placeholder-white/25 focus:outline-none focus:border-[#F5A623]/50 focus:bg-[#F5A623]/[0.03] transition-all duration-200" />
                </div>

                <input type="text" placeholder="Brand / Company Name"
                  className="bg-white/[0.04] border border-white/[0.08] rounded-2xl px-4 sm:px-5 py-3.5 sm:py-4 text-white text-sm sm:text-base placeholder-white/25 focus:outline-none focus:border-[#F5A623]/50 focus:bg-[#F5A623]/[0.03] transition-all duration-200" />

                <div className="relative">
                  <select defaultValue=""
                    className="w-full bg-white/[0.04] border border-white/[0.08] rounded-2xl px-4 sm:px-5 py-3.5 sm:py-4 text-white/40 text-sm sm:text-base focus:outline-none focus:border-[#F5A623]/50 transition-all duration-200 appearance-none cursor-pointer">
                    <option value="" disabled>Service Interested In</option>
                    <option className="bg-[#141414] text-white" value="podcasting">Podcasting</option>
                    <option className="bg-[#141414] text-white" value="content">Content & Strategy</option>
                    <option className="bg-[#141414] text-white" value="production">Production</option>
                  </select>
                  <div className="pointer-events-none absolute right-4 sm:right-5 top-1/2 -translate-y-1/2">
                    <svg className="w-4 h-4 text-white/30" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                </div>

                <textarea rows={4} placeholder="Tell us about your project..."
                  className="bg-white/[0.04] border border-white/[0.08] rounded-2xl px-4 sm:px-5 py-3.5 sm:py-4 text-white text-sm sm:text-base placeholder-white/25 focus:outline-none focus:border-[#F5A623]/50 focus:bg-[#F5A623]/[0.03] transition-all duration-200 resize-none" />

                <button type="submit"
                  className="bg-[#F5A623] hover:bg-[#e09516] text-black font-semibold py-3.5 sm:py-4 rounded-2xl transition-all duration-200 text-sm sm:text-base mt-1 hover:shadow-[0_0_40px_rgba(245,166,35,0.35)] active:scale-[0.98]">
                  Book a Strategy Call →
                </button>
              </form>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
