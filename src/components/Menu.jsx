import { useState } from 'react'
import { useInView } from '../hooks/useInView'

const categories = ['All', 'Breakfast', 'Coffee', 'Bowls & Bakes', 'Lunch']

const items = [
  {
    name: 'Naked Benny',
    description: 'Two poached eggs, avocado & wilted spinach on sourdough, crowned with house hollandaise.',
    price: 'R 145',
    category: 'Breakfast',
    tag: 'Signature',
    image: '/images/naked_00.jpg',
  },
  {
    name: 'Breakfast Bagel',
    description: 'Toasted sesame bagel, free-range egg, streaky bacon, house-pickled jalapeños, aioli.',
    price: 'R 115',
    category: 'Breakfast',
    tag: 'Popular',
    image: '/images/naked_07.jpg',
  },
  {
    name: 'BLT Bagel',
    description: 'Crispy streaky bacon, heirloom tomato, butter lettuce, on a toasted everything bagel.',
    price: 'R 105',
    category: 'Breakfast',
    image: '/images/naked_07.jpg',
  },
  {
    name: 'Dirty Eggs',
    description: 'Scrambled free-range eggs with nduja, roasted peppers, basil oil on sourdough toast.',
    price: 'R 135',
    category: 'Breakfast',
    image: '/images/naked_00.jpg',
  },
  {
    name: 'Steak Open Sandwich',
    description: 'Sliced rump steak, pea & herb purée, crispy chips, fresh micro greens.',
    price: 'R 185',
    category: 'Lunch',
    tag: 'Popular',
    image: '/images/naked_02.jpg',
  },
  {
    name: 'Chicken Schnitzel',
    description: 'Golden chicken schnitzel, cheesy sauce, charred broccoli, pink-pickled onion.',
    price: 'R 175',
    category: 'Lunch',
    image: '/images/naked_08.jpg',
  },
  {
    name: 'Flat White',
    description: 'A velvety double ristretto pulled through textbook micro-foam. The daily workhorse.',
    price: 'R 48',
    category: 'Coffee',
    tag: 'Popular',
    image: '/images/naked_04.jpg',
  },
  {
    name: 'Espresso',
    description: 'Single origin, seasonally rotated. Bright, complex, always precise.',
    price: 'R 28',
    category: 'Coffee',
    image: '/images/naked_09.jpg',
  },
  {
    name: 'Iced Coffee',
    description: 'Cold-brewed overnight, served long over ice with a dash of oat milk.',
    price: 'R 52',
    category: 'Coffee',
    tag: 'Seasonal',
    image: '/images/naked_05.jpg',
  },
  {
    name: 'Açaí Bowl',
    description: 'Blended açaí & banana, house granola, fresh seasonal fruit, coconut flakes, honey.',
    price: 'R 125',
    category: 'Bowls & Bakes',
    tag: 'Vegan',
    image: '/images/naked_11.jpg',
  },
  {
    name: 'Chocolate Cake',
    description: 'Single-origin dark chocolate ganache cake, salted caramel, cream.',
    price: 'R 75',
    category: 'Bowls & Bakes',
    image: '/images/naked_09.jpg',
  },
]

const tagColors = {
  Signature: 'bg-espresso-800 text-cream-100',
  Popular: 'bg-cream-400 text-espresso-900',
  Vegetarian: 'bg-sage-200 text-sage-500',
  Vegan: 'bg-sage-300 text-sage-500',
  Seasonal: 'bg-sky-100 text-sky-600',
}

export default function Menu() {
  const [active, setActive] = useState('All')
  const [ref, inView] = useInView()

  const filtered = active === 'All' ? items : items.filter((i) => i.category === active)

  return (
    <section id="menu" className="py-28 lg:py-36 bg-espresso-900" ref={ref}>
      <div className="max-w-7xl mx-auto px-6 lg:px-12">

        {/* Header */}
        <div
          className={`mb-14 transition-all duration-700 ${
            inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <p className="section-label text-cream-400/60 mb-4">Our Menu</p>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <h2 className="font-serif text-4xl lg:text-5xl font-semibold text-cream-100 max-w-md leading-tight">
              Plates that tell a story.
            </h2>
            <p className="font-sans text-sm text-cream-400/60 max-w-xs leading-relaxed">
              Menu changes daily with seasonal ingredients. Prices in ZAR.
            </p>
          </div>
        </div>

        {/* Category filter */}
        <div
          className={`flex gap-2 flex-wrap mb-12 transition-all duration-700 delay-100 ${
            inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={`px-5 py-2 rounded-full font-sans text-xs font-medium tracking-wide transition-all duration-300 ${
                active === cat
                  ? 'bg-cream-400 text-espresso-900'
                  : 'border border-cream-700/30 text-cream-400/60 hover:border-cream-400/50 hover:text-cream-300'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((item, i) => (
            <div
              key={item.name}
              style={{ transitionDelay: `${i * 60}ms` }}
              className={`group relative bg-espresso-800/60 border border-espresso-700/40 rounded-2xl overflow-hidden cursor-default card-hover transition-all duration-700 ${
                inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
            >
              {/* Photo thumbnail */}
              <div className="relative h-44 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-espresso-900/70 via-transparent to-transparent" />
                {item.tag && (
                  <span className={`absolute top-3 right-3 text-[10px] font-mono px-2.5 py-1 rounded-full tracking-wider uppercase ${tagColors[item.tag] || 'bg-cream-200 text-espresso-700'}`}>
                    {item.tag}
                  </span>
                )}
              </div>

              {/* Text */}
              <div className="p-5">
                <h3 className="font-serif text-lg font-medium text-cream-100 leading-snug mb-2 group-hover:text-cream-300 transition-colors">
                  {item.name}
                </h3>
                <p className="font-sans text-sm text-cream-400/60 leading-relaxed mb-5 min-h-[3rem]">
                  {item.description}
                </p>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-base font-medium text-cream-300">
                    {item.price}
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-espresso-500">
                    {item.category}
                  </span>
                </div>
              </div>

              <div className="absolute inset-0 rounded-2xl ring-1 ring-transparent group-hover:ring-cream-400/10 transition-all duration-300 pointer-events-none" />
            </div>
          ))}
        </div>

        {/* Note */}
        <p className="mt-10 font-mono text-xs text-cream-400/40 text-center tracking-wider">
          Full menu available in-store · Items subject to availability
        </p>
      </div>
    </section>
  )
}
