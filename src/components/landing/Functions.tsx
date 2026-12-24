import { ChartColumn, Users, Wallet, Workflow } from "lucide-react";
import { translations } from "@/i18n/translations";
import { useLanguageStore } from "@/store/Language-store";

const ICONS = { governanceAutomation: Workflow, financialHr: Wallet, dataIntegration: ChartColumn, citizenEngagement: Users };

export default function Functions() {
  const language = useLanguageStore((s) => s.language);
  const t = translations[language].coreValue;
  const keys = Object.keys(ICONS) as (keyof typeof ICONS)[];

  return (
    <section className="lp-section lp-tinted" aria-labelledby="lp-functions-title">
      <div className="lp-wrap lp-split">
        <div className="lp-head">
          <h2 id="lp-functions-title">{t.title}</h2>
          <p>{t.subtitle}</p>
        </div>
        <ul className="lp-rows">
          {keys.map((key) => {
            const Icon = ICONS[key];
            return (
              <li key={key}>
                <Icon size={24} aria-hidden="true" />
                <div>
                  <h3>{t.items[key].title}</h3>
                  <p>{t.items[key].desc}</p>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
