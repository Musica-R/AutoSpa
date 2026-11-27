import { useEffect, useRef, useState } from "react";
import { FaInstagram, FaPlay, FaCheckCircle, FaHandPointer } from "react-icons/fa";
import Reveal from "./Reveal.jsx";
import { business, reels, instaPoints } from "../data/siteData.js";
import "../styles/reels.css";

/* One phone-style card.
   - the embed mounts when the card is mostly on screen (or when tapped)
   - it is removed again as soon as the card scrolls out of view, which stops the video
   - only one reel can be live at a time */
function ReelCard({ reel, index, activeId, setActiveId }) {
  const ref = useRef(null);
  const live = activeId === reel.id;

  useEffect(() => {
    const el = ref.current;
    if (!el || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.intersectionRatio < 0.1) {
          setActiveId((cur) => (cur === reel.id ? null : cur)); // scrolled away: stop
        }
      },
      { threshold: [0, 0.1] }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [reel.id, setActiveId]);

  return (
    <Reveal delay={(index % 4) * 120} className="ig-card">
      <div className="ig-phone" ref={ref}>
        <span className="ig-notch" aria-hidden="true" />
        <div className="ig-frame">
          {live ? (
            <iframe
              src={`https://www.instagram.com/reel/${reel.id}/embed/`}
              title={reel.title}
              scrolling="no"
              allow="encrypted-media; picture-in-picture; fullscreen"
              allowFullScreen
            />
          ) : (
            <button className="ig-poster" onClick={() => setActiveId(reel.id)} aria-label={`Play ${reel.title}`}>
              <span className="ig-poster-no">0{index + 1}</span>
              <span className="ig-play"><FaPlay /></span>
              <span className="ig-poster-label">{reel.label}</span>
              <span className="ig-poster-tap">Tap to play</span>
            </button>
          )}
        </div>
      </div>
      <a className="ig-watch" href={`https://www.instagram.com/reel/${reel.id}/`} target="_blank" rel="noreferrer">
        <FaInstagram /> Open on Instagram
      </a>
    </Reveal>
  );
}

export default function ReelsSection({ title, intro, dark = false, id }) {
  const [activeId, setActiveId] = useState(null);

  return (
    <section id={id} className={`as-section ig-section ${dark ? "as-dark ig-dark" : ""}`}>
      <span className="ig-bg ig-bg-1" aria-hidden="true" />
      <span className="ig-bg ig-bg-2" aria-hidden="true" />

      <div className="ig-head">
        <Reveal as="span" className="ig-eyebrow"><FaInstagram /> On Instagram</Reveal>
        <Reveal as="h2" delay={100} className="as-title">{title}</Reveal>
        {intro && <Reveal as="p" delay={180} className="ig-intro">{intro}</Reveal>}
        <ul className="ig-points">
          {instaPoints.map((p, i) => (
            <Reveal as="li" key={p} delay={260 + i * 100}><FaCheckCircle /> {p}</Reveal>
          ))}
        </ul>
      </div>

      <div className="ig-track">
        {reels.map((r, i) => (
          <ReelCard key={r.id} reel={r} index={i} activeId={activeId} setActiveId={setActiveId} />
        ))}
      </div>
      <p className="ig-swipe"><FaHandPointer /> Swipe to see more reels</p>

      <Reveal className="as-center ig-follow">
        <a href={business.instagram} target="_blank" rel="noreferrer" className="as-btn as-btn-red">
          <FaInstagram /> Follow us on Instagram
        </a>
      </Reveal>
    </section>
  );
}
