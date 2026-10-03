import './AboutUs.css'

export default function AboutUs() {
  return (
    <section id="about" className="about-us">
      <div className="container">
        <div className="about-us__inner glass-panel-dark animate-fade-up">
          <div className="about-us__head text-center">
            <p className="eyebrow eyebrow--light">Who We Are</p>
            <h2 className="section-title text-white">Udaipur City &amp; Beyond</h2>
            <hr className="rule center" />
          </div>

          <div className="about-us__quote-box">
            <span className="quote-mark">“</span>
            <p className="about-us__quote">
              We curate immersive 3N/4D group getaways for young professionals, student groups, and travel enthusiasts looking for authentic heritage, serene lakes, and acoustic mountain nights in Udaipur.
            </p>
          </div>

          <div className="about-us__pillars-grid">
            <div className="about-pillar">
              <span className="about-pillar__icon">🏰</span>
              <h3>Authentic Heritage</h3>
              <p>Explore historic alleys, lakeside ghats, and royal monuments with local trip hosts who know every hidden spot.</p>
            </div>

            <div className="about-pillar">
              <span className="about-pillar__icon">🎸</span>
              <h3>Acoustic Mountain Nights</h3>
              <p>Unwind with live acoustic jams, starry skies, and warm bonfire evenings tucked away in serene villa retreats.</p>
            </div>

            <div className="about-pillar">
              <span className="about-pillar__icon">👥</span>
              <h3>Verified Travel Community</h3>
              <p>Travel with like-minded urban professionals and decorous student groups. Zero hassle, total comfort.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
