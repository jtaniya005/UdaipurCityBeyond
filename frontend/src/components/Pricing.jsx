import { useEffect, useState } from 'react'
import { WhatsAppIcon } from './Icons.jsx'
import './Pricing.css'

const DEFAULT_PACKAGES = [
  {
    id: 'triple',
    name: 'Triple Sharing',
    subtitle: '3 friends sharing 1 room',
    price: '₹8,999',
    unit: 'per head',
    badge: 'Popular for Groups',
    popular: false,
    features: [
      '3 Nights Boutique Stay / Villa',
      '6 Meals (3 Breakfasts + 3 Dinners)',
      'AC Tempo Traveller (Full 4 Days)',
      'Lake Pichola Sunset Boat Ride',
      'Bagore Ki Haveli Show Tickets',
      'Live Acoustic & Bonfire Night',
      'Bahubali Hills Sunrise Trek',
      '24/7 On-Ground Trip Hosts',
    ],
  },
  {
    id: 'double',
    name: 'Double Sharing',
    subtitle: '2 people in 1 room (Couples / Duos)',
    price: '₹10,499',
    unit: 'per head',
    badge: 'Most Popular',
    popular: true,
    features: [
      '3 Nights Boutique Stay / Villa',
      '6 Meals (3 Breakfasts + 3 Dinners)',
      'AC Tempo Traveller (Full 4 Days)',
      'Lake Pichola Sunset Boat Ride',
      'Bagore Ki Haveli Show Tickets',
      'Live Acoustic & Bonfire Night',
      'Bahubali Hills Sunrise Trek',
      '24/7 On-Ground Trip Hosts',
    ],
  },
  {
    id: 'single',
    name: 'Single Private Room',
    subtitle: '1 person in private room (Solo Travelers)',
    price: '₹13,999',
    unit: 'per head',
    badge: 'Solo Luxury',
    popular: false,
    features: [
      '3 Nights Private Room Stay',
      '6 Meals (3 Breakfasts + 3 Dinners)',
      'AC Tempo Traveller (Full 4 Days)',
      'Lake Pichola Sunset Boat Ride',
      'Bagore Ki Haveli Show Tickets',
      'Live Acoustic & Bonfire Night',
      'Bahubali Hills Sunrise Trek',
      '24/7 On-Ground Trip Hosts',
    ],
  },
]

const INCLUSIONS = [
  '3 Nights Accommodation in handpicked boutique stay / scenic property',
  '6 Meals Included (Daily Fresh Breakfast & Homestyle Dinner for all 3 days)',
  'Dedicated 4-Day AC Tempo Traveller for station pickup/drop and full sightseeing',
  'Signature Live Acoustic Music & Bonfire Night at property lawn/terrace',
  'Lake Pichola Sunset Boat Ride ticket',
  'Bagore Ki Haveli traditional folk dance show ticket',
  'Bahubali Hills sunrise excursion',
  '24/7 On-Ground Dedicated Trip Host & Concierge Support',
]

const EXCLUSIONS = [
  'Train / Flight / Bus tickets to Udaipur and back',
  'Lunches (guests free to explore authentic local cafes & street food)',
  'Monument entry tickets (City Palace, Sajjangarh, etc.)',
  'Personal shopping, extra snacks, or personal beverages',
]

export default function Pricing() {
  const [packagesList, setPackagesList] = useState(DEFAULT_PACKAGES)

  useEffect(() => {
    fetch('/api/packages')
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) {
          const mapped = data.map((pkg) => ({
            id: pkg.id || pkg.name,
            name: pkg.name,
            subtitle: pkg.subtitle,
            price: pkg.price,
            unit: pkg.unit || 'per head',
            badge: pkg.badge,
            popular: pkg.is_popular,
            features: typeof pkg.features === 'string' ? pkg.features.split(', ') : pkg.features,
          }))
          setPackagesList(mapped)
        }
      })
      .catch((err) => console.error('Failed to load packages:', err))
  }, [])

  return (
    <section id="packages" className="pricing">
      <div className="container">
        <div className="pricing__head text-center animate-fade-up">
          <p className="eyebrow eyebrow--light">Transparent Batch Pricing</p>
          <h2 className="section-title text-white">3N/4D Group Package Pricing</h2>
          <hr className="rule center" />
          <p className="pricing__subtitle">
            All-inclusive group departure packages with stays, transport, meals, activity tickets, and live acoustic music.
          </p>
        </div>

        {/* Pricing Cards Grid */}
        <div className="pricing__grid">
          {packagesList.map((pkg, idx) => (
            <div
              key={pkg.id}
              className={`pricing-card glass-panel-dark animate-fade-up ${pkg.popular ? 'pricing-card--popular' : ''}`}
              style={{ animationDelay: `${idx * 0.15}s` }}
            >
              {pkg.badge && <span className="pricing-card__badge">{pkg.badge}</span>}
              <h3 className="pricing-card__title">{pkg.name}</h3>
              <p className="pricing-card__sub">{pkg.subtitle}</p>

              <div className="pricing-card__price-box">
                <span className="pricing-card__amount">{pkg.price}</span>
                <span className="pricing-card__unit">/ {pkg.unit}</span>
              </div>

              <ul className="pricing-card__features">
                {Array.isArray(pkg.features) && pkg.features.map((feat, fIdx) => (
                  <li key={fIdx}>
                    <span className="pricing-card__check">✓</span>
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>

              <div className="pricing-card__action">
                <a
                  href={`https://wa.me/919116372677?text=Hi,%20I'm%20interested%20in%20the%20${encodeURIComponent(pkg.name)}%20package!`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`btn ${pkg.popular ? 'solid' : ''}`}
                  style={{ width: '100%' }}
                >
                  Book {pkg.name}
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Inclusions & Exclusions Box */}
        <div className="pricing__inc-exc-row">
          {/* Inclusions Box */}
          <div className="inc-box glass-panel-dark animate-fade-up" style={{ animationDelay: '0.4s' }}>
            <div className="inc-box__head">
              <span className="inc-box__icon">✅</span>
              <h3>Package Inclusions</h3>
            </div>
            <ul className="inc-list">
              {INCLUSIONS.map((inc, i) => (
                <li key={i}>
                  <span className="inc-check">✓</span>
                  <span>{inc}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Exclusions Box */}
          <div className="exc-box glass-panel-dark animate-fade-up" style={{ animationDelay: '0.5s' }}>
            <div className="inc-box__head">
              <span className="inc-box__icon">ℹ️</span>
              <h3>Package Exclusions</h3>
            </div>
            <ul className="exc-list">
              {EXCLUSIONS.map((exc, i) => (
                <li key={i}>
                  <span className="exc-cross">✕</span>
                  <span>{exc}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Direct WhatsApp Callout Banner */}
        <div className="pricing__callout glass-panel-dark animate-fade-up" style={{ animationDelay: '0.6s' }}>
          <div className="pricing__callout-text">
            <h3>Ready to Book Your Slot or Have Questions?</h3>
            <p>Speak directly with our Trip Experience Team for customized group rates or upcoming batch departure dates.</p>
          </div>
          <div className="pricing__callout-btns">
            <a href="https://wa.me/919116372677" target="_blank" rel="noopener noreferrer" className="btn solid">
              <WhatsAppIcon width={18} height={18} style={{ marginRight: '6px' }} /> +91 91163 72677
            </a>
            <a href="https://wa.me/917000540387" target="_blank" rel="noopener noreferrer" className="btn">
              <WhatsAppIcon width={18} height={18} style={{ marginRight: '6px' }} /> +91 70005 40387
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
