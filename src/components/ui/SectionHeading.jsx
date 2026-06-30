import RevealOnScroll from "./RevealOnScroll";

export default function SectionHeading({
  label,
  title,
  subtitle,
  light = false,
  align = "center",
}) {
  const alignClass =
    align === "left" ? "text-left" : align === "right" ? "text-right" : "text-center";

  return (
    <RevealOnScroll className={`mb-16 md:mb-20 ${alignClass}`}>
      {label && (
        <span
          className={`inline-block text-xs font-medium tracking-[0.3em] uppercase mb-4 ${
            light ? "text-gold" : "text-wood"
          }`}
        >
          {label}
        </span>
      )}
      <h2
        className={`luxury-heading text-4xl md:text-5xl lg:text-6xl ${
          light ? "text-cream" : "text-ink"
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-5 text-base md:text-lg max-w-2xl leading-relaxed ${
            align === "center" ? "mx-auto" : ""
          } ${light ? "text-cream/70" : "text-ink/60"}`}
        >
          {subtitle}
        </p>
      )}
      <div
        className={`mt-6 h-px w-16 bg-gradient-to-r from-gold to-transparent ${
          align === "center" ? "mx-auto" : ""
        }`}
      />
    </RevealOnScroll>
  );
}
