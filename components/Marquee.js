"use client";
import { useEffect, useRef } from "react";

// Giant type ribbon whose speed and skew react to scroll velocity.
export default function Marquee({ words }) {
  const track = useRef(null);

  useEffect(() => {
    let x = 0, v = 0, last = window.scrollY, raf;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const loop = () => {
      const dy = window.scrollY - last; last = window.scrollY;
      v += (dy - v) * 0.1;
      const el = track.current;
      if (el && !reduce) {
        x -= 1.1 + Math.abs(v) * 0.5;
        const half = el.scrollWidth / 2;
        if (x <= -half) x += half;
        el.style.transform = `translate3d(${x}px,0,0) skewX(${Math.max(-12, Math.min(12, -v * 0.5))}deg)`;
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, []);

  const row = words.map((w, i) => (
    <span key={i} className={i % 2 ? "solid" : ""}>{w}<em>◆</em></span>
  ));
  return (
    <div className="mq" aria-hidden="true">
      <div className="mq-track" ref={track}>{row}{row}{row}{row}</div>
    </div>
  );
}
