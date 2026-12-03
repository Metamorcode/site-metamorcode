import { useEffect, useRef, useState } from "react";
import { useLang } from "@/i18n";
import { tourSlides } from "./images";
import Icon from "./Icon";

export default function ProductTour() {
  const { t } = useLang();
  const tt = t.home.tour;
  const [index, setIndex] = useState(0);
  const [open, setOpen] = useState(false);
  const closeRef = useRef(null);
  const openerRef = useRef(null);
  const touchX = useRef(null);
  // Deslizar o dedo para o lado muda de ecrã (telemóvel e tablet).
  const swipe = {
    onTouchStart: (e) => { touchX.current = e.touches[0].clientX; },
    onTouchEnd: (e) => {
      if (touchX.current === null) return;
      const dx = e.changedTouches[0].clientX - touchX.current;
      touchX.current = null;
      if (Math.abs(dx) > 50) setIndex((i) => (i + (dx < 0 ? 1 : -1) + n) % n);
    },
  };
  const n = tourSlides.length;
  const go = (i) => setIndex((i + n) % n);
  const current = { ...tourSlides[index], ...tt.slides[index] };
  const group = current.g;
  const inGroup = tourSlides.map((s, i) => i).filter((i) => tourSlides[i].g === group);

  useEffect(() => {
    if (!open) return;
    closeRef.current?.focus();
    const onKey = (e) => {
      if (e.key === "Escape") setOpen(false);
      if (e.key === "ArrowRight") setIndex((i) => (i + 1) % n);
      if (e.key === "ArrowLeft") setIndex((i) => (i - 1 + n) % n);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    const opener = openerRef.current;
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      opener?.focus();
    };
  }, [open, n]);

  return (
    <section id="produto" className="mc-section mc-container">
      <h2 className="mc-h2">{tt.title}</h2>
      <p className="mc-lead">{tt.text}</p>

      <div role="group" aria-label={tt.groupsLabel} className="mc-pills">
        {tt.groups.map((label, gi) => (
          <button
            key={label}
            type="button"
            aria-pressed={gi === group}
            className={"mc-pill" + (gi === group ? " is-active" : "")}
            onClick={() => go(tourSlides.findIndex((s) => s.g === gi))}
          >
            {label}
          </button>
        ))}
      </div>

      <div role="group" aria-label={tt.screensLabel} className="mc-nums">
        {inGroup.map((i, k) => (
          <button
            key={i}
            type="button"
            aria-label={`${tt.screen} ${k + 1}: ${tt.slides[i].label}`}
            aria-pressed={i === index}
            className={"mc-num" + (i === index ? " is-active" : "")}
            onClick={() => go(i)}
          >
            {k + 1}
          </button>
        ))}
      </div>

      <div className="mc-tour">
        <div className="mc-tour__text">
          <p className="mc-kicker">{current.label}</p>
          <h3>{current.title}</h3>
          <p>{current.text}</p>
          <button type="button" className="mc-btn mc-btn--outline" onClick={(e) => { openerRef.current = e.currentTarget; setOpen(true); }}>
            {tt.open}
          </button>
        </div>
        <button
          type="button"
          className="mc-tour__frame"
          {...swipe}
          onClick={(e) => { openerRef.current = e.currentTarget; setOpen(true); }}
          aria-label={`${tt.zoomLabel}: ${current.label}`}
        >
          <span className="mc-browserbar" aria-hidden="true"><i /><i /><i /></span>
          <img src={current.img} alt="" decoding="async" />
          <span className="mc-tour__zoom" aria-hidden="true">
            <Icon name="expand" size={16} stroke={2.4} />
            {tt.zoom}
          </span>
        </button>
      </div>

      {open && (
        <div
          className="mc-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={current.label}
          onClick={(e) => e.target === e.currentTarget && setOpen(false)}
        >
          <div className="mc-lightbox__card">
            <button ref={closeRef} type="button" className="mc-lightbox__close" onClick={() => setOpen(false)} aria-label={tt.close}>
              <Icon name="close" size={20} stroke={2.4} />
            </button>
            <div className="mc-lightbox__scroll" {...swipe}>
              <img src={current.img} alt={`MetaSenior: ${current.label}`} />
            </div>
            <p className="mc-lightbox__hint">{tt.panHint}</p>
            <div className="mc-lightbox__info">
              <div>
                <p className="mc-kicker">{current.label}</p>
                <h3>{current.title}</h3>
                <p>{current.text}</p>
              </div>
              <div className="mc-row">
                <button type="button" className="mc-btn mc-btn--outline" onClick={() => go(index - 1)}>{tt.prev}</button>
                <button type="button" className="mc-btn" onClick={() => go(index + 1)}>{tt.next}</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
