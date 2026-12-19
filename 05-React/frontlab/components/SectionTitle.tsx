interface SectionTitleProps {
  eyebrow?: string;
  title: string;
  description?: string;
}

export default function SectionTitle({
  eyebrow,
  title,
  description,
}: SectionTitleProps) {
  return (
    <div className="max-w-3xl">
      {eyebrow && (
        <span className="mb-3 block text-sm font-semibold uppercase tracking-widest text-[#E7653B]">
          {eyebrow}
        </span>
      )}

      <h2 className="text-3xl font-bold tracking-tight text-[#20252B] sm:text-4xl">
        {title}
      </h2>

      {description && (
        <p className="mt-4 text-base leading-7 text-[#20252B]/70">
          {description}
        </p>
      )}
    </div>
  );
}