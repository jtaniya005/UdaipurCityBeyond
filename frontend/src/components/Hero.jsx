import { useEffect, useRef } from 'react'
import './Hero.css'

export default function Hero() {
  const mediaRef = useRef(null)

  useEffect(() => {
    // Only apply on desktop devices
    if (window.matchMedia('(pointer: coarse)').matches) return

    const handleMouseMove = (e) => {
      if (!mediaRef.current) return
      const { clientX, clientY } = e
      const xPos = (clientX / window.innerWidth - 0.5) * 20
      const yPos = (clientY / window.innerHeight - 0.5) * 20
      mediaRef.current.style.transform = `translate3d(${xPos}px, ${yPos}px, 0) scale(1.06)`
    }
    
    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  return (
    <section id="top" className="hero">
      <div className="hero__media" ref={mediaRef}>
        <img
          src="/images/image-23ec717b.jpg"
          alt="City Palace overlooking Lake Pichola, Udaipur"
        />
        <div className="hero__scrim" />
      </div>

      <svg className="hero__arch" viewBox="0 0 1440 140" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0,140 L0,60 C240,10 1200,10 1440,60 L1440,140 Z" fill="var(--marble-ivory)" />
      </svg>

      <div className="hero__content container">
        <p className="hero__eyebrow animate-fade-up" style={{ animationDelay: '1.4s' }}>Luxury Heritage Experiences</p>
        <h1 className="hero__title">
          <span className="hero-word" style={{ animationDelay: '1.6s' }}>Beyond</span>{' '}
          <span className="hero-word" style={{ animationDelay: '1.7s' }}>the</span>{' '}
          <span className="hero-word" style={{ animationDelay: '1.8s' }}>Ordinary,</span><br />
          <em className="hero-word" style={{ animationDelay: '2.0s' }}>Beyond</em>{' '}
          <em className="hero-word" style={{ animationDelay: '2.1s' }}>Udaipur.</em>
        </h1>
        <p className="hero__sub animate-fade-up" style={{ animationDelay: '2.4s' }}>
          Where heritage, luxury, and culture come together in perfect harmony.
          Palaces lit gold at dusk, private boat cruises across Lake Pichola, and bespoke royal itineraries.
        </p>
        <div className="hero__actions animate-fade-up" style={{ animationDelay: '2.6s' }}>
          <a href="#contact" className="btn solid">Book Your Royal Experience</a>
          <a href="#landmarks" className="btn">Explore the Journey</a>
        </div>
      </div>

      <a href="#landmarks" className="hero__cue animate-fade-up" style={{ animationDelay: '3.2s' }} aria-label="Scroll to explore">
        <span />
      </a>
    </section>
  )
}
