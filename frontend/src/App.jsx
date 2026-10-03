import { useEffect, useState } from 'react'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import AboutUs from './components/AboutUs.jsx'
import Itinerary from './components/Itinerary.jsx'
import Pricing from './components/Pricing.jsx'
import Stays from './components/Stays.jsx'
import Dining from './components/Dining.jsx'
import Partner from './components/Partner.jsx'
import Gallery from './components/Gallery.jsx'
import LikeNeverBefore from './components/LikeNeverBefore.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'
import Preloader from './components/Preloader.jsx'
import CustomCursor from './components/CustomCursor.jsx'
import Admin from './components/Admin/Admin.jsx'

export default function App() {
  const [showAdmin, setShowAdmin] = useState(
    window.location.hash === '#admin' || window.location.pathname === '/admin'
  )

  useEffect(() => {
    // Disable automatic browser scroll restoration so website always opens at top (Hero section)
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual'
    }

    if (!window.location.hash || window.location.hash === '#top') {
      window.scrollTo(0, 0)
    }

    const handleHashChange = () => {
      if (window.location.hash === '#admin' || window.location.pathname === '/admin') {
        setShowAdmin(true)
      }
    }
    window.addEventListener('hashchange', handleHashChange)
    return () => window.removeEventListener('hashchange', handleHashChange)
  }, [])

  if (showAdmin) {
    return (
      <Admin
        onClose={() => {
          setShowAdmin(false)
          if (window.location.hash === '#admin') {
            window.location.hash = ''
          }
        }}
      />
    )
  }

  return (
    <>
      <Preloader />
      <CustomCursor />
      <Navbar onOpenAdmin={() => setShowAdmin(true)} />
      <main>
        <Hero />
        <AboutUs />
        <Itinerary />
        <Pricing />
        <Stays />
        <Dining />
        <Partner />
        <Gallery />
        <LikeNeverBefore />
        <Contact />
      </main>
      <Footer onOpenAdmin={() => setShowAdmin(true)} />
    </>
  )
}
