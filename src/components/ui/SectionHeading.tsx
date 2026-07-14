import Reveal from "./Reveal";

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description?: string;
  /** Use light text for dark-background sections */
  dark?: boolean;
  align?: "left" | "center";
};

export default function SectionHeading({
  eyebrow,
  title,
  description,
  dark = false,
  align = "left",
}: SectionHeadingProps) {
  const alignment = align === "center" ? "text-center mx-auto" : "";

  return (
    <Reveal className={`max-w-3xl ${alignment}`}>
      <p className="flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.2em] text-accent">
        {align === "left" && <span className="h-px w-10 bg-accent" aria-hidden />}
        <span className={align === "center" ? "mx-auto" : ""}>{eyebrow}</span>
      </p>
      <h2
        className={`font-display mt-4 text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-[2.75rem] ${
          dark ? "text-white" : "text-ink"
        }`}
      >
        {title}
      </h2>
      {description && (
        <p className={`mt-5 text-lg leading-relaxed ${dark ? "text-slate-300" : "text-slate-600"}`}>
          {description}
        </p>
      )}
    </Reveal>
  );
}
