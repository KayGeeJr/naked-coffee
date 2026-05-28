import { useState, useEffect } from 'react'
import { X, ShoppingBag, Truck, Plus, Minus, Check } from 'lucide-react'

const popularItems = [
  { name: 'Naked Benny', price: 145, emoji: '🍳' },
  { name: 'Flat White', price: 48, emoji: '☕' },
  { name: 'Breakfast Bagel', price: 115, emoji: '🥯' },
  { name: 'Açaí Bowl', price: 125, emoji: '🫐' },
  { name: 'Dirty Eggs', price: 135, emoji: '🍞' },
  { name: 'Iced Coffee', price: 52, emoji: '🧊' },
]

export default function OrderModal({ type, onClose }) {
  const [cart, setCart] = useState({})
  const [step, setStep] = useState(1)
  const [details, setDetails] = useState({ name: '', phone: '', address: '' })

  useEffect(() => {
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = '' }
  }, [])

  const add = (name) => setCart((c) => ({ ...c, [name]: (c[name] || 0) + 1 }))
  const sub = (name) => setCart((c) => {
    const n = { ...c }
    if (n[name] > 1) n[name]--
    else delete n[name]
    return n
  })

  const total = popularItems.reduce((sum, item) => sum + (cart[item.name] || 0) * item.price, 0)
  const itemCount = Object.values(cart).reduce((a, b) => a + b, 0)

  const isDelivery = type === 'delivery'

  return (
    <div
      className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-espresso-900/70 backdrop-blur-sm" onClick={onClose} />

      {/* Sheet */}
      <div className="relative w-full max-w-lg bg-cream-50 rounded-t-3xl sm:rounded-3xl max-h-[90vh] overflow-hidden flex flex-col shadow-2xl animate-fade-up">

        {/* Header */}
        <div className="flex items-center justify-between px-7 pt-7 pb-5 border-b border-cream-200">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-espresso-800 flex items-center justify-center">
              {isDelivery ? <Truck size={16} className="text-cream-200" /> : <ShoppingBag size={16} className="text-cream-200" />}
            </div>
            <div>
              <h3 className="font-serif text-xl font-medium text-espresso-900">
                {isDelivery ? 'Order Delivery' : 'Order Collection'}
              </h3>
              <p className="font-mono text-[10px] text-espresso-400 uppercase tracking-wider">
                {isDelivery ? 'Delivered to you' : 'Pick up at Morningside'}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-cream-200 flex items-center justify-center hover:bg-cream-300 transition-colors"
          >
            <X size={14} className="text-espresso-700" />
          </button>
        </div>

        {/* Step indicator */}
        <div className="px-7 pt-4 pb-0 flex gap-2">
          {[1, 2, 3].map((s) => (
            <div
              key={s}
              className={`h-1 flex-1 rounded-full transition-all duration-300 ${
                step >= s ? 'bg-espresso-800' : 'bg-cream-200'
              }`}
            />
          ))}
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto px-7 py-5">
          {step === 1 && (
            <div>
              <p className="font-sans text-sm text-espresso-500 mb-5">Select items from our favourites:</p>
              <div className="space-y-3">
                {popularItems.map((item) => {
                  const qty = cart[item.name] || 0
                  return (
                    <div
                      key={item.name}
                      className="flex items-center justify-between bg-white border border-cream-200 rounded-xl px-4 py-3"
                    >
                      <div className="flex items-center gap-3">
                        <span className="text-xl">{item.emoji}</span>
                        <div>
                          <p className="font-sans text-sm font-medium text-espresso-800">{item.name}</p>
                          <p className="font-mono text-xs text-espresso-400">R {item.price}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        {qty > 0 && (
                          <>
                            <button
                              onClick={() => sub(item.name)}
                              className="w-7 h-7 rounded-full border border-cream-300 flex items-center justify-center text-espresso-600 hover:border-espresso-400 transition-colors"
                            >
                              <Minus size={11} />
                            </button>
                            <span className="font-mono text-sm w-4 text-center text-espresso-800">{qty}</span>
                          </>
                        )}
                        <button
                          onClick={() => add(item.name)}
                          className="w-7 h-7 rounded-full bg-espresso-800 flex items-center justify-center text-cream-200 hover:bg-espresso-700 transition-colors"
                        >
                          <Plus size={11} />
                        </button>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4">
              <p className="font-sans text-sm text-espresso-500 mb-5">Your details:</p>
              <div>
                <label className="font-mono text-[10px] uppercase tracking-wider text-espresso-400 block mb-1.5">Full Name</label>
                <input
                  type="text"
                  value={details.name}
                  onChange={(e) => setDetails({ ...details, name: e.target.value })}
                  placeholder="Jane Smith"
                  className="w-full border border-cream-300 rounded-xl px-4 py-3 font-sans text-sm text-espresso-800 bg-white focus:outline-none focus:ring-2 focus:ring-espresso-300 focus:border-transparent placeholder:text-espresso-300"
                />
              </div>
              <div>
                <label className="font-mono text-[10px] uppercase tracking-wider text-espresso-400 block mb-1.5">Phone Number</label>
                <input
                  type="tel"
                  value={details.phone}
                  onChange={(e) => setDetails({ ...details, phone: e.target.value })}
                  placeholder="+27 82 000 0000"
                  className="w-full border border-cream-300 rounded-xl px-4 py-3 font-sans text-sm text-espresso-800 bg-white focus:outline-none focus:ring-2 focus:ring-espresso-300 focus:border-transparent placeholder:text-espresso-300"
                />
              </div>
              {isDelivery && (
                <div>
                  <label className="font-mono text-[10px] uppercase tracking-wider text-espresso-400 block mb-1.5">Delivery Address</label>
                  <textarea
                    value={details.address}
                    onChange={(e) => setDetails({ ...details, address: e.target.value })}
                    placeholder="123 Main Street, Sandton..."
                    rows={3}
                    className="w-full border border-cream-300 rounded-xl px-4 py-3 font-sans text-sm text-espresso-800 bg-white focus:outline-none focus:ring-2 focus:ring-espresso-300 focus:border-transparent resize-none placeholder:text-espresso-300"
                  />
                </div>
              )}
            </div>
          )}

          {step === 3 && (
            <div>
              <p className="font-sans text-sm text-espresso-500 mb-5">Order summary:</p>
              <div className="bg-white border border-cream-200 rounded-xl divide-y divide-cream-100">
                {Object.entries(cart).map(([name, qty]) => {
                  const item = popularItems.find((i) => i.name === name)
                  return (
                    <div key={name} className="flex justify-between items-center px-4 py-3">
                      <span className="font-sans text-sm text-espresso-700">{item?.emoji} {name} × {qty}</span>
                      <span className="font-mono text-sm text-espresso-800">R {(item?.price || 0) * qty}</span>
                    </div>
                  )
                })}
                <div className="flex justify-between items-center px-4 py-3 bg-cream-50 rounded-b-xl">
                  <span className="font-sans text-sm font-semibold text-espresso-800">Total</span>
                  <span className="font-mono text-base font-semibold text-espresso-900">R {total}</span>
                </div>
              </div>
              {isDelivery && (
                <div className="mt-3 px-4 py-3 bg-sage-100/50 border border-sage-200 rounded-xl">
                  <p className="font-mono text-xs text-sage-500 tracking-wider">Delivering to: {details.address}</p>
                </div>
              )}
              <p className="mt-4 font-mono text-[11px] text-espresso-400 text-center leading-relaxed">
                We'll call you on {details.phone} to confirm your order.
              </p>
            </div>
          )}
        </div>

        {/* Footer actions */}
        <div className="px-7 pb-7 pt-4 border-t border-cream-200">
          {step < 3 ? (
            <div className="flex gap-3">
              {step > 1 && (
                <button
                  onClick={() => setStep(s => s - 1)}
                  className="flex-1 border border-cream-300 text-espresso-700 py-4 rounded-full font-sans font-medium text-sm hover:bg-cream-100 transition-colors"
                >
                  Back
                </button>
              )}
              <button
                onClick={() => setStep(s => s + 1)}
                disabled={step === 1 && itemCount === 0}
                className="flex-1 bg-espresso-800 text-cream-100 py-4 rounded-full font-sans font-medium text-sm hover:bg-espresso-700 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
              >
                {step === 1 ? (
                  itemCount > 0 ? `Continue · R ${total}` : 'Add items to continue'
                ) : 'Review Order'}
              </button>
            </div>
          ) : (
            <div className="flex gap-3">
              <button
                onClick={() => setStep(2)}
                className="flex-1 border border-cream-300 text-espresso-700 py-4 rounded-full font-sans font-medium text-sm hover:bg-cream-100 transition-colors"
              >
                Back
              </button>
              <button
                onClick={() => {
                  setStep('done')
                }}
                className="flex-2 flex-[2] bg-espresso-800 text-cream-100 py-4 rounded-full font-sans font-medium text-sm hover:bg-espresso-700 transition-colors flex items-center justify-center gap-2"
              >
                <Check size={16} />
                Place Order · R {total}
              </button>
            </div>
          )}
          {step === 'done' && (
            <div className="text-center py-4">
              <div className="w-14 h-14 rounded-full bg-sage-200 flex items-center justify-center mx-auto mb-4">
                <Check size={24} className="text-sage-500" />
              </div>
              <h4 className="font-serif text-xl text-espresso-900 mb-1">Order received!</h4>
              <p className="font-sans text-sm text-espresso-500">
                We'll call you shortly on {details.phone} to confirm.
              </p>
              <button
                onClick={onClose}
                className="mt-5 btn-primary mx-auto"
              >
                Done
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
