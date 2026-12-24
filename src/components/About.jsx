import { FiArrowUpRight } from "react-icons/fi";
import { usePortfolioData } from "../context/PortfolioDataContext";
import { useLanguage } from "../context/LanguageContext";
import SectionHeader from "./ui/SectionHeader";
import Reveal from "./ui/Reveal";

function CurrentWork({ items }) {
  const { t, pick } = useLanguage();
  if (!items?.length) return null;

  return (
    <div>
      <h3 className="eyebrow flex items-center gap-2">
        <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden />
        {t.headings.now}
      </h3>
      <ul className="mt-4 divide-y divide-border border-y border-border">
        {items.map((item) => {
          const body = (
            <>
              <span className="flex items-center justify-between gap-3">
                <span className="font-medium text-text">{item.title}</span>
                {item.url && (
                  <FiArrowUpRight
                    size={15}
                    aria-hidden
                    className="shrink-0 text-subtle transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-text"
                  />
                )}
              </span>
              {item.role && (
                <span className="mt-0.5 block text-sm text-accent">{pick(item.role)}</span>
              )}
              <span className="mt-1 block text-sm leading-relaxed text-muted">
                {pick(item.description)}
              </span>
            </>
          );
          return (
            <li key={item.id}>
              {item.url ? (
                <a href={item.url} target="_blank" rel="noreferrer" className="group block py-4">
                  {body}
                </a>
              ) : (
                <div className="py-4">{body}</div>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default function About() {
  const { profile, about, currentWork } = usePortfolioData();
  const { t, pick } = useLanguage();

  return (
    <section id="about" aria-labelledby="about-title" className="section">
      <div className="container-site">
        <SectionHeader id="about-title" index="02" label={t.nav.about} title={pick(profile.tagline)} size="statement" />

        <div className="grid gap-12 md:grid-cols-12 md:gap-10">
          {profile.avatar && (
            <Reveal className="md:col-span-4">
              <div className="card overflow-hidden">
                <img
                  src={profile.avatar}
                  alt={profile.name}
                  loading="lazy"
                  decoding="async"
                  width={800}
                  height={1000}
                  className="aspect-[4/5] w-full object-cover"
                />
              </div>
            </Reveal>
          )}

          <div className="md:col-span-8 md:pl-6 lg:pl-12">
            <Reveal className="space-y-5 text-[1.0625rem] leading-relaxed text-muted text-pretty">
              {about.bio.map((paragraph, i) => (
                <p key={i} className={i === 0 ? "text-text" : undefined}>
                  {pick(paragraph)}
                </p>
              ))}
            </Reveal>

            <div className="mt-12 grid gap-10 lg:grid-cols-2">
              <Reveal>
                <CurrentWork items={currentWork} />
              </Reveal>
              {about.skills?.length > 0 && (
                <Reveal delay={80}>
                  <h3 className="eyebrow">{t.headings.skills}</h3>
                  <ul className="mt-4 flex flex-wrap gap-1.5">
                    {about.skills.map((skill) => (
                      <li key={skill} className="tag h-7 px-2.5 text-xs text-text">
                        {skill}
                      </li>
                    ))}
                  </ul>
                </Reveal>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
