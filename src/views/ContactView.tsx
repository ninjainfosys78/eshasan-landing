import { ArrowRight, Clock, Facebook, Linkedin, Mail, MapPin, Phone, Youtube } from "lucide-react";
import ContactForm from "@/components/contact/contact-form";
import { contactTranslations } from "@/i18n/contact-translation";
import { useLanguageStore } from "@/store/Language-store";
import "@/styles/landing.css";
import "@/styles/pages.css";

export default function ContactView() {
  const language = useLanguageStore((s) => s.language);
  const t = contactTranslations[language];
  const info = t.contactInfo;
  const rows = [
    { icon: MapPin, label: info.address.label, value: info.address.value },
    { icon: Mail, label: info.email.label, value: info.email.value, href: `mailto:${info.email.value}` },
    { icon: Phone, label: info.phone.label, value: info.phone.value, href: "tel:+977-9858042433" },
    { icon: Clock, label: info.businessHours.label, value: info.businessHours.value },
  ];

  return (
    <div className="lp ct">
      <header className="arch-head">
        <div className="lp-wrap">
          <h1>{t.hero.title}</h1>
          <p>{t.hero.subtitle}</p>
        </div>
      </header>

      <section className="arch-body">
        {/* One soft arch that runs straight into the section below. */}
        <svg className="arch" viewBox="0 0 1440 160" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 160 Q720 -160 1440 160 Z" />
        </svg>
        <div className="lp-wrap">
          <div className="ct-card">
            <div className="ct-form">
              <ContactForm />
            </div>

            <div className="ct-info">
              <h2>{info.title}</h2>
              <ul>
                {rows.map(({ icon: Icon, label, value, href }) => (
                  <li key={label}>
                    <Icon size={20} aria-hidden="true" />
                    <div>
                      <h3>{label}</h3>
                      <p>
                        {href?.startsWith("tel:") ? (
                          <a href={href}>
                            {/* Each number stays on one line. */}
                            {value.split(", ").map((n, i, all) => (
                              <span key={n}><span className="ct-num">{n}{i < all.length - 1 ? "," : ""}</span>{" "}</span>
                            ))}
                          </a>
                        ) : href ? <a href={href}>{value}</a> : value}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>

              <h3 className="ct-social-title">{t.social.title}</h3>
              <div className="ct-social">
                <a href="https://www.facebook.com/infosysninja" target="_blank" rel="noopener noreferrer" aria-label="Facebook"><Facebook size={20} /></a>
                <a href="https://www.linkedin.com/company/ninja-infosys-official/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><Linkedin size={20} /></a>
                <a href="#" aria-label="YouTube"><Youtube size={20} /></a>
              </div>

              <div className="ct-call">
                <h2>{t.callToAction.title}</h2>
                <p>{t.callToAction.description}</p>
                <button type="button">
                  <span>{t.callToAction.button}</span>
                  <ArrowRight size={18} aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>

        </div>
      </section>
    </div>
  );
}
