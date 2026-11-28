import { useState } from "react";
import { Link } from "react-router-dom";
import { FaPhoneAlt, FaWhatsapp, FaStar, FaCheckCircle, FaTruckPickup, FaChevronDown } from "react-icons/fa";
import Reveal from "../components/Reveal.jsx";
import Img from "../components/Img.jsx";
import ServiceCard from "../components/ServiceCard.jsx";
import ReelsSection from "../components/ReelsSection.jsx";
import { business, services, steps, reasons, faqs, images, gallery, aboutStats, serviceNotes } from "../data/siteData.js";
import "../styles/home.css";
import "../styles/services.css";

export default function Home() {
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <>
      <section className="hm-hero" style={{ backgroundImage: `url(${images.hero})` }}>
        <div className="hm-hero-shade" />
        <span className="hm-hero-slash" aria-hidden="true" />
        <div className="hm-hero-inner">
          <h1 className="hm-line hm-d2">Get in.</h1>
          <h1 className="hm-line hm-d3 hm-red">Get clean.</h1>
          <p className="hm-line hm-d4 hm-lead">Foam wash, interior cleaning and teflon or ceramic coating for your car, right at Vayilliamkunnu Jn, Kadampazhipuram.</p>
          <div className="hm-line hm-d5 hm-actions">
            <a href={business.tel} className="as-btn as-btn-red"><FaPhoneAlt /> Call {business.phone}</a>
            <a href={business.whatsapp} target="_blank" rel="noreferrer" className="as-btn as-btn-light"><FaWhatsapp /> WhatsApp us</a>
          </div>
        </div>
        <div className="hm-pickup hm-line hm-d5">
          <FaTruckPickup />
          <div><strong>Pickup &amp; drop</strong><span>facility available</span></div>
        </div>
      </section>

      <section className="hm-facts">
        {[["9 AM – 7 PM", "Open every day"], [`${business.rating} / 5`, `${business.reviews} customer reviews`], ["8 services", "Wash, clean and coat"], ["Pickup & drop", "Call to arrange"]].map(([a, b], i) => (
          <Reveal key={a} delay={i * 120} className="hm-fact">
            <strong>{a}</strong><span>{b}</span>
          </Reveal>
        ))}
      </section>

      <section className="as-section hm-about">
        <Reveal dir="left" className="hm-about-media">
          <Img src="/assets/car.jpg" alt="Car being foam washed" />
          <div className="hm-about-badge">Teflon and ceramic coating specialists</div>
        </Reveal>
        <div className="hm-about-text">
          <Reveal as="h2" className="as-title">A car wash that treats your car like it matters</Reveal>
          <Reveal as="p" delay={120}>AutoSpa is a car washing and care centre at Vayilliamkunnu Jn, Kadampazhipuram. We combine steam cleaning, foam washing and protective coatings so your car looks sharp today and stays protected for the months ahead.</Reveal>
          <Reveal as="p" delay={180}>Whether it is a quick foam wash after a long drive, a deep interior clean before a family function, or a teflon or ceramic coating for lasting gloss, our team works by hand with paint-safe products and takes the time to get it right.</Reveal>
          <div className="hm-stats">
            {aboutStats.map((a, i) => (
              <Reveal key={a.label} delay={240 + i * 100} className="hm-stat"><strong>{a.value}</strong><span>{a.label}</span></Reveal>
            ))}
          </div>
          <ul className="hm-checks">
            {reasons.map((r, i) => (
              <Reveal as="li" key={r} delay={300 + i * 120}><FaCheckCircle /> {r}</Reveal>
            ))}
          </ul>
          <Reveal delay={800}><Link to="/about" className="as-btn as-btn-dark">About AutoSpa</Link></Reveal>
        </div>
      </section>

      <section className="as-section as-dark hm-services">
        <div className="as-head">
          <Reveal as="h2" className="as-title">Everything your car needs, under one roof</Reveal>
          <Reveal as="p" delay={120}>From a quick foam wash to long-term coatings, every service is done by hand with paint-safe products. Pick one, or combine them for a complete refresh inside and out.</Reveal>
        </div>
        <div className="sv-grid">
          {services.map((s, i) => <ServiceCard key={s.title} s={s} index={i} />)}
        </div>
        <div className="hm-notes">
          {serviceNotes.map((n, i) => (
            <Reveal key={n.title} delay={i * 120} className="hm-note"><h3>{n.title}</h3><p>{n.text}</p></Reveal>
          ))}
        </div>
        <Reveal className="as-center"><Link to="/services" className="as-btn as-btn-red">See all services</Link></Reveal>
      </section>

      <section className="as-section hm-process">
        <div className="as-head">
          <Reveal as="h2" className="as-title">How a visit works</Reveal>
        </div>
        <ol className="hm-steps">
          {steps.map((s, i) => (
            <Reveal as="li" key={s.title} dir="right" delay={i * 150} className="hm-step">
              <span className="hm-step-no">{i + 1}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </Reveal>
          ))}
        </ol>
      </section>

      <ReelsSection
        dark
        title="See AutoSpa in action"
        intro="Real washes, real finishes. Watch four of our latest reels straight from the bay and see the foam, the shine and the care that goes into every car."
      />

      <section className="as-section hm-strip">
        <div className="as-head">
          <Reveal as="h2" className="as-title">Fresh from the bay</Reveal>
          <Reveal as="p" delay={120}>A few finishes from recent visits. Foam, shine and protection, done properly.</Reveal>
        </div>
        <div className="hm-strip-grid">
          {gallery.slice(0, 4).map((g, i) => (
            <Reveal key={g.src + i} delay={i * 120} className="hm-strip-item"><Img src={g.src} alt={g.alt} /></Reveal>
          ))}
        </div>
        <Reveal className="as-center"><Link to="/gallery" className="as-btn as-btn-dark">View gallery</Link></Reveal>
      </section>

      <section className="as-section hm-faq">
        <div className="as-head">
          <Reveal as="h2" className="as-title">Questions we hear often</Reveal>
        </div>
        <div className="hm-faq-list">
          {faqs.map((f, i) => (
            <Reveal key={f.q} delay={i * 100} className={`hm-faq-item ${openFaq === i ? "hm-faq-open" : ""}`}>
              <button onClick={() => setOpenFaq(openFaq === i ? -1 : i)} aria-expanded={openFaq === i}>
                {f.q}<FaChevronDown />
              </button>
              <div className="hm-faq-a"><p>{f.a}</p></div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="hm-cta" style={{ backgroundImage: `linear-gradient(100deg, rgba(237,28,36,.94) 40%, rgba(35,31,32,.9)), url(${images.cta})` }}>
        <Reveal as="h2">Ready for a clean car?</Reveal>
        <Reveal as="p" delay={120}>Drive in any day between 9 AM and 7 PM, or call us for pickup.</Reveal>
        <Reveal delay={240} className="hm-actions">
          <a href={business.tel} className="as-btn as-btn-light"><FaPhoneAlt /> {business.phone}</a>
          <Link to="/contact" className="as-btn as-btn-dark">Find us</Link>
        </Reveal>
      </section>
    </>
  );
}
