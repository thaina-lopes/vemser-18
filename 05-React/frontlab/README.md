# FrontLab — Laboratório Front-end

Um mini site educacional desenvolvido para explorar conceitos e tecnologias do ecossistema front-end, com foco em TypeScript, React e Next.js.

<p align="center">
  <img
    src="./public/screenshots/preview-frontlab.png"
    alt="Página inicial do FrontLab"
    width="85%"
  />
</p>

## Sobre o projeto

O **FrontLab** é um projeto acadêmico desenvolvido durante o módulo de fundamentos de React e Next.js.

O objetivo é apresentar conceitos importantes do desenvolvimento front-end, explicando como as tecnologias funcionam, como se relacionam e como são utilizadas na construção de aplicações web.

O conteúdo está organizado em páginas independentes, com navegação entre os principais temas.

## Tecnologias utilizadas

- **Next.js 16** — framework React utilizado na construção da aplicação.
- **React 19** — biblioteca para construção de interfaces.
- **TypeScript** — linguagem com tipagem estática.
- **Tailwind CSS 4** — estilização da interface.
- **ESLint** — análise estática e padronização do código.

## Conteúdo do projeto

O site possui quatro rotas principais:

| Rota          | Conteúdo                                                         |
| ------------- | ---------------------------------------------------------------- |
| `/`           | Página inicial e apresentação dos temas.                         |
| `/typescript` | Transpilação de TypeScript para JavaScript.                      |
| `/react-vite` | Estrutura de projetos React com Vite, React DOM e React Router.  |
| `/nextjs`     | App Router, Pages Router, Server Components e Client Components. |

## Funcionalidades

- Navegação entre quatro páginas.
- Menu responsivo para dispositivos móveis.
- Identificação visual da página ativa no menu.
- Componentes reutilizáveis.
- Passagem de propriedades (Props).
- Exemplos de código para facilitar o entendimento dos conceitos.
- Estilização responsiva com Tailwind CSS.

## Estrutura do projeto

```text
frontlab/
├── app/
│   ├── nextjs/
│   │   └── page.tsx
│   ├── react-vite/
│   │   └── page.tsx
│   ├── typescript/
│   │   └── page.tsx
│   ├── favicon.ico
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── Footer.tsx
│   ├── Header.tsx
│   ├── Link.tsx
│   ├── SectionTitle.tsx
│   └── TopicCard.tsx
├── public/
│   ├── logo.webp
│   └── screenshots/
│       └── preview-frontlab.png
├── package.json
└── tsconfig.json
```

## Componentes

Os componentes foram separados para favorecer a reutilização e a organização do código.

| Componente     | Responsabilidade                                    |
| -------------- | --------------------------------------------------- |
| `Header`       | Cabeçalho e navegação principal.                    |
| `Footer`       | Rodapé e navegação complementar.                    |
| `Link`         | Componente reutilizável baseado no Link do Next.js. |
| `SectionTitle` | Padronização dos títulos das seções.                |
| `TopicCard`    | Apresentação dos temas na página inicial.           |

## Como executar o projeto

### Pré-requisitos

- Node.js
- npm

### 1. Clonar o repositório

```bash
git clone URL_DO_REPOSITORIO
```

### 2. Acessar a pasta do projeto

```bash
cd 05-React/frontlab
```

### 3. Instalar as dependências

```bash
npm install
```

### 4. Executar em ambiente de desenvolvimento

```bash
npm run dev
```

A aplicação estará disponível em:

```text
http://localhost:3000
```

## Scripts disponíveis

| Comando         | Descrição                             |
| --------------- | ------------------------------------- |
| `npm run dev`   | Inicia o servidor de desenvolvimento. |
| `npm run build` | Gera a versão de produção.            |
| `npm run start` | Inicia a aplicação em produção.       |
| `npm run lint`  | Executa a análise estática do código. |

## Validação

O projeto foi validado com:

- ESLint, sem erros.
- Build de produção, concluído com sucesso.
- Verificação de tipos TypeScript durante o build.

## Objetivo acadêmico

Este projeto foi desenvolvido como atividade prática para consolidar conhecimentos sobre React, TypeScript, Next.js, organização de componentes, roteamento e estilização de interfaces.

---

**FrontLab — Explorando tecnologias, construindo conhecimento.**
