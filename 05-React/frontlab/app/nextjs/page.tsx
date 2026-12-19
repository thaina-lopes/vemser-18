import SectionTitle from "../../components/SectionTitle";

export default function NextJSPage() {
  return (
    <main className="mx-auto min-h-screen max-w-7xl px-6 py-16 sm:py-24">
      <SectionTitle
        eyebrow="03 · Framework"
        title="Next.js: React além do navegador."
        description="Conheça o framework que amplia as possibilidades do React com recursos de servidor, rotas e renderização."
      />

      <section className="mt-16">
        <h2 className="text-2xl font-bold">Estrutura de um projeto</h2>

        <pre className="mt-6 overflow-x-auto bg-[#20252B] p-6 text-sm leading-7 text-white">
          <code>{`meu-projeto/
├── app/
│   ├── layout.tsx
│   └── page.tsx
├── components/
├── public/
├── package.json
└── tsconfig.json`}</code>
        </pre>
      </section>

      <section className="mt-16 border-t border-[#20252B]/10 pt-10">
        <h2 className="text-2xl font-bold">App Router</h2>
        <p className="mt-4 max-w-3xl leading-7 text-[#20252B]/70">
          Sistema de rotas do Next.js baseado em pastas e arquivos.
          Cada arquivo page.tsx representa uma página acessível por uma URL.
        </p>
      </section>

      <section className="mt-16 border-t border-[#20252B]/10 pt-10">
        <h2 className="text-2xl font-bold">Pages Router</h2>
        <p className="mt-4 max-w-3xl leading-7 text-[#20252B]/70">
          Sistema tradicional de rotas do Next.js, baseado na pasta pages.
          Cada arquivo dentro dela pode representar uma rota.
        </p>
      </section>

      <section className="mt-16 grid gap-8 md:grid-cols-2">
        <div className="border-t-2 border-[#20252B] py-6">
          <h2 className="text-2xl font-bold">Server Components</h2>
          <p className="mt-4 leading-7 text-[#20252B]/70">
            São executados no servidor e podem acessar recursos
            disponíveis nesse ambiente.
          </p>
        </div>

        <div className="border-t-2 border-[#E7653B] py-6">
          <h2 className="text-2xl font-bold">Client Components</h2>
          <p className="mt-4 leading-7 text-[#20252B]/70">
            Permitem interatividade no navegador, incluindo estados,
            efeitos e eventos de interação.
          </p>
        </div>
      </section>
    </main>
  );
}