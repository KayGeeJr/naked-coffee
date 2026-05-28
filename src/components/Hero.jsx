import { ChevronDown, Star } from 'lucide-react'

export default function Hero({ onOrder }) {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden"
    >
      {/* ── Left panel: dark espresso with text ── */}
      <div className="relative z-10 w-full lg:w-1/2 min-h-screen flex flex-col justify-center px-8 md:px-14 lg:px-20 pt-28 pb-20 bg-espresso-900">
        {/* Subtle dot texture */}
        <div
          className="absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage: 'radial-gradient(circle, #e8c88a 1px, transparent 1px)',
            backgroundSize: '28px 28px',
          }}
        />

        <div className="relative">
          {/* Rating badge */}
          <div className="inline-flex items-center gap-2 bg-cream-400/10 border border-cream-400/15 rounded-full px-4 py-2 mb-10">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={11} className="text-cream-400 fill-cream-400" />
              ))}
            </div>
            <span className="font-mono text-[11px] text-cream-300/80 tracking-wider">
              4.4 · 467 Google Reviews
            </span>
          </div>

          <h1 className="font-serif text-5xl md:text-6xl xl:text-7xl font-semibold text-cream-100 leading-[0.92] mb-7">
            Good coffee.
            <br />
            <em className="italic text-cream-400">Real food.</em>
          </h1>

          <p className="font-sans text-base text-cream-300/65 max-w-sm mb-12 leading-relaxed font-light">
            Morningside's favourite kitchen & coffee bar — crafting honest,
            wholesome food in a space that hums with energy.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 mb-16">
            <button
              onClick={() => onOrder('collection')}
              className="inline-flex items-center justify-center gap-2 bg-cream-400 text-espresso-900 px-8 py-4 rounded-full font-sans font-semibold text-sm tracking-wide hover:bg-cream-300 transition-all duration-300 shadow-lg shadow-cream-400/20"
            >
              Order Collection
            </button>
            <button
              onClick={() => onOrder('delivery')}
              className="inline-flex items-center justify-center gap-2 border border-cream-100/20 text-cream-200 px-8 py-4 rounded-full font-sans font-medium text-sm tracking-wide hover:bg-cream-100/8 transition-all duration-300"
            >
              Order Delivery
            </button>
          </div>

          <div className="flex items-center gap-5 flex-wrap">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
              <span className="font-mono text-[10px] text-cream-400/60 tracking-widest uppercase">Opens 7 am</span>
            </div>
            <span className="text-cream-700">·</span>
            <span className="font-mono text-[10px] text-cream-400/60 tracking-widest uppercase">Outdoor Seating</span>
            <span className="text-cream-700">·</span>
            <span className="font-mono text-[10px] text-cream-400/60 tracking-widest uppercase">Vegan Options</span>
          </div>
        </div>

        <a
          href="#about"
          className="absolute bottom-10 left-8 md:left-14 lg:left-20 flex flex-col items-start gap-2 scroll-indicator"
        >
          <span className="font-mono text-[10px] text-cream-400/40 tracking-[0.25em] uppercase">Scroll</span>
          <ChevronDown size={14} className="text-cream-400/40" />
        </a>
      </div>

      {/* ── Right panel: real photography ── */}
      <div className="hidden lg:block absolute right-0 top-0 w-1/2 h-full">
        {/* Main hero photo — chef holding plate */}
        <div className="absolute inset-0">
          <img
            src="/images/naked_10.jpg"
            alt="Naked Kitchen chef presenting a plate"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-l from-transparent via-transparent to-espresso-900/60" />
          <div className="absolute inset-0 bg-gradient-to-t from-espresso-900/30 via-transparent to-transparent" />
        </div>

        {/* Floating coffee card — bottom left of photo panel */}
        <div className="absolute bottom-12 left-8 w-40 h-48 rounded-2xl overflow-hidden shadow-2xl ring-2 ring-white/10 rotate-2 hover:rotate-0 transition-transform duration-500">
          <img
            src="/images/naked_09.jpg"
            alt="Naked signature coffee"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Floating outdoor card — top right */}
        <div className="absolute top-28 right-8 w-36 h-44 rounded-2xl overflow-hidden shadow-2xl ring-2 ring-white/10 -rotate-3 hover:rotate-0 transition-transform duration-500">
          <img
            src="/images/naked_21.jpg"
            alt="Naked outdoor terrace"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Brand tag */}
        <div className="absolute bottom-12 right-8 bg-espresso-900/70 backdrop-blur-sm border border-cream-100/10 rounded-xl px-4 py-3">
          <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-cream-400/60 block">
            Morningside
          </span>
          <span className="font-serif text-sm text-cream-200 font-medium">Sandton, Joburg</span>
        </div>
      </div>

      {/* Mobile: show hero image below fold hint */}
      <div className="lg:hidden absolute inset-0 -z-10">
        <img
          src="/images/naked_17.jpg"
          alt="Naked Kitchen"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-espresso-900/85" />
      </div>
    </section>
  )
}
