"use client";
import { useEffect, useState } from "react";

// First-visit intro: the mark draws itself, then the curtain lifts.
export default function Preloader() {
  const [phase, setPhase] = useState("draw"); // draw -> out -> gone
  const [pct, setPct] = useState(0);

  useEffect(() => {
    const done = () => { document.documentElement.dataset.loaded = "1"; };
    let seen = false;
    try { seen = sessionStorage.getItem("sq-intro") === "1"; } catch {}
    if (seen) { setPhase("gone"); done(); return; }
    try { sessionStorage.setItem("sq-intro", "1"); } catch {}
    const t0 = performance.now();
    let raf;
    const tick = (t) => {
      const p = Math.min((t - t0) / 1800, 1);
      setPct(Math.round(p * 100));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    const a = setTimeout(() => { setPhase("out"); done(); }, 2000);
    const b = setTimeout(() => setPhase("gone"), 2900);
    return () => { cancelAnimationFrame(raf); clearTimeout(a); clearTimeout(b); };
  }, []);

  if (phase === "gone") return null;
  return (
    <div className={`pre ${phase === "out" ? "pre-out" : ""}`} aria-hidden="true">
      <svg viewBox="120 90 810 850" className="pre-mark">
        <g fill="none" strokeWidth="74" strokeLinecap="round" strokeLinejoin="round">
          <path pathLength="1" d="M725 262 L510 140 L185 320 L488 492" stroke="#2BB8F6" />
          <path pathLength="1" d="M185 330 V700 L512 888 L840 700 V468" stroke="#1F4FE0" />
          <path pathLength="1" d="M512 520 V880 M512 520 L680 425" stroke="#1F4FE0" />
        </g>
        <g className="pre-dot">
          <polygon points="768,290 840,250 912,292 840,332" fill="#2BB8F6" />
          <polygon points="768,290 840,332 840,410 768,368" fill="#2BB8F6" />
          <polygon points="840,332 912,292 912,370 840,410" fill="#1F4FE0" />
        </g>
      </svg>
      <div className="pre-meta"><span>squared-i</span><span>{String(pct).padStart(3, "0")}</span></div>
    </div>
  );
}
