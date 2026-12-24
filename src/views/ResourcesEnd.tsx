import { ArrowRight, BookOpen, Headphones, Users } from "lucide-react";
import Closing from "@/components/landing/Closing";
import { resourceTranslations } from "@/i18n/resource-translation";
import { useLanguageStore } from "@/store/Language-store";
import "@/styles/landing.css";
import "@/styles/pages.css";

const HELP = { documentation: BookOpen, forum: Users, support: Headphones };

type Post = { url: string; title: string; date: string; image: string };

const longDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });

export default function ResourcesEnd({ posts }: { posts: Post[] }) {
  const language = useLanguageStore((s) => s.language);
  const { getTheMost, insights } = resourceTranslations[language];

  return (
    <div className="lp">
      {posts.length > 0 && (
        <section id="insights" className="lp-section re-insights" aria-labelledby="re-insights-title">
          <div className="lp-wrap">
            <h2 id="re-insights-title">{insights.heading}</h2>
            <ul className="re-grid">
              {posts.map((post) => (
                <li key={post.url}>
                  <img src={post.image} alt="" width="1200" height="630" loading="lazy" />
                  <h3>{post.title}</h3>
                  <time dateTime={post.date}>{longDate(post.date)}</time>
                  <a href={post.url} aria-label={`${insights.readMore}: ${post.title}`}>
                    {insights.readMore}
                    <ArrowRight size={16} aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
      <section className="re-help" aria-labelledby="re-help-title">
        <div className="lp-wrap">
          <div>
            <h2 id="re-help-title">{getTheMost.heading}</h2>
            <p>{getTheMost.subtitle}</p>
          </div>
          <ul>
            {(Object.keys(HELP) as (keyof typeof HELP)[]).map((key) => {
              const Icon = HELP[key];
              return (
                <li key={key}>
                  <h3>
                    <Icon size={24} strokeWidth={1.5} aria-hidden="true" />
                    {getTheMost[key].title}
                  </h3>
                  <p>{getTheMost[key].desc}</p>
                </li>
              );
            })}
          </ul>
        </div>
      </section>
      <Closing />
    </div>
  );
}
