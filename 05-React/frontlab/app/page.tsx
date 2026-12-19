import Link from "../components/Link";
import SectionTitle from "../components/SectionTitle";
import TopicCard from "../components/TopicCard";

const topics = [
  {
    number: "01",
    category: "Fundamentos",
    title: "TypeScript",
    description:
      "Do código tipado ao JavaScript que o navegador executa. Entenda como funciona a transpilação.",
    href: "/typescript",
  },
  {
    number: "02",
    category: "Biblioteca + Ferramenta",
    title: "React + Vite",
    description:
      "Explore a estrutura de uma aplicação React, conheça o React DOM e entenda o React Router.",
    href: "/react-vite",
  },
  {
    number: "03",
    category: "Framework",
    title: "Next.js",
    description:
      "Conheça o App Router, o Pages Router e as possibilidades dos Server e Client Components.",
    href: "/nextjs",
  },
];

export default function Home() {
  return (
    <main className="mx-auto max-w-7xl px-6 py-16 sm:py-24">
      <section className="max-w-4xl">
        <span className="text-sm font-semibold uppercase tracking-widest text-[#E7653B]">
          Laboratório de desenvolvimento front-end
        </span>

        <h1 className="mt-6 text-5xl font-bold leading-tight tracking-tight text-[#20252B] sm:text-7xl">
          Entenda o que acontece por trás do código.
        </h1>

        <p className="mt-6 max-w-2xl text-lg leading-8 text-[#20252B]/70">
          Um guia visual para explorar TypeScript, React, Vite e Next.js.
          Conceitos, estruturas e exemplos para transformar teoria em prática.
        </p>

        <div className="mt-8 flex flex-wrap gap-4">
          <Link
            href="/typescript"
            className="bg-[#E7653B] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#ce5430]"
          >
            Explorar conteúdos →
          </Link>

          <Link
            href="/nextjs"
            className="border border-[#20252B]/20 px-6 py-3 text-sm font-semibold text-[#20252B] transition-colors hover:bg-[#EAE6DC]"
          >
            Conhecer Next.js
          </Link>
        </div>
      </section>

      <section className="mt-24 border-t border-[#20252B]/10 pt-16">
        <SectionTitle
          eyebrow="Trilhas de conhecimento"
          title="O que vamos explorar?"
          description="Três áreas fundamentais para compreender como as aplicações front-end são construídas."
        />

        <div className="mt-12 grid gap-10 md:grid-cols-3">
          {topics.map((topic) => (
            <TopicCard key={topic.href} {...topic} />
          ))}
        </div>
      </section>
    </main>
  );
}