import PageHero from "../components/PageHero.jsx";
import Reveal from "../components/Reveal.jsx";
import ServiceCard from "../components/ServiceCard.jsx";
import { FaPhoneAlt } from "react-icons/fa";
import { business, services, images } from "../data/siteData.js";
import "../styles/services.css";

export default function Services() {
  return (
    <>
      <PageHero title="Our services" text="Washing, cleaning and coatings for every car. Call us if you are not sure which one you need." image={images.wash} />
      <section className="as-section">
        <div className="sv-grid">
          {services.map((s, i) => <ServiceCard key={s.title} s={s} index={i} />)}
        </div>
        <Reveal className="as-center">
          <a href={business.tel} className="as-btn as-btn-red"><FaPhoneAlt /> Ask about pricing</a>
        </Reveal>
      </section>
    </>
  );
}
