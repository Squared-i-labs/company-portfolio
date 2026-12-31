import Link from "next/link";

// Vector redraw of the supplied squared-i mark (outlined isometric cube + detached "i" dot cube).
export function LogoMark({ size = 36, className = "" }) {
  return (
    <svg width={size} height={size * (850 / 810)} viewBox="120 90 810 850" className={className} aria-hidden="true">
      <g fill="none" strokeWidth="74" strokeLinecap="round" strokeLinejoin="round">
        <path d="M725 262 L510 140 L185 320 L488 492" stroke="#2BB8F6" />
        <path d="M185 330 V700 L512 888 L840 700 V468" stroke="#1F4FE0" />
        <path d="M512 520 V880 M512 520 L680 425" stroke="#1F4FE0" />
      </g>
      <polygon points="768,290 840,250 912,292 840,332" fill="#2BB8F6" />
      <polygon points="768,290 840,332 840,410 768,368" fill="#2BB8F6" />
      <polygon points="840,332 912,292 912,370 840,410" fill="#1F4FE0" />
    </svg>
  );
}

export default function Logo() {
  return (
    <Link href="/" className="logo" aria-label="squared-i home">
      <LogoMark size={34} />
      <span className="logo-word">
        squared<span>-i</span>
      </span>
    </Link>
  );
}
