import { useEffect, useState } from "react";
import { FiMenu, FiX } from "react-icons/fi";
import { usePortfolioData } from "../context/PortfolioDataContext";
import { useLanguage } from "../context/LanguageContext";
import LanguageSwitcher from "./LanguageSwitcher";
import ThemeToggle from "./ThemeToggle";

const SECTION_IDS = ["work", "about", "experience", "gallery", "contact"];

export default function Navbar() {
  const { profile } = usePortfolioData();
  const { t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState(null);

  const links = SECTION_IDS.filter((id) => id !== "contact").map((id) => ({
    id,
    label: t.nav[id],
  }));

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Highlight the section in the middle of the viewport.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  // Lock page scroll and close on Escape while the mobile menu is open.
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e) => e.key === "Escape" && setMenuOpen(false);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  // Closing the menu cancels the browser's own anchor scroll on phones, so
  // scroll explicitly once the overlay is gone.
  const goTo = (e, id) => {
    e.preventDefault();
    setMenuOpen(false);
    requestAnimationFrame(() => {
      document.getElementById(id)?.scrollIntoView();
      history.replaceState(null, "", `#${id}`);
    });
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color] duration-300 border-b ${
        scrolled || menuOpen
          ? "bg-bg/85 backdrop-blur-md border-border"
          : "bg-transparent border-transparent"
      }`}
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 button button-primary"
      >
        {t.nav.skip}
      </a>

      <nav className="container-site flex h-16 items-center justify-between gap-6">
        <a
          href="#top"
          className="text-[0.9375rem] font-semibold tracking-tight text-text"
        >
          {profile.name}
        </a>

        <ul className="hidden md:flex items-center gap-1 text-sm">
          {links.map((link) => (
            <li key={link.id}>
              <a
                href={`#${link.id}`}
                aria-current={active === link.id ? "true" : undefined}
                className={`rounded-md px-3 py-2 transition-colors ${
                  active === link.id ? "text-text" : "text-muted hover:text-text"
                }`}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden md:flex items-center gap-1">
          <LanguageSwitcher />
          <ThemeToggle />
          <a href="#contact" className="button button-primary ml-2 h-9 px-4 text-sm">
            {t.nav.contact}
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen((v) => !v)}
          aria-label={t.nav.menu}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          className="md:hidden button button-ghost icon-button -mr-2 text-text"
        >
          {menuOpen ? <FiX size={20} aria-hidden /> : <FiMenu size={20} aria-hidden />}
        </button>
      </nav>

      <div
        id="mobile-menu"
        hidden={!menuOpen}
        className="md:hidden h-[calc(100svh-4rem)] overflow-y-auto border-t border-border bg-bg"
      >
        <div className="container-site flex flex-col py-4">
          <ul className="flex flex-col">
            {[...links, { id: "contact", label: t.nav.contact }].map((link) => (
              <li key={link.id} className="border-b border-border">
                <a
                  href={`#${link.id}`}
                  onClick={(e) => goTo(e, link.id)}
                  className="flex items-center justify-between py-4 text-2xl font-medium tracking-tight text-text"
                >
                  {link.label}
                  {active === link.id && (
                    <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden />
                  )}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
            <LanguageSwitcher inline />
            <ThemeToggle />
          </div>
        </div>
      </div>
    </header>
  );
}
