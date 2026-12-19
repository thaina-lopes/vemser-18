import SectionTitle from "../../components/SectionTitle";

export default function ReactVitePage() {
  return (
    <main className="mx-auto min-h-screen max-w-7xl px-6 py-16 sm:py-24">
      <SectionTitle
        eyebrow="02 · Biblioteca + Ferramenta"
        title="React + Vite: a estrutura por trás da aplicação."
        description="Explore os principais elementos de uma aplicação React e entenda como funcionam o React DOM e o React Router."
      />

      <section className="mt-16">
        <h2 className="text-2xl font-bold">Estrutura de um projeto</h2>

        <pre className="mt-6 overflow-x-auto bg-[#20252B] p-6 text-sm leading-7 text-white">
          <code>{`meu-projeto/
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   ├── App.tsx
│   └── main.tsx
├── index.html
└── package.json`}</code>
        </pre>
      </section>

      <section className="mt-16 grid gap-8 md:grid-cols-2">
        <div className="border-t-2 border-[#20252B] py-6">
          <h2 className="text-2xl font-bold">React</h2>
          <p className="mt-4 leading-7 text-[#20252B]/70">
            Biblioteca JavaScript utilizada para construir interfaces
            por meio de componentes reutilizáveis.
          </p>
        </div>

        <div className="border-t-2 border-[#E7653B] py-6">
          <h2 className="text-2xl font-bold">Vite</h2>
          <p className="mt-4 leading-7 text-[#20252B]/70">
            Ferramenta de desenvolvimento que oferece um servidor local
            rápido e recursos para compilar aplicações web.
          </p>
        </div>
      </section>

      <section className="mt-16 border-t border-[#20252B]/10 pt-10">
        <h2 className="text-2xl font-bold">React DOM</h2>
        <p className="mt-4 max-w-3xl leading-7 text-[#20252B]/70">
          O React DOM conecta a árvore de componentes React ao DOM do
          navegador, permitindo que a interface seja exibida e atualizada.
        </p>
      </section>

      <section className="mt-16 border-t border-[#20252B]/10 pt-10">
        <h2 className="text-2xl font-bold">React Router</h2>
        <p className="mt-4 max-w-3xl leading-7 text-[#20252B]/70">
          Biblioteca utilizada para gerenciar a navegação entre diferentes
          rotas de uma aplicação React.
        </p>
      </section>
    </main>
  );
}