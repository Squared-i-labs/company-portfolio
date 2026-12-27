"use client";
import { useRef } from "react";

export default function Tilt({ children }) {
  const ref = useRef(null);
  const move = (e) => {
    const el = ref.current, r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5, py = (e.clientY - r.top) / r.height - 0.5;
    el.style.transform = `perspective(900px) rotateY(${px * 8}deg) rotateX(${-py * 8}deg)`;
  };
  const leave = () => { ref.current.style.transform = ""; };
  return <div ref={ref} className="tilt" onMouseMove={move} onMouseLeave={leave}>{children}</div>;
}
