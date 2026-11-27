import { Link } from "react-router-dom";
import { FaCheckCircle, FaStar, FaClock, FaMapMarkerAlt, FaPhoneAlt, FaWhatsapp } from "react-icons/fa";
import PageHero from "../components/PageHero.jsx";
import Reveal from "../components/Reveal.jsx";
import Img from "../components/Img.jsx";
import { business, images, reasons, hours, aboutStats, aboutValues, aboutStory, services, steps } from "../data/siteData.js";
import "../styles/about.css";

export default function About() {
  return (
    <>
      <PageHero title="About AutoSpa" text="A car washing and care centre built around steam cleaning, foam washing and lasting coatings, right here in Kadampazhipuram." image={images.dark} />

      <section className="as-section ab-story">
        <Reveal dir="left" className="ab-media">
          <Img src={images.interior} alt="Interior cleaning" />
          <div className="ab-badge">Open all 7 days, 9 AM – 7 PM</div>
        </Reveal>
        <div>
          <Reveal as="h2" className="as-title">Get in. Get clean.</Reveal>
          {aboutStory.map((t, i) => <Reveal as="p" key={i} delay={120 + i * 100}>{t}</Reveal>)}
          <Reveal as="p" delay={440}>Customers rate us {business.rating} out of 5 across {business.reviews} reviews. Pickup and drop is available if you cannot visit.</Reveal>
          <div className="ab-stats">
            {aboutStats.map((a, i) => (
              <Reveal key={a.label} delay={500 + i * 100} className="ab-stat"><strong>{a.value}</strong><span>{a.label}</span></Reveal>
            ))}
          </div>
          <ul className="ab-list">
            {reasons.map((r, i) => <Reveal as="li" key={r} delay={700 + i * 100}><FaCheckCircle /> {r}</Reveal>)}
          </ul>
        </div>
      </section>

      <section className="as-section as-dark ab-values">
        <div className="as-head">
          <Reveal as="h2" className="as-title">What we stand for</Reveal>
          <Reveal as="p" delay={120}>Three simple promises behind every wash, clean and coating we do.</Reveal>
        </div>
        <div className="ab-value-grid">
          {aboutValues.map((v, i) => {
            const Icon = v.icon;
            return (
              <Reveal key={v.title} dir="right" delay={i * 150} className="ab-value">
                <span className="ab-value-icon"><Icon /></span>
                <h3>{v.title}</h3>
                <p>{v.text}</p>
              </Reveal>
            );
          })}
        </div>
      </section>

      <section className="as-section ab-offer">
        <div className="as-head">
          <Reveal as="h2" className="as-title">Everything your car needs, under one roof</Reveal>
          <Reveal as="p" delay={120}>From a quick foam wash to long-term coatings, we cover the whole car, inside and out.</Reveal>
        </div>
        <div className="ab-offer-grid">
          {services.map((s, i) => {
            const Icon = s.icon;
            return (
              <Reveal key={s.title} delay={(i % 4) * 100} className="ab-offer-item">
                <Icon /><span>{s.title}</span>
              </Reveal>
            );
          })}
        </div>
        <Reveal className="as-center"><Link to="/services" className="as-btn as-btn-red">Explore services</Link></Reveal>
      </section>

      <section className="as-section ab-process">
        <div className="as-head">
          <Reveal as="h2" className="as-title">How we work</Reveal>
          <Reveal as="p" delay={120}>The same careful routine for every car, big or small.</Reveal>
        </div>
        <ol className="ab-steps">
          {steps.map((s, i) => (
            <Reveal as="li" key={s.title} dir="right" delay={i * 150} className="ab-step">
              <span className="ab-step-no">{i + 1}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </Reveal>
          ))}
        </ol>
      </section>

      <section className="as-section as-dark ab-info">
        <Reveal dir="right" className="ab-card">
          <FaStar /><h3>{business.rating} rating</h3><p>Based on {business.reviews} customer reviews.</p>
        </Reveal>
        <Reveal dir="right" delay={150} className="ab-card">
          <FaMapMarkerAlt /><h3>Find us</h3><p>{business.address}</p>
        </Reveal>
        <Reveal dir="right" delay={300} className="ab-card ab-hours">
          <FaClock /><h3>Opening hours</h3>
          <ul>{hours.map((h) => <li key={h.day}><span>{h.day}</span><span>{h.time}</span></li>)}</ul>
        </Reveal>
      </section>

      <section className="ab-cta">
        <Reveal as="h2">Ready for a clean car?</Reveal>
        <Reveal as="p" delay={120}>Drive in any day between 9 AM and 7 PM, or call us for pickup and drop.</Reveal>
        <Reveal delay={240} className="ab-cta-actions">
          <a href={business.tel} className="as-btn as-btn-light"><FaPhoneAlt /> {business.phone}</a>
          <a href={business.whatsapp} target="_blank" rel="noreferrer" className="as-btn as-btn-dark"><FaWhatsapp /> WhatsApp us</a>
        </Reveal>
      </section>
    </>
  );
}
