import { useEffect, useState } from "react";
import { FaArrowUp, FaWhatsapp, FaPhoneAlt } from "react-icons/fa";
import { business } from "../data/siteData.js";
import "../styles/floating.css";

export default function FloatingActions() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 400);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="fa-stack">
      {showTop && (
        <button className="fa-btn fa-top" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} aria-label="Scroll to top">
          <FaArrowUp />
        </button>
      )}
      <a href={business.tel} className="fa-btn fa-phone" aria-label="Call AutoSpa"><FaPhoneAlt /></a>
      <a href={business.whatsapp} target="_blank" rel="noreferrer" className="fa-btn fa-wa" aria-label="Chat on WhatsApp"><FaWhatsapp /></a>
    </div>
  );
}
