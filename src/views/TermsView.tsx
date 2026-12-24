import Closing from "@/components/landing/Closing";
import TermsContent from "@/components/terms-and-conditions/content";
import ThankYouBox from "@/components/terms-and-conditions/thankyou-box";
import { termsTranslations } from "@/i18n/terms-translation";
import { useLanguageStore } from "@/store/Language-store";
import "@/styles/landing.css";
import "@/styles/pages.css";

export default function TermsView() {
  const language = useLanguageStore((s) => s.language);
  const t = termsTranslations[language].hero;

  return (
    <div className="lp">
      <header className="lg-head">
        <div className="lp-wrap">
          <h1>{t.title}</h1>
          <p>{t.subtitle}</p>
        </div>
      </header>
      <div className="lp-doc">
        <TermsContent />
        <ThankYouBox />
      </div>
      <Closing />
    </div>
  );
}
