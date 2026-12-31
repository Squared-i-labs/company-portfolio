"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import IsoBlocks from "./IsoBlocks";
import Icon from "./Icon";
import { services } from "@/lib/data";

const base = { product: 24, ai: 32, cloud: 18, security: 16, design: 14, modernize: 28 };
const scales = [
  { name: "MVP", mult: 1, wk: 1, team: 1 },
  { name: "Growth", mult: 2.2, wk: 1.6, team: 1.5 },
  { name: "Enterprise", mult: 4.5, wk: 2.4, team: 2.2 },
];
const spots = [[0, 0], [1, 0], [2, 0], [0, 1], [1, 1], [2, 1]];

function useTween(value) {
  const [v, setV] = useState(value);
  const cur = useRef(value);
  useEffect(() => {
    let raf;
    const tick = () => {
      cur.current += (value - cur.current) * 0.15;
      if (Math.abs(value - cur.current) < 0.05) cur.current = value;
      setV(cur.current);
      if (cur.current !== value) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [value]);
  return v;
}

export default function Estimator() {
  const [sel, setSel] = useState(["product"]);
  const [scale, setScale] = useState(1);
  const toggle = (id) => setSel((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));

  const sc = scales[scale];
  const n = sel.length;
  const sum = sel.reduce((a, id) => a + base[id], 0);
  const est = n ? sum * sc.mult * (1 - 0.05 * (n - 1)) : 0;
  const low = Math.round((est * 0.85) / 5) * 5;
  const high = Math.round((est * 1.2) / 5) * 5;
  const weeks = n ? Math.round(6 + n * 2.5 * sc.wk) : 0;
  const team = n ? Math.min(Math.round(2 + n * sc.team), 14) : 0;

  const tLow = useTween(low), tHigh = useTween(high), tWeeks = useTween(weeks), tTeam = useTween(team);

  const cells = [];
  services.forEach((s, i) => {
    if (!sel.includes(s.id)) return;
    const [x, y] = spots[i];
    const h = 1 + scale + (i % 2);
    for (let z = 0; z < h; z++) cells.push([x, y, z]);
  });

  const brief = `Services: ${sel.map((id) => services.find((s) => s.id === id).title).join(", ") || "none selected"}. Scale: ${sc.name}. Indicative budget $${low}k – $${high}k over ~${weeks} weeks.`;

  return (
    <div className="est">
      <div className="est-ctl">
        <h3 className="est-h">01 · What do you need?</h3>
        <div className="chips">
          {services.map((s) => (
            <button key={s.id} data-hot className={`chip-btn ${sel.includes(s.id) ? "on" : ""}`} onClick={() => toggle(s.id)} aria-pressed={sel.includes(s.id)}>
              <Icon name={s.icon} size={18} />{s.title}
            </button>
          ))}
        </div>
        <h3 className="est-h">02 · How big is the ambition?</h3>
        <div className="seg">
          {scales.map((s, i) => (
            <button key={s.name} data-hot className={i === scale ? "on" : ""} onClick={() => setScale(i)}>{s.name}</button>
          ))}
        </div>
        <div className="est-out">
          <div><small>Indicative budget</small><strong>${Math.round(tLow)}k – ${Math.round(tHigh)}k</strong></div>
          <div><small>Timeline</small><strong>{Math.round(tWeeks)} wks</strong></div>
          <div><small>Squad</small><strong>{Math.round(tTeam)} people</strong></div>
        </div>
        <p className="muted est-note">Illustrative only. Every project is scoped properly after a discovery call.</p>
        <Link href={`/contact?brief=${encodeURIComponent(brief)}`} className="btn btn-primary">Send this brief <Icon name="arrow" size={18} /></Link>
      </div>
      <div className="est-viz" aria-hidden="true">
        <span className="viz-label">YOUR PROJECT / LIVE PREVIEW</span>
        {cells.length ? <IsoBlocks cells={cells} a={34} /> : <p className="muted">Select a service to start building.</p>}
      </div>
    </div>
  );
}
