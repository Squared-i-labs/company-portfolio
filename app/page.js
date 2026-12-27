import Link from "next/link";
import Icon from "@/components/Icon";
import Reveal from "@/components/Reveal";
import Counter from "@/components/Counter";
import CubeScene from "@/components/CubeScene";
import CaseCard from "@/components/CaseCard";
import IsoBlocks, { serviceCells } from "@/components/IsoBlocks";
import Marquee from "@/components/Marquee";
import ScrollText from "@/components/ScrollText";
import HScroll from "@/components/HScroll";
import Estimator from "@/components/Estimator";
import Quotes from "@/components/Quotes";
import Cta from "@/components/Cta";
import { services, stats, caseStudies, process, testimonials, clients, posts } from "@/lib/data";

const Word = ({ children, d }) => (
  <span className="w"><span style={{ "--d": `${d}ms` }}>{children}</span></span>
);

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-field"><CubeScene /></div>
        <div className="hero-shade" />
        <div className="container hero-in">
          <span className="eyebrow">squared-i / software engineering studio</span>
          <h1>
            <Word d={0}>We</Word> <Word d={80}>engineer</Word><br />
            <Word d={160}><em className="outline">intelligent</em></Word><br />
            <Word d={240}>software</Word><Word d={300}><sup>2</sup></Word>
          </h1>
          <p className="lead rise-fade">
            We design, build and run the web platforms, AI systems and cloud infrastructure that ambitious companies depend on.
          </p>
          <div className="row rise-fade" style={{ "--fd": "500ms" }}>
            <Link href="/contact" className="btn btn-primary">Start a project <Icon name="arrow" size={18} /></Link>
            <Link href="/work" className="btn btn-ghost">Explore our work</Link>
          </div>
        </div>
        <div className="container hero-foot">
          <span><i className="live" /> <b className="desk">Move your cursor. Click the field.</b><b className="mob">Tap the field. Feel it move.</b></span>
          <span>Est. 2018 · Colombo · 14 countries</span>
          <span>ISO 27001 · SOC 2 Type II</span>
        </div>
      </section>

      <Marquee words={["Build", "Ship", "Scale", "Repeat"]} />

      <section className="section manifesto">
        <div className="container">
          <span className="eyebrow">[01] Who we are</span>
          <ScrollText text="We are engineers, designers and strategists who turn ambitious ideas into software that runs the business. Reliably. Beautifully. At any scale. Small senior teams, obsessive craft, and outcomes we are happy to be measured on." />
        </div>
      </section>

      <section className="hs-intro container">
        <span className="eyebrow">[02] What we do</span>
        <h2>Six disciplines. <em className="outline">One</em> accountable team.</h2>
        <p className="muted"><span className="desk">Keep scrolling. The reel moves sideways.</span><span className="mob">Swipe through the reel →</span></p>
      </section>
      <HScroll>
        {services.map((s, i) => (
          <article className="hs-panel" key={s.id}>
            <div className="hs-num">0{i + 1}</div>
            <IsoBlocks cells={serviceCells(i)} a={26} className="hs-art" />
            <h3>{s.title}</h3>
            <p className="muted">{s.blurb}</p>
            <ul className="ticks">
              {s.points.map((p) => <li key={p}><Icon name="check" size={16} />{p}</li>)}
            </ul>
          </article>
        ))}
        <article className="hs-panel hs-end">
          <h3>Need all six?</h3>
          <p className="muted">Embed a full cross-functional squad with us.</p>
          <Link href="/services" className="btn btn-ghost">All services <Icon name="arrow" size={18} /></Link>
        </article>
      </HScroll>

      <section className="section">
        <div className="container">
          <Reveal className="stats">
            {stats.map((s) => (
              <div className="stat" key={s.label}>
                <strong><Counter value={s.value} suffix={s.suffix} decimals={s.decimals} /></strong>
                <span>{s.label}</span>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="section alt">
        <div className="container">
          <Reveal className="sec-head">
            <span className="eyebrow">[03] Selected work</span>
            <h2>Outcomes that show up <em className="outline">in the numbers.</em></h2>
          </Reveal>
          <div className="grid-2 snap-m">
            {caseStudies.map((c, i) => (
              <Reveal key={c.slug} delay={(i % 2) * 90}><CaseCard study={c} index={i} /></Reveal>
            ))}
          </div>
          <div className="row" style={{ marginTop: 40 }}>
            <Link href="/work" className="btn btn-ghost">All case studies <Icon name="arrow" size={18} /></Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Reveal className="sec-head">
            <span className="eyebrow">[04] Try it</span>
            <h2>Sketch your project in <em className="outline">thirty seconds.</em></h2>
            <p className="muted">Pick what you need and watch it take shape. Get an indicative budget and timeline instantly.</p>
          </Reveal>
          <Reveal><Estimator /></Reveal>
        </div>
      </section>

      <section className="section alt">
        <div className="container">
          <Reveal className="sec-head">
            <span className="eyebrow">[05] How we work</span>
            <h2>Four steps. No surprises.</h2>
          </Reveal>
          <div className="grid-4 steps">
            {process.map((p, i) => (
              <Reveal key={p.n} delay={i * 110} className="step">
                <small>{p.n}</small>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Reveal className="sec-head">
            <span className="eyebrow">[06] Client voices</span>
            <h2>Partners, not vendors.</h2>
          </Reveal>
          <Reveal><Quotes items={testimonials} /></Reveal>
          <div className="client-row">
            {clients.map((c) => <span key={c}>{c}</span>)}
          </div>
        </div>
      </section>

      <section className="section alt">
        <div className="container">
          <Reveal className="sec-head">
            <span className="eyebrow">[07] Insights</span>
            <h2>Notes from the engineering floor.</h2>
          </Reveal>
          <div className="grid-3 snap-m">
            {posts.map((p, i) => (
              <Reveal key={p.title} delay={i * 80}>
                <article className="card post" style={{ height: "100%" }}>
                  <span className="tag">{p.tag}</span>
                  <h3>{p.title}</h3>
                  <small>{p.date} · {p.read} read</small>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <Cta />
    </>
  );
}
