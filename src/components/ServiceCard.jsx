import Reveal from "./Reveal.jsx";
import Img from "./Img.jsx";

export default function ServiceCard({ s, index }) {
  const Icon = s.icon;
  return (
    <Reveal dir="right" delay={(index % 4) * 120} className="sv-card">
      <div className="sv-media">
        <Img src={s.img} alt={s.title} />
        <span className="sv-icon"><Icon /></span>
      </div>
      <div className="sv-body">
        <h3>{s.title}</h3>
        <p>{s.text}</p>
        {s.points && (
          <ul className="sv-points">
            {s.points.map((pt) => <li key={pt}>{pt}</li>)}
          </ul>
        )}
      </div>
    </Reveal>
  );
}
