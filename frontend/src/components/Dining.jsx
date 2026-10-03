import { useState } from 'react'
import './Dining.css'

const INCLUDED_MEALS = [
  {
    id: 'breakfast',
    category: 'Included Daily (MAP Plan)',
    title: 'Daily Fresh Buffet Breakfast',
    desc: 'Hot, freshly cooked Rajasthani & continental breakfast options served every morning at our stay before daily explorations.'
  },
  {
    id: 'dinner',
    category: 'Included Daily (MAP Plan)',
    title: 'Homestyle Group Dinners',
    desc: 'Hearty, authentic homestyle dinners served at our stay’s courtyard or terrace — dal baati churma, seasonal gravies, fresh rotis, & sweets.'
  },
  {
    id: 'street-food',
    category: 'Curated Food Crawl',
    title: 'Fateh Sagar & Old City Food Walk',
    desc: 'Evening group food crawl exploring Udaipur’s legendary kulhad coffee, kachori stalls, and street delights along the lake promenade.'
  }
]

export default function Dining() {
  const [diningItems] = useState(INCLUDED_MEALS)

  return (
    <section id="dining" className="dining">
      <div className="container dining__inner">
        <div className="dining__content animate-fade-up">
          <p className="eyebrow">Homestyle Meals &amp; Group Feasts</p>
          <h2 className="section-title">Fresh Meals Included (MAP Plan)</h2>
          <p className="dining__intro">
            Every 3N/4D getaway includes full <strong>MAP Plan coverage</strong> — daily fresh breakfast and warm homestyle group dinners prepared with love, zero third-party cuts, plus an evening local street food walk.
          </p>
          
          <div className="dining__list">
            {diningItems.map((item, i) => (
              <div key={item.id || i} className="dining-item animate-fade-up" style={{ animationDelay: `${i * 0.1 + 0.3}s` }}>
                <p className="eyebrow dining-item__category">{item.category}</p>
                <h3 className="dining-item__title">{item.title}</h3>
                <p className="dining-item__desc">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
        
        <div className="dining__visual animate-fade-up" style={{ animationDelay: '0.4s' }}>
          <div className="dining__image-wrap">
            <img 
              src="/images/image-babc2007.jpg" 
              alt="Group dining and sunset lake view" 
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
