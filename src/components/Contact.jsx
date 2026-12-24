import { useState } from "react";
import { FiArrowRight, FiArrowUpRight } from "react-icons/fi";
import { usePortfolioData } from "../context/PortfolioDataContext";
import { useLanguage } from "../context/LanguageContext";
import SectionHeader from "./ui/SectionHeader";
import SocialLinks from "./ui/SocialLinks";
import Reveal from "./ui/Reveal";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function Field({ id, label, error, children }) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm font-medium text-text">
        {label}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-sm text-red-500">
          {error}
        </p>
      )}
    </div>
  );
}

// No backend yet: submitting opens the visitor's email client with the
// message prefilled. Swap for a form service when one is wired up.
export default function Contact() {
  const { profile, socials } = usePortfolioData();
  const { t } = useLanguage();
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = t.contact.errorName;
    if (!EMAIL_PATTERN.test(form.email)) next.email = t.contact.errorEmail;
    if (!form.message.trim()) next.message = t.contact.errorMessage;
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    const subject = encodeURIComponent(`Portfolio contact from ${form.name}`);
    const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  };

  const fieldProps = (name) => ({
    id: name,
    name,
    value: form[name],
    onChange: handleChange,
    "aria-invalid": errors[name] ? "true" : undefined,
    "aria-describedby": errors[name] ? `${name}-error` : undefined,
    className: "field",
  });

  return (
    <section id="contact" aria-labelledby="contact-title" className="section">
      <div className="container-site">
        <SectionHeader id="contact-title" index="05" label={t.nav.contact} title={t.headings.contact} />

        <div className="grid gap-12 md:grid-cols-12 md:gap-10">
          <Reveal className="md:col-span-5">
            <p className="max-w-[40ch] text-lg leading-relaxed text-muted text-pretty">
              {t.headings.contactIntro}
            </p>

            <p className="eyebrow mt-10">{t.contact.emailDirect}</p>
            <a
              href={`mailto:${profile.email}`}
              className="group mt-3 inline-flex items-center gap-2 text-xl font-medium tracking-tight text-text sm:text-2xl"
            >
              <span className="link break-all">{profile.email}</span>
              <FiArrowUpRight
                size={20}
                aria-hidden
                className="shrink-0 text-subtle transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-text"
              />
            </a>

            <SocialLinks socials={socials} className="mt-8 -ml-3" />
          </Reveal>

          <Reveal as="form" delay={80} onSubmit={handleSubmit} noValidate className="card space-y-5 p-5 sm:p-8 md:col-span-7">
            <div className="grid gap-5 sm:grid-cols-2">
              <Field id="name" label={t.contact.nameLabel} error={errors.name}>
                <input type="text" autoComplete="name" placeholder={t.contact.namePlaceholder} {...fieldProps("name")} />
              </Field>
              <Field id="email" label={t.contact.emailLabel} error={errors.email}>
                <input type="email" autoComplete="email" placeholder={t.contact.emailPlaceholder} {...fieldProps("email")} />
              </Field>
            </div>
            <Field id="message" label={t.contact.messageLabel} error={errors.message}>
              <textarea rows={6} placeholder={t.contact.messagePlaceholder} {...fieldProps("message")} className="field resize-none" />
            </Field>
            <button type="submit" className="button button-primary group w-full sm:w-auto">
              {t.contact.send}
              <FiArrowRight size={16} aria-hidden className="transition-transform duration-200 group-hover:translate-x-0.5" />
            </button>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
