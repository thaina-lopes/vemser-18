import Link from "../components/Link";
import TopicCard from "../components/TopicCard";

const topics = [
  {
    number: "01",
    category: "TypeScript",
    title: "Do código tipado ao JavaScript.",
    description:
      "Entenda a tipagem estática e o processo de transpilação.",
    href: "/typescript",
  },
  {
    number: "02",
    category: "React + Vite",
    title: "A anatomia de uma aplicação React.",
    description:
      "Como o React, o Vite e o React Router trabalham juntos.",
    href: "/react-vite",
  },
  {
    number: "03",
    category: "Next.js",
    title: "Rotas, arquitetura e renderização.",
    description:
      "App Router, Pages Router e Server/Client Components.",
    href: "/nextjs",
  },
];

export default function Home() {
  return (
    <main className="overflow-hidden">
      {/* HERO EDITORIAL */}
      <section className="border-b-2 border-foreground">
        <div className="relative mx-auto max-w-[1600px] px-5 pb-12 pt-8 sm:px-8 lg:px-12 lg:pb-16">

          {/* INFORMAÇÕES EDITORIAIS */}
          <div className="relative z-10 mb-8 grid grid-cols-2 items-start gap-4 sm:grid-cols-3">
            <span className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-accent sm:text-xs">
              Laboratório editorial de Front-end
            </span>

            <span className="hidden text-center font-mono text-xs font-bold uppercase tracking-widest sm:block">
              Edição 01
            </span>

            <div className="justify-self-end border-l-2 border-foreground pl-4 font-mono text-[10px] font-bold uppercase leading-5 tracking-widest sm:text-xs">
              <span className="block">JS</span>
              <span className="block">TS</span>
              <span className="block">React</span>
              <span className="block">Vite</span>
              <span className="block">Next.js</span>
            </div>
          </div>

          {/* BLUEPRINT DECORATIVO */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-40 top-[10%] z-0 hidden w-[34%] max-w-[440px] opacity-40 lg:block"
          >
            <svg
              viewBox="0 0 440 340"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="h-auto w-full"
            >
              {/* Grade técnica */}
              <g stroke="#20252B" strokeWidth="0.7" opacity="0.13">
                {Array.from({ length: 11 }, (_, i) => (
                  <path key={`v${i}`} d={`M${i * 44} 0 V340`} />
                ))}
                {Array.from({ length: 9 }, (_, i) => (
                  <path key={`h${i}`} d={`M0 ${i * 42.5} H440`} />
                ))}
              </g>

              {/* Fluxo visual das etapas */}
              <g
                stroke="#20252B"
                strokeWidth="1.3"
                strokeLinecap="square"
                strokeLinejoin="miter"
                opacity="0.65"
              >
                <path d="M40 55 H140 L185 100 H300" />
                <path d="M300 100 V135 H185 L140 175 H40" />
                <path d="M40 175 H140 L185 220 H300" />
                <path d="M300 220 V255 H185 L140 295 H40" />
              </g>

              {/* Pontos das etapas */}
              <g fill="#E7653B">
                <circle cx="40" cy="55" r="5" />
                <circle cx="300" cy="100" r="5" />
                <circle cx="40" cy="175" r="5" />
                <circle cx="300" cy="220" r="5" />
                <circle cx="40" cy="295" r="5" />
              </g>

              {/* Identificação visual */}
              <g
                fill="#20252B"
                fontSize="10"
                fontFamily="monospace"
                letterSpacing="1.4"
              >
                <text x="12" y="35">01 / TYPESCRIPT</text>
                <text x="12" y="155">02 / JAVASCRIPT</text>
                <text x="12" y="275">03 / BROWSER</text>
              </g>

              {/* Processos intermediários */}
              <g
                fill="#20252B"
                fontSize="10"
                fontFamily="monospace"
                letterSpacing="1.5"
                opacity="0.8"
              >
                <text x="205" y="88">TRANSPILE</text>
                <text x="205" y="208">RENDER</text>
              </g>

              {/* Símbolo de código */}
              <text
                x="160"
                y="195"
                fill="#E7653B"
                opacity="0.10"
                fontSize="145"
                fontWeight="bold"
                fontFamily="monospace"
              >
                {"{ }"}
              </text>

              {/* Detalhes geométricos */}
              <g stroke="#E7653B" strokeWidth="2" opacity="0.7">
                <path d="M380 25 H420 V65" />
                <path d="M20 310 H60 V350" />
              </g>

              {/* Elemento circular */}
              <circle
                cx="390"
                cy="265"
                r="28"
                stroke="#E7653B"
                strokeWidth="1.5"
                opacity="0.5"
              />

              <circle
                cx="390"
                cy="265"
                r="17"
                stroke="#E7653B"
                strokeWidth="1"
                opacity="0.35"
              />
            </svg>
          </div>

          {/* TÍTULO */}
          <div className="relative z-10 max-w-full lg:max-w-[72%]">
            <h1 className="font-display text-[clamp(2.2rem,4.2vw,4.2rem)] leading-[1.05] tracking-[-0.04em] text-foreground">
              Entenda o que acontece
              <span className="mt-2 block w-fit max-w-full -skew-x-3 bg-[#F04422] px-3 py-1 text-background sm:px-5">
                <span className="inline-block skew-x-3 italic">
                  por trás do código.
                </span>
              </span>
            </h1>
          </div>

          {/* TEXTO E BOTÕES */}
          <div className="relative z-10 mt-5 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <p className="max-w-2xl text-base leading-7 text-foreground/80 sm:text-lg sm:leading-8">
              Da tipagem à renderização, explore a arquitetura das
              tecnologias que constroem a web.
            </p>

            <div className="flex shrink-0 flex-wrap gap-3">
              <Link
                href="/typescript"
                className="inline-flex items-center gap-3 bg-foreground px-5 py-3 text-sm font-semibold text-background transition-colors hover:bg-accent"
              >
                Explorar laboratório
                <span aria-hidden="true">→</span>
              </Link>

              <Link
                href="#trilhas"
                className="border border-foreground px-5 py-3 text-sm font-semibold text-foreground transition-colors hover:bg-surface"
              >
                Conhecer as trilhas
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* APRESENTAÇÃO DO PROJETO */}
      <section className="border-b border-foreground/40 bg-surface">
        <div className="mx-auto grid max-w-[1600px] gap-8 px-5 py-12 sm:px-8 md:grid-cols-[0.8fr_1.2fr] lg:px-12 lg:py-16">
          <div>
            <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-accent">
              {"// Sobre o projeto"}
            </span>

            <h2 className="mt-4 max-w-md font-display text-4xl leading-[1.05] sm:text-5xl">
              A tecnologia por trás da interface.
            </h2>
          </div>

          <div className="flex flex-col justify-center md:border-l md:border-foreground/30 md:pl-10">
            <p className="max-w-2xl text-base leading-8 text-foreground/80">
              O desenvolvimento front-end vai muito além do que aparece
              na tela. Por trás de cada interface existem linguagens,
              bibliotecas, ferramentas e arquiteturas que trabalham
              juntas para transformar código em experiências digitais.
            </p>

            <p className="mt-4 max-w-2xl text-base leading-8 text-foreground/80">
              Neste laboratório, você vai explorar essas tecnologias,
              compreender suas responsabilidades e conhecer como elas
              se relacionam no desenvolvimento de aplicações web.
            </p>
          </div>
        </div>
      </section>

      {/* TRILHAS */}
      <section id="trilhas" className="border-b-2 border-foreground">
        <div className="mx-auto grid max-w-[1600px] gap-8 px-5 py-14 sm:px-8 lg:grid-cols-[0.55fr_1.45fr] lg:gap-12 lg:px-12 lg:py-20">
          <div className="relative">
            <span className="font-mono text-[10px] uppercase tracking-widest text-accent">
              Guia de estudo
            </span>

            <h2 className="mt-4 max-w-sm font-display text-5xl leading-[0.95] sm:text-6xl">
              Três capítulos essenciais.
            </h2>

            <p className="mt-5 max-w-xs text-sm leading-6 text-foreground/70">
              Explore três temas fundamentais do ecossistema front-end.
              Cada capítulo apresenta conceitos, comparações e exemplos
              para aprofundar seu conhecimento.
            </p>

            <div className="mt-8 hidden h-3 w-28 bg-accent lg:block" />
          </div>

          <div className="grid gap-0">
            {topics.map((topic) => (
              <TopicCard key={topic.href} {...topic} />
            ))}
          </div>
        </div>
      </section>

      {/* ECOSSISTEMA FRONT-END */}
      <section className="border-b border-foreground/40">
        <div className="mx-auto max-w-[1600px] px-5 py-14 sm:px-8 lg:px-12 lg:py-20">
          <div className="mb-10 flex items-center gap-5">
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-accent">
              {"// Ecossistema front-end"}
            </span>
            <div className="h-px flex-1 bg-foreground/40" />
          </div>

          <div className="grid gap-8 md:grid-cols-3 md:gap-0">
            <article className="border-l-4 border-accent pl-5 md:pr-8">
              <span className="font-mono text-xs font-bold text-accent">
                01 / LINGUAGENS
              </span>
              <h3 className="mt-4 font-display text-3xl">
                JavaScript
              </h3>
              <p className="mt-2 text-sm leading-6 text-foreground/70">
                A linguagem que permite criar experiências interativas
                para a web.
              </p>
            </article>

            <article className="border-l-4 border-foreground/30 pl-5 md:border-l md:px-8">
              <span className="font-mono text-xs font-bold text-accent">
                02 / BIBLIOTECAS
              </span>
              <h3 className="mt-4 font-display text-3xl">
                React
              </h3>
              <p className="mt-2 text-sm leading-6 text-foreground/70">
                Uma biblioteca para construir interfaces a partir de
                componentes reutilizáveis.
              </p>
            </article>

            <article className="border-l-4 border-foreground/30 pl-5 md:border-l md:pl-8">
              <span className="font-mono text-xs font-bold text-accent">
                03 / FRAMEWORKS
              </span>
              <h3 className="mt-4 font-display text-3xl">
                Next.js
              </h3>
              <p className="mt-2 text-sm leading-6 text-foreground/70">
                Um framework React que oferece recursos e estrutura
                para aplicações web.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* MANIFESTO */}
      <section className="border-b-2 border-foreground">
        <div className="mx-auto grid max-w-[1600px] gap-8 px-5 py-14 sm:px-8 md:grid-cols-2 lg:px-12 lg:py-20">
          <div className="relative border-l-[10px] border-accent pl-6 sm:pl-10">
            <span className="font-mono text-[10px] uppercase tracking-widest text-accent">
              Manifesto editorial
            </span>

            <h2 className="mt-5 max-w-2xl font-display text-4xl leading-[1.05] sm:text-5xl">
              Mais do que aprender ferramentas, entender como elas
              funcionam.
            </h2>
          </div>

          <div className="flex flex-col justify-center border-l border-foreground/40 pl-6 sm:pl-10">
            <p className="text-base leading-8 text-foreground/85">
              O FrontLab é um laboratório editorial independente para
              explorar os fundamentos do desenvolvimento front-end.
              Um espaço para compreender como as tecnologias se
              conectam, quais responsabilidades assumem e o que
              acontece por trás das interfaces que utilizamos todos
              os dias.
            </p>

            <div className="mt-8 grid grid-cols-2 gap-4 border-t border-foreground/30 pt-4 font-mono text-[10px] uppercase tracking-wider">
              <div>
                <span className="text-foreground/50">Arquitetura</span>
                <p className="mt-1 font-bold">Next.js · App Router</p>
              </div>

              <div>
                <span className="text-foreground/50">Tecnologias</span>
                <p className="mt-1 font-bold">React · TypeScript</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
