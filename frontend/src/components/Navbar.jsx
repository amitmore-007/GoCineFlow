import { useState } from 'react'

// Replace with your Cloudinary logo URL
const LOGO_URL = ''

const navLinks = [
  { label: 'Home',         href: '#home' },
  { label: 'About',        href: '#about' },
  { label: 'Services',     href: '#services' },
  { label: 'Work',         href: '#work' },
  { label: 'Process',      href: '#process' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'Contact',      href: '#contact' },
]

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <nav className="anim-nav fixed top-0 left-0 right-0 z-50 bg-black">
      <div className="w-full px-5 sm:px-8 lg:px-20 py-5 lg:py-6 flex items-center justify-between">

        {/* Logo — sits at the left edge */}
        <a href="#home" className="flex items-center gap-3 shrink-0">
          {LOGO_URL ? (
            <img src={LOGO_URL} alt="GoCineflow" className="h-11 w-11 rounded-full object-cover" />
          ) : (
            <div className="h-11 w-11 rounded-full bg-linear-to-br from-yellow-400 to-orange-500 flex items-center justify-center border-2 border-orange-400/60">
              <svg className="w-5 h-5 text-black" fill="currentColor" viewBox="0 0 24 24">
                <path d="M18 3v2h-2V3H8v2H6V3H4v18h2v-2h2v2h8v-2h2v2h2V3h-2zM8 17H6v-2h2v2zm0-4H6v-2h2v2zm0-4H6V7h2v2zm10 8h-2v-2h2v2zm0-4h-2v-2h2v2zm0-4h-2V7h2v2z"/>
              </svg>
            </div>
          )}
          {/* GO white · CINE orange · FLOW white */}
          <span className="text-xl font-semibold tracking-wide leading-none">
            <span className="text-white">GO</span>
            <span className="text-[#F5A623]">CINE</span>
            <span className="text-white">FLOW</span>
          </span>
        </a>

        {/* Desktop nav links — centered, spacious gaps */}
        <ul className="hidden md:flex items-center gap-10">
          {navLinks.map(({ label, href }) => (
            <li key={label}>
              <a
                href={href}
                className="relative text-[15px] font-normal tracking-wide pb-0.5 text-white/80 transition-colors duration-200 group hover:text-[#F5A623]"
              >
                {label}
                {/* golden underline slides in on hover only */}
                <span className="absolute left-0 -bottom-0.5 h-px bg-[#F5A623] w-0 group-hover:w-full transition-all duration-200" />
              </a>
            </li>
          ))}
        </ul>

        {/* Book a Call — golden gradient */}
        <a
          href="#contact"
          className="hidden md:inline-flex items-center text-black font-medium text-[15px] tracking-wide px-7 py-2.5 rounded-full whitespace-nowrap transition-all duration-300 hover:scale-105 hover:shadow-[0_0_24px_rgba(245,166,35,0.7),0_0_48px_rgba(245,166,35,0.35)]"
          style={{ background: 'linear-gradient(135deg, #F5C623 0%, #F5A623 50%, #E8841A 100%)' }}
        >
          Book a Call
        </a>

        {/* Mobile hamburger */}
        <button
          className="md:hidden text-white p-1"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {menuOpen
              ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            }
          </svg>
        </button>
      </div>

      {/* Mobile dropdown */}
      {menuOpen && (
        <div className="md:hidden bg-black border-t border-white/10 px-8 py-5 flex flex-col gap-5">
          {navLinks.map(({ label, href }) => (
            <a
              key={label}
              href={href}
              onClick={() => setMenuOpen(false)}
              className="text-white/80 text-base font-medium hover:text-[#F5A623] transition-colors"
            >
              {label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setMenuOpen(false)}
            className="inline-flex items-center justify-center text-black font-semibold text-base px-6 py-3 rounded-full"
            style={{ background: 'linear-gradient(135deg, #F5C623 0%, #F5A623 50%, #E8841A 100%)' }}
          >
            Book a Call
          </a>
        </div>
      )}
    </nav>
  )
}
