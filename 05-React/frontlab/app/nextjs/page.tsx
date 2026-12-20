import SectionTitle from "../../components/SectionTitle";
import Link from "../../components/Link";

export default function NextJsPage() {
  return (
    <main className="overflow-hidden">
      {/* CABEÇALHO */}
      <section className="border-b-2 border-foreground">
        <div className="mx-auto max-w-[1600px] px-5 py-12 sm:px-8 lg:px-12 lg:py-20">
          <div className="mb-8 flex items-center justify-between">
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-accent">
              Capítulo 03 / Framework
            </span>

            <span className="font-mono text-xs uppercase tracking-widest text-foreground/50">
              FrontLab
            </span>
          </div>

          <SectionTitle
            eyebrow="Next.js · React"
            title="Mais estrutura para aplicações React."
            description="Conheça os sistemas de roteamento do Next.js e entenda como funcionam os Server Components e Client Components."
          />

          <div className="mt-10 flex flex-wrap gap-3">
            {["App Router", "Pages Router", "Server Components", "Client Components"].map((item) => (
              <span
                key={item}
                className="border border-foreground/30 px-4 py-2 font-mono text-xs uppercase"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* INTRODUÇÃO */}
      <section className="border-b border-foreground/30">
        <div className="mx-auto grid max-w-[1600px] gap-8 px-5 py-12 sm:px-8 md:grid-cols-[0.7fr_1.3fr] lg:px-12 lg:py-16">
          <div>
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-accent">
              01 / Visão geral
            </span>

            <h2 className="mt-4 max-w-sm font-display text-4xl leading-tight sm:text-5xl">
              O que é o Next.js?
            </h2>
          </div>

          <div className="flex flex-col justify-center">
            <p className="text-base leading-8 text-foreground/80">
              O <strong className="text-foreground">Next.js</strong> é um
              framework baseado em React que oferece recursos e uma
              estrutura para desenvolver aplicações web.
            </p>

            <p className="mt-4 text-base leading-8 text-foreground/80">
              Entre seus recursos estão os sistemas de roteamento,
              renderização no servidor e no navegador, além de
              ferramentas para otimização de aplicações.
            </p>
          </div>
        </div>
      </section>

      {/* APP ROUTER */}
      <section className="border-b border-foreground/30 bg-surface">
        <div className="mx-auto max-w-[1600px] px-5 py-12 sm:px-8 lg:px-12 lg:py-16">
          <div className="grid gap-8 md:grid-cols-2">
            <div>
              <span className="font-mono text-xs font-bold uppercase tracking-widest text-accent">
                02 / Sistema de rotas
              </span>

              <h2 className="mt-4 font-display text-4xl leading-tight sm:text-5xl">
                App Router.
              </h2>

              <p className="mt-5 text-base leading-8 text-foreground/80">
                O <strong className="text-foreground">App Router</strong>{" "}
                é o sistema de rotas mais recente do Next.js. Ele utiliza
                a pasta <code className="font-mono text-accent">app</code>{" "}
                e organiza as páginas por meio de arquivos e diretórios.
              </p>

              <p className="mt-4 text-sm leading-7 text-foreground/70">
                Cada pasta representa um segmento da rota, e o arquivo
                <code className="font-mono text-accent"> page.tsx</code>{" "}
                define a página que será exibida naquele endereço.
              </p>
            </div>

            <div className="bg-[#303943] p-5 sm:p-6">
              <span className="font-mono text-xs font-bold uppercase tracking-widest text-accent">
                Estrutura de arquivos
              </span>

              <pre className="mt-5 overflow-x-auto bg-[#303943] p-5 font-mono text-sm leading-7 text-[#F5F2EA] sm:text-[15px]">
                <code>{`app/
├── layout.tsx
├── page.tsx
├── sobre/
│   └── page.tsx
└── contato/
    └── page.tsx`}</code>
              </pre>

              <p className="mt-4 text-sm leading-6 text-[#F5F2EA]">
                Nesse exemplo, as páginas correspondem às rotas
                <code className="font-mono text-accent"> /</code>,
                <code className="font-mono text-accent"> /sobre</code> e
                <code className="font-mono text-accent"> /contato</code>.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* PAGES ROUTER */}
      <section className="border-b border-foreground/30">
        <div className="mx-auto max-w-[1600px] px-5 py-12 sm:px-8 lg:px-12 lg:py-16">
          <div className="grid gap-8 md:grid-cols-2">
            <div>
              <span className="font-mono text-xs font-bold uppercase tracking-widest text-accent">
                03 / Sistema de rotas
              </span>

              <h2 className="mt-4 font-display text-4xl leading-tight sm:text-5xl">
                Pages Router.
              </h2>

              <p className="mt-5 text-base leading-8 text-foreground/80">
                O <strong className="text-foreground">Pages Router</strong>{" "}
                é o sistema de rotas tradicional do Next.js. Ele utiliza
                a pasta <code className="font-mono text-accent">pages</code>,
                na qual cada arquivo representa uma rota da aplicação.
              </p>

              <p className="mt-4 text-sm leading-7 text-foreground/70">
                Ele continua disponível em projetos Next.js, mas o App
                Router é a abordagem recomendada para novos projetos.
              </p>
            </div>

            <div className="bg-[#303943] p-5 sm:p-6">
              <span className="font-mono text-xs font-bold uppercase tracking-widest text-accent">
                Estrutura de arquivos
              </span>

              <pre className="mt-5 overflow-x-auto bg-[#303943] p-5 font-mono text-sm leading-7 text-[#F5F2EA] sm:text-[15px]">
                <code>{`pages/
├── index.tsx
├── sobre.tsx
└── contato.tsx`}</code>
              </pre>

              <p className="mt-4 text-sm leading-6 text-[#F5F2EA]">
                Nesse exemplo, os arquivos correspondem às rotas
                <code className="font-mono text-accent"> /</code>,
                <code className="font-mono text-accent"> /sobre</code> e
                <code className="font-mono text-accent"> /contato</code>.
              </p>
            </div>
          </div>

          <div className="mt-10 border-l-4 border-accent bg-surface p-5">
            <h3 className="font-bold">Qual é a diferença?</h3>
            <p className="mt-2 text-sm leading-7 text-foreground/70">
              Os dois sistemas organizam as rotas da aplicação. A
              principal diferença está na estrutura de arquivos e nos
              recursos de arquitetura disponíveis em cada abordagem.
            </p>
          </div>
        </div>
      </section>

      {/* SERVER COMPONENTS */}
      <section className="border-b border-foreground/30 bg-surface">
        <div className="mx-auto grid max-w-[1600px] gap-8 px-5 py-12 sm:px-8 md:grid-cols-2 lg:px-12 lg:py-16">
          <div>
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-accent">
              04 / Renderização
            </span>

            <h2 className="mt-4 font-display text-4xl leading-tight sm:text-5xl">
              Server Components.
            </h2>

            <p className="mt-5 text-base leading-8 text-foreground/80">
              Os <strong className="text-foreground">Server Components</strong>{" "}
              são componentes executados no servidor. No App Router,
              eles são o padrão, ou seja, um componente não precisa de
              configuração especial para ser renderizado no servidor.
            </p>

            <p className="mt-4 text-sm leading-7 text-foreground/70">
              São indicados para conteúdos que não precisam de
              interatividade no navegador, como páginas informativas
              e exibição de dados.
            </p>
          </div>

          <div className="flex flex-col justify-center">
            <div className="border border-foreground/30 bg-[#303943]">
              <div className="border-b border-foreground/20 p-4">
                <span className="font-mono text-xs font-bold uppercase text-accent">
                  app/page.tsx
                </span>
              </div>

              <pre className="overflow-x-auto bg-[#303943] p-5 font-mono text-sm leading-7 text-[#F5F2EA] sm:text-[15px]">
                <code>{`export default function Page() {
  return (
    <main>
      <h1>Bem-vindo!</h1>
      <p>Esta página é renderizada no servidor.</p>
    </main>
  );
}`}</code>
              </pre>
            </div>

            <span className="mt-4 font-mono text-xs uppercase tracking-wider text-foreground/50">
              Padrão no App Router
            </span>
          </div>
        </div>
      </section>

      {/* CLIENT COMPONENTS */}
      <section className="border-b-2 border-foreground">
        <div className="mx-auto grid max-w-[1600px] gap-8 px-5 py-12 sm:px-8 md:grid-cols-2 lg:px-12 lg:py-16">
          <div>
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-accent">
              05 / Interatividade
            </span>

            <h2 className="mt-4 font-display text-4xl leading-tight sm:text-5xl">
              Client Components.
            </h2>

            <p className="mt-5 text-base leading-8 text-foreground/80">
              Os <strong className="text-foreground">Client Components</strong>{" "}
              permitem utilizar recursos do React que dependem do
              navegador, como estados, eventos e efeitos.
            </p>

            <p className="mt-4 text-sm leading-7 text-foreground/70">
                Para transformar um arquivo em Client Component no App
                Router, utilizamos a diretiva{" "}
                <code className="font-mono text-accent">
                    &quot;use client&quot;
                </code>{" "}
                no início do arquivo.
            </p>
          </div>

          <div className="flex flex-col justify-center">
            <div className="border border-foreground/30 bg-[#303943]">
              <div className="border-b border-foreground/20 p-4">
                <span className="font-mono text-xs font-bold uppercase text-accent">
                  components/Contador.tsx
                </span>
              </div>

              <pre className="overflow-x-auto bg-[#303943] p-5 font-mono text-sm leading-7 text-[#F5F2EA] sm:text-[15px]">
                <code>{`"use client";

import { useState } from "react";

export default function Contador() {
  const [contador, setContador] = useState(0);

  return (
    <button onClick={() => setContador(contador + 1)}>
      Cliques: {contador}
    </button>
  );
}`}</code>
              </pre>
            </div>

            <span className="mt-4 font-mono text-xs uppercase tracking-wider text-foreground/50">
              Interatividade no navegador
            </span>
          </div>
        </div>
      </section>

      {/* RESUMO */}
      <section className="border-b-2 border-foreground bg-surface">
        <div className="mx-auto max-w-[1600px] px-5 py-12 sm:px-8 lg:px-12 lg:py-16">
          <span className="font-mono text-xs font-bold uppercase tracking-widest text-accent">
            06 / Para lembrar
          </span>

          <h2 className="mt-4 max-w-2xl font-display text-4xl leading-tight sm:text-5xl">
            Cada recurso tem uma responsabilidade.
          </h2>

          <div className="mt-8 grid gap-px border border-foreground/20 bg-foreground/20 sm:grid-cols-2">
            <div className="bg-background p-6">
              <h3 className="font-display text-2xl">App Router</h3>
              <p className="mt-2 text-sm leading-7 text-foreground/70">
                Sistema de rotas baseado na pasta app.
              </p>
            </div>

            <div className="bg-background p-6">
              <h3 className="font-display text-2xl">Pages Router</h3>
              <p className="mt-2 text-sm leading-7 text-foreground/70">
                Sistema de rotas tradicional baseado na pasta pages.
              </p>
            </div>

            <div className="bg-background p-6">
              <h3 className="font-display text-2xl">Server Components</h3>
              <p className="mt-2 text-sm leading-7 text-foreground/70">
                Componentes executados no servidor.
              </p>
            </div>

            <div className="bg-background p-6">
              <h3 className="font-display text-2xl">Client Components</h3>
              <p className="mt-2 text-sm leading-7 text-foreground/70">
                Componentes que permitem interatividade no navegador.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ENCERRAMENTO */}
      <section className="bg-foreground text-background">
        <div className="mx-auto flex max-w-[1600px] flex-col justify-between gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-center lg:px-12 lg:py-12">
          <div>
            <span className="font-mono text-xs uppercase tracking-widest text-[#E7653B]">
              FrontLab / Conclusão
            </span>

            <h2 className="mt-2 font-display text-3xl sm:text-4xl">
              Fim do percurso.
            </h2>

            <p className="mt-2 max-w-xl text-sm leading-6 text-background/70">
              Você conheceu os fundamentos do TypeScript, a estrutura
              de aplicações React e os principais recursos do Next.js.
            </p>
          </div>

          <Link
            href="/"
            className="inline-flex w-fit shrink-0 items-center gap-3 bg-[#E7653B] px-5 py-3 text-sm font-semibold text-background transition-colors hover:bg-background hover:text-foreground"
          >
            Voltar ao início
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>
    </main>
  );
}
