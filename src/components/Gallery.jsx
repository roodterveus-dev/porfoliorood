import { useCallback, useEffect, useRef, useState } from "react";
import { FiX } from "react-icons/fi";
import { usePortfolioData } from "../context/PortfolioDataContext";
import { useLanguage } from "../context/LanguageContext";
import SectionHeader from "./ui/SectionHeader";

const CATEGORIES = ["usfah", "field", "other"];
const PREVIEW_COUNT = 9;
const categoryOf = (item) => (CATEGORIES.includes(item.category) ? item.category : "other");

function Lightbox({ item, onClose }) {
  const { t, pick } = useLanguage();
  const closeRef = useRef(null);

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={pick(item.caption)}
      onClick={onClose}
      className="rise fixed inset-0 z-[100] flex cursor-zoom-out items-center justify-center bg-black/90 p-4 backdrop-blur-sm [animation-duration:0.2s] sm:p-8"
    >
      <button
        ref={closeRef}
        type="button"
        aria-label={t.a11y.close}
        onClick={onClose}
        className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
      >
        <FiX size={20} aria-hidden />
      </button>
      <figure className="w-full max-w-4xl">
        <img
          src={item.image}
          alt={pick(item.caption)}
          className="mx-auto h-auto max-h-[80vh] w-auto rounded-lg object-contain"
        />
        <figcaption className="mt-4 text-center font-mono text-xs text-white/70">
          {pick(item.caption)}
        </figcaption>
      </figure>
    </div>
  );
}

export default function Gallery() {
  const { gallery } = usePortfolioData();
  const { t, pick } = useLanguage();
  const [active, setActive] = useState(null);
  const [filter, setFilter] = useState("all");
  const [expanded, setExpanded] = useState(false);
  const close = useCallback(() => setActive(null), []);

  if (!gallery?.length) return null;

  // Only offer filters that have photos in them.
  const filters = ["all", ...CATEGORIES.filter((c) => gallery.some((item) => categoryOf(item) === c))];
  const filtered = filter === "all" ? gallery : gallery.filter((item) => categoryOf(item) === filter);
  const visible = expanded ? filtered : filtered.slice(0, PREVIEW_COUNT);

  return (
    <section id="gallery" aria-labelledby="gallery-title" className="section">
      <div className="container-site">
        <SectionHeader id="gallery-title" index="04" label={t.nav.gallery} title={t.headings.gallery} />

        {filters.length > 2 && (
          <div
            role="group"
            aria-label={t.headings.gallery}
            className="mb-8 inline-flex flex-wrap rounded-[var(--radius-control)] border border-border p-1"
          >
            {filters.map((f) => (
              <button
                key={f}
                type="button"
                aria-pressed={filter === f}
                onClick={() => setFilter(f)}
                className={`h-9 rounded-md px-3.5 font-mono text-xs uppercase tracking-wide transition-colors ${
                  filter === f ? "bg-text text-bg" : "text-muted hover:text-text"
                }`}
              >
                {t.galleryFilters[f]}
              </button>
            ))}
          </div>
        )}

        <div className="columns-2 gap-3 sm:gap-4 md:columns-3">
          {visible.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActive(item)}
              className="group mb-3 block w-full cursor-zoom-in overflow-hidden rounded-[var(--radius-card)] border border-border bg-surface-2 break-inside-avoid sm:mb-4"
            >
              <img
                src={item.image}
                alt={pick(item.caption)}
                loading="lazy"
                decoding="async"
                className="h-auto w-full object-cover transition-transform duration-700 ease-[var(--ease-out-soft)] group-hover:scale-[1.03]"
              />
            </button>
          ))}
        </div>

        {filtered.length > PREVIEW_COUNT && (
          <div className="mt-8 flex justify-center">
            <button type="button" onClick={() => setExpanded((v) => !v)} className="button button-secondary">
              {expanded ? t.gallery.showLess : `${t.gallery.showAll} (${filtered.length})`}
            </button>
          </div>
        )}
      </div>

      {active && <Lightbox item={active} onClose={close} />}
    </section>
  );
}
