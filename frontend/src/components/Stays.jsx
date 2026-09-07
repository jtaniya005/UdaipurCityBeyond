import { useEffect, useState } from 'react'
import './Stays.css'

const INITIAL_STAYS = [
  {
    id: 'stay-1',
    title: 'The Lake-Facing Haveli Suite',
    desc: "A restored 19th-century haveli on Pichola's eastern ghats, five rooms, one rooftop table.",
    price: 'From ₹32,000 / night',
    img: '/images/image-e7f9a4e3.jpg'
  },
  {
    id: 'stay-2',
    title: 'The Floating Palace Retreat',
    desc: "A private island stay reached only by boat — the city's most requested address.",
    price: 'From ₹68,000 / night',
    img: '/images/image-babc2007.jpg'
  },
  {
    id: 'stay-3',
    title: 'Garden Courtyard Retreat',
    desc: 'A quieter option outside the old city, wrapped in mango orchards and open sky.',
    price: 'From ₹19,000 / night',
    img: '/images/image-b4826d87.jpg'
  }
]

export default function Stays() {
  const [staysList, setStaysList] = useState(INITIAL_STAYS)

  useEffect(() => {
    fetch('/api/stays')
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) {
          setStaysList(data)
        }
      })
      .catch((err) => console.error('Failed to load stays:', err))
  }, [])

  return (
    <section id="stays" className="stays">
      <div className="container">
        <div className="stays__header animate-fade-up">
          <p className="eyebrow eyebrow--light">Sleep</p>
          <h2 className="section-title">Signature Stays</h2>
          <hr className="rule" />
          <p className="stays__intro">
            We work with a short list of heritage properties across Udaipur — hand picked,<br />
            not aggregated — and match each guest to the right one.
          </p>
        </div>

        <div className="stays__grid">
          {staysList.map((stay, i) => (
            <div key={stay.id || i} className="stay-card animate-fade-up" style={{ animationDelay: `${i * 0.15 + 0.2}s` }}>
              <div className="stay-card__image-wrap">
                <img src={stay.img} alt={stay.title} loading="lazy" />
              </div>
              <div className="stay-card__content">
                <h3 className="stay-card__title">{stay.title}</h3>
                <p className="stay-card__desc">{stay.desc}</p>
                <div className="stay-card__footer">
                  <span className="stay-card__price">{stay.price}</span>
                  <a href="#contact" className="btn">Check Availability</a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

