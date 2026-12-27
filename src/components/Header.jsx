import { useEffect, useState } from "react";
import Logo from "./Logo";
import { PaletteButton } from "./Palette";
import { nav } from "../lib/data";

export default function Header({ pathname = "/" }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`header ${scrolled ? "header-solid" : ""}`}>
      <div className="container header-in">
        <Logo />
        <nav className="nav" aria-label="Primary">
          {nav.map((n, i) => (
            <a key={n.href} href={n.href} className={pathname.startsWith(n.href) ? "active" : ""}>
              <small>0{i + 1}</small>{n.label}
            </a>
          ))}
          <PaletteButton />
          <a href="/contact" className="btn btn-primary btn-sm nav-cta">Start a project</a>
        </nav>
        <button className="burger" aria-label="Open menu" onClick={() => window.dispatchEvent(new Event("sq-menu"))}>
          <span>Menu</span><i />
        </button>
      </div>
    </header>
  );
}
