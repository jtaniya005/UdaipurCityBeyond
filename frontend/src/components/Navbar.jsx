import { useEffect, useState } from 'react'
import './Navbar.css'

const LINKS = [
  { label: 'About Us', href: '#about' },
  { label: '3N/4D Itinerary', href: '#itinerary' },
  { label: 'Packages', href: '#packages' },
  { label: 'Boutique Stays', href: '#stays' },
  { label: 'Partner With Us', href: '#partner' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id)
        }
      })
    }, { rootMargin: '-40% 0px -60% 0px' })

    const sections = document.querySelectorAll('section[id]')
    sections.forEach((s) => observer.observe(s))

    return () => {
      window.removeEventListener('scroll', onScroll)
      sections.forEach((s) => observer.unobserve(s))
    }
  }, [])

  return (
    <header className={`nav ${scrolled ? 'nav--scrolled' : ''}`}>
      <div className="nav__inner container">
        <a href="#top" className="nav__mark" onClick={() => setOpen(false)}>
          <span className="nav__mark-u">U</span>
          <span className="nav__mark-text">
            UdaipurCity<em>Beyond</em>
          </span>
        </a>

        <nav className="nav__links">
          {LINKS.map((l) => (
            <a 
              key={l.href} 
              href={l.href}
              className={activeSection === l.href.slice(1) ? 'active' : ''}
            >
              {l.label}
            </a>
          ))}
        </nav>

        <a href="#contact" className="btn solid nav__cta">Plan My Journey</a>

        <button 
          className={`nav__burger ${open ? 'open' : ''}`} 
          aria-label="Toggle menu" 
          onClick={() => setOpen((o) => !o)}
        >
          <span /><span /><span />
        </button>
      </div>

      {open && (
        <div className="nav__mobile animate-fade-up">
          <nav className="nav__mobile-links">
            {LINKS.map((l) => (
              <a 
                key={l.href} 
                href={l.href} 
                className={activeSection === l.href.slice(1) ? 'active' : ''}
                onClick={() => setOpen(false)}
              >
                {l.label}
              </a>
            ))}
          </nav>
          <a href="#contact" className="btn solid nav__mobile-cta" onClick={() => setOpen(false)}>
            Plan My Journey
          </a>
        </div>
      )}
    </header>
  )
}
