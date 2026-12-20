import SectionTitle from "../../components/SectionTitle";
import Link from "../../components/Link";

export default function ReactVitePage() {
  return (
    <main className="overflow-hidden">
      <section className="border-b-2 border-foreground">
        <div className="mx-auto max-w-[1600px] px-5 py-12 sm:px-8 lg:px-12 lg:py-20">
          <div className="mb-8 flex items-center justify-between">
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-accent">
              Capítulo 02 / Biblioteca + Ferramenta
            </span>

            <span className="font-mono text-xs uppercase tracking-widest text-foreground/50">
              FrontLab
            </span>
          </div>
          <SectionTitle
            eyebrow="React · Vite · React Router"
            title="A estrutura por trás de uma aplicação React."
            description="Conheça as principais ferramentas utilizadas para desenvolver, exibir e organizar a navegação de uma aplicação React."
          />
          <div className="mt-10 flex flex-wrap gap-3">
            {["React", "Vite", "React DOM", "React Router"].map((item) => (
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
      <section className="border-b border-foreground/30">
        <div className="mx-auto grid max-w-[1600px] gap-8 px-5 py-12 sm:px-8 md:grid-cols-[0.7fr_1.3fr] lg:px-12 lg:py-16">
          <div>
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-accent">
              01 / Visão geral
            </span>
            <h2 className="mt-4 max-w-sm font-display text-4xl leading-tight sm:text-5xl">
              Como essas tecnologias trabalham juntas?
            </h2>
          </div>
          <div className="flex flex-col justify-center">
            <p className="text-base leading-8 text-foreground/80">
              O <strong className="text-foreground">React</strong> é uma
              biblioteca JavaScript utilizada para construir interfaces
              por meio de componentes reutilizáveis.
            </p>
            <p className="mt-4 text-base leading-8 text-foreground/80">
              Em um projeto criado com{" "}
              <strong className="text-foreground">Vite</strong>,
              o React constrói a interface, o React DOM conecta os
              componentes ao navegador e o React Router organiza a
              navegação entre as páginas.
            </p>
          </div>
        </div>
      </section>
      <section className="border-b border-foreground/30 bg-surface">
        <div className="mx-auto max-w-[1600px] px-5 py-12 sm:px-8 lg:px-12 lg:py-16">
          <div className="mb-8">
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-accent">
              02 / Organização
            </span>
            <h2 className="mt-4 font-display text-4xl leading-tight sm:text-5xl">
              Estrutura de um projeto React com Vite.
            </h2>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-foreground/70">
              O Vite oferece a estrutura inicial e as ferramentas
              necessárias para desenvolver e gerar a versão de produção
              da aplicação.
            </p>
          </div>
          <div className="grid gap-8 md:grid-cols-2">
            <div className="bg-[#303943] p-5 sm:p-6">
              <span className="font-mono text-xs font-bold uppercase tracking-widest text-accent">
                Estrutura de arquivos
              </span>
              <pre className="mt-5 overflow-x-auto bg-[#303943] p-5 font-mono text-sm leading-7 text-[#F5F2EA] sm:text-[15px]">
                <code>{`meu-projeto/
├── public/
├── src/
│   ├── components/
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── index.html
├── package.json
└── vite.config.ts`}</code>
              </pre>
            </div>
            <div className="flex flex-col justify-center gap-5">
              <div>
                <h3 className="font-bold">Vite</h3>
                <p className="mt-1 text-sm leading-6 text-foreground/70">
                  Ferramenta de desenvolvimento e build, responsável
                  pelo servidor local e pela geração dos arquivos
                  para produção.
                </p>
              </div>
              <div>
                <h3 className="font-bold">App.tsx</h3>
                <p className="mt-1 text-sm leading-6 text-foreground/70">
                  Componente principal da aplicação.
                </p>
              </div>
              <div>
                <h3 className="font-bold">main.tsx</h3>
                <p className="mt-1 text-sm leading-6 text-foreground/70">
                  Ponto de entrada que inicializa o React.
                </p>
              </div>
              <div>
                <h3 className="font-bold">package.json</h3>
                <p className="mt-1 text-sm leading-6 text-foreground/70">
                  Registra as dependências e os comandos do projeto.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="border-b border-foreground/30">
        <div className="mx-auto grid max-w-[1600px] gap-8 px-5 py-12 sm:px-8 md:grid-cols-[0.7fr_1.3fr] lg:px-12 lg:py-16">
          <div>
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-accent">
              03 / Renderização
            </span>
            <h2 className="mt-4 font-display text-4xl leading-tight sm:text-5xl">
              React DOM.
            </h2>
          </div>
          <div>
            <p className="text-base leading-8 text-foreground/80">
              O <strong className="text-foreground">React DOM</strong>{" "}
              conecta os componentes React ao DOM do navegador,
              permitindo que a interface seja exibida e atualizada.
              A função <code className="font-mono text-accent">createRoot</code>{" "}
              cria o ponto de entrada da aplicação.
            </p>
            <div className="mt-6 border border-foreground/30 bg-background">
              <div className="border-b border-foreground/20 p-4">
                <span className="font-mono text-xs font-bold uppercase">
                  main.tsx
                </span>
              </div>
              <pre className="overflow-x-auto bg-[#303943] p-5 font-mono text-sm leading-7 text-[#F5F2EA] sm:text-[15px]">
                <code>{`import { createRoot } from "react-dom/client";
import App from "./App";

createRoot(document.getElementById("root")!).render(
  <App />
);`}</code>
              </pre>
            </div>
          </div>
        </div>
      </section>
      <section className="border-b-2 border-foreground bg-surface">
        <div className="mx-auto max-w-[1600px] px-5 py-12 sm:px-8 lg:px-12 lg:py-16">
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
            <div>
              <span className="font-mono text-xs font-bold uppercase tracking-widest text-accent">
                04 / Navegação
              </span>
              <h2 className="mt-4 font-display text-4xl leading-tight sm:text-5xl">
                React Router.
              </h2>
            </div>
            <span className="border-2 border-accent px-4 py-2 font-mono text-sm font-bold">
              Versão 8.5.5
            </span>
          </div>
          <div className="grid gap-8 md:grid-cols-2">
            <div>
              <p className="text-base leading-8 text-foreground/80">
                O <strong className="text-foreground">React Router</strong>{" "}
                é uma biblioteca que gerencia a navegação entre diferentes
                rotas de uma aplicação React, associando endereços a
                componentes sem recarregar toda a página.
              </p>
              <div className="mt-6 border-l-4 border-accent bg-background p-5">
                <h3 className="font-bold">Versão e instalação</h3>
                <p className="mt-2 text-sm leading-6 text-foreground/70">
                  A versão 8.5.5 foi publicada em 16 de dezembro de 2026.
                  Para instalar a biblioteca em um projeto React, utilizamos:
                </p>
                <pre className="mt-4 overflow-x-auto bg-[#303943] p-4 font-mono text-sm leading-7 text-[#F5F2EA]">
                  <code>npm install react-router</code>
                </pre>
                <p className="mt-3 text-xs leading-5 text-foreground/50">
                  Versão consultada em 19/12/2026.
                </p>
              </div>
              <div className="mt-5 border-l-4 border-foreground/30 bg-background p-5">
                <h3 className="font-bold">Fabricante e mantenedor</h3>
                <p className="mt-2 text-sm leading-6 text-foreground/70">
                  Projeto de código aberto criado por Michael Jackson e
                  Ryan Florence, atualmente mantido pela equipe do
                  React Router, ligada ao projeto Remix.
                </p>
              </div>
              <p className="mt-5 text-sm leading-7 text-foreground/70">
                A biblioteca utiliza licença MIT, que permite seu uso,
                modificação e distribuição conforme os termos da licença.
              </p>
            </div>

            <div>
              <h3 className="font-bold">Exemplo de aplicação</h3>

              <pre className="mt-4 overflow-x-auto bg-[#303943] p-5 font-mono text-sm leading-7 text-[#F5F2EA] sm:text-[15px]">
                <code>{`import {
  BrowserRouter,
  Routes,
  Route
} from "react-router";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/sobre" element={<Sobre />} />
      </Routes>
    </BrowserRouter>
  );
}`}</code>
              </pre>
              <p className="mt-4 text-sm leading-7 text-foreground/70">
                <code className="font-mono text-accent">BrowserRouter</code>{" "}
                controla a navegação,{" "}
                <code className="font-mono text-accent">Routes</code>{" "}
                organiza as rotas e{" "}
                <code className="font-mono text-accent">Route</code>{" "}
                define qual componente será exibido em cada endereço.
              </p>
            </div>
          </div>
          <div className="mt-8 border-t border-foreground/20 pt-5">
            <p className="text-xs leading-6 text-foreground/60">
              Fonte: documentação oficial do{" "}
              <a
                href="https://reactrouter.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-accent underline underline-offset-4"
              >
                React Router
              </a>{" "}
              e pacote publicado no{" "}
              <a
                href="https://www.npmjs.com/package/react-router"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-accent underline underline-offset-4"
              >
                npm
              </a>.
            </p>
          </div>
        </div>
      </section>
      <section className="bg-foreground text-background">
        <div className="mx-auto flex max-w-[1600px] flex-col justify-between gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-center lg:px-12 lg:py-12">
          <div>
            <span className="font-mono text-xs uppercase tracking-widest text-[#E7653B]">
              Próximo capítulo / 03
            </span>
            <h2 className="mt-2 font-display text-3xl">
              Next.js
            </h2>
          </div>
          <Link
            href="/nextjs"
            className="inline-flex w-fit items-center gap-3 bg-[#E7653B] px-5 py-3 text-sm font-semibold text-background transition-colors hover:bg-background hover:text-foreground"
          >
            Próximo capítulo
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>
    </main>
  );
}