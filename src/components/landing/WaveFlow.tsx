import { useEffect, useRef } from "react";

const WIDTH = 1440;

// Each line is a sine wave: height, size, length, speed (px/s) and where it starts.
const LINES = [
  { y: 58, amp: 26, length: 760, speed: 26, phase: 0 },
  { y: 92, amp: 38, length: 980, speed: -20, phase: 2.1 },
  { y: 120, amp: 22, length: 620, speed: 34, phase: 4 },
  { y: 84, amp: 50, length: 1400, speed: 14, phase: 1.2 },
];
// Points that travel along the lines, always sitting exactly on one.
const DOTS = [0, 1, 2, 3, 0, 1, 2, 3, 1].map((line, i) => ({ line, start: (i * 397) % WIDTH, speed: 45 + ((i * 17) % 40), r: 3 + (i % 3) }));

const heightAt = (line: (typeof LINES)[number], x: number, t: number) =>
  line.y + line.amp * Math.sin(((x - line.speed * t) / line.length) * Math.PI * 2 + line.phase);

const pathAt = (line: (typeof LINES)[number], t: number) => {
  let d = "";
  for (let x = 0; x <= WIDTH; x += 24) d += `${x ? "L" : "M"}${x} ${heightAt(line, x, t).toFixed(1)}`;
  return d;
};

export default function WaveFlow() {
  const svg = useRef<SVGSVGElement>(null);

  useEffect(() => {
    if (!svg.current) return;
    const paths = svg.current.querySelectorAll("path");
    const halos = svg.current.querySelectorAll("g");
    let frame = 0;
    let start: number | undefined;
    const draw = (now: number) => {
      start ??= now;
      const time = (now - start) / 1000;
      LINES.forEach((line, i) => paths[i].setAttribute("d", pathAt(line, time)));
      DOTS.forEach((dot, i) => {
        const x = (dot.start + dot.speed * time) % WIDTH;
        halos[i].setAttribute("transform", `translate(${x.toFixed(1)} ${heightAt(LINES[dot.line], x, time).toFixed(1)})`);
      });
      frame = requestAnimationFrame(draw);
    };
    frame = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <div className="ab-wave">
      <svg ref={svg} viewBox={`0 0 ${WIDTH} 170`} preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        {LINES.map((line, i) => (
          <path key={i} d={pathAt(line, 0)} />
        ))}
        {DOTS.map((dot, i) => (
          <g key={i} transform={`translate(${dot.start} ${heightAt(LINES[dot.line], dot.start, 0).toFixed(1)})`}>
            <circle className="ab-halo" r={dot.r * 3} />
            <circle r={dot.r} />
          </g>
        ))}
      </svg>
    </div>
  );
}
