import type { Product } from "@/lib/products";

const point = (minutes: number, radius: number) => {
  const angle = (minutes / 60) * 2 * Math.PI;
  // Rounded so server and browser render identical markup.
  return `${(Math.sin(angle) * radius).toFixed(2)} ${(-Math.cos(angle) * radius).toFixed(2)}`;
};

/** A clock face with `minutes` shaded. Every drawing shares it. */
function Dial({ r, minutes }: { r: number; minutes: number }) {
  return (
    <>
      <circle r={r} className="fill-cream stroke-ink" strokeWidth="3" />
      <path
        d={`M0 0 L0 ${-r * 0.8} A${r * 0.8} ${r * 0.8} 0 ${minutes > 30 ? 1 : 0} 1 ${point(minutes, r * 0.8)} Z`}
        className="fill-forest"
      />
      <g className="stroke-ink" strokeWidth="3" strokeLinecap="round">
        {Array.from({ length: 12 }, (_, i) => (
          <path key={i} d={`M${point(i * 5, r * 0.84)} L${point(i * 5, r * 0.92)}`} />
        ))}
        <path d={`M0 0 L0 ${-r * 0.68}`} />
        <path d={`M0 0 L${point(minutes, r * 0.68)}`} />
      </g>
      <circle r="5" className="fill-ink" />
    </>
  );
}

export function ProductArt({ product, className }: { product: Product; className?: string }) {
  const { art, color, minutes, name } = product;
  const fill = { fill: `var(--color-${color})` };
  return (
    <svg viewBox="0 0 240 300" role="img" aria-label={`Drawing of ${name}`} className={className}>
      <g className="stroke-ink" strokeWidth="3" strokeLinejoin="round">
        {art === "tin" && (
          <>
            <rect x="30" y="62" width="180" height="236" rx="10" style={fill} />
            <rect x="24" y="36" width="192" height="42" rx="8" style={fill} />
            <rect x="96" y="20" width="48" height="16" rx="6" style={fill} />
            <path d="M30 270 H210" />
          </>
        )}
        {art === "timer" && (
          <>
            <path d="M66 258 L50 298 M174 258 L190 298" strokeWidth="12" strokeLinecap="round" />
            <rect x="108" y="48" width="24" height="26" className="fill-ochre" />
            <rect x="92" y="32" width="56" height="20" rx="8" className="fill-ochre" />
            <circle cx="120" cy="176" r="108" style={fill} />
          </>
        )}
        {art === "mantel" && (
          <>
            <path d="M28 274 V132 A92 92 0 0 1 212 132 V274 Z" style={fill} />
            <rect x="10" y="272" width="220" height="26" rx="4" style={fill} />
            <path d="M64 246 H176" />
          </>
        )}
      </g>
      <g transform={`translate(120 ${art === "tin" ? 172 : art === "timer" ? 176 : 138})`}>
        <Dial r={art === "tin" ? 62 : art === "timer" ? 84 : 74} minutes={minutes} />
      </g>
    </svg>
  );
}
