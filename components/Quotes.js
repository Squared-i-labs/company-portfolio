"use client";
import { useEffect, useState } from "react";

export default function Quotes({ items }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    const id = setTimeout(() => setI((n) => (n + 1) % items.length), 7000);
    return () => clearTimeout(id);
  }, [i, items.length]);
  const q = items[i];
  return (
    <div className="quotes">
      <blockquote key={i} className="q-in">“{q.quote}”</blockquote>
      <div className="q-foot">
        <div className="who"><span className="avatar">{q.name[0]}</span><span><b>{q.name}</b><small>{q.role}</small></span></div>
        <div className="q-nav">
          {items.map((_, n) => (
            <button key={n} aria-label={`Quote ${n + 1}`} onClick={() => setI(n)} className={n === i ? "on" : ""}>
              <i />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
