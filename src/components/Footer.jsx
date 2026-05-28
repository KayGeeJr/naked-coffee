import { Coffee, Instagram, Facebook } from 'lucide-react'

const footerLinks = {
  'Quick Links': [
    { label: 'Menu', href: '#menu' },
    { label: 'About', href: '#about' },
    { label: 'Services', href: '#services' },
    { label: 'Reviews', href: '#reviews' },
  ],
  'Visit': [
    { label: 'Find Us', href: '#location' },
    { label: 'Hours', href: '#location' },
    { label: 'Directions', href: 'https://maps.google.com/?q=Naked+Kitchen+Coffee+Bar+Morningside+Sandton' },
    { label: 'Call Us', href: 'tel:+27118830291' },
  ],
}

export default function Footer({ onOrder }) {
  return (
    <footer className="bg-espresso-900 border-t border-espresso-800">
      {/* CTA strip */}
      <div className="border-b border-espresso-800">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 py-16 flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <p className="section-label text-cream-400/50 mb-3">Ready to order?</p>
            <h3 className="font-serif text-3xl lg:text-4xl text-cream-100 font-semibold">
              Your next favourite meal<br className="hidden lg:block" /> is one tap away.
            </h3>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 shrink-0">
            <button
              onClick={() => onOrder('collection')}
              className="inline-flex items-center justify-center gap-2 bg-cream-400 text-espresso-900 px-8 py-4 rounded-full font-sans font-semibold text-sm tracking-wide hover:bg-cream-300 transition-all duration-300"
            >
              Order Collection
            </button>
            <button
              onClick={() => onOrder('delivery')}
              className="inline-flex items-center justify-center gap-2 border border-cream-700/40 text-cream-300 px-8 py-4 rounded-full font-sans font-medium text-sm tracking-wide hover:bg-cream-100/8 transition-all duration-300"
            >
              Order Delivery
            </button>
          </div>
        </div>
      </div>

      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-14">
        <div className="grid md:grid-cols-4 gap-10">

          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-9 h-9 rounded-full bg-espresso-700 flex items-center justify-center">
                <Coffee size={16} className="text-cream-300" />
              </div>
              <div>
                <span className="font-serif text-lg text-cream-100 font-semibold block leading-none">Naked</span>
                <span className="font-mono text-[9px] tracking-[0.2em] uppercase text-cream-400/50">Kitchen & Coffee Bar</span>
              </div>
            </div>
            <p className="font-sans text-sm text-cream-400/50 leading-relaxed max-w-xs mb-6">
              Shop U38, Morningside Shopping Centre<br />
              Rivonia Rd, Morningside, Sandton, 2156
            </p>
            <div className="flex gap-3">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full border border-espresso-700 flex items-center justify-center text-cream-400/50 hover:text-cream-300 hover:border-cream-700 transition-all duration-300"
              >
                <Instagram size={15} />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full border border-espresso-700 flex items-center justify-center text-cream-400/50 hover:text-cream-300 hover:border-cream-700 transition-all duration-300"
              >
                <Facebook size={15} />
              </a>
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([heading, links]) => (
            <div key={heading}>
              <p className="font-mono text-xs text-cream-400/40 uppercase tracking-[0.2em] mb-5">{heading}</p>
              <ul className="space-y-3">
                {links.map((l) => (
                  <li key={l.label}>
                    <a
                      href={l.href}
                      target={l.href.startsWith('http') ? '_blank' : undefined}
                      rel={l.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                      className="font-sans text-sm text-cream-400/55 hover:text-cream-200 transition-colors duration-200"
                    >
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-espresso-800 px-6 lg:px-12 py-6">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="font-mono text-[11px] text-cream-400/30 tracking-wider">
            © {new Date().getFullYear()} Naked Kitchen & Coffee Bar. All rights reserved.
          </p>
          <p className="font-mono text-[11px] text-cream-400/20 tracking-wider">
            Morningside · Sandton · Johannesburg
          </p>
        </div>
      </div>
    </footer>
  )
}
