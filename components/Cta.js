import Link from "next/link";
import Reveal from "./Reveal";

export default function Cta({
  title = "Let's build something square.",
  text = "Tell us what you're working on. We reply within one business day with a clear next step.",
}) {
  return (
    <section className="cta-sec">
      <div className="container">
        <Reveal>
          <span className="eyebrow">Next step</span>
          <Link href="/contact" className="cta-giant" data-hot>
            <span>{title}</span>
            <i><svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4"><path d="M5 19L19 5M8 5h11v11" /></svg></i>
          </Link>
          <p className="muted cta-text">{text}</p>
        </Reveal>
      </div>
    </section>
  );
}
