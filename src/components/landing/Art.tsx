// Decorative, wordless art for page openings. Each page has its own.

/** Products: six squares, one per module, lifting in turn. */
export function ModuleSquares() {
  return (
    <svg className="art art-squares" viewBox="0 0 420 300" aria-hidden="true">
      {[0, 1, 2, 3, 4, 5].map((i) => {
        const x = 30 + (i % 3) * 126;
        const y = 34 + Math.floor(i / 3) * 126;
        return (
          <g key={i} style={{ animationDelay: `${i * 0.5}s` }}>
            <rect className="art-under" x={x + 14} y={y + 14} width="104" height="104" />
            <rect className="art-over" x={x} y={y} width="104" height="104" />
          </g>
        );
      })}
    </svg>
  );
}

/** Solutions: four nested frames, one per sector, turning slowly around a core. */
export function SectorFrames() {
  return (
    <svg className="art art-frames" viewBox="0 0 320 320" aria-hidden="true">
      {[210, 164, 118, 76].map((size, i) => (
        <rect key={size} x={160 - size / 2} y={160 - size / 2} width={size} height={size} style={{ animationDuration: `${26 + i * 8}s`, animationDirection: i % 2 ? "reverse" : "normal" }} />
      ))}
      <rect className="art-core" x="141" y="141" width="38" height="38" />
    </svg>
  );
}
