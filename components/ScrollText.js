"use client";
import { useEffect, useRef } from "react";

// Paragraph whose words light up as it scrolls through the viewport.
export default function ScrollText({ text }) {
  const ref = useRef(null);
  const words = text.split(" ");

  useEffect(() => {
    const el = ref.current;
    const update = () => {
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = (vh * 0.8 - r.top) / (r.height + vh * 0.3);
      el.style.setProperty("--p", Math.min(Math.max(p, 0), 1).toFixed(4));
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => { window.removeEventListener("scroll", update); window.removeEventListener("resize", update); };
  }, []);

  return (
    <p ref={ref} className="scroll-text" style={{ "--n": words.length }}>
      {words.map((w, i) => (
        <span key={i} style={{ "--i": i }}>{w} </span>
      ))}
    </p>
  );
}
