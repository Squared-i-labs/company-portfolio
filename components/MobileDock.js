"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import Icon from "./Icon";

const tabs = [
  { href: "/", label: "Home", icon: "grid" },
  { href: "/services", label: "Services", icon: "cube" },
  { href: "/contact", label: "Start", icon: "arrow", cta: true },
  { href: "/work", label: "Work", icon: "layers" },
];

// App-style bottom navigation for phones. Slides away while scrolling down.
export default function MobileDock() {
  const pathname = usePathname();
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (Math.abs(y - last) > 8) { setHidden(y > last && y > 160); last = y; }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav className={`dock ${hidden ? "dock-hide" : ""}`} aria-label="Quick navigation">
      {tabs.map((t) => {
        const on = t.href === "/" ? pathname === "/" : pathname.startsWith(t.href);
        return (
          <Link key={t.href} href={t.href} className={`${t.cta ? "dock-cta" : ""} ${on && !t.cta ? "on" : ""}`}>
            <Icon name={t.icon} size={t.cta ? 24 : 20} />
            <span>{t.label}</span>
          </Link>
        );
      })}
      <button onClick={() => window.dispatchEvent(new Event("sq-menu"))} aria-label="Open menu">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"><path d="M4 8h16M4 16h10" /></svg>
        <span>More</span>
      </button>
    </nav>
  );
}
