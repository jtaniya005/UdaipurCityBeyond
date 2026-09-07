import './LikeNeverBefore.css'

const POINTS = [
  'Curated experiences, built around how you like to travel',
  'Luxury & comfort, from heritage suites to private transfers',
  'Authentic connections with artisans, chefs & storytellers',
  'Unforgettable memories, planned down to the last lantern',
]

export default function LikeNeverBefore() {
  return (
    <section id="why-us" className="lnb">
      <div className="container lnb__grid">
        <div className="lnb__text">
          <h2 className="section-title lnb__title animate-fade-up">Udaipur, like never before.</h2>
          <p className="lnb__copy animate-fade-up" style={{ animationDelay: '0.1s' }}>
            From royal palaces to vibrant streets, from serene lakes to rich
            traditions — discover Udaipur beyond the ordinary, told through the
            people who call it home.
          </p>
          <ul className="lnb__list">
            {POINTS.map((p, i) => (
              <li key={p} className="animate-fade-up" style={{ animationDelay: `${0.2 + i * 0.15}s` }}>
                <span className="lnb__check">✓</span>{p}
              </li>
            ))}
          </ul>
          <a href="#contact" className="btn solid animate-fade-up" style={{ animationDelay: '0.8s' }}>Design My Itinerary</a>
        </div>

        <div className="arch-frame lnb__image animate-fade-up" style={{ animationDelay: '0.4s' }}>
          <img
            src="/images/image-cc97776f.jpg"
            alt="Udaipur's lakefront illuminated at night"
          />
        </div>
      </div>
    </section>
  )
}
