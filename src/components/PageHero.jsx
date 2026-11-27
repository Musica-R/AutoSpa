import Reveal from "./Reveal.jsx";
import "../styles/pagehero.css";

export default function PageHero({ title, text, image }) {
  return (
    <section className="ph-hero" style={{ backgroundImage: `linear-gradient(105deg, rgba(35,31,32,.95) 45%, rgba(35,31,32,.55)), url(${image})` }}>
      <div className="ph-inner">
        <Reveal as="h1">{title}</Reveal>
        <Reveal as="p" delay={150}>{text}</Reveal>
      </div>
      <span className="ph-slash" aria-hidden="true" />
    </section>
  );
}
