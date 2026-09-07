import './Celebrations.css'

export default function Celebrations() {
  return (
    <section id="celebrations" className="celebrations">
      <div className="celebrations__bg">
        <img 
          src="/images/image-32ce632c.jpg"
          alt="Udaipur Palace illuminated at night for a celebration"
          loading="lazy" 
        />
        <div className="celebrations__overlay"></div>
      </div>
      
      <div className="container celebrations__content">
        <div className="celebrations__inner animate-fade-up">
          <p className="eyebrow eyebrow--light">Destination Weddings</p>
          <h2 className="section-title">Get married on the lake that everyone else just visits.</h2>
          <p className="celebrations__desc">
            Udaipur has hosted royal weddings for centuries — we plan the modern kind. 
            Boat arrivals, palace mehndis, and sundowner sangeets, coordinated with 
            the city's best venues end to end.
          </p>
          <a href="#contact" className="btn solid">Plan Your Wedding</a>
        </div>
      </div>
    </section>
  )
}
