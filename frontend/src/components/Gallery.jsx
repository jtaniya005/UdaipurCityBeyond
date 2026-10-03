import { useEffect, useState } from 'react'
import './Gallery.css'

const INITIAL_GALLERY = [
  {
    id: 'g1',
    src: '/images/image-e567bff8.jpg',
    alt: 'Lake Palace at dusk'
  },
  {
    id: 'g2',
    src: '/images/image-157784a4.jpg',
    alt: 'City Palace architecture'
  },
  {
    id: 'g3',
    src: '/images/image-baeccea7.jpg',
    alt: 'Traditional Haveli facade'
  },
  {
    id: 'g4',
    src: '/images/image-e7ed55a3.jpg',
    alt: 'Detailed stone carving'
  },
  {
    id: 'g5',
    src: '/images/image-7f980244.jpg',
    alt: 'Lake Pichola views'
  }
]

export default function Gallery() {
  const [images, setImages] = useState(INITIAL_GALLERY)
  const [activeIndex, setActiveIndex] = useState(0)

  useEffect(() => {
    fetch('/api/gallery')
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) {
          setImages(data)
        }
      })
      .catch((err) => console.error('Failed to load gallery:', err))
  }, [])

  const handleScroll = (e) => {
    const scrollLeft = e.target.scrollLeft
    const width = e.target.offsetWidth
    if (width > 0) {
      const idx = Math.round(scrollLeft / width)
      setActiveIndex(idx)
    }
  }

  return (
    <section className="gallery">
      <div className="container gallery__header animate-fade-up">
        <p className="eyebrow eyebrow--light">In Pictures</p>
        <h2 className="section-title">A Glimpse of Udaipur</h2>
        <hr className="rule" />
      </div>

      <div className="gallery__strip" onScroll={handleScroll}>
        {images.map((img, i) => (
          <div key={img.id || i} className="gallery__item animate-fade-up" style={{ animationDelay: `${i * 0.1 + 0.2}s` }}>
            <img src={img.src} alt={img.alt || 'Udaipur View'} loading="lazy" />
            <div className="gallery__overlay">
              <span className="gallery__caption">{img.alt}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Mobile Indicator Dots */}
      <div className="gallery__dots">
        {images.map((_, i) => (
          <span key={i} className={`gallery__dot ${activeIndex === i ? 'active' : ''}`} />
        ))}
      </div>
    </section>
  )
}
