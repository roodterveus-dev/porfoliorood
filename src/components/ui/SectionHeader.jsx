import Reveal from "./Reveal";

// Numbered mono label, a tight headline, and an optional one-line intro.
const TITLE_SIZES = {
  default: "text-3xl sm:text-4xl md:text-5xl tracking-[-0.03em] leading-[1.05]",
  // For a full sentence used as the heading (e.g. the About statement).
  statement: "text-2xl sm:text-3xl md:text-[2.5rem] tracking-[-0.025em] leading-[1.15]",
};

export default function SectionHeader({ index, label, title, intro, id, size = "default" }) {
  return (
    <Reveal className="mb-12 md:mb-16 grid gap-4 md:grid-cols-12 md:items-end">
      <div className={size === "statement" ? "md:col-span-10" : "md:col-span-8"}>
        <p className="eyebrow">
          <span className="text-accent">{index}</span>
          <span className="mx-2 opacity-50">/</span>
          {label}
        </p>
        <h2
          id={id}
          className={`mt-4 font-semibold text-text text-balance ${TITLE_SIZES[size]}`}
        >
          {title}
        </h2>
      </div>
      {intro && (
        <p className="md:col-span-4 text-muted leading-relaxed text-pretty">{intro}</p>
      )}
    </Reveal>
  );
}
