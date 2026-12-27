import Reveal from "@/components/Reveal";
import PageHero from "@/components/PageHero";
import CaseCard from "@/components/CaseCard";
import Cta from "@/components/Cta";
import { caseStudies, testimonials } from "@/lib/data";

export const metadata = { title: "Work" };

export default function Work() {
  return (
    <>
      <PageHero
        eyebrow="Case studies"
        title={<>Proof, not <span className="grad">promises.</span></>}
        text="A selection of products and platforms we've designed, built and operated with our partners."
      />
      <section className="section" style={{ paddingTop: 60 }}>
        <div className="container grid-2">
          {caseStudies.map((c, i) => (
            <Reveal key={c.slug} delay={(i % 2) * 90}><CaseCard study={c} index={i} /></Reveal>
          ))}
        </div>
      </section>
      <section className="section" style={{ background: "var(--bg-2)" }}>
        <div className="container">
          <div className="grid-3">
            {testimonials.map((t, i) => (
              <Reveal key={t.name} delay={i * 90}>
                <figure className="card quote" style={{ height: "100%" }}>
                  <p>{t.quote}</p>
                  <figcaption className="who">
                    <span className="avatar">{t.name[0]}</span>
                    <span><b>{t.name}</b><small>{t.role}</small></span>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <Cta />
    </>
  );
}
