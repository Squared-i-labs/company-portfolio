import Tilt from "./Tilt";

// Procedural mock artwork so case studies have visuals without photography.
function Art({ hue, seed }) {
  const bars = Array.from({ length: 14 }, (_, i) => 20 + ((i * 37 + seed * 53) % 70));
  return (
    <svg viewBox="0 0 400 220" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id={`ca-${seed}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={`hsl(${hue} 90% 10%)`} />
          <stop offset="1" stopColor={`hsl(${hue + 20} 80% 24%)`} />
        </linearGradient>
      </defs>
      <rect width="400" height="220" fill={`url(#ca-${seed})`} />
      {Array.from({ length: 9 }, (_, i) => (
        <line key={i} x1={i * 50} y1="0" x2={i * 50} y2="220" stroke="#38bdf8" strokeOpacity=".08" />
      ))}
      {bars.map((h, i) => (
        <rect key={i} className="bar" style={{ animationDelay: `${i * 40}ms` }} x={24 + i * 26} y={200 - h * 1.6} width="14" height={h * 1.6} fill="#38bdf8" opacity={0.15 + (i / 14) * 0.5} />
      ))}
      <polyline fill="none" stroke="#7dd3fc" strokeWidth="2.5" strokeLinejoin="round" className="line" pathLength="1"
        points={bars.map((h, i) => `${31 + i * 26},${190 - h * 1.5}`).join(" ")} />
      <rect x="353" y={186 - bars[13] * 1.5} width="8" height="8" fill="#fff" />
    </svg>
  );
}

export default function CaseCard({ study, index = 0 }) {
  return (
    <Tilt>
      <article className="card case">
        <div className="case-art"><Art hue={study.hue} seed={index + 1} /></div>
        <div className="case-body">
          <div className="case-meta"><span>{study.industry}</span><span>{study.client}</span></div>
          <h3>{study.title}</h3>
          <span className="result">{study.result}</span>
          <p className="muted">{study.text}</p>
          <div className="tags">{study.tags.map((t) => <span key={t}>{t}</span>)}</div>
        </div>
      </article>
    </Tilt>
  );
}
