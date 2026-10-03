import { useState } from 'react'
import './Itinerary.css'

const DAYS = [
  {
    day: 'Day 01',
    tagline: 'Heritage & Lakeside Dusk',
    title: 'Old City Heritage Walk & Folk Evening',
    desc: 'Begin your trip exploring historic Old City alleys, chilling at Gangaur Ghat during golden hour, and watching the mesmerising Bagore Ki Haveli folk show.',
    highlights: [
      'Old City heritage walk & alley exploration',
      'Gangaur Ghat sunset chill by Lake Pichola',
      'Bagore Ki Haveli traditional cultural folk show',
    ],
    img: '/images/image-bf13cf75.jpg',
  },
  {
    day: 'Day 02',
    tagline: 'Palace Marvels & Street Food',
    title: 'City Palace Explore & Fateh Sagar Food Crawl',
    desc: 'Immerse in royal history at the grand City Palace, catch peaceful vibes along Fateh Sagar Lake, and end the night with a curated local street food crawl.',
    highlights: [
      'Guided City Palace & royal courtyard tour',
      'Fateh Sagar Lake breeze & sunset promenade',
      'Evening food crawl through Udaipur’s best local bites',
    ],
    img: '/images/image-64ed449d.jpg',
  },
  {
    day: 'Day 03',
    tagline: 'Sunrise Trek & Acoustic Bonfire Night',
    title: 'Bahubali Hills Trek + Live Acoustic Night',
    desc: 'Rise early for a breathtaking Bahubali Hills sunrise trek overlooking Badi Lake, followed by an exclusive Live Acoustic Music & Bonfire Night at our stay.',
    highlights: [
      'Early morning Bahubali Hills sunrise trek & Badi Lake view',
      'Leisure afternoon & villa pool relax',
      'Exclusive Live Acoustic Music & Bonfire Night at stay',
    ],
    img: '/images/image-d368db33.jpg',
  },
  {
    day: 'Day 04',
    tagline: 'Crafts & Warm Farewell',
    title: 'Slow Morning, Local Crafts & Departure',
    desc: 'Enjoy a leisurely breakfast, shop for handmade Rajasthani crafts and souvenirs in local bazaars, and take home unforgettable memories with farewell drop-off.',
    highlights: [
      'Slow morning breakfast & group photo session',
      'Local crafts & souvenir shopping market walk',
      'Farewell drop & departure transfers',
    ],
    img: '/images/image-e9d1095d.jpg',
  },
]

export default function Itinerary() {
  const [activeDay, setActiveDay] = useState(0)

  return (
    <section id="itinerary" className="itinerary">
      <div className="container">
        <div className="itinerary__head text-center animate-fade-up">
          <p className="eyebrow">Experiential Journey</p>
          <h2 className="section-title">The Signature 3N/4D Itinerary</h2>
          <hr className="rule center" />
          <p className="itinerary__sub">
            Carefully curated balances of heritage, lake views, adventure, and acoustic bonfire evenings.
          </p>
        </div>

        {/* Day Navigation Tabs */}
        <div className="itinerary__tabs animate-fade-up" style={{ animationDelay: '0.2s' }}>
          {DAYS.map((d, i) => (
            <button
              key={d.day}
              className={`itinerary__tab ${activeDay === i ? 'active' : ''}`}
              onClick={() => setActiveDay(i)}
            >
              <span className="itinerary__tab-day">{d.day}</span>
              <span className="itinerary__tab-tag">{d.tagline}</span>
            </button>
          ))}
        </div>

        {/* Active Day Detail Display */}
        <div className="itinerary__card glass-panel animate-fade-up" style={{ animationDelay: '0.3s' }}>
          <div className="itinerary__card-grid">
            <div className="itinerary__card-content">
              <span className="itinerary__badge">{DAYS[activeDay].day} • {DAYS[activeDay].tagline}</span>
              <h3 className="itinerary__card-title">{DAYS[activeDay].title}</h3>
              <p className="itinerary__card-desc">{DAYS[activeDay].desc}</p>
              
              <div className="itinerary__highlights">
                <h4>Key Highlights:</h4>
                <ul>
                  {DAYS[activeDay].highlights.map((h, idx) => (
                    <li key={idx}>
                      <span className="itinerary__bullet">✨</span> {h}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="itinerary__action">
                <a href="#contact" className="btn solid">Book This 3N/4D Batch</a>
              </div>
            </div>

            <div className="itinerary__card-media">
              <div className="arch-frame">
                <img src={DAYS[activeDay].img} alt={DAYS[activeDay].title} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
