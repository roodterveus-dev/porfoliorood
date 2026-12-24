import { useEffect, useRef, useState } from "react";
import { FiChevronDown } from "react-icons/fi";
import { useLanguage } from "../context/LanguageContext";
import { languageLabels } from "../i18n/translations";

const ORDER = ["en", "fr", "ht"];

// Mobile menu: a segmented control, every option one tap away.
function InlineLanguageSwitcher() {
  const { language, setLanguage, t } = useLanguage();
  return (
    <div
      role="group"
      aria-label={t.a11y.language}
      className="inline-flex rounded-[var(--radius-control)] border border-border p-1"
    >
      {ORDER.map((code) => (
        <button
          key={code}
          type="button"
          aria-pressed={language === code}
          aria-label={languageLabels[code]}
          onClick={() => setLanguage(code)}
          className={`h-9 min-w-12 rounded-md px-3 font-mono text-xs uppercase tracking-wide transition-colors ${
            language === code
              ? "bg-text text-bg"
              : "text-muted hover:text-text"
          }`}
        >
          {code}
        </button>
      ))}
    </div>
  );
}

function DropdownLanguageSwitcher() {
  const { language, setLanguage, t } = useLanguage();
  const [open, setOpen] = useState(false);
  const rootRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    const onPointer = (e) => {
      if (!rootRef.current?.contains(e.target)) setOpen(false);
    };
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={rootRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={`${t.a11y.language}: ${languageLabels[language]}`}
        className="button button-ghost gap-1.5 px-2.5 font-mono text-xs uppercase tracking-wide"
      >
        {language}
        <FiChevronDown
          size={13}
          aria-hidden
          className={`transition-transform duration-200 ${open ? "rotate-180" : ""}`}
        />
      </button>

      {open && (
        <ul
          role="listbox"
          aria-label={t.a11y.language}
          className="rise absolute right-0 mt-2 w-40 rounded-[var(--radius-control)] border border-border bg-surface p-1 shadow-lg shadow-black/10 [animation-duration:0.18s]"
        >
          {ORDER.map((code) => (
            <li key={code}>
              <button
                type="button"
                role="option"
                aria-selected={language === code}
                onClick={() => {
                  setLanguage(code);
                  setOpen(false);
                }}
                className={`flex w-full items-center justify-between rounded-md px-3 py-2 text-sm transition-colors ${
                  language === code
                    ? "bg-surface-2 text-text"
                    : "text-muted hover:bg-surface-2 hover:text-text"
                }`}
              >
                {languageLabels[code]}
                <span className="font-mono text-[0.6875rem] uppercase text-subtle">{code}</span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default function LanguageSwitcher({ inline = false }) {
  return inline ? <InlineLanguageSwitcher /> : <DropdownLanguageSwitcher />;
}
