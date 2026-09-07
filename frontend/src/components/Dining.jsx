import { useEffect, useState } from 'react'
import './Dining.css'

const INITIAL_DINING = [
  {
    id: 'lakeside',
    category: 'Lakeside',
    title: 'Sunset Tasting Table',
    desc: "A private table at the water's edge as the City Palace turns gold."
  },
  {
    id: 'rooftop',
    category: 'Rooftop',
    title: 'Old City Rooftop Grill',
    desc: 'Kebabs, cocktails, and the whole skyline of domes below you.'
  },
  {
    id: 'home',
    category: 'Home Kitchen',
    title: "A Family's Rajasthani Thali",
    desc: 'Lunch in a local home — dal baati, gatte ki sabzi, and stories.'
  }
]

export default function Dining() {
  const [diningItems, setDiningItems] = useState(INITIAL_DINING)

  useEffect(() => {
    fetch('/api/dining')
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) {
          setDiningItems(data)
        }
      })
      .catch((err) => console.error('Failed to load dining:', err))
  }, [])

  return (
    <section id="dining" className="dining">
      <div className="container dining__inner">
        <div className="dining__content animate-fade-up">
          <p className="eyebrow">Eat</p>
          <h2 className="section-title">Udaipur, one table at a time.</h2>
          <p className="dining__intro">
            We skip the tourist menus. Every dinner on your itinerary is somewhere 
            we'd send our own family — a rooftop, a home kitchen, or a table that 
            only exists for one evening.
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
              alt="Sunset boat on Lake Pichola" 
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </section>
  )
}

