import { ChevronDown, Star } from 'lucide-react'

export default function Hero({ onOrder }) {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden"
    >
      {/* ── Left panel: emerald tile wall with brass typography ── */}
      <div className="relative z-10 w-full lg:w-1/2 min-h-screen flex flex-col justify-center px-8 md:px-14 lg:px-20 pt-28 pb-20 bg-emerald-800 tile-texture">
        <div className="relative">
          {/* Rating badge */}
          <div className="inline-flex items-center gap-2 bg-brass-400/10 border border-brass-400/20 rounded-full px-4 py-2 mb-10">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={11} className="text-brass-400 fill-brass-400" />
              ))}
            </div>
            <span className="font-mono text-[11px] text-stone-200/80 tracking-wider">
              4.4 · 467 Google Reviews
            </span>
          </div>

          <p className="font-display text-6xl md:text-7xl xl:text-8xl tracking-[0.12em] brass-text mb-4 leading-none">
            NAKED
          </p>

          <h1 className="font-serif text-4xl md:text-5xl xl:text-6xl font-semibold text-stone-50 leading-[0.95] mb-7">
            Good coffee.
            <br />
            <em className="italic text-brass-300">Real food.</em>
          </h1>

          <p className="font-sans text-base text-stone-200/70 max-w-sm mb-12 leading-relaxed font-light">
            Morningside's favourite kitchen & coffee bar — crafting honest,
            wholesome food in a space that hums with energy.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 mb-16">
            <button
              onClick={() => onOrder('collection')}
              className="inline-flex items-center justify-center gap-2 bg-brass-500 text-emerald-900 px-8 py-4 rounded-full font-sans font-semibold text-sm tracking-wide hover:bg-brass-400 transition-all duration-300 shadow-lg shadow-brass-500/25"
            >
              Order Collection
            </button>
            <button
              onClick={() => onOrder('delivery')}
              className="inline-flex items-center justify-center gap-2 border border-stone-100/20 text-stone-200 px-8 py-4 rounded-full font-sans font-medium text-sm tracking-wide hover:bg-stone-100/8 transition-all duration-300"
            >
              Order Delivery
            </button>
          </div>

          <div className="flex items-center gap-5 flex-wrap">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-brass-400 animate-pulse" />
              <span className="font-mono text-[10px] text-brass-300/70 tracking-widest uppercase">Opens 7 am</span>
            </div>
            <span className="text-emerald-600">·</span>
            <span className="font-mono text-[10px] text-brass-300/70 tracking-widest uppercase">Outdoor Seating</span>
            <span className="text-emerald-600">·</span>
            <span className="font-mono text-[10px] text-brass-300/70 tracking-widest uppercase">Vegan Options</span>
          </div>
        </div>

        <a
          href="#about"
          className="absolute bottom-10 left-8 md:left-14 lg:left-20 flex flex-col items-start gap-2 scroll-indicator"
        >
          <span className="font-mono text-[10px] text-brass-400/50 tracking-[0.25em] uppercase">Scroll</span>
          <ChevronDown size={14} className="text-brass-400/50" />
        </a>
      </div>

      {/* ── Right panel: signature green tile wall ── */}
      <div className="hidden lg:block absolute right-0 top-0 w-1/2 h-full">
        <div className="absolute inset-0">
          <img
            src="/images/naked_17.jpg"
            alt="NAKED — green tile wall with brass signage"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-l from-transparent via-transparent to-emerald-800/70" />
          <div className="absolute inset-0 bg-gradient-to-t from-emerald-900/40 via-transparent to-transparent" />
        </div>

        {/* Floating coffee card */}
        <div className="absolute bottom-12 left-8 w-40 h-48 rounded-2xl overflow-hidden shadow-2xl ring-2 ring-brass-400/20 rotate-2 hover:rotate-0 transition-transform duration-500">
          <img
            src="/images/naked_09.jpg"
            alt="Naked signature coffee"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Floating food card */}
        <div className="absolute top-28 right-8 w-36 h-44 rounded-2xl overflow-hidden shadow-2xl ring-2 ring-brass-400/20 -rotate-3 hover:rotate-0 transition-transform duration-500">
          <img
            src="/images/naked_10.jpg"
            alt="Chef presenting a breakfast plate"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Brand tag */}
        <div className="absolute bottom-12 right-8 bg-emerald-900/75 backdrop-blur-sm border border-brass-400/20 rounded-xl px-4 py-3">
          <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-brass-400/70 block">
            Morningside
          </span>
          <span className="font-serif text-sm text-stone-100 font-medium">Sandton, Joburg</span>
        </div>
      </div>

      {/* Mobile: green tile wall background */}
      <div className="lg:hidden absolute inset-0 -z-10">
        <img
          src="/images/naked_17.jpg"
          alt="NAKED — green tile wall"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-emerald-900/82" />
      </div>
    </section>
  )
}
