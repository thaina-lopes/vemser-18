import Link from "./Link";

const footerLinks = [
  { label: "Início", href: "/" },
  { label: "TypeScript", href: "/typescript" },
  { label: "React + Vite", href: "/react-vite" },
  { label: "Next.js", href: "/nextjs" },
];

export default function Footer() {
  return (
    <footer className="border-t border-border-custom">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-6 py-8 md:flex-row md:items-center md:justify-between">
        <div>
          <Link href="/" className="font-display text-xl text-foreground">
            Front<span className="text-accent">Lab.</span>
          </Link>
          <p className="mt-2 text-sm text-foreground/70">
            Explorando tecnologias, construindo conhecimento.
          </p>

          <p className="mt-1 text-xs text-foreground/50">
            Projeto educacional independente.
          </p>
        </div>
        <nav aria-label="Navegação do rodapé">
          <ul className="flex flex-wrap gap-x-5 gap-y-3">
            {footerLinks.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-sm text-foreground/70 transition-colors hover:text-accent"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </footer>
  );
}