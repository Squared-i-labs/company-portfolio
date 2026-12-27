"use client";
import { useEffect, useRef } from "react";

// Vertical scrolling drives a horizontal track (desktop). On small screens it stacks.
export default function HScroll({ children }) {
  const outer = useRef(null);
  const track = useRef(null);
  const bar = useRef(null);

  useEffect(() => {
    const o = outer.current, t = track.current;
    const mq = window.matchMedia("(max-width: 900px)");
    const update = () => {
      if (mq.matches) return;
      const dist = t.scrollWidth - window.innerWidth;
      const total = o.offsetHeight - window.innerHeight;
      const p = Math.min(Math.max(-o.getBoundingClientRect().top / total, 0), 1);
      t.style.transform = `translate3d(${-p * dist}px,0,0)`;
      if (bar.current) bar.current.style.transform = `scaleX(${p})`;
    };
    const measure = () => {
      if (mq.matches) { o.style.height = ""; t.style.transform = ""; return; }
      o.style.height = `${t.scrollWidth - window.innerWidth + window.innerHeight}px`;
      update();
    };
    // Phones: native swipe with scroll-snap; only the progress bar is driven here.
    const onSwipe = () => {
      if (!mq.matches || !bar.current) return;
      const max = t.scrollWidth - t.clientWidth;
      bar.current.style.transform = `scaleX(${max > 0 ? t.scrollLeft / max : 0})`;
    };
    t.addEventListener("scroll", onSwipe, { passive: true });
    measure();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", measure);
    return () => { t.removeEventListener("scroll", onSwipe); window.removeEventListener("scroll", update); window.removeEventListener("resize", measure); };
  }, []);

  return (
    <div ref={outer} className="hs-outer">
      <div className="hs-sticky">
        <div ref={track} className="hs-track">{children}</div>
        <div className="hs-bar"><i ref={bar} /></div>
      </div>
    </div>
  );
}
