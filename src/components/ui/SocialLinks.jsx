import { socialIcons, uniqueSocials } from "./icons";

export default function SocialLinks({ socials, className = "" }) {
  return (
    <ul className={`flex flex-wrap items-center gap-1 ${className}`}>
      {uniqueSocials(socials).map((social) => {
        const Icon = socialIcons[social.icon];
        const external = !social.url.startsWith("mailto:");
        return (
          <li key={social.url}>
            <a
              href={social.url}
              target={external ? "_blank" : undefined}
              rel={external ? "noreferrer" : undefined}
              aria-label={social.name}
              title={social.name}
              className="button button-ghost icon-button"
            >
              {Icon ? <Icon size={17} aria-hidden /> : social.name}
            </a>
          </li>
        );
      })}
    </ul>
  );
}
