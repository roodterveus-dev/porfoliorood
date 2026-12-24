import { FiSun, FiMoon } from "react-icons/fi";
import { useTheme } from "../context/ThemeContext";
import { useLanguage } from "../context/LanguageContext";

// Both icons are always rendered and CSS shows the right one, so the markup
// never depends on the saved theme and the prerendered HTML hydrates cleanly.
export default function ThemeToggle() {
  const { toggleTheme } = useTheme();
  const { t } = useLanguage();

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={t.a11y.theme}
      title={t.a11y.theme}
      className="button button-ghost icon-button"
    >
      <FiSun size={17} aria-hidden className="hidden [[data-theme=dark]_&]:block" />
      <FiMoon size={17} aria-hidden className="hidden [[data-theme=light]_&]:block" />
    </button>
  );
}
