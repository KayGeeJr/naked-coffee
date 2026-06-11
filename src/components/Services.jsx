import { ShoppingBag, Truck, MapPin, Share2, Phone, Bookmark } from 'lucide-react'
import { useInView } from '../hooks/useInView'

const services = [
  {
    icon: ShoppingBag,
    title: 'Order Collection',
    description: 'Order ahead and skip the wait. Your food and coffee will be ready when you arrive at Shop U38, Morningside.',
    cta: 'Order for Collection',
    type: 'collection',
    accent: 'bg-brass-400/10 text-brass-500',
  },
  {
    icon: Truck,
    title: 'Order Delivery',
    description: 'Prefer to stay in? We deliver across Sandton and surrounding areas. Quality maintained, every time.',
    cta: 'Order Delivery',
    type: 'delivery',
    accent: 'bg-emerald-100 text-emerald-600',
  },
  {
    icon: MapPin,
    title: 'Directions',
    description: 'Find us inside Morningside Shopping Centre, corner Outspan & Rivonia Roads, Morningside, Sandton.',
    cta: 'Get Directions',
    type: 'directions',
    accent: 'bg-emerald-200/50 text-emerald-700',
    href: 'https://maps.google.com/?q=Naked+Kitchen+Coffee+Bar+Morningside+Sandton',
  },
  {
    icon: Phone,
    title: 'Call Us',
    description: "Have a question or want to make a reservation? We'd love to hear from you.",
    cta: '011 883 0291',
    type: 'call',
    accent: 'bg-charcoal-800/5 text-charcoal-800',
    href: 'tel:+27118830291',
  },
  {
    icon: Share2,
    title: 'Share Naked',
    description: 'Enjoyed your visit? Share Naked Kitchen with a friend — good coffee deserves good company.',
    cta: 'Share',
    type: 'share',
    accent: 'bg-brass-200/30 text-brass-600',
  },
  {
    icon: Bookmark,
    title: 'Save for Later',
    description: 'Add us to your favourites so you never have to wonder where to go for the perfect flat white.',
    cta: 'Save',
    type: 'save',
    accent: 'bg-emerald-50 text-emerald-600',
  },
]

export default function Services({ onOrder }) {
  const [ref, inView] = useInView()

  const handleClick = (service) => {
    if (service.href) {
      window.open(service.href, '_blank', 'noopener')
      return
    }
    if (service.type === 'share') {
      if (navigator.share) {
        navigator.share({ title: 'Naked Kitchen & Coffee Bar', url: window.location.href })
      }
      return
    }
    if (service.type === 'save') {
      alert('Saved! (Add to home screen or bookmark this page)')
      return
    }
    if (service.type === 'collection' || service.type === 'delivery') {
      onOrder(service.type)
    }
  }

  return (
    <section id="services" className="py-28 lg:py-36 bg-stone-50" ref={ref}>
      <div className="max-w-7xl mx-auto px-6 lg:px-12">

        <div
          className={`mb-14 transition-all duration-700 ${
            inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <p className="section-label mb-4">How to Naked</p>
          <h2 className="font-serif text-4xl lg:text-5xl font-semibold text-emerald-900 max-w-lg leading-tight">
            Coffee on your terms.
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((s, i) => {
            const Icon = s.icon
            return (
              <div
                key={s.title}
                style={{ transitionDelay: `${i * 80}ms` }}
                className={`group flex flex-col justify-between bg-white border border-stone-200 rounded-2xl p-7 card-hover cursor-pointer transition-all duration-700 hover:border-emerald-200 ${
                  inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
                onClick={() => handleClick(s)}
              >
                <div>
                  <div className={`w-11 h-11 rounded-xl flex items-center justify-center mb-5 ${s.accent}`}>
                    <Icon size={20} />
                  </div>
                  <h3 className="font-serif text-xl font-medium text-emerald-800 mb-2">
                    {s.title}
                  </h3>
                  <p className="font-sans text-sm text-emerald-600 leading-relaxed">
                    {s.description}
                  </p>
                </div>
                <div className="mt-6 flex items-center gap-2 font-sans text-sm font-medium text-emerald-700 group-hover:text-brass-600 transition-colors">
                  <span>{s.cta}</span>
                  <span className="translate-x-0 group-hover:translate-x-1 transition-transform duration-300">→</span>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
