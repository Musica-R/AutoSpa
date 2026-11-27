import { useState, useEffect } from "react";
import { FaTimes, FaPhoneAlt, FaWhatsapp } from "react-icons/fa";
import PageHero from "../components/PageHero.jsx";
import Reveal from "../components/Reveal.jsx";
import Img from "../components/Img.jsx";
import ReelsSection from "../components/ReelsSection.jsx";
import { gallery, images, business, galleryNotes } from "../data/siteData.js";
import "../styles/gallery.css";

const cats = ["All", "Washing", "Interior", "Coating"];

export default function Gallery() {
  const [cat, setCat] = useState("All");
  const [active, setActive] = useState(null);
  const list = gallery.filter((g) => cat === "All" || g.cat === cat);

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setActive(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <PageHero title="Gallery" text="A look at the finish we deliver, from foam washes and fresh interiors to glossy teflon and ceramic coatings." image={images.red} />
      <section className="as-section">
        <div className="as-head">
          <Reveal as="h2" className="as-title">Results you can see</Reveal>
          <Reveal as="p" delay={120}>Every car that leaves AutoSpa gets the same care: pre-wash, foam, hand finish and a final shine check. Browse our work by category, then scroll down to watch it happen in our reels.</Reveal>
        </div>
        <div className="gl-filters">
          {cats.map((c) => (
            <button key={c} className={c === cat ? "gl-on" : ""} onClick={() => setCat(c)}>{c}</button>
          ))}
        </div>
        <p className="gl-note" key={cat}>{galleryNotes[cat]}</p>
        <div className="gl-grid">
          {list.map((g, i) => (
            <Reveal key={g.src + cat} delay={(i % 4) * 100} className="gl-item">
              <button onClick={() => setActive(g)} aria-label={`Open ${g.alt}`}>
                <Img src={g.src} alt={g.alt} />
                <span>{g.cat}</span>
              </button>
            </Reveal>
          ))}
        </div>
      </section>

      <ReelsSection
        dark
        id="reels"
        title="Watch our work on Instagram"
        intro="Four short reels showing how a finish comes together, from the first foam to the final shine check, filmed in our own bay."
      />

      <section className="gl-cta">
        <Reveal as="h2">Want your car to look like this?</Reveal>
        <Reveal as="p" delay={120}>Drive in any day between 9 AM and 7 PM, or call us to arrange pickup and drop.</Reveal>
        <Reveal delay={240} className="gl-cta-actions">
          <a href={business.tel} className="as-btn as-btn-light"><FaPhoneAlt /> {business.phone}</a>
          <a href={business.whatsapp} target="_blank" rel="noreferrer" className="as-btn as-btn-dark"><FaWhatsapp /> WhatsApp us</a>
        </Reveal>
      </section>

      {active && (
        <div className="gl-modal" onClick={() => setActive(null)} role="dialog" aria-modal="true">
          <button className="gl-close" aria-label="Close"><FaTimes /></button>
          <img src={active.src.replace("w=900", "w=1600")} alt={active.alt} onClick={(e) => e.stopPropagation()} />
        </div>
      )}
    </>
  );
}
