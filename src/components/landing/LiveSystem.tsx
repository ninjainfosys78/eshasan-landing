import { useEffect, useState, useSyncExternalStore } from "react";
import { Building2, ChartColumn, Landmark, Pause, Play, ShieldCheck, Smartphone, Users, Wallet, Workflow } from "lucide-react";
import { productTranslations } from "@/i18n/product-translation";
import { useLanguageStore } from "@/store/Language-store";
import { landingCopy } from "./copy";

type Key = "citizen" | "governance" | "finance" | "infrastructure" | "analytics" | "security";

const NODES: { key: Key; x: number; y: number; icon: typeof Users }[] = [
  { key: "citizen", x: 95, y: 190, icon: Users },
  { key: "governance", x: 505, y: 190, icon: Workflow },
  { key: "finance", x: 75, y: 305, icon: Wallet },
  { key: "infrastructure", x: 525, y: 305, icon: Building2 },
  { key: "security", x: 95, y: 420, icon: ShieldCheck },
  { key: "analytics", x: 505, y: 420, icon: ChartColumn },
];
// The order the scenes play in.
const ORDER: Key[] = ["citizen", "governance", "finance", "infrastructure", "analytics", "security"];

const HUB = { x: 300, y: 305 };
const IN_FROM_CITIZEN = "M300 105 L300 243";
const OUT_TO_CITIZEN = "M300 243 L300 105";
const IN_FROM_OFFICE = "M300 500 L300 367";
const OUT_TO_OFFICE = "M300 367 L300 500";
const toNode = (n: { x: number; y: number }) => `M${HUB.x} ${HUB.y} Q${HUB.x} ${n.y} ${n.x} ${n.y}`;
const fromNode = (n: { x: number; y: number }) => `M${n.x} ${n.y} Q${HUB.x} ${n.y} ${HUB.x} ${HUB.y}`;
const node = (key: Key) => NODES.find((n) => n.key === key)!;

// Which way information travels in each scene.
const FLOWS: Record<Key, string[]> = {
  citizen: [IN_FROM_CITIZEN, toNode(node("citizen"))],
  governance: [toNode(node("governance")), OUT_TO_OFFICE],
  finance: [IN_FROM_OFFICE, toNode(node("finance"))],
  infrastructure: [IN_FROM_OFFICE, toNode(node("infrastructure"))],
  analytics: [fromNode(node("finance")), toNode(node("analytics")), OUT_TO_OFFICE],
  security: [toNode(node("security")), OUT_TO_CITIZEN, OUT_TO_OFFICE],
};

const REDUCED = "(prefers-reduced-motion: reduce)";
const onMotionChange = (notify: () => void) => {
  const query = window.matchMedia(REDUCED);
  query.addEventListener("change", notify);
  return () => query.removeEventListener("change", notify);
};

export default function LiveSystem() {
  const language = useLanguageStore((s) => s.language);
  const t = landingCopy[language].system;
  const modules = productTranslations[language].modules;
  const [active, setActive] = useState<Key>("citizen");
  // Plays by itself unless the visitor asks for reduced motion; the button overrides either way.
  const reduced = useSyncExternalStore(onMotionChange, () => window.matchMedia(REDUCED).matches, () => true);
  const [choice, setPlaying] = useState<boolean | null>(null);
  const playing = choice ?? !reduced;

  useEffect(() => {
    if (!playing) return;
    const timer = window.setTimeout(() => setActive(ORDER[(ORDER.indexOf(active) + 1) % ORDER.length]), 4000);
    return () => window.clearTimeout(timer);
  }, [playing, active]);

  const choose = (key: Key) => {
    setActive(key);
    setPlaying(false);
  };

  return (
    <figure className={`lp-system${playing ? " is-playing" : ""}`}>
      <svg viewBox="0 0 600 600" role="group" aria-label={t.label}>
        <circle className="ls-orbit" cx={HUB.x} cy={HUB.y} r="112" />
        <circle className="ls-orbit" cx={HUB.x} cy={HUB.y} r="165" />

        {NODES.map((n) => (
          <path key={n.key} className="ls-line" d={toNode(n)} />
        ))}
        <path className="ls-line" d={IN_FROM_CITIZEN} />
        <path className="ls-line" d={OUT_TO_OFFICE} />

        <g key={active} aria-hidden="true">
          {FLOWS[active].map((d, i) => (
            <g key={d}>
              <path className="ls-trail" d={d} />
              <path className="ls-pulse" d={d} pathLength={100} style={{ animationDelay: `${i * 0.6}s` }} />
            </g>
          ))}
        </g>

        <g className="ls-end">
          <rect x="190" y="14" width="220" height="90" rx="14" />
          <Smartphone x="212" y="40" width="38" height="38" />
          <text x="262" y="66">{t.citizens}</text>
        </g>
        <g className="ls-end">
          <rect x="170" y="500" width="260" height="90" rx="14" />
          <Landmark x="192" y="525" width="40" height="40" />
          <text x="246" y="552">{t.office}</text>
        </g>

        <g className="ls-hub">
          <circle key={active} className="ls-ring" cx={HUB.x} cy={HUB.y} r="62" />
          <circle cx={HUB.x} cy={HUB.y} r="62" />
          <text x={HUB.x} y={HUB.y + 8} textAnchor="middle">eShasan</text>
        </g>

        {NODES.map(({ key, x, y, icon: Icon }) => (
          <g
            key={key}
            className={`ls-node${key === active ? " is-active" : ""}`}
            role="button"
            tabIndex={0}
            aria-pressed={key === active}
            aria-label={`${t.short[key]}: ${modules[key].title}`}
            onClick={() => choose(key)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                choose(key);
              }
            }}
          >
            <rect x={x - 70} y={y - 40} width="140" height="80" rx="12" />
            <Icon x={x - 14} y={y - 29} width="28" height="28" />
            <text x={x} y={y + 25} textAnchor="middle">{t.short[key]}</text>
          </g>
        ))}
      </svg>

      <button type="button" className="ls-toggle" onClick={() => setPlaying(!playing)} aria-label={playing ? t.pause : t.play}>
        {playing ? <Pause size={18} aria-hidden="true" /> : <Play size={18} aria-hidden="true" />}
      </button>
    </figure>
  );
}
