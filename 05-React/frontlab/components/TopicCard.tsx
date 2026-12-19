import Link from "./Link";

interface TopicCardProps {
  number: string;
  title: string;
  description: string;
  href: string;
  category: string;
}

export default function TopicCard({
  number,
  title,
  description,
  href,
  category,
}: TopicCardProps) {
  return (
    <article className="flex flex-col border-t-2 border-[#20252B] py-6">
      <span className="text-sm font-mono text-[#E7653B]">
        {number}
      </span>

      <span className="mt-4 text-xs font-semibold uppercase tracking-widest text-[#82918A]">
        {category}
      </span>

      <h3 className="mt-3 text-2xl font-bold text-[#20252B]">
        {title}
      </h3>

      <p className="mt-3 flex-1 text-base leading-7 text-[#20252B]/70">
        {description}
      </p>

      <Link
        href={href}
        className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#E7653B] transition-transform hover:translate-x-1"
      >
        Explorar conteúdo
        <span aria-hidden="true">→</span>
      </Link>
    </article>
  );
}