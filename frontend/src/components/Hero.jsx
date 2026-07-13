// Replace with your actual Cloudinary URL once uploaded
const HERO_IMAGE_URL = 'https://res.cloudinary.com/dp3pjvvvy/image/upload/v1779285859/service_brand_integration_pxm3bw.jpg'

export default function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen bg-white flex items-center overflow-hidden pt-20"
    >
      <div className="w-full grid grid-cols-1 lg:grid-cols-[50%_50%] items-center min-h-[calc(100vh-80px)] mt-4 lg:mt-16">

        {/* ── Left content ── */}
        <div className="flex flex-col px-5 sm:px-8 lg:pl-22 lg:pr-10 py-10 lg:py-16">

          <p className="anim-fade-up text-[13px] sm:text-[15px] font-semibold tracking-[0.26em] uppercase text-[#F2CA5A]"
             style={{ animationDelay: '0.15s' }}>
            Go Cineflow Media
          </p>

          <h1
            className="anim-fade-up font-semibold text-black mt-5 lg:mt-9"
            style={{ fontSize: 'clamp(36px, 4.6vw, 68px)', lineHeight: 1.08, animationDelay: '0.3s' }}
          >
            Cinematic<br />
            Storytelling<br />
            That Builds Brands<span className="text-red-500">.</span>
          </h1>

          <p
            className="anim-fade-up text-black/50 text-base sm:text-[19px] leading-relaxed mt-5 lg:mt-7"
            style={{ animationDelay: '0.48s' }}
          >
            Podcasting. Production. Content Strategy.<br />
            End-to-end creative solutions for brands and creators.
          </p>

          <div
            className="anim-fade-up flex flex-wrap items-center gap-3 sm:gap-4 mt-8 lg:mt-12"
            style={{ animationDelay: '0.62s' }}
          >
            {/* Primary — golden gradient pill */}
            <a
              href="#contact"
              className="inline-flex items-center gap-2 text-[#111] font-medium text-sm sm:text-[15px] px-5 sm:px-7 py-3 sm:py-3.5 rounded-full transition-all duration-300 hover:scale-105"
              style={{
                background: 'linear-gradient(to right, #FFD000 0%, #E8920A 100%)',
                boxShadow: '0 0 22px 4px rgba(255,185,0,0.55)',
              }}
            >
              Book a Strategy Call
              <span>→</span>
            </a>

            {/* Secondary — dark pill with play icon */}
            <a
              href="#work"
              className="inline-flex items-center gap-2.5 bg-[#1c1c1c] border border-white/10 hover:border-white/25 text-white font-medium text-sm sm:text-[15px] px-5 sm:px-7 py-3 sm:py-3.5 rounded-full transition-all duration-200"
            >
              <span className="w-6 h-6 rounded-full border border-white/25 flex items-center justify-center shrink-0">
                <svg className="w-2.5 h-2.5 ml-px" fill="currentColor" viewBox="0 0 8 10">
                  <path d="M0 0l8 5-8 5V0z" />
                </svg>
              </span>
              View Our Work
            </a>
          </div>
        </div>

        {/* ── Right image ── */}
        <div className="hidden lg:flex items-center justify-start pr-8 py-12">
          <div className="anim-hero-image relative w-[88%] h-130 rounded-3xl overflow-hidden">
            {HERO_IMAGE_URL ? (
              <img
                src={HERO_IMAGE_URL}
                alt="Professional Studio"
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full bg-[#E8A000] flex items-center justify-center">
                <div className="text-center">
                  <div className="w-16 h-16 rounded-full bg-black/20 mx-auto mb-3 flex items-center justify-center">
                    <svg className="w-7 h-7 text-black/50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                        d="M15 10l4.553-2.276A1 1 0 0121 8.723v6.554a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <p className="text-black/40 text-sm">Set HERO_IMAGE_URL</p>
                </div>
              </div>
            )}

            {/* Badge — bottom-left of image */}
            <div
              className="anim-fade-up absolute bottom-6 left-6 bg-black/60 backdrop-blur-md rounded-2xl px-5 py-3.5"
              style={{ animationDelay: '0.85s' }}
            >
              <p className="text-white font-semibold text-[14px]">Professional Studio</p>
              <p className="text-[#F5A623] text-[12px] mt-0.5 font-medium">Cinema-Grade Equipment</p>
            </div>
          </div>
        </div>

      </div>
    </section>
  )
}
