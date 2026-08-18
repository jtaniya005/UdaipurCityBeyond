import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import Highlights from './components/Highlights.jsx'
import Stays from './components/Stays.jsx'
import Dining from './components/Dining.jsx'
import Gallery from './components/Gallery.jsx'
import Celebrations from './components/Celebrations.jsx'
import LikeNeverBefore from './components/LikeNeverBefore.jsx'
import Journal from './components/Journal.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'
import Preloader from './components/Preloader.jsx'
import CustomCursor from './components/CustomCursor.jsx'

export default function App() {
  return (
    <>
      <Preloader />
      <CustomCursor />
      <Navbar />
      <main>
        <Hero />
        <Highlights />
        <Stays />
        <Dining />
        <Gallery />
        <Celebrations />
        <LikeNeverBefore />
        <Journal />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
