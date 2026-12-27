/** The in-game paw print: one pad and four toes carry the lion's whole condition. */
export function PawDiagram() {
  const toes = [
    { x: 118, y: 178, r: -24, label: "Food", lx: 40, ly: 92, anchor: "start" },
    { x: 198, y: 118, r: -8, label: "Water", lx: 170, ly: 34, anchor: "middle" },
    { x: 290, y: 118, r: 8, label: "Breath", lx: 318, ly: 34, anchor: "middle" },
    { x: 370, y: 178, r: 24, label: "Hidden", lx: 448, ly: 92, anchor: "end" },
  ] as const;

  return (
    <svg
      viewBox="0 0 488 430"
      role="img"
      aria-label="A paw print. The pad shows health. The four toes show food, water, breath and how well hidden he is."
      className="mx-auto w-full max-w-md"
    >
      <g fill="#C2501A">
        <path d="M244 212c58 0 118 62 118 116 0 38-30 54-62 48-20-4-36-10-56-10s-36 6-56 10c-32 6-62-10-62-48 0-54 60-116 118-116Z" />
        {toes.map((toe) => (
          <ellipse key={toe.label} cx={toe.x} cy={toe.y} rx="36" ry="52" transform={`rotate(${toe.r} ${toe.x} ${toe.y})`} />
        ))}
      </g>
      <g fill="#1E0A03" fontWeight="700" fontSize="24">
        {toes.map((toe) => (
          <text key={toe.label} x={toe.lx} y={toe.ly} textAnchor={toe.anchor}>
            {toe.label}
          </text>
        ))}
        <text x="244" y="418" textAnchor="middle">
          Health
        </text>
      </g>
    </svg>
  );
}
