"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { company } from "@/lib/data";

const items = [
  { label: "Home", hint: "/", go: "/" },
  { label: "Services", hint: "/services", go: "/services" },
  { label: "Work & case studies", hint: "/work", go: "/work" },
  { label: "Company", hint: "/about", go: "/about" },
  { label: "Careers", hint: "/careers", go: "/careers" },
  { label: "Start a project", hint: "/contact", go: "/contact" },
  { label: "Email the team", hint: company.email, href: `mailto:${company.email}` },
  { label: "Copy email address", hint: "clipboard", copy: company.email },
];

export function PaletteButton() {
  return (
    <button className="kbd-btn" data-hot onClick={() => window.dispatchEvent(new Event("sq-palette"))} aria-label="Open command menu">
      <span>Menu</span><kbd>Ctrl K</kbd>
    </button>
  );
}

export default function Palette() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const [idx, setIdx] = useState(0);
  const [note, setNote] = useState("");
  const input = useRef(null);

  const list = useMemo(() => items.filter((i) => i.label.toLowerCase().includes(q.toLowerCase())), [q]);

  useEffect(() => {
    const toggle = () => { setOpen((o) => !o); setQ(""); setIdx(0); setNote(""); };
    const key = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); toggle(); }
      else if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", key);
    window.addEventListener("sq-palette", toggle);
    return () => { window.removeEventListener("keydown", key); window.removeEventListener("sq-palette", toggle); };
  }, []);

  useEffect(() => { if (open) setTimeout(() => input.current?.focus(), 30); }, [open]);

  const run = (it) => {
    if (!it) return;
    if (it.copy) { navigator.clipboard?.writeText(it.copy); setNote("Copied to clipboard"); return; }
    if (it.href) { window.location.href = it.href; return; }
    setOpen(false);
    router.push(it.go);
  };

  const onKey = (e) => {
    if (e.key === "ArrowDown") { e.preventDefault(); setIdx((i) => Math.min(i + 1, list.length - 1)); }
    if (e.key === "ArrowUp") { e.preventDefault(); setIdx((i) => Math.max(i - 1, 0)); }
    if (e.key === "Enter") run(list[idx]);
  };

  if (!open) return null;
  return (
    <div className="pal-back" onMouseDown={() => setOpen(false)}>
      <div className="pal" onMouseDown={(e) => e.stopPropagation()} role="dialog" aria-label="Command menu">
        <input ref={input} value={q} onChange={(e) => { setQ(e.target.value); setIdx(0); }} onKeyDown={onKey} placeholder="Jump to…  or type a command" />
        <ul>
          {list.map((it, i) => (
            <li key={it.label} className={i === idx ? "on" : ""} onMouseEnter={() => setIdx(i)} onClick={() => run(it)}>
              <span>{it.label}</span><small>{it.hint}</small>
            </li>
          ))}
          {!list.length && <li className="none">Nothing found. Try “services”.</li>}
        </ul>
        <div className="pal-foot"><span>{note || "↑↓ navigate"}</span><span>↵ select · esc close</span></div>
      </div>
    </div>
  );
}
