import { Link } from "react-router-dom";
import { FaInstagram, FaFacebookF, FaMapMarkerAlt, FaPhoneAlt, FaEnvelope } from "react-icons/fa";
import { business, navLinks, services } from "../data/siteData.js";
import "../styles/footer.css";

export default function Footer() {
  return (
    <footer className="ft-footer">
      <div className="ft-grid">
        <div className="ft-brand">
          <img src={business.logo} alt="AutoSpa" className="ft-logo" />
          <p>Foam wash, interior cleaning and protective coatings in Kadampazhipuram. Get in. Get clean.</p>
          <div className="ft-social">
            <a href={business.instagram} target="_blank" rel="noreferrer" aria-label="Instagram"><FaInstagram /></a>
            <a href={business.facebook} target="_blank" rel="noreferrer" aria-label="Facebook"><FaFacebookF /></a>
          </div>
        </div>
        <div>
          <h4>Pages</h4>
          <ul>{navLinks.map((l) => <li key={l.to}><Link to={l.to}>{l.label}</Link></li>)}</ul>
        </div>
        <div>
          <h4>Services</h4>
          <ul>{services.slice(0, 5).map((s) => <li key={s.title}><Link to="/services">{s.title}</Link></li>)}</ul>
        </div>
        <div>
          <h4>Visit us</h4>
          <ul className="ft-contact">
            <li><FaMapMarkerAlt /><a href={business.maps} target="_blank" rel="noreferrer">{business.address}</a></li>
            <li><FaPhoneAlt /><a href={business.tel}>{business.phone} / {business.phone2}</a></li>
            <li><FaEnvelope /><a href={`mailto:${business.email}`}>{business.email}</a></li>
          </ul>
        </div>
      </div>
      <div className="ft-bottom">© {new Date().getFullYear()} AutoSpa Kadampazhipuram. All rights reserved.</div>
    </footer>
  );
}
