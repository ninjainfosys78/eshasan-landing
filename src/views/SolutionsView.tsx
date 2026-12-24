import { useEffect, useState } from "react";
import { ArrowDown, Building2, ChartColumn, Cpu, Eye, Flag, Globe, Landmark, ShieldCheck, TrendingUp, Users, Wallet, Workflow, Zap } from "lucide-react";
import { SectorFrames } from "@/components/landing/Art";
import PageHead from "@/components/landing/PageHead";
import { solutionsTranslations } from "@/i18n/solutions-translation";
import { translations } from "@/i18n/translations";
import { useLanguageStore } from "@/store/Language-store";
import "@/styles/landing.css";
import "@/styles/pages.css";

const SOLUTIONS = { governance: Workflow, finance: Wallet, analytics: ChartColumn, citizen: Users, security: ShieldCheck, infrastructure: Building2 };
const BENEFITS = { transparency: Eye, efficiency: Zap, automation: Cpu, impact: TrendingUp };
const INDUSTRIES = { localGovernments: Landmark, ngos: Globe, federalAgencies: Flag, privateInstitutions: Building2 };
const keysOf = <T extends object>(o: T) => Object.keys(o) as (keyof T)[];

export default function SolutionsView() {
  const language = useLanguageStore((s) => s.language);
  const { hero, keySolutions, benefits, industries } = solutionsTranslations[language];
  const scale = translations[language].builtForScale;
  const [sector, setSector] = useState<keyof typeof INDUSTRIES>("localGovernments");

  // A link such as /solutions#ngos opens that sector.
  useEffect(() => {
    const open = () => {
      const hash = window.location.hash.slice(1) as keyof typeof INDUSTRIES;
      if (hash in INDUSTRIES) setSector(hash);
    };
    const frame = requestAnimationFrame(open);
    window.addEventListener("hashchange", open);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("hashchange", open);
    };
  }, []);

  return (
    <div className="lp">
      <PageHead title={hero.title} subtitle={hero.subtitle}>
        <SectorFrames />
      </PageHead>

      <section className="lp-section" aria-labelledby="so-solutions">
        <div className="lp-wrap">
          <h2 id="so-solutions" className="so-centre">{keySolutions.heading}</h2>
          <ul className="so-ledger">
            {keysOf(SOLUTIONS).map((key) => {
              const Icon = SOLUTIONS[key];
              return (
                <li key={key}>
                  <Icon size={36} strokeWidth={1.25} aria-hidden="true" />
                  <h3>{keySolutions[key].title}</h3>
                  <p>{keySolutions[key].desc}</p>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section className="lp-section lp-tinted" aria-labelledby="so-scale">
        <div className="lp-wrap">
          <div className="lp-head so-centre">
            <h2 id="so-scale">{scale.title}</h2>
            <p>{scale.subtitle}</p>
          </div>
          <ol className="so-stack">
            {Object.values(scale.layers).map((layer, i) => (
              <li key={layer.title}>
                {i > 0 && <ArrowDown size={20} aria-hidden="true" />}
                <div>
                  <h3>{layer.title}</h3>
                  <ul>
                    {layer.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ol>
          <ul className="so-notes">
            {Object.values(scale.features).map((f) => (
              <li key={f.title}>
                <h3>{f.title}</h3>
                <p>{f.desc}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="lp-section" aria-labelledby="so-benefits">
        <div className="lp-wrap">
          <div className="lp-head so-centre">
            <h2 id="so-benefits">{benefits.heading}</h2>
            <p>{benefits.subtitle}</p>
          </div>
          <ul className="so-benefits">
            {keysOf(BENEFITS).map((key) => {
              const Icon = BENEFITS[key];
              return (
                <li key={key}>
                  <span aria-hidden="true"><Icon size={28} strokeWidth={1.5} /></span>
                  <h3>{benefits[key].title}</h3>
                  <p>{benefits[key].desc}</p>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section className="so-sectors" aria-labelledby="so-industries">
        <div className="lp-wrap">
          <h2 id="so-industries">{industries.heading}</h2>
          <p className="so-sectors-sub">{industries.subtitle}</p>
          <div className="so-tabs" role="group" aria-labelledby="so-industries">
            {keysOf(INDUSTRIES).map((key) => (
              <button key={key} id={key} type="button" aria-pressed={key === sector} onClick={() => setSector(key)}>
                {industries[key].title}
              </button>
            ))}
          </div>
          <div aria-live="polite">
            {keysOf(INDUSTRIES).map((key) => {
              const Icon = INDUSTRIES[key];
              return (
                <div key={key} className="so-panel" hidden={key !== sector}>
                  <Icon size={96} strokeWidth={1} aria-hidden="true" />
                  <div>
                    <h3>{industries[key].title}</h3>
                    <p>{industries[key].desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
