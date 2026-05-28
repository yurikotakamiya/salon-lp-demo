type SectionHeadingProps = {
  label: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  light?: boolean;
};

export function SectionHeading({
  label,
  title,
  description,
  align = "center",
  light = false,
}: SectionHeadingProps) {
  const alignClass = align === "center" ? "text-center mx-auto" : "text-left";
  const titleColor = light ? "text-white" : "text-ink";
  const descColor = light ? "text-white/75" : "text-ink-muted";
  const labelColor = light ? "text-accent-light" : "text-accent";
  const lineAlign = align === "center" ? "mx-auto" : "";

  return (
    <div className={`mb-12 sm:mb-16 max-w-2xl ${alignClass}`}>
      <p className={`section-label ${labelColor}`}>{label}</p>
      <div className={`mb-5 h-px w-12 bg-accent/40 ${lineAlign}`} />
      <h2 className={`section-title ${titleColor}`}>{title}</h2>
      {description && (
        <p className={`section-desc ${descColor}`}>{description}</p>
      )}
    </div>
  );
}
