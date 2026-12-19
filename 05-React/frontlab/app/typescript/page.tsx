import SectionTitle from "../../components/SectionTitle";

export default function TypeScriptPage() {
  return (
    <main className="mx-auto min-h-screen max-w-7xl px-6 py-16 sm:py-24">
      <SectionTitle
        eyebrow="01 · Fundamentos"
        title="TypeScript: do tipo ao JavaScript."
        description="Entenda como o TypeScript adiciona tipagem ao desenvolvimento e como seu código é transformado em JavaScript."
      />

      <section className="mt-16 grid gap-8 md:grid-cols-2">
        <div className="border-t-2 border-[#20252B] py-6">
          <h2 className="text-2xl font-bold">TypeScript</h2>
          <pre className="mt-4 overflow-x-auto bg-[#20252B] p-6 text-sm text-white">
            <code>{`const nome: string = "FrontLab";
const idade: number = 34;`}</code>
          </pre>
        </div>

        <div className="border-t-2 border-[#E7653B] py-6">
          <h2 className="text-2xl font-bold">JavaScript</h2>
          <pre className="mt-4 overflow-x-auto bg-[#20252B] p-6 text-sm text-white">
            <code>{`const nome = "FrontLab";
const idade = 34;`}</code>
          </pre>
        </div>
      </section>

      <section className="mt-16 border-t border-[#20252B]/10 pt-10">
        <h2 className="text-2xl font-bold">O que é transpilação?</h2>
        <p className="mt-4 max-w-3xl leading-7 text-[#20252B]/70">
          É o processo de transformação do código TypeScript em JavaScript.
          O compilador verifica os tipos e pode gerar arquivos JavaScript
          para execução no ambiente de destino.
        </p>
      </section>
    </main>
  );
}