interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  className?: string;
}

export function SectionHeader({
  eyebrow,
  title,
  subtitle,
  className = "",
}: SectionHeaderProps) {
  return (
    <div className={`text-center ${className}`}>
      {eyebrow && (
        <p className="mb-3 inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-widest text-brand">
          <span
            className="h-0.5 w-6 shrink-0 bg-brand-accent"
            aria-hidden="true"
          />
          <span>{eyebrow}</span>
        </p>
      )}
      <h2 className="section-heading">{title}</h2>
      {subtitle && <p className="section-subheading">{subtitle}</p>}
    </div>
  );
}
