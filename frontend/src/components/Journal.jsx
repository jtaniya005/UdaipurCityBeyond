import { useEffect, useState } from 'react'
import './Journal.css'

const INITIAL_STORIES = [
  {
    tag: 'Heritage',
    title: 'Inside the City Palace: eleven courtyards, one dynasty',
    img: '/images/image-b56b8922.jpg',
  },
  {
    tag: 'Old City',
    title: 'Getting gently lost in the blue-washed lanes',
    img: '/images/image-84067c05.jpg',
  },
  {
    tag: 'Nature',
    title: "Fateh Sagar: Udaipur's quieter lake",
    img: '/images/image-21720230.jpg',
  },
]

export default function Journal() {
  const [stories, setStories] = useState(INITIAL_STORIES)

  useEffect(() => {
    fetch('/api/journal')
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) {
          setStories(data)
        }
      })
      .catch((err) => console.error('Failed to load journal:', err))
  }, [])

  return (
    <section id="journal" className="journal">
      <div className="container journal__head">
        <p className="eyebrow">From the Journal</p>
        <h2 className="section-title">Stories from the City of Lakes.</h2>
        <hr className="rule" />
      </div>
      <div className="container journal__grid">
        {stories.map((s, i) => (
          <article key={s.id || s.title || i} className="journal-card animate-fade-up" style={{ animationDelay: `${i * 0.15}s` }}>
            <div className="arch-frame journal-card__frame">
              <img src={s.img} alt={s.title} loading="lazy" />
            </div>
            <span className="journal-card__tag">{s.tag}</span>
            <h3>{s.title}</h3>
          </article>
        ))}
      </div>
    </section>
  )
}

