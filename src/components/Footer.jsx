import { FiArrowUp } from "react-icons/fi";
import { usePortfolioData } from "../context/PortfolioDataContext";
import { useLanguage } from "../context/LanguageContext";
import SocialLinks from "./ui/SocialLinks";

export default function Footer() {
  const { profile, socials } = usePortfolioData();
  const { t } = useLanguage();

  return (
    <footer className="border-t border-border">
      <div className="container-site flex flex-col gap-6 py-10 sm:flex-row sm:items-center sm:justify-between">
        <p className="eyebrow normal-case tracking-normal">
          © <span suppressHydrationWarning>{new Date().getFullYear()}</span> {profile.name}. {t.footer.rights}
        </p>
        <div className="flex items-center justify-between gap-4 sm:justify-end">
          <SocialLinks socials={socials} className="-ml-3 sm:ml-0" />
          <a href="#top" className="button button-ghost gap-1.5 font-mono text-xs uppercase tracking-wide">
            {t.footer.backToTop}
            <FiArrowUp size={13} aria-hidden />
          </a>
        </div>
      </div>
    </footer>
  );
}
