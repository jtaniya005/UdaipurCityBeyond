import { WhatsAppIcon, InstagramIcon } from './Icons.jsx'
import './Partner.css'

const WHY_PARTNER = [
  {
    num: '01',
    title: 'Guaranteed Bulk Occupancy',
    desc: 'We block 4 to 8 rooms simultaneously for 3N/4D group departures (12 to 16 guests), driving high mid-week & shoulder occupancy directly to your property.',
    icon: '🏨',
  },
  {
    num: '02',
    title: 'Direct F&B Revenue (MAP Plan)',
    desc: 'All batches include daily buffet breakfast & set dinners, directly boosting your in-house kitchen and restaurant billing with zero third-party cuts.',
    icon: '🍽️',
  },
  {
    num: '03',
    title: 'Verified & Decorous Community',
    desc: 'Strictly verified professionals and friend circles. Zero nuisance, complete discipline, and strict compliance with property quiet hours.',
    icon: '✨',
  },
  {
    num: '04',
    title: '24/7 On-Ground Host Support',
    desc: 'Resident trip hosts remain on-site at all times to manage room allocations, guest discipline, and front-desk coordination smoothly.',
    icon: '🛡️',
  },
]

const REQUIREMENTS = [
  '4 to 8 well-maintained AC rooms (Lake/Lawn view preferred)',
  'In-house buffet breakfast & set group dinners',
  'Access to open terrace, rooftop, courtyard, or lawn area',
  'Direct B2B partner room tariff & per-meal pricing',
]

const FOUNDERS = [
  { name: 'Akshat Jain', role: 'Co-Founder & Trip Host', phone: '+919116372677', displayPhone: '+91 91163 72677' },
  { name: 'Bhavesh Sharma', role: 'Co-Founder & Trip Host', phone: '+917000540387', displayPhone: '+91 70005 40387' },
]

export default function Partner() {
  return (
    <section id="partner" className="partner">
      <div className="container">
        {/* Header */}
        <div className="partner__header animate-fade-up">
          <p className="eyebrow eyebrow--light">B2B Property Collaboration</p>
          <h2 className="section-title text-white">Why Partner With Us?</h2>
          <hr className="rule" />
          <p className="partner__subtitle">
            Connecting verified urban professionals, students, and youth travel circles with authentic heritage stays and scenic retreats across Udaipur.
          </p>
        </div>

        {/* 4 Pillars Grid */}
        <div className="partner__pillars">
          {WHY_PARTNER.map((item, idx) => (
            <div key={item.num} className="partner-card glass-panel-dark animate-fade-up" style={{ animationDelay: `${idx * 0.15}s` }}>
              <div className="partner-card__top">
                <span className="partner-card__icon">{item.icon}</span>
                <span className="partner-card__num">{item.num}</span>
              </div>
              <h3 className="partner-card__title">{item.title}</h3>
              <p className="partner-card__desc">{item.desc}</p>
            </div>
          ))}
        </div>

        {/* Requirements & Founders Row */}
        <div className="partner__details-row">
          {/* Collaboration Requirements */}
          <div className="partner__box glass-panel-dark animate-fade-up" style={{ animationDelay: '0.4s' }}>
            <div className="partner__box-head">
              <span className="partner__box-badge">Partner Standard</span>
              <h3>Collaboration Requirements</h3>
            </div>
            <ul className="partner__req-list">
              {REQUIREMENTS.map((req, i) => (
                <li key={i}>
                  <span className="partner__check">✓</span>
                  <span>{req}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Trip Hosts & Direct Contact */}
          <div className="partner__box glass-panel-dark animate-fade-up" style={{ animationDelay: '0.5s' }}>
            <div className="partner__box-head">
              <span className="partner__box-badge">Direct Connect</span>
              <h3>Trip Hosts & Founders</h3>
            </div>
            <div className="partner__founders">
              {FOUNDERS.map((f) => (
                <div key={f.name} className="partner__founder-card">
                  <div className="partner__founder-info">
                    <h4>{f.name}</h4>
                    <p>{f.role}</p>
                  </div>
                  <a href={`https://wa.me/${f.phone}`} target="_blank" rel="noopener noreferrer" className="partner__wa-btn">
                    <WhatsAppIcon width={18} height={18} style={{ marginRight: '6px' }} /> {f.displayPhone}
                  </a>
                </div>
              ))}
            </div>

            <div className="partner__social-connect">
              <span>Follow Our Journeys:</span>
              <a href="https://instagram.com/udaipurcitybeyond" target="_blank" rel="noopener noreferrer" className="partner__ig-link">
                <InstagramIcon width={18} height={18} style={{ marginRight: '6px', color: 'var(--palace-gold-soft)' }} /> @udaipurcitybeyond
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
