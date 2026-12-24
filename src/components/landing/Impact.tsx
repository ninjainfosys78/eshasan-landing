import { translations } from "@/i18n/translations";
import { useLanguageStore } from "@/store/Language-store";

export default function Impact() {
  const language = useLanguageStore((s) => s.language);
  const t = translations[language].testimonials;

  return (
    <section className="lp-impact" aria-labelledby="lp-impact-title">
      <div className="lp-wrap">
        <div className="lp-head">
          <h2 id="lp-impact-title">{t.title}</h2>
          <p>{t.subtitle}</p>
        </div>
        <dl className="lp-stats">
          {Object.values(t.stats).map((s) => (
            <div key={s.label}>
              <dt>{s.label}</dt>
              <dd>{s.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
