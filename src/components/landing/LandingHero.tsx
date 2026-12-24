import { translations } from "@/i18n/translations";
import { useLanguageStore } from "@/store/Language-store";
import LiveSystem from "./LiveSystem";

export default function LandingHero() {
  const language = useLanguageStore((s) => s.language);
  const t = translations[language].hero;

  return (
    <section className="lp-hero" aria-label="Introduction">
      <div className="lp-wrap lp-hero-grid">
        <div>
          <h1>
            {t.title1} <span>{t.title2}</span>
          </h1>
          <p className="lp-hero-sub">{t.subtitle}</p>
          <div className="lp-actions">
            <a className="lp-btn lp-btn-solid" href="/contact">{t.requestDemo}</a>
            <a className="lp-btn" href="/products">{t.seeModules}</a>
          </div>
        </div>

        <LiveSystem />
      </div>
    </section>
  );
}
