import Icon from "@/components/Icon";
import Reveal from "@/components/Reveal";
import PageHero from "@/components/PageHero";
import Cta from "@/components/Cta";
import IsoBlocks, { serviceCells } from "@/components/IsoBlocks";
import { services, process } from "@/lib/data";

export const metadata = { title: "Services" };

export default function Services() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title={<>Everything you need to <span className="grad">ship and scale.</span></>}
        text="Six integrated capabilities. Engage us for a single project or embed a full cross-functional team."
      />
      <section className="section" style={{ paddingTop: 40 }}>
        <div className="container">
          {services.map((s, i) => (
            <Reveal key={s.id} className="svc-row" as="div">
              <div>
                <IsoBlocks cells={serviceCells(i)} a={16} className="svc-art" />
                <h2>{s.title}</h2>
                <p className="muted">{s.blurb}</p>
              </div>
              <ul className="ticks card">
                {s.points.map((p) => (
                  <li key={p}><Icon name="check" size={18} />{p}</li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </section>
      <section className="section" style={{ background: "var(--bg-2)" }}>
        <div className="container">
          <Reveal className="sec-head">
            <span className="eyebrow">Engagement</span>
            <h2>Four steps from idea to impact.</h2>
          </Reveal>
          <div className="grid-4">
            {process.map((p, i) => (
              <Reveal key={p.n} delay={i * 90} className="step">
                <small>{p.n}</small><h3>{p.title}</h3><p>{p.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <Cta />
    </>
  );
}
