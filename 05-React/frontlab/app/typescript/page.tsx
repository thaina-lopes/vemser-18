
import SectionTitle from "../../components/SectionTitle";
import Link from "../../components/Link";

export default function TypeScriptPage() {
  return (
    <main className="overflow-hidden">
      {/* CABEÇALHO */}
      <section className="border-b-2 border-foreground">
        <div className="mx-auto max-w-[1600px] px-5 py-12 sm:px-8 lg:px-12 lg:py-20">
          <div className="mb-8 flex items-center justify-between">
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-accent">
              Capítulo 01 / Fundamentos
            </span>

            <span className="font-mono text-xs uppercase tracking-widest text-foreground/50">
              FrontLab
            </span>
          </div>

          <SectionTitle
            eyebrow="TypeScript · JavaScript"
            title="Do código tipado ao JavaScript."
            description="Entenda como o código escrito em TypeScript é transformado em JavaScript e por que esse processo é necessário."
          />

          <div className="mt-10 flex flex-wrap gap-3">
            <span className="border border-foreground/30 px-4 py-2 font-mono text-xs uppercase">
              TypeScript
            </span>
            <span className="border border-foreground/30 px-4 py-2 font-mono text-xs uppercase">
              Transpilação
            </span>
            <span className="border border-foreground/30 px-4 py-2 font-mono text-xs uppercase">
              JavaScript
            </span>
          </div>
        </div>
      </section>

      {/* O QUE É */}
      <section className="border-b border-foreground/30">
        <div className="mx-auto grid max-w-[1600px] gap-10 px-5 py-14 sm:px-8 md:grid-cols-[0.7fr_1.3fr] lg:px-12 lg:py-20">
          <div>
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-accent">
              01 / Conceito
            </span>

            <h2 className="mt-4 max-w-sm font-display text-4xl leading-tight sm:text-5xl">
              O que é transpilação?
            </h2>
          </div>

          <div className="space-y-5 text-base leading-8 text-foreground/80">
            <p>
              O <strong className="text-foreground">TypeScript</strong> é
              uma linguagem baseada em JavaScript que adiciona recursos
              como a tipagem estática, permitindo identificar
              incompatibilidades no código durante o desenvolvimento.
            </p>

            <p>
              Entretanto, navegadores e ambientes JavaScript não executam
              TypeScript diretamente. Por isso, o código precisa passar
              por um processo chamado{" "}
              <strong className="text-foreground">transpilação</strong>,
              que transforma o arquivo TypeScript em JavaScript.
            </p>

            <p>
              Esse processo remove as informações de tipos e gera um
              código JavaScript que pode ser executado pelo navegador
              ou por outro ambiente compatível.
            </p>

            <div className="border-l-4 border-accent bg-surface p-5">
              <p className="font-semibold text-foreground">
                Em resumo:
              </p>
              <p className="mt-2 text-sm leading-6 text-foreground/70">
                Escrevemos o código em TypeScript durante o desenvolvimento,
                mas o navegador executa o JavaScript gerado após a
                transpilação.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FLUXO */}
      <section className="border-b border-foreground/30 bg-surface">
        <div className="mx-auto max-w-[1600px] px-5 py-14 sm:px-8 lg:px-12 lg:py-20">
          <div className="mb-10 max-w-2xl">
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-accent">
              02 / Etapas
            </span>

            <h2 className="mt-4 font-display text-4xl leading-tight sm:text-5xl">
              Como funciona o processo?
            </h2>

            <p className="mt-4 text-base leading-7 text-foreground/70">
              A transformação acontece em etapas: o código é escrito,
              processado e convertido para JavaScript.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-[1fr_auto_1fr_auto_1fr] md:items-stretch">
            <article className="border border-foreground/40 bg-background p-5">
              <span className="font-mono text-xs font-bold text-accent">
                ETAPA 01
              </span>

              <h3 className="mt-5 font-display text-2xl">
                TypeScript
              </h3>

              <p className="mt-2 text-sm leading-6 text-foreground/70">
                O desenvolvedor escreve o código utilizando TypeScript.
              </p>

              <span className="mt-6 block font-mono text-xs">
                arquivo.ts
              </span>
            </article>

            <div className="flex items-center justify-center text-3xl text-accent">
              →
            </div>

            <article className="border-2 border-accent bg-background p-5">
              <span className="font-mono text-xs font-bold text-accent">
                ETAPA 02
              </span>

              <h3 className="mt-5 font-display text-2xl">
                Transpilação
              </h3>

              <p className="mt-2 text-sm leading-6 text-foreground/70">
                Uma ferramenta como o compilador TypeScript transforma
                o código e verifica os tipos.
              </p>

              <span className="mt-6 block font-mono text-xs">
                compilador
              </span>
            </article>

            <div className="flex items-center justify-center text-3xl text-accent">
              →
            </div>

            <article className="border border-foreground/40 bg-background p-5">
              <span className="font-mono text-xs font-bold text-accent">
                ETAPA 03
              </span>

              <h3 className="mt-5 font-display text-2xl">
                JavaScript
              </h3>

              <p className="mt-2 text-sm leading-6 text-foreground/70">
                O código transformado pode ser executado em um ambiente
                JavaScript.
              </p>

              <span className="mt-6 block font-mono text-xs">
                arquivo.js
              </span>
            </article>
          </div>
        </div>
      </section>

      {/* EXEMPLO */}
      <section className="border-b-2 border-foreground">
        <div className="mx-auto max-w-[1600px] px-5 py-14 sm:px-8 lg:px-12 lg:py-20">
          <div className="mb-10 max-w-2xl">
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-accent">
              03 / Exemplo prático
            </span>

            <h2 className="mt-4 font-display text-4xl leading-tight sm:text-5xl">
              Veja a transformação.
            </h2>

            <p className="mt-4 text-base leading-7 text-foreground/70">
              Observe um exemplo de cadastro de usuário escrito em
              TypeScript e como ele fica após a transpilação para
              JavaScript.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <article className="border border-foreground/40 bg-background">
              <div className="flex items-center justify-between border-b border-foreground/20 p-4">
                <h3 className="font-mono text-xs font-bold uppercase tracking-wider">
                  Código original
                </h3>

                <span className="font-mono text-xs text-accent">
                  usuario.ts
                </span>
              </div>

              <pre className="overflow-x-auto bg-[#303943] p-5 font-mono text-sm leading-7 text-[#F5F2EA] sm:text-[15px]">
                <code>{`const usuario: string = "Mariana";
const idade: number = 28;
const ativo: boolean = true;

function apresentarUsuario(
  nome: string,
  idade: number,
  ativo: boolean
): string {
  return \`\${nome}, \${idade} anos. Ativo: \${ativo}\`;
}

const resultado = apresentarUsuario(
  usuario,
  idade,
  ativo
);`}</code>
              </pre>
            </article>

            <article className="border-2 border-accent bg-background">
              <div className="flex items-center justify-between border-b border-foreground/20 p-4">
                <h3 className="font-mono text-xs font-bold uppercase tracking-wider">
                  Código transpilado
                </h3>

                <span className="font-mono text-xs text-accent">
                  usuario.js
                </span>
              </div>

              <pre className="overflow-x-auto bg-[#303943] p-5 font-mono text-sm leading-7 text-[#F5F2EA] sm:text-[15px]">
                <code>{`const usuario = "Mariana";
const idade = 28;
const ativo = true;

function apresentarUsuario(
  nome,
  idade,
  ativo
) {
  return \`\${nome}, \${idade} anos. Ativo: \${ativo}\`;
}

const resultado = apresentarUsuario(
  usuario,
  idade,
  ativo
);`}</code>
              </pre>
            </article>
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            <div className="border-l-4 border-accent pl-5">
              <h3 className="font-bold">O que mudou?</h3>
              <p className="mt-2 text-sm leading-7 text-foreground/70">
                As anotações <code className="font-mono text-accent">: string</code>,{" "}
                <code className="font-mono text-accent">: number</code> e{" "}
                <code className="font-mono text-accent">: boolean</code>{" "}
                foram removidas durante a transpilação. Elas serviam para
                a verificação de tipos durante o desenvolvimento.
              </p>
            </div>

            <div className="border-l-4 border-foreground/30 pl-5">
              <h3 className="font-bold">O que permaneceu?</h3>
              <p className="mt-2 text-sm leading-7 text-foreground/70">
                Os valores das variáveis, a função, os parâmetros,
                o retorno e a chamada da função continuam no JavaScript
                gerado.
              </p>
            </div>
          </div>

          <div className="mt-10 border-t border-foreground/30 pt-6">
            <p className="text-sm leading-7 text-foreground/70">
              <strong className="text-foreground">Importante:</strong>{" "}
              o exemplo demonstra a remoção das anotações de tipos.
              A sintaxe do JavaScript gerado também pode variar conforme
              a configuração de compilação utilizada.
            </p>
          </div>
        </div>
      </section>

      {/* ENCERRAMENTO */}
      <section className="bg-foreground text-background">
        <div className="mx-auto flex max-w-[1600px] flex-col justify-between gap-8 px-5 py-12 sm:px-8 md:flex-row md:items-center lg:px-12 lg:py-16">
          <div>
            <span className="font-mono text-xs uppercase tracking-widest text-[#E7653B]">
              Próximo capítulo / 02
            </span>

            <h2 className="mt-3 font-display text-3xl sm:text-4xl">
              React + Vite
            </h2>

            <p className="mt-2 max-w-xl text-sm leading-6 text-background/70">
              Agora que você conhece a transformação do TypeScript,
              explore como uma aplicação React é estruturada com Vite.
            </p>
          </div>

          <Link
            href="/react-vite"
            className="inline-flex w-fit shrink-0 items-center gap-3 bg-[#E7653B] px-5 py-3 text-sm font-semibold text-background transition-colors hover:bg-background hover:text-foreground"
          >
            Próximo capítulo
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>
    </main>
  );
}
