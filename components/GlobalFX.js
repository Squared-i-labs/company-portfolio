"use client";
import { useEffect, useRef } from "react";

// Site-wide polish: cursor ring, card spotlight, magnetic buttons, scroll progress.
export default function GlobalFX() {
  const ring = useRef(null);
  const dot = useRef(null);
  const bar = useRef(null);

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    let mx = -100, my = -100, rx = -100, ry = -100, raf, magnet = null;

    const reset = (m) => { if (m) m.style.transform = ""; };

    const onMove = (e) => {
      mx = e.clientX; my = e.clientY;
      const t = e.target;
      if (!(t instanceof Element)) return;
      const card = t.closest(".card");
      if (card) {
        const r = card.getBoundingClientRect();
        card.style.setProperty("--mx", `${e.clientX - r.left}px`);
        card.style.setProperty("--my", `${e.clientY - r.top}px`);
      }
      if (ring.current) ring.current.classList.toggle("hot", !!t.closest("a, button, .job, [data-hot]"));
      if (fine) {
        const b = t.closest(".btn");
        if (b !== magnet) { reset(magnet); magnet = b; }
        if (b) {
          const r = b.getBoundingClientRect();
          const dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2);
          b.style.transform = `translate(${dx * 0.18}px, ${dy * 0.3}px)`;
        }
      }
    };

    const loop = () => {
      rx += (mx - rx) * 0.2; ry += (my - ry) * 0.2;
      if (ring.current) ring.current.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
      if (dot.current) dot.current.style.transform = `translate3d(${mx}px, ${my}px, 0)`;
      raf = requestAnimationFrame(loop);
    };

    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (bar.current) bar.current.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`;
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    if (fine) raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <>
      <div ref={bar} className="progress" />
      <div ref={ring} className="cursor-ring" aria-hidden="true" />
      <div ref={dot} className="cursor-dot" aria-hidden="true" />
    </>
  );
}
