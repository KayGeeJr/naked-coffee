import { MapPin, Clock, Phone, Mail, ExternalLink } from 'lucide-react'
import { useInView } from '../hooks/useInView'

const hours = [
  { day: 'Monday', time: '7:00 am – 4:00 pm' },
  { day: 'Tuesday', time: '7:00 am – 4:00 pm' },
  { day: 'Wednesday', time: '7:00 am – 4:00 pm' },
  { day: 'Thursday', time: '7:00 am – 4:00 pm' },
  { day: 'Friday', time: '7:00 am – 4:00 pm' },
  { day: 'Saturday', time: '7:00 am – 3:00 pm' },
  { day: 'Sunday', time: '8:00 am – 2:00 pm' },
]

const today = new Date().getDay()
const dayIndex = today === 0 ? 6 : today - 1

export default function Location() {
  const [ref, inView] = useInView()

  return (
    <section id="location" className="py-28 lg:py-36 bg-cream-50" ref={ref}>
      <div className="max-w-7xl mx-auto px-6 lg:px-12">

        <div
          className={`mb-14 transition-all duration-700 ${
            inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <p className="section-label mb-4">Find Us</p>
          <h2 className="font-serif text-4xl lg:text-5xl font-semibold text-espresso-900 max-w-lg leading-tight">
            Come say hello.
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">

          {/* Left — info */}
          <div
            className={`space-y-8 transition-all duration-700 delay-100 ${
              inView ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'
            }`}
          >
            {/* Address */}
            <div className="flex gap-4">
              <div className="w-10 h-10 rounded-xl bg-espresso-100 flex items-center justify-center shrink-0">
                <MapPin size={18} className="text-espresso-700" />
              </div>
              <div>
                <p className="font-sans font-medium text-espresso-800 mb-1">Address</p>
                <p className="font-sans text-sm text-espresso-500 leading-relaxed">
                  Shop U38, Morningside Shopping Centre<br />
                  Cnr Outspan & Rivonia Rd, Morningside<br />
                  Sandton, Johannesburg, 2156
                </p>
                <a
                  href="https://maps.google.com/?q=Naked+Kitchen+Coffee+Bar+Morningside+Sandton"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 mt-2 font-sans text-xs text-espresso-600 underline underline-offset-2 hover:text-espresso-900 transition-colors"
                >
                  Open in Google Maps <ExternalLink size={11} />
                </a>
              </div>
            </div>

            {/* Phone */}
            <div className="flex gap-4">
              <div className="w-10 h-10 rounded-xl bg-espresso-100 flex items-center justify-center shrink-0">
                <Phone size={18} className="text-espresso-700" />
              </div>
              <div>
                <p className="font-sans font-medium text-espresso-800 mb-1">Phone</p>
                <a href="tel:+27118830291" className="font-sans text-sm text-espresso-500 hover:text-espresso-900 transition-colors">
                  011 883 0291
                </a>
              </div>
            </div>

            {/* Email */}
            <div className="flex gap-4">
              <div className="w-10 h-10 rounded-xl bg-espresso-100 flex items-center justify-center shrink-0">
                <Mail size={18} className="text-espresso-700" />
              </div>
              <div>
                <p className="font-sans font-medium text-espresso-800 mb-1">Email</p>
                <a href="mailto:info@nakecoffee.co.za" className="font-sans text-sm text-espresso-500 hover:text-espresso-900 transition-colors">
                  info@nakecoffee.co.za
                </a>
              </div>
            </div>

            {/* Features */}
            <div className="flex gap-3 flex-wrap pt-4">
              {['Outdoor Seating', 'Vegan Options', 'Vegetarian-Friendly', 'Dine In', 'Takeaway', 'WiFi'].map((f) => (
                <span
                  key={f}
                  className="font-mono text-[11px] tracking-wider uppercase bg-cream-100 border border-cream-200 text-espresso-600 px-3 py-1.5 rounded-full"
                >
                  {f}
                </span>
              ))}
            </div>
          </div>

          {/* Right — hours + map embed */}
          <div
            className={`transition-all duration-700 delay-200 ${
              inView ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'
            }`}
          >
            {/* Hours */}
            <div className="bg-white border border-cream-200 rounded-2xl p-7 mb-6">
              <div className="flex items-center gap-2 mb-6">
                <Clock size={16} className="text-espresso-500" />
                <span className="font-sans font-medium text-espresso-800">Opening Hours</span>
              </div>
              <div className="space-y-3">
                {hours.map((h, i) => (
                  <div
                    key={h.day}
                    className={`flex justify-between items-center py-1.5 px-2 rounded-lg transition-colors ${
                      i === dayIndex ? 'bg-cream-100' : ''
                    }`}
                  >
                    <span
                      className={`font-sans text-sm ${
                        i === dayIndex ? 'font-semibold text-espresso-900' : 'text-espresso-600'
                      }`}
                    >
                      {h.day}
                      {i === dayIndex && (
                        <span className="ml-2 font-mono text-[9px] tracking-wider uppercase text-amber-500">Today</span>
                      )}
                    </span>
                    <span className={`font-mono text-xs ${i === dayIndex ? 'text-espresso-800' : 'text-espresso-400'}`}>
                      {h.time}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Outdoor terrace photo with map overlay */}
            <div className="rounded-2xl overflow-hidden border border-cream-200 h-48 relative group">
              <img
                src="/images/naked_21.jpg"
                alt="Naked Kitchen outdoor terrace"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-espresso-900/30 group-hover:bg-espresso-900/40 transition-colors duration-300" />
              <a
                href="https://maps.google.com/?q=Naked+Kitchen+Coffee+Bar+Morningside+Sandton"
                target="_blank"
                rel="noopener noreferrer"
                className="absolute inset-0 flex flex-col items-center justify-center gap-2"
              >
                <div className="w-11 h-11 rounded-full bg-white flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                  <MapPin size={18} className="text-espresso-800" />
                </div>
                <span className="font-mono text-xs text-cream-100 tracking-wider bg-espresso-900/60 backdrop-blur-sm px-4 py-1.5 rounded-full">
                  Open in Maps →
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
