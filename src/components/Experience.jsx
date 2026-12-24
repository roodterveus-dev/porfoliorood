import { usePortfolioData } from "../context/PortfolioDataContext";
import { useLanguage } from "../context/LanguageContext";
import SectionHeader from "./ui/SectionHeader";
import Reveal from "./ui/Reveal";

// A scannable ledger: date in a mono column, role and organisation beside it.
export default function Experience() {
  const { experience } = usePortfolioData();
  const { t, pick } = useLanguage();

  return (
    <section id="experience" aria-labelledby="experience-title" className="section">
      <div className="container-site">
        <SectionHeader id="experience-title" index="03" label={t.nav.experience} title={t.headings.experience} />

        <ol className="border-t border-border">
          {experience.map((item) => (
            <Reveal
              as="li"
              key={item.id}
              className="grid gap-2 border-b border-border py-7 md:grid-cols-12 md:gap-8 md:py-9"
            >
              <p className="eyebrow md:col-span-3 md:pt-1">{item.dateLabel}</p>
              <div className="md:col-span-9">
                <h3 className="text-lg font-semibold tracking-tight text-text">{pick(item.role)}</h3>
                <p className="mt-0.5 text-[0.9375rem] text-accent">{item.org}</p>
                <p className="mt-3 max-w-[68ch] leading-relaxed text-muted text-pretty">
                  {pick(item.description)}
                </p>
                {item.tags?.length > 0 && (
                  <ul className="mt-4 flex flex-wrap gap-1.5">
                    {item.tags.map((tag) => (
                      <li key={tag} className="tag">
                        {tag}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
