import Link from "./Link";

export default function Footer() {
  return (
    <footer className="border-t border-[#20252B]/10">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-6 py-8 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <Link
            href="/"
            className="text-xl font-bold tracking-tight text-[#20252B]"
          >
            Front<span className="text-[#E7653B]">Lab.</span>
          </Link>

          <p className="mt-2 text-sm text-[#20252B]/70">
            Explorando tecnologias, construindo conhecimento.
          </p>
        </div>

        <div className="text-sm text-[#20252B]/60">
          Projeto educacional · 2026
        </div>
      </div>
    </footer>
  );
}