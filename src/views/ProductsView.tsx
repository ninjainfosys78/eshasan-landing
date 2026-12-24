import { Activity, Building2, ChartColumn, Cloud, GitMerge, Layers, Lock, PanelsTopLeft, ShieldCheck, Users, Wallet, Workflow } from "lucide-react";
import { ModuleSquares } from "@/components/landing/Art";
import Closing from "@/components/landing/Closing";
import PageHead from "@/components/landing/PageHead";
import { productTranslations } from "@/i18n/product-translation";
import { useLanguageStore } from "@/store/Language-store";
import "@/styles/landing.css";
import "@/styles/pages.css";

const MODULES = { governance: Workflow, finance: Wallet, analytics: ChartColumn, citizen: Users, security: ShieldCheck, infrastructure: Building2 };
const HIGHLIGHTS = { scalable: Layers, secureApis: Lock, modular: PanelsTopLeft, insights: Activity };
const REASONS = { integration: GitMerge, security: ShieldCheck, citizen: Users, cloud: Cloud };
const keysOf = <T extends object>(o: T) => Object.keys(o) as (keyof T)[];

export default function ProductsView() {
  const language = useLanguageStore((s) => s.language);
  const { hero, modules, platformHighlights, whyChoose } = productTranslations[language];

  return (
    <div className="lp">
      <PageHead title={hero.title} subtitle={hero.subtitle}>
        <ModuleSquares />
      </PageHead>

      <section className="lp-section" aria-labelledby="pr-modules">
        <div className="lp-wrap">
          <div className="lp-head">
            <h2 id="pr-modules">{modules.heading}</h2>
            <p>{modules.subtitle}</p>
          </div>
          <ul className="pr-modules">
            {keysOf(MODULES).map((key) => {
              const Icon = MODULES[key];
              return (
                <li key={key} id={key}>
                  <span aria-hidden="true"><Icon size={40} strokeWidth={1.25} /></span>
                  <div>
                    <h3>{modules[key].title}</h3>
                    <p>{modules[key].desc}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section className="pr-band" aria-labelledby="pr-highlights">
        <div className="lp-wrap">
          <h2 id="pr-highlights">{platformHighlights.heading}</h2>
          <p className="pr-band-sub">{platformHighlights.subtitle}</p>
          <ul>
            {keysOf(HIGHLIGHTS).map((key) => {
              const Icon = HIGHLIGHTS[key];
              return (
                <li key={key}>
                  <Icon size={40} strokeWidth={1.25} aria-hidden="true" />
                  <h3>{platformHighlights[key].title}</h3>
                  <p>{platformHighlights[key].desc}</p>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section className="lp-section pr-why" aria-labelledby="pr-why">
        <div className="lp-wrap">
          <div className="lp-head">
            <h2 id="pr-why">{whyChoose.heading}</h2>
            <p>{whyChoose.subtitle}</p>
          </div>
          <ul>
            {keysOf(REASONS).map((key) => {
              const Icon = REASONS[key];
              return (
                <li key={key}>
                  <Icon size={26} strokeWidth={1.5} aria-hidden="true" />
                  <h3>{whyChoose[key].title}</h3>
                  <p>{whyChoose[key].desc}</p>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <Closing />
    </div>
  );
}
