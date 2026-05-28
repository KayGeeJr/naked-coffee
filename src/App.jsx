import { useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Gallery from './components/Gallery'
import Menu from './components/Menu'
import Services from './components/Services'
import Reviews from './components/Reviews'
import Location from './components/Location'
import Footer from './components/Footer'
import OrderModal from './components/OrderModal'

export default function App() {
  const [orderModalOpen, setOrderModalOpen] = useState(false)
  const [orderType, setOrderType] = useState('collection')

  const openOrder = (type = 'collection') => {
    setOrderType(type)
    setOrderModalOpen(true)
  }

  return (
    <div className="grain min-h-screen overflow-x-hidden">
      <Navbar onOrder={openOrder} />
      <Hero onOrder={openOrder} />
      <About />
      <Gallery />
      <Menu />
      <Services onOrder={openOrder} />
      <Reviews />
      <Location />
      <Footer onOrder={openOrder} />
      {orderModalOpen && (
        <OrderModal
          type={orderType}
          onClose={() => setOrderModalOpen(false)}
        />
      )}
    </div>
  )
}
