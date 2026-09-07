import { useEffect, useState } from 'react'
import './Highlights.css'

const INITIAL_ITEMS = [
  {
    id: 'landmarks',
    title: 'Iconic Landmarks',
    sub: 'City Palace, Lake Pichola & timeless views',
    img: '/images/image-bf13cf75.jpg',
  },
  {
    id: 'culture',
    title: 'Vibrant Culture',
    sub: 'Traditional performances, festivals & local heritage',
    img: '/images/image-d368db33.jpg',
  },
  {
    id: 'stays',
    title: 'Luxury Stays',
    sub: 'Heritage hotels & royal hospitality',
    img: '/images/image-e9d1095d.jpg',
  },
  {
    id: 'boat',
    title: 'Sunset Boat Rides',
    sub: 'Magical evenings on Lake Pichola',
    img: '/images/image-64ed449d.jpg',
  },
  {
    id: 'gems',
    title: 'Local Gems',
    sub: 'Hidden places, local bites & unique finds',
    img: '/images/image-0a3a439b.jpg',
  },
]

export default function Highlights() {
  const [items, setItems] = useState(INITIAL_ITEMS)

  useEffect(() => {
    fetch('/api/experiences')
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) {
          const mapped = data.map((exp) => ({
            id: exp.category ? exp.category.toLowerCase() : `exp-${exp.id}`,
            title: exp.title,
            sub: exp.tagline || exp.description || exp.category,
            img: exp.image_url || '/images/image-bf13cf75.jpg',
          }))
          setItems(mapped)
        }
      })
      .catch((err) => console.error('Failed to load highlights:', err))
  }, [])

  return (
    <section id="landmarks" className="highlights">
      <div className="container highlights__head">
        <p className="eyebrow">A Journey in Five Parts</p>
        <h2 className="section-title">Udaipur, gathered into one itinerary.</h2>
        <hr className="rule" />
      </div>

      <div className="highlights__strip container">
        {items.map((item, i) => (
          <a href={`#${item.id}`} key={item.id || i} className="highlight-card animate-fade-up" style={{ animationDelay: `${i * 0.15}s` }}>
            <div className="arch-frame highlight-card__frame">
              <img src={item.img} alt={item.title} loading="lazy" />
            </div>
            <h3>{item.title}</h3>
            <p>{item.sub}</p>
          </a>
        ))}
      </div>
    </section>
  )
}

