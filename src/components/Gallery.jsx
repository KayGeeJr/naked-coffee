import { useState } from 'react'
import { X } from 'lucide-react'
import { useInView } from '../hooks/useInView'

const photos = [
  { src: '/images/naked_19.jpg', alt: 'NAKED — green tile wall', span: 'lg:col-span-2 lg:row-span-2' },
  { src: '/images/naked_16.jpg', alt: 'Naked branded cup on the go', span: '' },
  { src: '/images/naked_18.jpg', alt: "You're My Favourite Addiction neon sign", span: 'lg:row-span-2' },
  { src: '/images/naked_04.jpg', alt: 'Latte art in black cup', span: '' },
  { src: '/images/naked_05.jpg', alt: 'Two flat whites — Redken x Naked', span: '' },
  { src: '/images/naked_14.jpg', alt: 'Bright open interior', span: 'lg:col-span-2' },
  { src: '/images/naked_11.jpg', alt: 'Açaí bowl', span: '' },
  { src: '/images/naked_10.jpg', alt: 'Chef presenting a breakfast plate', span: 'lg:row-span-2' },
  { src: '/images/naked_00.jpg', alt: 'Breakfast — eggs, bacon, toast, avocado', span: '' },
  { src: '/images/naked_21.jpg', alt: 'Outdoor terrace seating', span: 'lg:col-span-2' },
]

export default function Gallery() {
  const [ref, inView] = useInView()
  const [lightbox, setLightbox] = useState(null)

  return (
    <section className="py-28 lg:py-36 bg-cream-50 overflow-hidden" ref={ref}>
      <div className="max-w-7xl mx-auto px-6 lg:px-12">

        <div
          className={`mb-14 transition-all duration-700 ${
            inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <p className="section-label mb-4">The Space</p>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <h2 className="font-serif text-4xl lg:text-5xl font-semibold text-espresso-900 leading-tight max-w-md">
              A place worth<br />coming back to.
            </h2>
            <p className="font-sans text-sm text-espresso-500 max-w-xs leading-relaxed">
              Morningside Shopping Centre's most-loved corner — vibrant, warm, and always humming.
            </p>
          </div>
        </div>

        {/* Bento grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-4 auto-rows-[220px]">
          {photos.map((photo, i) => (
            <div
              key={photo.src}
              style={{ transitionDelay: `${i * 50}ms` }}
              className={`group relative rounded-2xl overflow-hidden cursor-pointer transition-all duration-700 ${photo.span} ${
                inView ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
              }`}
              onClick={() => setLightbox(photo)}
            >
              <img
                src={photo.src}
                alt={photo.alt}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-espresso-900/0 group-hover:bg-espresso-900/25 transition-colors duration-400" />
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <span className="font-mono text-[10px] tracking-widest uppercase text-cream-100 bg-espresso-900/50 backdrop-blur-sm px-3 py-2 rounded-full">
                  View
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {lightbox && (
        <div
          className="fixed inset-0 z-[200] bg-espresso-900/95 backdrop-blur-md flex items-center justify-center p-6"
          onClick={() => setLightbox(null)}
        >
          <button
            className="absolute top-6 right-6 w-10 h-10 rounded-full bg-cream-100/10 border border-cream-100/20 flex items-center justify-center text-cream-200 hover:bg-cream-100/20 transition-colors"
            onClick={() => setLightbox(null)}
          >
            <X size={18} />
          </button>
          <img
            src={lightbox.src}
            alt={lightbox.alt}
            className="max-w-full max-h-[85vh] rounded-2xl object-contain shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          />
          <p className="absolute bottom-8 left-1/2 -translate-x-1/2 font-mono text-xs text-cream-400/60 tracking-widest">
            {lightbox.alt}
          </p>
        </div>
      )}
    </section>
  )
}
