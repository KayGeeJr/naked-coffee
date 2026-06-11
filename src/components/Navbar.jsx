import { useState, useEffect } from 'react'
import { Menu, X } from 'lucide-react'

const links = [
  { label: 'Menu', href: '#menu' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Visit Us', href: '#location' },
]

export default function Navbar({ onOrder }) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', handler, { passive: true })
    return () => window.removeEventListener('scroll', handler)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-stone-50/95 backdrop-blur-md shadow-sm border-b border-stone-200/60'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <a href="#" className="flex items-center gap-3 group">
            <div className="w-9 h-9 rounded-full bg-emerald-800 flex items-center justify-center group-hover:bg-emerald-700 transition-colors duration-300 border border-brass-400/30">
              <span className="font-display text-brass-400 text-sm tracking-wider leading-none pt-0.5">N</span>
            </div>
            <div className="leading-none">
              <span className={`font-display text-xl tracking-[0.08em] block ${
                scrolled ? 'text-emerald-900' : 'brass-text'
              }`}>
                NAKED
              </span>
              <span className={`font-mono text-[9px] tracking-[0.2em] uppercase ${
                scrolled ? 'text-emerald-500' : 'text-stone-300/70'
              }`}>
                Kitchen & Coffee
              </span>
            </div>
          </a>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-8">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className={`nav-link py-1 ${scrolled ? 'nav-link-dark' : 'nav-link-light'}`}
              >
                {l.label}
              </a>
            ))}
          </nav>

          {/* CTA + mobile toggle */}
          <div className="flex items-center gap-4">
            <button
              onClick={() => onOrder('collection')}
              className="hidden md:inline-flex btn-primary py-2.5 px-6 text-xs"
            >
              Order Now
            </button>
            <button
              className={`md:hidden w-9 h-9 flex items-center justify-center ${
                scrolled ? 'text-emerald-800' : 'text-stone-100'
              }`}
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile drawer */}
      <div
        className={`md:hidden transition-all duration-400 overflow-hidden ${
          mobileOpen ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0'
        } bg-stone-50/98 backdrop-blur-md border-b border-stone-200`}
      >
        <nav className="flex flex-col px-6 pt-4 pb-8 gap-6">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setMobileOpen(false)}
              className="font-sans text-base font-medium text-emerald-800 hover:text-emerald-600 transition-colors"
            >
              {l.label}
            </a>
          ))}
          <button
            onClick={() => { setMobileOpen(false); onOrder('collection') }}
            className="btn-primary self-start"
          >
            Order Now
          </button>
        </nav>
      </div>
    </header>
  )
}
