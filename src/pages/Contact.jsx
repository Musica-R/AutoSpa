import { useState } from "react";
import { FaPhoneAlt, FaWhatsapp, FaEnvelope, FaMapMarkerAlt, FaClock, FaInstagram, FaFacebookF } from "react-icons/fa";
import PageHero from "../components/PageHero.jsx";
import Reveal from "../components/Reveal.jsx";
import { business, services, hours, images } from "../data/siteData.js";
import "../styles/contact.css";

export default function Contact() {
  const [f, setF] = useState({ name: "", phone: "", service: services[0].title, message: "" });
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    const text = `Hello AutoSpa, I am ${f.name} (${f.phone}). I would like to book: ${f.service}. ${f.message}`;
    window.open(`${business.whatsapp}?text=${encodeURIComponent(text)}`, "_blank");
  };

  return (
    <>
      <PageHero title="Contact us" text="Visit, call or send us a WhatsApp message to book." image={images.cta} />
      <section className="as-section ct-wrap">
        <div className="ct-info">
          <Reveal dir="left" className="ct-item"><FaMapMarkerAlt /><div><h3>Address</h3><a href={business.maps} target="_blank" rel="noreferrer">{business.address}</a></div></Reveal>
          <Reveal dir="left" delay={100} className="ct-item"><FaPhoneAlt /><div><h3>Phone</h3><a href={business.tel}>{business.phone}</a> / <a href="tel:+918113077565">{business.phone2}</a></div></Reveal>
          <Reveal dir="left" delay={200} className="ct-item"><FaEnvelope /><div><h3>Email</h3><a href={`mailto:${business.email}`}>{business.email}</a></div></Reveal>
          <Reveal dir="left" delay={300} className="ct-item"><FaClock /><div><h3>Hours</h3><p>{hours[0].time}, all 7 days</p></div></Reveal>
          <Reveal dir="left" delay={400} className="ct-social">
            <a href={business.instagram} target="_blank" rel="noreferrer" aria-label="Instagram"><FaInstagram /></a>
            <a href={business.facebook} target="_blank" rel="noreferrer" aria-label="Facebook"><FaFacebookF /></a>
          </Reveal>
        </div>

        <Reveal dir="right" className="ct-form-box">
          <h2>Book on WhatsApp</h2>
          <form onSubmit={submit} className="ct-form">
            <label>Your name<input required value={f.name} onChange={set("name")} /></label>
            <label>Phone number<input required type="tel" value={f.phone} onChange={set("phone")} /></label>
            <label>Service
              <select value={f.service} onChange={set("service")}>{services.map((s) => <option key={s.title}>{s.title}</option>)}</select>
            </label>
            <label>Message<textarea rows="4" value={f.message} onChange={set("message")} /></label>
            <button type="submit" className="as-btn as-btn-red"><FaWhatsapp /> Send on WhatsApp</button>
          </form>
        </Reveal>
      </section>
      <Reveal className="ct-map">
        <iframe title="AutoSpa location" src={business.mapEmbed} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
      </Reveal>
    </>
  );
}
