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
    <article className="group border-t border-foreground/20 py-6 transition-colors hover:border-accent">
      <div className="flex items-center justify-between">
        <span className="font-mono text-[10px] text-accent">
          {number}
        </span>

        <span className="font-mono text-[10px] uppercase tracking-wider text-muted-green">
          {category}
        </span>
      </div>

      <h3 className="mt-8 font-display text-2xl text-foreground">
        {title}
      </h3>

      <p className="mt-3 min-h-14 text-sm leading-6 text-foreground/70">
        {description}
      </p>

      <Link
        href={href}
        className="mt-6 inline-flex items-center gap-3 text-sm font-medium text-accent transition-all group-hover:gap-5"
      >
        Explorar conteúdo
        <span aria-hidden="true">→</span>
      </Link>
    </article>
  );
}
