import { Check, Eye, Target } from "lucide-react";
import Closing from "@/components/landing/Closing";
import WaveFlow from "@/components/landing/WaveFlow";
import Testimonials from "@/components/home/testimonials";
import { aboutTranslations } from "@/i18n/about-translation";
import { useLanguageStore } from "@/store/Language-store";
import "@/styles/landing.css";
import "@/styles/pages.css";

export default function AboutView() {
  const language = useLanguageStore((s) => s.language);
  const { hero, mission } = aboutTranslations[language];
  const { coreValues, keyPillars, ourMission, ourVision } = mission;

  return (
    <div className="lp">
      <div className="ab-stage">
        <header className="ab-hero">
          <div className="lp-wrap">
            <h1>{hero.title}</h1>
            <p>{hero.subtitle}</p>
          </div>
          <WaveFlow />
        </header>

        <Testimonials />
      </div>

      <section className="lp-section" aria-labelledby="ab-values">
        <div className="lp-wrap">
          <div className="lp-head">
            <h2 id="ab-values">{coreValues.title}</h2>
            <p>{coreValues.subtitle}</p>
          </div>
          <ol className="ab-values">
            {coreValues.values.map((value, i) => (
              <li key={value.title}>
                <span aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                <h3>{value.title}</h3>
                <p>{value.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="lp-section lp-tinted" aria-labelledby="ab-pillars">
        <div className="lp-wrap">
          <h2 id="ab-pillars" className="ab-centre">{keyPillars.title}</h2>
          <ul className="ab-pillars">
            {keyPillars.pillars.map((pillar) => (
              <li key={pillar.title}>
                <span aria-hidden="true"><Check size={28} /></span>
                <h3>{pillar.title}</h3>
                <p>{pillar.description}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="ab-split">
        <article>
          <Target size={48} strokeWidth={1.25} aria-hidden="true" />
          <h2>{ourMission.title}</h2>
          <p>{ourMission.description}</p>
        </article>
        <article>
          <Eye size={48} strokeWidth={1.25} aria-hidden="true" />
          <h2>{ourVision.title}</h2>
          <p>{ourVision.description}</p>
        </article>
      </section>

      <Closing />
    </div>
  );
}
