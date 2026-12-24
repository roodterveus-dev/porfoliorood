import {
  FaGithub,
  FaLinkedin,
  FaTwitter,
  FaEnvelope,
  FaWhatsapp,
  FaInstagram,
  FaFacebook,
  FaTiktok,
  FaYoutube,
} from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

export const socialIcons = {
  github: FaGithub,
  linkedin: FaLinkedin,
  twitter: FaTwitter,
  x: FaXTwitter,
  email: FaEnvelope,
  whatsapp: FaWhatsapp,
  instagram: FaInstagram,
  facebook: FaFacebook,
  tiktok: FaTiktok,
  youtube: FaYoutube,
};

// Firestore's list can repeat an entry (it has X twice); show each URL once.
export function uniqueSocials(socials) {
  const seen = new Set();
  return socials.filter((social) => {
    if (!social.url || seen.has(social.url)) return false;
    seen.add(social.url);
    return true;
  });
}
