import Link from "next/link";
import Reveal from "@/components/Reveal";
import PageHero from "@/components/PageHero";
import Icon from "@/components/Icon";
import { jobs, perks } from "@/lib/data";

export const metadata = { title: "Careers" };

export default function Careers() {
  return (
    <>
      <PageHero
        eyebrow="Careers"
        title={<>Do the best work of <span className="grad">your career.</span></>}
        text="Join a team of curious, kind and exacting people building software that matters."
      />
      <section className="section">
        <div className="container">
          <Reveal className="sec-head">
            <span className="eyebrow">Why squared-i</span>
            <h2>Built for people who love their craft.</h2>
          </Reveal>
          <div className="grid-4">
            {perks.map((p, i) => (
              <Reveal key={p.title} delay={i * 80}>
                <div className="card" style={{ height: "100%" }}>
                  <h3 style={{ marginBottom: 10 }}>{p.title}</h3>
                  <p className="muted" style={{ fontSize: ".95rem" }}>{p.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <section className="section" style={{ background: "var(--bg-2)" }}>
        <div className="container">
          <Reveal className="sec-head">
            <span className="eyebrow">Open roles</span>
            <h2>{jobs.length} positions open.</h2>
          </Reveal>
          <div className="jobs">
            {jobs.map((j, i) => (
              <Reveal key={j.title} delay={i * 60}>
                <Link href="/contact" className="job">
                  <b>{j.title}</b>
                  <span className="muted">{j.team}</span>
                  <span className="muted">{j.location} · {j.type}</span>
                  <Icon name="arrow" />
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
