import { WhatsAppIcon, InstagramIcon } from './Icons.jsx'
import './Footer.css'

export default function Footer({ onOpenAdmin }) {
  return (
    <footer className="footer">
      <div className="container footer__content">
        <div className="footer__top">
          <div className="footer__brand">
            <span className="footer__mark">UdaipurCity<em>Beyond</em></span>
            <p className="footer__desc">
              Curated Stays • Group Retreats • Experiential Travel<br />
              Connecting verified travel circles across Udaipur.<br />
              <small style={{ color: 'var(--palace-gold-soft)', display: 'inline-block', marginTop: '6px' }}>
                Founders &amp; Hosts: Akshat Jain &amp; Bhavesh Sharma
              </small>
            </p>
          </div>

          <div className="footer__newsletter glass-panel-dark">
            <p className="footer__newsletter-title">Join our Circle</p>
            <p className="footer__newsletter-desc">Updates on upcoming group retreats &amp; departure dates.</p>
            <form className="footer__form" onSubmit={(e) => e.preventDefault()}>
              <input type="email" placeholder="Your email address" required />
              <button type="submit" className="btn solid">Subscribe</button>
            </form>
          </div>
        </div>

        <div className="footer__bottom">
          <nav className="footer__nav">
            <a href="#landmarks">Highlights</a>
            <a href="#stays">Stays</a>
            <a href="#partner">Partner With Us</a>
            <a href="#dining">Dining</a>
            <a href="#contact">Contact</a>
          </nav>
          <div className="footer__socials">
            <a href="https://wa.me/919116372677" target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon width={16} height={16} style={{ marginRight: '6px' }} /> +91 91163 72677
            </a>
            <a href="https://instagram.com/udaipurcitybeyond" target="_blank" rel="noopener noreferrer">
              <InstagramIcon width={16} height={16} style={{ marginRight: '6px' }} /> @udaipurcitybeyond
            </a>
          </div>
        </div>

        <div className="footer__copy-bar">
          <p>
            © {new Date().getFullYear()} UdaipurCityBeyond. All rights reserved. •{' '}
            <button
              onClick={onOpenAdmin}
              style={{
                background: 'none',
                border: 'none',
                color: 'var(--palace-gold-soft)',
                cursor: 'pointer',
                fontFamily: 'inherit',
                fontSize: 'inherit',
                textDecoration: 'underline',
              }}
            >
              Concierge Admin Portal
            </button>
          </p>
          <a href="#top" className="footer__back-to-top">Back to Top ↑</a>
        </div>
      </div>
    </footer>
  )
}

