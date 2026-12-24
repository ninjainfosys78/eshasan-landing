import { translations } from "@/i18n/translations";
import { useLanguageStore } from "@/store/Language-store";

export default function Voices() {
  const language = useLanguageStore((s) => s.language);
  const { testimonials } = translations[language].testimonials;

  return (
    <section className="lp-section" aria-label={language === "ne" ? "प्रतिक्रिया" : "Testimonials"}>
      <div className="lp-wrap lp-voices">
        {Object.values(testimonials).map((v) => (
          <figure key={v.name}>
            <blockquote>{v.quote}</blockquote>
            <figcaption>
              <strong>{v.name}</strong>
              {v.title}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
