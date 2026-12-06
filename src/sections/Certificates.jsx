import { useEffect, useRef, useState } from "react";
import { loopDist } from "../lib/loop";
import Icon from "../components/Icons";
import Rich from "../components/Rich";
import SectionHeading from "../components/SectionHeading";

function cardStyle(d) {
  const ad = Math.abs(d);
  return {
    transform:
      d === 0
        ? "translateX(0) translateZ(60px) rotateY(0deg)"
        : `translateX(${Math.sign(d) * (62 + (ad - 1) * 22)}%) translateZ(${-ad * 140}px) rotateY(${d > 0 ? -38 : 38}deg)`,
    opacity: ad > 2 ? 0 : 1 - ad * 0.2,
    zIndex: 50 - ad,
    filter: `brightness(${1 - ad * 0.3})`,
    pointerEvents: ad > 2 ? "none" : undefined,
  };
}

export default function Certificates({ certificates, heading, focusId }) {
  const total = certificates.length;
  const [active, setActive] = useState(Math.min(1, total - 1));
  const go = (i) => setActive(((i % total) + total) % total);
  useEffect(() => {
    const i = certificates.findIndex((c) => c.id === focusId);
    if (i >= 0) setActive(i);
  }, [focusId, certificates]);
  const cert = certificates[Math.min(active, total - 1)];

  if (!cert) return null;

  // Geser kiri/kanan (sentuh atau seret mouse) untuk berpindah sertifikat.
  const swipe = useRef(null);
  const onPointerDown = (e) => {
    swipe.current = { x: e.clientX, y: e.clientY, moved: false };
    // Dengarkan di window: jari/mouse sering dilepas di luar carousel.
    const up = (ev) => {
      window.removeEventListener("pointerup", up);
      onPointerUp(ev);
    };
    window.addEventListener("pointerup", up);
  };
  const onPointerMove = (e) => {
    if (swipe.current && Math.abs(e.clientX - swipe.current.x) > 8) swipe.current.moved = true;
  };
  const onPointerUp = (e) => {
    const s = swipe.current;
    if (!s) return;
    const dx = e.clientX - s.x;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(e.clientY - s.y)) go(active + (dx < 0 ? 1 : -1));
    else s.moved = false;
  };
  const onClickCapture = (e) => {
    if (!swipe.current?.moved) return;
    e.stopPropagation();
    swipe.current = null;
  };

  const onKeyDown = (e) => {
    if (e.key === "ArrowRight") go(active + 1);
    if (e.key === "ArrowLeft") go(active - 1);
  };

  return (
    <section id="certificates" className="sec">
      <div className="wrap">
        <SectionHeading index="04" label="Prestasi & Sertifikat">
          <Rich text={heading} />
        </SectionHeading>

        <div
          className="cf"
          onKeyDown={onKeyDown}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerCancel={() => (swipe.current = null)}
          onClickCapture={onClickCapture}
          data-reveal=""
        >
          {certificates.map((c, i) => (
            <button
              type="button"
              key={c.id}
              className="cf-item"
              style={cardStyle(loopDist(i, active, total))}
              onClick={() => go(i)}
              aria-label={`Sertifikat ${c.title}`}
              aria-current={i === active ? "true" : undefined}
              tabIndex={i === active ? 0 : -1}
            >
              <img src={c.src} alt={`Sertifikat ${c.title}`} loading="lazy" draggable="false" />
            </button>
          ))}
        </div>

        <div className="cf-cap">
          <div>
            <span className="mono mono-cap" aria-live="polite">
              {cert.issuer} · {cert.year}
            </span>
            <h3>{cert.title}</h3>
            <p>{cert.desc}</p>
          </div>
        </div>

        <div className="cf-ctrl">
          <button type="button" className="rbtn" onClick={() => go(active - 1)} aria-label="Sertifikat sebelumnya">
            <Icon name="chevronLeft" size={20} />
          </button>
          <div className="dots">
          {certificates.map((c, i) => (
            <button
              type="button"
              key={c.id}
              className={`dot ${i === active ? "on" : ""}`}
              onClick={() => go(i)}
              aria-label={`Ke sertifikat ${i + 1}`}
              aria-current={i === active ? "true" : undefined}
            >
              <i />
            </button>
          ))}
          </div>
          <button type="button" className="rbtn" onClick={() => go(active + 1)} aria-label="Sertifikat berikutnya">
            <Icon name="chevronRight" size={20} />
          </button>
        </div>
      </div>
    </section>
  );
}
