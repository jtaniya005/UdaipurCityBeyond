import { useState } from 'react'
import './Stays.css'

const BOUTIQUE_STAYS = [
  {
    id: 'stay-badi',
    title: 'Badi & Rampura Scenic Villa Retreat',
    location: 'Badi / Rampura Foothills',
    desc: 'Nestled near Badi Lake with open courtyards, mountain views, lawn area for acoustic bonfire nights, and spacious AC rooms.',
    tag: 'Includes MAP Plan (Breakfast & Dinner)',
    img: '/images/image-b4826d87.jpg'
  },
  {
    id: 'stay-haveli',
    title: 'Old City Heritage Haveli',
    location: 'Old City Ghats',
    desc: 'A restored heritage property featuring lake-view balconies, traditional jharokhas, and rooftop group dining under the stars.',
    tag: 'Includes MAP Plan (Breakfast & Dinner)',
    img: '/images/image-e7f9a4e3.jpg'
  },
  {
    id: 'stay-lake-retreat',
    title: 'Lakeside Boutique Retreat',
    location: 'Pichola & Swaroop Sagar Rim',
    desc: 'Charming boutique stays with lawn access, terrace sunset lounges, and 24/7 resident host support.',
    tag: 'Includes MAP Plan (Breakfast & Dinner)',
    img: '/images/image-babc2007.jpg'
  }
]

export default function Stays() {
  const [staysList] = useState(BOUTIQUE_STAYS)

  return (
    <section id="stays" className="stays">
      <div className="container">
        <div className="stays__header animate-fade-up">
          <p className="eyebrow eyebrow--light">Handpicked Accommodations</p>
          <h2 className="section-title">Boutique Stays &amp; Scenic Villas</h2>
          <hr className="rule" />
          <p className="stays__intro">
            We host our retreat batches exclusively at handpicked boutique stays and scenic villas in <strong>Badi, Rampura</strong>, and <strong>Old City heritage properties</strong>.<br />
            <strong>All stays include MAP Plan:</strong> Daily fresh breakfast &amp; homestyle group dinners included with zero extra charges.
          </p>
        </div>

        <div className="stays__grid">
          {staysList.map((stay, i) => (
            <div key={stay.id || i} className="stay-card animate-fade-up" style={{ animationDelay: `${i * 0.15 + 0.2}s` }}>
              <div className="stay-card__image-wrap">
                <img src={stay.img} alt={stay.title} loading="lazy" />
              </div>
              <div className="stay-card__content">
                <span className="stay-card__location">📍 {stay.location}</span>
                <h3 className="stay-card__title">{stay.title}</h3>
                <p className="stay-card__desc">{stay.desc}</p>
                <div className="stay-card__footer">
                  <span className="stay-card__price">{stay.tag}</span>
                  <a href="#contact" className="btn">Join Next Batch</a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
