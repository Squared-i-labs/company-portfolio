import Link from "next/link";
import Logo from "./Logo";
import { company, nav, services } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <Logo />
          <p className="muted footer-blurb">{company.tagline} A software engineering company building the systems modern businesses run on.</p>
        </div>
        <div>
          <h4>Services</h4>
          {services.slice(0, 5).map((s) => (
            <Link key={s.id} href="/services">{s.title}</Link>
          ))}
        </div>
        <div>
          <h4>Company</h4>
          {nav.map((n) => (
            <Link key={n.href} href={n.href}>{n.label}</Link>
          ))}
          <Link href="/contact">Contact</Link>
        </div>
        <div>
          <h4>Reach us</h4>
          <a href={`mailto:${company.email}`}>{company.email}</a>
          <a href={`tel:${company.phone.replace(/\s/g, "")}`}>{company.phone}</a>
          <span className="muted">{company.address}</span>
        </div>
      </div>
      <div className="footer-giant" aria-hidden="true">squared<span>-i</span></div>
      <div className="container footer-bar">
        <span>© 2026 squared-i (Pvt) Ltd. All rights reserved.</span>
        <span>Privacy · Terms · Security</span>
      </div>
    </footer>
  );
}
