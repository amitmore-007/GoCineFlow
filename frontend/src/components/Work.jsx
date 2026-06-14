import { useState, useEffect, useRef } from 'react'

const works = [
  {
    id: 1,
    title: 'The Founders Show',
    category: 'Podcasts',
    tags: ['Podcast', 'Interview'],
    image: 'https://res.cloudinary.com/dp3pjvvvy/image/upload/v1768129836/cms-billing/xcqpad4il1ril4apqfu8.jpg',
  },
  {
    id: 2,
    title: 'Auto Showcase',
    category: 'Brand Films',
    tags: ['Brand Film', 'Automotive'],
    image: 'https://res.cloudinary.com/dp3pjvvvy/image/upload/v1768129835/cms-billing/hrex5hvoyvhwslig1pz5.jpg',
  },
  {
    id: 3,
    title: 'Luxury Perfume Ad',
    category: 'Ads',
    tags: ['Commercial', 'Luxury'],
    image: 'https://res.cloudinary.com/dp3pjvvvy/image/upload/v1768129835/cms-billing/hrex5hvoyvhwslig1pz5.jpg',
  },
  {
    id: 4,
    title: 'Business Talk',
    category: 'Podcasts',
    tags: ['Podcast', 'Business'],
    image: 'https://res.cloudinary.com/dp3pjvvvy/image/upload/v1768129835/cms-billing/hrex5hvoyvhwslig1pz5.jpg',
  },
  {
    id: 5,
    title: 'Diveagar Travel Film',
    category: 'Brand Films',
    tags: ['Travel', 'Cinematic'],
    image: 'https://res.cloudinary.com/dp3pjvvvy/image/upload/v1768129835/cms-billing/hrex5hvoyvhwslig1pz5.jpg',
  },
  {
    id: 6,
    title: 'College Brand Campaign',
    category: 'Social Media',
    tags: ['Social Media', 'Education'],
    image: 'https://res.cloudinary.com/dp3pjvvvy/image/upload/v1768129835/cms-billing/hrex5hvoyvhwslig1pz5.jpg',
  },
]

const filters = ['All', 'Podcasts', 'Brand Films', 'Ads', 'Social Media']

// Diagonal stagger: card at grid position (row, col) → delay = (row + col) * step
const diagonalDelay = (index, cols = 3, step = 0.08) => {
  const row = Math.floor(index / cols)
  const col = index % cols
  return (row + col) * step
}

export default function Work() {
  const [active, setActive]   = useState('All')
  const sectionRef            = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = sectionRef.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true) },
      { threshold: 0.08 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const filtered = active === 'All' ? works : works.filter((w) => w.category === active)

  return (
    <section ref={sectionRef} id="work" className="bg-black py-28">
      <div className="w-full px-10 lg:px-20">

        {/* ── Header ── */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-14 items-end">
          <div>
            <p
              className={`text-[#F5A623] text-sm font-semibold tracking-[0.2em] uppercase mb-4 ${visible ? 'anim-fade-up' : 'opacity-0'}`}
              style={visible ? { animationDelay: '0.05s' } : undefined}
            >
              Our Work
            </p>
            <div className="overflow-hidden">
              <h2
                className={`text-6xl lg:text-7xl font-semibold text-white ${visible ? 'anim-text-slide' : 'opacity-0'}`}
                style={visible ? { animationDelay: '0.18s' } : undefined}
              >
                Recent Work
              </h2>
            </div>
          </div>
          <div className="lg:flex lg:items-end lg:justify-end">
            <p
              className={`text-white/50 text-lg leading-relaxed max-w-md ${visible ? 'anim-fade-up' : 'opacity-0'}`}
              style={visible ? { animationDelay: '0.32s' } : undefined}
            >
              Brands we've helped grow.
            </p>
          </div>
        </div>

        {/* ── Filter pills — staggered slide-in ── */}
        <div className="flex flex-wrap gap-3 mb-10">
          {filters.map((f, i) => (
            <button
              key={f}
              onClick={() => setActive(f)}
              className={`px-5 py-2 rounded-full text-sm font-semibold transition-all duration-200 ${visible ? 'anim-pill' : 'opacity-0'} ${
                active === f
                  ? 'bg-[#F5A623] text-black'
                  : 'bg-white/5 text-white/70 hover:bg-white/10 hover:text-white border border-white/10'
              }`}
              style={visible ? { animationDelay: `${0.42 + i * 0.06}s` } : undefined}
            >
              {f}
            </button>
          ))}
        </div>

        {/* ── Work grid — key on `active` so cards re-animate on filter change ── */}
        <div key={active} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((item, index) => (
            <div
              key={item.id}
              className={`group rounded-2xl overflow-hidden border border-white/5 bg-[#141414] cursor-pointer transition-all duration-300 hover:border-[#F5A623]/70 hover:shadow-[0_0_0_1px_rgba(245,166,35,0.4),0_0_40px_rgba(245,166,35,0.2),0_0_80px_rgba(245,166,35,0.08)] ${visible ? 'anim-lens' : 'opacity-0'}`}
              style={visible ? { animationDelay: `${0.3 + diagonalDelay(index)}s` } : undefined}
            >
              {/* Image */}
              <div className="relative overflow-hidden" style={{ aspectRatio: '16/9' }}>
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />

                {/* Dark scrim on hover */}
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                {/* Play button */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="absolute w-20 h-20 rounded-full border border-[#F5A623]/30 scale-0 opacity-0 group-hover:scale-100 group-hover:opacity-100 transition-all duration-500 ease-out" />
                  <div className="w-14 h-14 rounded-full bg-[#F5A623] flex items-center justify-center scale-0 opacity-0 group-hover:scale-100 group-hover:opacity-100 transition-all duration-300 ease-out shadow-[0_4px_24px_rgba(245,166,35,0.65)]">
                    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="#000">
                      <polygon points="9,6 9,18 19,12" />
                    </svg>
                  </div>
                </div>
              </div>

              {/* Info */}
              <div className="px-5 py-4">
                <h3 className="text-white font-semibold text-xl mb-3">{item.title}</h3>
                <div className="flex flex-wrap gap-2">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs text-white/60 border border-white/15 rounded-full px-3 py-1 transition-colors duration-300 group-hover:border-[#F5A623]/30 group-hover:text-white/80"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
