import { BookOpen, ChartColumn, FileText, FileType } from "lucide-react";
import OfferMap from "@/components/landing/OfferMap";
import { resourceTranslations } from "@/i18n/resource-translation";
import { useLanguageStore } from "@/store/Language-store";
import "@/styles/landing.css";
import "@/styles/pages.css";

const FEATURED = { caseStudy: FileText, whitepaper: FileType, documentation: BookOpen, report: ChartColumn };

export default function ResourcesView() {
  const language = useLanguageStore((s) => s.language);
  const { hero, featured } = resourceTranslations[language];

  return (
    <div className="lp">
      <header className="re-hero">
        <div className="lp-wrap">
          <div>
            <h1>{hero.title}</h1>
            <p>{hero.subtitle}</p>
          </div>
          <OfferMap />
        </div>
      </header>

      <section className="lp-section" aria-labelledby="re-featured">
        <div className="lp-wrap">
          <h2 id="re-featured">{featured.heading}</h2>
          <ul className="re-covers">
            {(Object.keys(FEATURED) as (keyof typeof FEATURED)[]).map((key) => {
              const Icon = FEATURED[key];
              return (
                <li key={key}>
                  <div className="re-cover">
                    <Icon size={30} strokeWidth={1.5} aria-hidden="true" />
                    <h3>{featured.items[key].title}</h3>
                  </div>
                  <p>{featured.items[key].desc}</p>
                </li>
              );
            })}
          </ul>
        </div>
      </section>
    </div>
  );
}
