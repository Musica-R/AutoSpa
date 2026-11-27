import { useEffect, useState } from "react";
import { NavLink, Link } from "react-router-dom";
import { FaBars, FaTimes, FaPhoneAlt } from "react-icons/fa";
import { business, navLinks } from "../data/siteData.js";
import "../styles/navbar.css";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => (document.body.style.overflow = "");
  }, [open]);

  useEffect(() => {
    const onResize = () => window.innerWidth > 768 && setOpen(false);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  return (
    <header className={`nav-header ${scrolled ? "nav-scrolled" : ""}`}>
      <div className="nav-topbar">
        <span>Open daily 9 AM – 7 PM</span>
        <a href={business.tel}>Call {business.phone}</a>
      </div>
      <nav className="nav-bar" aria-label="Main">
        <Link to="/" className="nav-logo" onClick={() => setOpen(false)}>
          <img src={business.logo} alt="AutoSpa – Get in... Get clean" />
        </Link>

        {open && <div className="nav-backdrop" onClick={() => setOpen(false)} aria-hidden="true" />}
        <ul className={`nav-links ${open ? "nav-open" : ""}`}>
          {navLinks.map((l) => (
            <li key={l.to}>
              <NavLink to={l.to} end={l.to === "/"} onClick={() => setOpen(false)} className={({ isActive }) => (isActive ? "nav-link nav-active" : "nav-link")}>
                {l.label}
              </NavLink>
            </li>
          ))}
          <li className="nav-cta-mobile">
            <a href={business.tel} className="nav-cta"><FaPhoneAlt /> Call now</a>
          </li>
        </ul>

        <a href={business.tel} className="nav-cta nav-cta-desktop"><FaPhoneAlt /> Call now</a>
        <button className="nav-toggle" onClick={() => setOpen(!open)} aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open}>
          {open ? <FaTimes /> : <FaBars />}
        </button>
      </nav>
    </header>
  );
}
