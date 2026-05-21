const LABELS = [
  "Criticidad Operativa",
  "Urgencia Financiera",
  "Calidad Documental",
  "Riesgo / Excepción",
  "Ajuste por Presupuesto",
];

const CX = 430;
const CY = 280;
const R = 190;
const RC = 64;

type Point = { x: number; y: number };

const points: Point[] = LABELS.map((_, i) => {
  const a = ((-90 + i * 72) * Math.PI) / 180;
  return { x: CX + R * Math.cos(a), y: CY + R * Math.sin(a) };
});

function segment(p: Point) {
  const dx = p.x - CX;
  const dy = p.y - CY;
  const L = Math.hypot(dx, dy);
  const ux = dx / L;
  const uy = dy / L;
  return {
    x1: CX + ux * (RC + 4),
    y1: CY + uy * (RC + 4),
    x2: CX + ux * (R - 40),
    y2: CY + uy * (R - 40),
  };
}

export function ScoreWheel() {
  return (
    <svg
      viewBox="0 0 860 560"
      className="w-full h-auto"
      role="img"
      aria-label="Score explicable por cinco bloques"
    >
      <polygon
        points={points.map((p) => `${p.x},${p.y}`).join(" ")}
        fill="none"
        stroke="rgba(100,116,139,0.25)"
        strokeWidth="1"
      />
      {[0.66, 0.33].map((k, idx) => (
        <polygon
          key={idx}
          points={points
            .map((p) => `${CX + (p.x - CX) * k},${CY + (p.y - CY) * k}`)
            .join(" ")}
          fill="none"
          stroke="rgba(100,116,139,0.15)"
          strokeWidth="1"
        />
      ))}
      {points.map((p, i) => {
        const s = segment(p);
        return (
          <line
            key={i}
            x1={s.x1}
            y1={s.y1}
            x2={s.x2}
            y2={s.y2}
            stroke="rgba(100,116,139,0.45)"
            strokeWidth="1"
          />
        );
      })}

      <circle
        cx={CX}
        cy={CY}
        r={RC}
        fill="var(--accent-soft)"
        stroke="var(--accent)"
        strokeOpacity="0.25"
      />
      <circle cx={CX} cy={CY} r={5} fill="var(--accent)" />
      <circle
        cx={CX}
        cy={CY}
        r={11}
        fill="none"
        stroke="var(--accent)"
        strokeOpacity="0.30"
        strokeWidth="2"
      />
      <text
        x={CX}
        y={CY + 30}
        textAnchor="middle"
        fontSize="14"
        fontWeight="700"
        fill="var(--accent-deep)"
        letterSpacing="0.10em"
      >
        SCORE
      </text>

      {points.map((p, i) => (
        <g key={`n${i}`}>
          <circle
            cx={p.x}
            cy={p.y}
            r="6"
            fill="#FFFFFF"
            stroke="var(--accent)"
            strokeWidth="1.5"
          />
          <circle cx={p.x} cy={p.y} r="2.5" fill="var(--accent)" />
        </g>
      ))}

      {points.map((p, i) => {
        const dx = p.x - CX;
        const dy = p.y - CY;
        const L = Math.hypot(dx, dy);
        const lx = p.x + (dx / L) * 22;
        const ly = p.y + (dy / L) * 22;
        const anchor =
          Math.abs(lx - CX) < 30 ? "middle" : lx > CX ? "start" : "end";
        return (
          <g key={`l${i}`}>
            <text
              x={lx}
              y={ly - 6}
              textAnchor={anchor}
              fontSize="11"
              fontWeight="700"
              fill="var(--accent)"
              letterSpacing="0.12em"
            >
              {`0${i + 1}`}
            </text>
            <text
              x={lx}
              y={ly + 12}
              textAnchor={anchor}
              fontSize="15"
              fontWeight="600"
              fill="var(--ink)"
            >
              {LABELS[i]}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
