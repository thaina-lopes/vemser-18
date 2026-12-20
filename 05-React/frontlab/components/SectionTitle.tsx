interface SectionTitleProps {
  eyebrow?: string;
  title: string;
  description?: string;
  className?: string;
}

export default function SectionTitle({
  eyebrow,
  title,
  description,
  className = "",
}: SectionTitleProps) {
  return (
    <div className={`max-w-3xl ${className}`}>
      {eyebrow && (
        <span className="mb-4 block font-mono text-[10px] uppercase tracking-[0.18em] text-accent">
          {eyebrow}
        </span>
      )}

      <h2 className="font-display text-3xl leading-tight text-foreground sm:text-4xl">
        {title}
      </h2>

      {description && (
        <p className="mt-4 max-w-2xl font-body text-sm leading-7 text-foreground/70 sm:text-base">
          {description}
        </p>
      )}
    </div>
  );
}