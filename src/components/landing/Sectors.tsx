import { ArrowRight, Building2, Flag, Globe, Landmark } from "lucide-react";
import { translations } from "@/i18n/translations";
import { useLanguageStore } from "@/store/Language-store";

// Government first: local, then federal, then the other institutions.
const ICONS = { localGovernments: Landmark, federalAgencies: Flag, ingosNgos: Globe, privateInstitutions: Building2 };

export default function Sectors() {
  const language = useLanguageStore((s) => s.language);
  const t = translations[language].useCases;
  const keys = Object.keys(ICONS) as (keyof typeof ICONS)[];

  return (
    <section className="lp-section" aria-labelledby="lp-sectors-title">
      <div className="lp-wrap">
        <div className="lp-head">
          <h2 id="lp-sectors-title">{t.title}</h2>
          <p>{t.subtitle}</p>
        </div>
        <ul className="lp-sectors">
          {keys.map((key) => {
            const Icon = ICONS[key];
            return (
              <li key={key}>
                <a href="/solutions">
                  <Icon size={24} aria-hidden="true" />
                  <h3>{t.items[key].title}</h3>
                  <p>{t.items[key].desc}</p>
                  <ArrowRight size={20} aria-hidden="true" />
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
