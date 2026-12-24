import { FiArrowUpRight } from "react-icons/fi";
import { useLanguage } from "../context/LanguageContext";
import Reveal from "./ui/Reveal";

const MAX_TAGS = 4;

function formatDate(date, language) {
  if (!date) return null;
  const [year, month] = String(date).split("-").map(Number);
  if (!year) return date;
  if (!month) return String(year);
  return new Date(year, month - 1).toLocaleDateString(language, {
    month: "short",
    year: "numeric",
  });
}

function ProjectLink({ href, children }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="group/link inline-flex items-center gap-1 text-sm font-medium text-text"
    >
      <span className="link">{children}</span>
      <FiArrowUpRight
        size={14}
        aria-hidden
        className="text-subtle transition-transform duration-200 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5 group-hover/link:text-text"
      />
    </a>
  );
}

export default function ProjectCard({ project, index = 0 }) {
  const { t, pick, language } = useLanguage();
  const { title, image, date, dateLabel, tags = [], liveUrl, repoUrl, caseStudyUrl } = project;
  const summary = pick(project.impact) || pick(project.description);
  const meta = dateLabel || formatDate(date, language);
  const shownTags = (tags || []).slice(0, MAX_TAGS);

  return (
    <Reveal as="article" delay={(index % 2) * 80} className="card card-interactive group flex flex-col overflow-hidden">
      <div className="relative aspect-[16/10] overflow-hidden border-b border-border bg-surface-2">
        {image ? (
          <img
            src={image}
            alt=""
            loading="lazy"
            decoding="async"
            width={1600}
            height={1000}
            className="h-full w-full object-cover transition-transform duration-700 ease-[var(--ease-out-soft)] group-hover:scale-[1.025]"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center">
            <span className="eyebrow">{t.project.imageComingSoon}</span>
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex items-baseline justify-between gap-4">
          <h3 className="text-lg font-semibold tracking-tight text-text">
            {liveUrl ? (
              <a href={liveUrl} target="_blank" rel="noreferrer" className="after:absolute after:inset-0 after:content-['']">
                {title}
              </a>
            ) : (
              title
            )}
          </h3>
          {meta && <span className="eyebrow shrink-0">{meta}</span>}
        </div>

        {summary && (
          <p className="mt-2 text-[0.9375rem] leading-relaxed text-muted line-clamp-2">{summary}</p>
        )}

        <div className="mt-auto pt-5">
          {shownTags.length > 0 && (
            <ul className="flex flex-wrap gap-1.5">
              {shownTags.map((tag) => (
                <li key={tag} className="tag">
                  {tag}
                </li>
              ))}
            </ul>
          )}

          {(liveUrl || caseStudyUrl || repoUrl) && (
            // Sits above the stretched title link so each link stays clickable.
            <div className="relative z-10 mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-border pt-4">
              {liveUrl && <ProjectLink href={liveUrl}>{t.project.live}</ProjectLink>}
              {caseStudyUrl && <ProjectLink href={caseStudyUrl}>{t.project.caseStudy}</ProjectLink>}
              {repoUrl && <ProjectLink href={repoUrl}>{t.project.code}</ProjectLink>}
            </div>
          )}
        </div>
      </div>
    </Reveal>
  );
}
