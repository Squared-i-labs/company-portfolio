import Reveal from "@/components/Reveal";
import PageHero from "@/components/PageHero";
import Counter from "@/components/Counter";
import Cta from "@/components/Cta";
import { LogoMark } from "@/components/Logo";
import { values, team, stats } from "@/lib/data";

export const metadata = { title: "Company" };

const milestones = [
  { y: "2018", t: "Founded in Colombo by a team of four engineers with a bias for craft." },
  { y: "2020", t: "Opened our first international engagement, delivering a logistics platform across 3 countries." },
  { y: "2022", t: "Launched the AI & Data practice and reached 25 team members." },
  { y: "2024", t: "Achieved ISO 27001 certification and SOC 2 Type II compliance." },
  { y: "2026", t: "Serving clients in 14 countries with 38 engineers, designers and strategists." },
];

export default function About() {
  return (
    <>
      <PageHero
        eyebrow="Company"
        title={<>Small team. <span className="grad">Squared ambition.</span></>}
        text="We started squared-i on a simple belief: great software comes from small, senior teams who care about the details."
      />
      <section className="section">
        <div className="container split">
          <Reveal>
            <span className="eyebrow">Our mission</span>
            <h2 style={{ marginTop: 16 }}>Make powerful technology feel simple.</h2>
            <p>
              Every business is becoming a software business. We help teams turn complex ideas into reliable products,
              combining deep engineering with sharp design and a relentless focus on outcomes.
            </p>
            <p>
              The name says it all: intelligence, applied twice. Once in how we build, and again in what we build for you.
            </p>
          </Reveal>
          <Reveal delay={120} className="mission-art"><LogoMark size={190} /></Reveal>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="stats">
            {stats.map((s) => (
              <div className="stat" key={s.label}>
                <strong className="grad"><Counter value={s.value} suffix={s.suffix} decimals={s.decimals} /></strong>
                <span>{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ background: "var(--bg-2)" }}>
        <div className="container">
          <Reveal className="sec-head">
            <span className="eyebrow">Principles</span>
            <h2>What we stand for.</h2>
          </Reveal>
          <div className="grid-4">
            {values.map((v, i) => (
              <Reveal key={v.title} delay={i * 80}>
                <div className="card" style={{ height: "100%" }}>
                  <h3 style={{ marginBottom: 10 }}>{v.title}</h3>
                  <p className="muted" style={{ fontSize: ".95rem" }}>{v.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container split" style={{ alignItems: "start" }}>
          <Reveal>
            <span className="eyebrow">Our journey</span>
            <h2 style={{ marginTop: 16 }}>Eight years of building.</h2>
          </Reveal>
          <Reveal className="timeline">
            {milestones.map((m) => (
              <div className="tl" key={m.y}><b>{m.y}</b><p>{m.t}</p></div>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="section" style={{ background: "var(--bg-2)" }}>
        <div className="container">
          <Reveal className="sec-head">
            <span className="eyebrow">Leadership</span>
            <h2>The people behind the product.</h2>
          </Reveal>
          <div className="grid-4">
            {team.map((p, i) => (
              <Reveal key={p.name} delay={i * 80} className="person">
                <div className="face">{p.name.split(" ").map((w) => w[0]).join("")}</div>
                <b>{p.name}</b><br /><small>{p.role}</small>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <Cta title="Want to work with us?" text="Whether you're a client or a future colleague, we'd love to hear from you." />
    </>
  );
}
