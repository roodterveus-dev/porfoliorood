import { FiArrowDown, FiArrowRight } from "react-icons/fi";
import { usePortfolioData } from "../context/PortfolioDataContext";
import { useLanguage } from "../context/LanguageContext";

// Above the fold on every screen: one label, one headline, one paragraph,
// two actions. Entrance motion is CSS-only so it runs from the static HTML.
export default function Hero() {
  const { profile } = usePortfolioData();
  const { t, pick } = useLanguage();

  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="relative flex min-h-[100svh] flex-col pt-16"
    >
      <div className="container-site flex flex-1 flex-col justify-center py-12 md:py-20">
        <p className="rise eyebrow flex flex-wrap items-center gap-x-3 gap-y-2">
          <span className="inline-flex items-center gap-2 text-text">
            <span className="relative flex h-2 w-2" aria-hidden>
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60 [animation-duration:2.4s]" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
            </span>
            {t.hero.available}
          </span>
          <span className="hidden sm:inline opacity-40" aria-hidden>—</span>
          <span>
            {pick(profile.role)} · {profile.location}
          </span>
        </p>

        <h1
          id="hero-title"
          className="rise mt-6 max-w-[22ch] text-[clamp(2.25rem,5.6vw,4.5rem)] font-semibold leading-[1.02] tracking-[-0.04em] text-text text-balance [animation-delay:80ms]"
        >
          {pick(profile.headline)}
        </h1>

        <p className="rise mt-6 max-w-[62ch] text-base sm:text-lg leading-relaxed text-muted text-pretty [animation-delay:160ms]">
          {pick(profile.subheadline)}
        </p>

        <div className="rise mt-9 flex flex-col gap-3 sm:flex-row sm:items-center [animation-delay:240ms]">
          <a href="#contact" className="button button-primary group">
            {t.hero.primaryCta}
            <FiArrowRight
              size={16}
              aria-hidden
              className="transition-transform duration-200 group-hover:translate-x-0.5"
            />
          </a>
          <a href="#work" className="button button-secondary">
            {t.hero.secondaryCta}
          </a>
        </div>
      </div>

      <div className="container-site">
        <div className="flex items-center justify-between border-t border-border py-5">
          <span className="eyebrow">{profile.name}</span>
          <a
            href="#work"
            aria-label={t.hero.secondaryCta}
            className="eyebrow inline-flex items-center gap-2 transition-colors hover:text-text"
          >
            <span className="hidden sm:inline">{t.nav.work}</span>
            <FiArrowDown size={14} aria-hidden />
          </a>
        </div>
      </div>
    </section>
  );
}
