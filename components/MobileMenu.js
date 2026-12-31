"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { LogoMark } from "./Logo";
import { company, nav } from "@/lib/data";

// Full-screen menu for phones. Opens with a circular reveal from the header button.
export default function MobileMenu() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const toggle = () => setOpen((o) => !o);
    window.addEventListener("sq-menu", toggle);
    return () => window.removeEventListener("sq-menu", toggle);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  const links = [{ href: "/", label: "Home" }, ...nav, { href: "/contact", label: "Contact" }];

  return (
    <div className={`mm ${open ? "mm-open" : ""}`} aria-hidden={!open}>
      <LogoMark size={260} className="mm-mark" />
      <button className="mm-close" onClick={() => setOpen(false)} aria-label="Close menu">
        <span /><span />
      </button>
      <nav className="mm-links" aria-label="Mobile">
        {links.map((l, i) => (
          <Link key={l.href} href={l.href} tabIndex={open ? 0 : -1} style={{ "--i": i }} className={pathname === l.href ? "on" : ""}>
            <small>0{i + 1}</small>
            <span>{l.label}</span>
          </Link>
        ))}
      </nav>
      <div className="mm-foot">
        <a href={`mailto:${company.email}`}>{company.email}</a>
        <a href={`tel:${company.phone.replace(/\s/g, "")}`}>{company.phone}</a>
        <span>{company.address}</span>
      </div>
    </div>
  );
}
