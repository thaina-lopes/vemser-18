import Link from "./Link";

const navigation = [
  { label: "Início", href: "/" },
  { label: "TypeScript", href: "/typescript" },
  { label: "React + Vite", href: "/react-vite" },
  { label: "Next.js", href: "/nextjs" },
];

export default function Header() {
  return (
    <header className="border-b border-[#20252B]/10">
      <nav
        aria-label="Navegação principal"
        className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5"
      >
        <Link
          href="/"
          className="text-2xl font-bold tracking-tight text-[#20252B]"
        >
          Front<span className="text-[#E7653B]">Lab.</span>
        </Link>

        <ul className="flex items-center gap-8">
          {navigation.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="text-sm font-medium text-[#20252B] transition-colors hover:text-[#E7653B]"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}