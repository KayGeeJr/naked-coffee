import { useInView } from '../hooks/useInView'

const stats = [
  { value: '7+', label: 'Years of craft' },
  { value: '467', label: 'Happy reviews' },
  { value: '4.4★', label: 'Google rating' },
  { value: '100%', label: 'Made with love' },
]

export default function About() {
  const [ref, inView] = useInView()

  return (
    <section id="about" className="py-28 lg:py-36 bg-cream-50" ref={ref}>
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">

          {/* Left — image collage */}
          <div
            className={`relative transition-all duration-700 ${
              inView ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'
            }`}
          >
            {/* Main interior photo */}
            <div className="relative rounded-2xl overflow-hidden aspect-[4/5] shadow-2xl">
              <img
                src="/images/naked_06.jpg"
                alt="Naked Kitchen interior — dining space and coffee bar"
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-espresso-900/70 to-transparent" />
              <div className="absolute bottom-6 left-6">
                <span className="font-mono text-xs text-cream-200/70 tracking-widest uppercase">Morningside, Sandton</span>
              </div>
            </div>

            {/* Floating bar counter card */}
            <div className="absolute -bottom-6 -right-6 w-36 h-36 rounded-2xl overflow-hidden shadow-2xl ring-2 ring-white/10 rotate-2">
              <img
                src="/images/naked_12.jpg"
                alt="Naked coffee bar"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Accent dot grid */}
            <div
              className="absolute -top-8 -left-8 w-32 h-32 opacity-30"
              style={{
                backgroundImage: 'radial-gradient(circle, #9a7045 1.5px, transparent 1.5px)',
                backgroundSize: '12px 12px',
              }}
            />
          </div>

          {/* Right — copy */}
          <div
            className={`transition-all duration-700 delay-200 ${
              inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            <p className="section-label mb-5">Our Story</p>
            <h2 className="font-serif text-4xl lg:text-5xl font-semibold text-espresso-900 leading-tight mb-7 text-balance">
              More than coffee —<br />
              <em className="italic text-espresso-600">a way of life.</em>
            </h2>
            <div className="space-y-5 font-sans text-base text-espresso-600 leading-relaxed">
              <p>
                Tucked inside Morningside Shopping Centre at the corner of
                Outspan and Rivonia Roads, Naked Kitchen & Coffee Bar is
                Sandton's answer to honest food and exceptional coffee.
              </p>
              <p>
                We believe the best ingredients speak for themselves — which is
                why our menu changes daily, leaning into the freshest produce,
                thoughtful vegetarian creations, and coffee sourced from
                discerning roasters.
              </p>
              <p>
                From our legendary Naked Benny and breakfast bagels to velvety
                flat whites — every plate and cup is a declaration of craft.
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-6 mt-10 pt-10 border-t border-cream-200">
              {stats.map((s) => (
                <div key={s.label}>
                  <div className="font-serif text-3xl font-semibold text-espresso-800">{s.value}</div>
                  <div className="font-mono text-xs text-espresso-400 uppercase tracking-wider mt-1">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
