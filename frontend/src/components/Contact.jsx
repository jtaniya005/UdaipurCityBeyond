import { useState } from 'react'
import './Contact.css'

const PERKS = [
  { label: 'Personalized Itineraries' },
  { label: '24/7 Concierge Support' },
  { label: 'Exclusive Access' },
  { label: 'Memories to Cherish' },
]

const initialForm = { name: '', email: '', dates: '', message: '' }

export default function Contact() {
  const [form, setForm] = useState(initialForm)
  const [status, setStatus] = useState('idle') // idle | sending | sent | error

  const handleChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('sending')
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      if (!res.ok) throw new Error('Request failed')
      setStatus('sent')
      setForm(initialForm)
    } catch {
      setStatus('error')
    }
  }

  return (
    <section id="contact" className="contact">
      <div className="contact__bg">
        <img src="/images/image-09ed3040.jpg" alt="Udaipur at dusk" />
        <div className="contact__scrim"></div>
      </div>
      <div className="container contact__content">
        <div className="contact__perks">
          {PERKS.map((p, i) => (
            <div key={p.label} className="perk animate-fade-up" style={{ animationDelay: `${0.1 * i}s` }}>
              <span className="perk__dot" />
              {p.label}
            </div>
          ))}
        </div>

        <div className="contact__grid">
        <div className="animate-fade-up" style={{ animationDelay: '0.2s' }}>
          <p className="eyebrow eyebrow--light">Start Planning</p>
          <h2 className="section-title contact__title">Book your royal Rajasthan experience today.</h2>
          <p className="contact__copy">
            Tell us your dates and what you're dreaming of — a lakeside dinner,
            a private palace tour, a slow week of wandering. We'll build the rest.
          </p>
          <div className="contact__direct">
            <a href="mailto:journeys@udaipurcitybeyond.com">journeys@udaipurcitybeyond.com</a>
            <a href="tel:+919116372677">+91 91163 72677</a>
            <a href="tel:+917000540387">+91 70005 40387</a>
            <a href="https://instagram.com/udaipurcitybeyond" target="_blank" rel="noopener noreferrer">@udaipurcitybeyond</a>
          </div>
        </div>

        <form className="contact__form glass-panel-dark animate-fade-up" style={{ animationDelay: '0.4s' }} onSubmit={handleSubmit}>
          <label>
            Name
            <input name="name" value={form.name} onChange={handleChange} required placeholder="Your name" />
          </label>
          <label>
            Email
            <input type="email" name="email" value={form.email} onChange={handleChange} required placeholder="you@example.com" />
          </label>
          <label>
            Travel dates
            <input name="dates" value={form.dates} onChange={handleChange} placeholder="e.g. 12–16 Nov" />
          </label>
          <label>
            What are you dreaming of?
            <textarea name="message" value={form.message} onChange={handleChange} rows={4} placeholder="Tell us a little about your trip" />
          </label>

          <button type="submit" className="btn solid" disabled={status === 'sending'}>
            {status === 'sending' ? 'Sending…' : 'Request My Itinerary'}
          </button>

          {status === 'sent' && <p className="contact__note contact__note--ok">Thank you — we'll be in touch shortly.</p>}
          {status === 'error' && <p className="contact__note contact__note--err">Something went wrong. Please try again, or email us directly.</p>}
        </form>
      </div>
      </div>
    </section>
  )
}
