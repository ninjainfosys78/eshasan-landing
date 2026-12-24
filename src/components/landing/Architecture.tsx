import { translations } from "@/i18n/translations";
import { useLanguageStore } from "@/store/Language-store";

export default function Architecture() {
  const language = useLanguageStore((s) => s.language);
  const t = translations[language].builtForScale;

  return (
    <section className="lp-section lp-tinted" aria-labelledby="lp-scale-title">
      <div className="lp-wrap">
        <div className="lp-head">
          <h2 id="lp-scale-title">{t.title}</h2>
          <p>{t.subtitle}</p>
        </div>
        <div className="lp-layers">
          {Object.values(t.layers).map((layer) => (
            <div key={layer.title}>
              <h3>{layer.title}</h3>
              <ul>
                {layer.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <ul className="lp-features">
          {Object.values(t.features).map((f) => (
            <li key={f.title}>
              <h3>{f.title}</h3>
              <p>{f.desc}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
