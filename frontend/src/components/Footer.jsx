import './Footer.css'

export default function Footer({ onOpenAdmin }) {
  return (
    <footer className="footer">
      <div className="container footer__content">
        <div className="footer__top">
          <div className="footer__brand">
            <span className="footer__mark">UdaipurCity<em>Beyond</em></span>
            <p className="footer__desc">
              Curated heritage journeys through the City of Lakes.<br/>
              Experience royal luxury like never before.
            </p>
          </div>
          
          <div className="footer__newsletter glass-panel-dark">
            <p className="footer__newsletter-title">Join our Journal</p>
            <p className="footer__newsletter-desc">Stories from the lakes, sent monthly.</p>
            <form className="footer__form" onSubmit={(e) => e.preventDefault()}>
              <input type="email" placeholder="Your email address" required />
              <button type="submit" className="btn solid">Subscribe</button>
            </form>
          </div>
        </div>
        
        <div className="footer__bottom">
          <nav className="footer__nav">
            <a href="#landmarks">Landmarks</a>
            <a href="#experiences">Experiences</a>
            <a href="#stays">Stays</a>
            <a href="#journal">Journal</a>
          </nav>
          <div className="footer__socials">
            <a href="https://instagram.com/udaipurcitybeyond" target="_blank" rel="noopener noreferrer">Instagram (@udaipurcitybeyond)</a>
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

