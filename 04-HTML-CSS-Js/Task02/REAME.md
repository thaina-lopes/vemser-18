# 🌿 Verde no Prato

O **Verde no Prato** é uma landing page interativa que reúne receitas veganas e vegetarianas, incentivando uma alimentação mais consciente, prática e acessível.

O projeto foi desenvolvido com HTML5, CSS3 e JavaScript Vanilla, consumindo APIs externas para buscar receitas.

## ✨ Funcionalidades

- **Busca de receitas:** pesquisa por nome ou ingrediente.
- **Filtros por dieta:** classificação de receitas veganas e vegetarianas.
- **Ordenação:** organização das receitas conforme os critérios disponíveis.
- **Detalhes da receita:** visualização de ingredientes e informações.
- **Tradução:** tradução de informações das receitas utilizando a API MyMemory.
- **Compartilhamento:** possibilidade de compartilhar receitas pelo WhatsApp.
- **Acessibilidade:** painel com opções de ajuste do tamanho da fonte e alto contraste.
- **Layout responsivo:** adaptação para diferentes tamanhos de tela.

## 🛠️ Tecnologias utilizadas

- HTML5
- CSS3
- JavaScript (Vanilla)
- TheMealDB API
- MyMemory Translation API
- LocalStorage
- Git e GitHub

## 🔌 APIs utilizadas

**TheMealDB**

API responsável por fornecer os dados das receitas, como nomes, imagens, ingredientes e instruções.

Documentação: https://www.themealdb.com/api.php

**MyMemory**

API utilizada para realizar a tradução de informações das receitas.

Documentação: https://mymemory.translated.net/doc/spec.php

## 📁 Estrutura do projeto

```text
Verde-no-Prato/
│
├── index.html
│
├── css/
│   └── style.css
│
├── js/
│   └── app.js
│
└── img/
    ├── hero-pratos.webp
    └── sobre-feira.webp
```

## 🚀 Como executar o projeto

1. Clone este repositório:

```bash
git clone URL_DO_REPOSITORIO
```

2. Acesse a pasta do projeto:

```bash
cd Verde-no-Prato
```

3. Abra o arquivo `index.html` no navegador ou utilize a extensão **Live Server** no Visual Studio Code.

Não é necessário instalar dependências para executar a versão atual.

## ♿ Acessibilidade

O projeto conta com recursos voltados à acessibilidade, incluindo:

- Ajuste do tamanho da fonte.
- Opção de alto contraste.
- Identificação de elementos com atributos ARIA.
- Navegação adaptada para dispositivos móveis.
- Respeito à preferência de redução de movimento (`prefers-reduced-motion`).

## ⚠️ Observações

A classificação de receitas veganas é realizada por meio da análise automática dos ingredientes. Portanto, pode haver limitações na identificação de determinados ingredientes e não deve ser considerada uma garantia de que uma receita seja vegana.

O funcionamento da busca e da tradução depende da disponibilidade das APIs externas.

## 👩‍💻 Desenvolvimento

Projeto desenvolvido como parte do módulo de **Fundamentos Web — HTML5, CSS3 e JavaScript Vanilla**.

---

**Verde no Prato** — Pequenas escolhas fazem a diferença. 🌱
