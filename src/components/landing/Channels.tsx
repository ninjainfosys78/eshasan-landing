import { useState } from "react";
import { translations } from "@/i18n/translations";
import { useLanguageStore } from "@/store/Language-store";

export default function Channels() {
  const language = useLanguageStore((s) => s.language);
  const t = translations[language].interactionModel;
  const keys = Object.keys(t.tabs) as (keyof typeof t.tabs)[];
  const [active, setActive] = useState<keyof typeof t.tabs>("g2c");
  const current = t.content[active];

  return (
    <section className="lp-section" aria-labelledby="lp-channels-title">
      <div className="lp-wrap">
        <div className="lp-head">
          <h2 id="lp-channels-title">{t.title}</h2>
          <p>{t.subtitle}</p>
        </div>
        <div className="lp-channels">
          <div className="lp-channel-list" role="group" aria-labelledby="lp-channels-title">
            {keys.map((key) => (
              <button key={key} type="button" aria-pressed={key === active} onClick={() => setActive(key)}>
                <span className="lp-code">{key.toUpperCase()}</span>
                {t.tabs[key]}
              </button>
            ))}
          </div>
          <div className="lp-channel-detail" aria-live="polite">
            <h3>{current.title}</h3>
            <p>{current.description}</p>
            <ul>
              {current.features.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
