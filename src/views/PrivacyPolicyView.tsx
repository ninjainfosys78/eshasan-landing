import { useEffect } from "react";
import Closing from "@/components/landing/Closing";
import "@/styles/landing.css";
import "@/styles/pages.css";
import PrivacyContent from "../components/privacy-policy/content";
import { useLanguageStore } from "@/store/Language-store";
import { privacyTranslations } from "@/i18n/privacy-translation";


export default function PrivacyPolicyView() {
  const { language } = useLanguageStore();
  const t = privacyTranslations[language].hero;

  useEffect(() => {
    const hash = window.location.hash.slice(1);
    if (!hash) return;
    const target = document.getElementById(hash);
    if (target) {
      requestAnimationFrame(() => {
        target.scrollIntoView({ block: "start" });
      });
    }
  }, []);

  return (
    <>

      <div className="lp">
        <header className="lg-head">
        <div className="lp-wrap">
          <h1>{t.title}</h1>
          <p>{t.subtitle}</p>
        </div>
      </header>
        <div className="lp-doc">
          <PrivacyContent />
        </div>
        <Closing />
      </div>
    </>
  );
}
