// Isometric block illustration. cells = [[x, y, z], ...] on an integer grid.
export function serviceCells(i) {
  const cells = [];
  for (let x = 0; x < 3; x++)
    for (let y = 0; y < 3; y++) {
      const h = ((x + 1) * (y + 2) * (i + 3) * 31) % 4;
      for (let z = 0; z < h; z++) cells.push([x, y, z]);
    }
  return cells;
}

export default function IsoBlocks({ cells, a = 20, className = "" }) {
  const b = a * 0.577, c = a * 1.155;
  if (!cells.length) return <svg className={className} viewBox="0 0 10 10" />;
  const items = cells
    .map(([x, y, z], k) => ({ x, y, z, k, cx: (x - y) * a, cy: (x + y) * b - z * c }))
    .sort((p, q) => p.x + p.y + p.z - (q.x + q.y + q.z) || p.z - q.z);
  const minX = Math.min(...items.map((i) => i.cx)) - a;
  const maxX = Math.max(...items.map((i) => i.cx)) + a;
  const minY = Math.min(...items.map((i) => i.cy)) - b;
  const maxY = Math.max(...items.map((i) => i.cy)) + b + c;
  return (
    <svg className={className} viewBox={`${minX} ${minY} ${maxX - minX} ${maxY - minY}`} aria-hidden="true">
      {items.map((o, n) => {
        const { cx, cy } = o;
        return (
          <g key={`${o.x}-${o.y}-${o.z}`} className="iso-pop" style={{ animationDelay: `${n * 35}ms` }} stroke="#070b14" strokeWidth="0.8" strokeLinejoin="round">
            <polygon points={`${cx},${cy - b} ${cx + a},${cy} ${cx},${cy + b} ${cx - a},${cy}`} fill="#38BDF8" />
            <polygon points={`${cx - a},${cy} ${cx},${cy + b} ${cx},${cy + b + c} ${cx - a},${cy + c}`} fill="#2563EB" />
            <polygon points={`${cx},${cy + b} ${cx + a},${cy} ${cx + a},${cy + c} ${cx},${cy + b + c}`} fill="#1D4ED8" />
          </g>
        );
      })}
    </svg>
  );
}
