import { Star, Quote } from 'lucide-react'
import { useInView } from '../hooks/useInView'

const reviews = [
  {
    name: 'Sandy',
    badge: 'Local Guide',
    date: '2 months ago',
    rating: 5,
    text: "Naked Kitchen and Coffee Bar is located inside Morningside Shopping Centre. This modern coffee shop exudes a vibrant, energetic atmosphere. The venue was very bustling — the team delivered top-notch service and the coffee was exceptional.",
    type: 'Breakfast',
    price: 'R 100–200',
  },
  {
    name: 'Fiona',
    badge: 'Local Guide',
    date: '2 years ago',
    rating: 5,
    text: "Nestled at one end of the restaurant strip is this stunning coffee shop. We were there for breakfast and absolutely loved it. The bagel was the best I've had in Jozi! Will be making it a regular stop.",
    type: 'Breakfast',
    price: 'R 150–200',
  },
  {
    name: 'Gess Rolo',
    badge: 'Local Guide',
    date: '1 year ago',
    rating: 4,
    text: "A very cute coffee shop. Our waiter was very friendly and gave us excellent service. The coffee is decent and standard prices for Joburg. I really like the decor — great ambiance throughout.",
    type: 'Brunch',
    price: 'R 200–250',
  },
  {
    name: 'Thomas Dafinger',
    badge: 'Local Guide',
    date: '2 years ago',
    rating: 5,
    text: "The food I had in here was good. I ordered the Naked Benny — two poached eggs, avocado and spinach on sourdough topped with a beautiful sauce. I liked the taste and especially the almost perfect poaching of the eggs.",
    type: 'Dine in',
    price: 'R 150–200',
  },
  {
    name: 'Louise C',
    badge: 'Local Guide',
    date: '5 years ago',
    rating: 4,
    text: "Restaurant decor is very pretty. The coffee and drinks selection was great. Very unique menu of food. Our waiter Thabo was excellent — attentive and warm throughout the whole experience.",
    type: 'Dine in',
    price: 'R 100–200',
  },
  {
    name: 'Katlego Mojapelo',
    badge: 'Local Guide',
    date: '7 years ago',
    rating: 5,
    text: "The menu on its own just got my mouth salivating — done daily with more vegetarian options. You can see when the person in the kitchen is the real deal and loves their food combinations.",
    type: 'Dine in',
    price: 'R 100–200',
  },
]

function Stars({ count }) {
  return (
    <div className="flex gap-0.5">
      {[...Array(5)].map((_, i) => (
        <Star
          key={i}
          size={13}
          className={i < count ? 'text-brass-400 fill-brass-400' : 'text-emerald-700 fill-emerald-700'}
        />
      ))}
    </div>
  )
}

export default function Reviews() {
  const [ref, inView] = useInView()

  return (
    <section id="reviews" className="py-28 lg:py-36 bg-emerald-900 tile-texture overflow-hidden" ref={ref}>
      <div className="max-w-7xl mx-auto px-6 lg:px-12">

        <div
          className={`mb-14 transition-all duration-700 ${
            inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 mb-0">
            <div>
              <p className="section-label text-brass-400/50 mb-4">What People Say</p>
              <h2 className="font-serif text-4xl lg:text-5xl font-semibold text-stone-50 leading-tight">
                Loved by Joburg.
              </h2>
              <div className="flex items-center gap-3 mt-4">
                <span className="font-serif text-4xl text-brass-300 font-semibold">4.4</span>
                <div>
                  <Stars count={4} />
                  <span className="font-mono text-[10px] text-brass-400/50 tracking-wider">467 Google reviews</span>
                </div>
              </div>
            </div>

            <div className="relative w-52 h-52 rounded-2xl overflow-hidden shrink-0 self-center lg:self-auto shadow-2xl ring-2 ring-brass-400/20 rotate-1 hover:rotate-0 transition-transform duration-500">
              <img
                src="/images/naked_18.jpg"
                alt="You're My Favourite Addiction — Naked neon sign"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {reviews.map((r, i) => (
            <div
              key={r.name}
              style={{ transitionDelay: `${i * 70}ms` }}
              className={`group relative bg-emerald-800/50 border border-emerald-700/40 rounded-2xl p-6 card-hover transition-all duration-700 ${
                inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
            >
              <Quote size={24} className="text-brass-400/15 mb-4 -ml-1" />

              <div className="mb-3">
                <Stars count={r.rating} />
              </div>

              <p className="font-sans text-sm text-stone-200/70 leading-relaxed mb-6 min-h-[5rem]">
                "{r.text}"
              </p>

              <div className="flex items-end justify-between pt-4 border-t border-emerald-700/40">
                <div>
                  <div className="font-sans text-sm font-medium text-stone-100">{r.name}</div>
                  <div className="font-mono text-[10px] text-brass-400/40 tracking-wider mt-0.5">{r.badge} · {r.date}</div>
                </div>
                <div className="text-right">
                  <div className="font-mono text-[10px] text-brass-400/40 tracking-wider">{r.type}</div>
                  <div className="font-mono text-[10px] text-brass-400/40 tracking-wider">{r.price}</div>
                </div>
              </div>

              <div className="absolute inset-0 rounded-2xl ring-1 ring-transparent group-hover:ring-brass-400/10 transition-all duration-300 pointer-events-none" />
            </div>
          ))}
        </div>

        <div className="mt-10 text-center">
          <a
            href="https://g.page/r/naked-kitchen-coffee-morningside/review"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 border border-brass-400/40 text-brass-300 px-8 py-4 font-sans font-medium text-sm tracking-wide hover:bg-brass-400/10 hover:border-brass-300 transition-all duration-300 rounded-full"
          >
            Read More on Google
          </a>
        </div>
      </div>
    </section>
  )
}
