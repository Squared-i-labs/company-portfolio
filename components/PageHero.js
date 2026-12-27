import CubeScene from "./CubeScene";

export default function PageHero({ eyebrow, title, text }) {
  return (
    <section className="page-hero">
      <div className="page-field"><CubeScene size={20} intensity={0.8} /></div>
      <div className="container">
        <span className="eyebrow">{eyebrow}</span>
        <h1 className="rise-block">{title}</h1>
        {text && <p className="lead">{text}</p>}
      </div>
    </section>
  );
}
