// Abstract and decorative: six blocks (the product modules) under four thin
// layers (the resource types), drifting slowly. No words, so it needs no translation.
const BLOCKS = [0, 1, 2].flatMap((i) => [0, 1].map((j) => ({ x: 300 + (i - j) * 66, y: 180 + (i + j) * 39, step: i + j })));
const LAYERS = [160, 130, 100, 70];

/** A flat diamond (a square seen at an angle) centred on x, y. */
const face = (x: number, y: number, w: number, h: number) => `M${x} ${y - h} L${x + w} ${y} L${x} ${y + h} L${x - w} ${y} Z`;

export default function OfferMap() {
  return (
    <svg className="om" viewBox="100 -30 470 392" aria-hidden="true">
      {BLOCKS.toSorted((a, b) => a.y - b.y).map(({ x, y, step }) => (
        <g key={`${x}-${y}`} className="om-block" style={{ animationDelay: `${step * -0.9}s` }}>
          <path className="om-left" d={`M${x - 58} ${y} L${x} ${y + 34} V${y + 48} L${x - 58} ${y + 14} Z`} />
          <path className="om-right" d={`M${x + 58} ${y} L${x} ${y + 34} V${y + 48} L${x + 58} ${y + 14} Z`} />
          <path className="om-top" d={face(x, y, 58, 34)} />
        </g>
      ))}
      {LAYERS.map((y, i) => (
        <path key={y} className="om-layer" style={{ animationDelay: `${i * -1.2}s` }} d={face(333, y, 128, 74)} />
      ))}
    </svg>
  );
}
