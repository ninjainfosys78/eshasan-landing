import { translations } from "@/i18n/translations";
import { useLanguageStore } from "@/store/Language-store";

// The page's original closing banner, in the new design.
export default function Closing() {
  const language = useLanguageStore((s) => s.language);
  const t = translations[language].globalCta;

  return (
    <section className="lp-closing" aria-labelledby="lp-closing-title">
      <div className="lp-wrap">
        <h2 id="lp-closing-title">{t.title}</h2>
        <p>{t.subtitle}</p>
        <div className="lp-actions">
          <a className="lp-btn lp-btn-solid" href="/contact">{t.bookDemo} →</a>
          <a className="lp-btn" href="/contact">{t.contactSales}</a>
        </div>
      </div>
    </section>
  );
}
