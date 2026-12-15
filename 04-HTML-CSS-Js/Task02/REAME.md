# Verde no Prato

Landing page de receitas veganas e vegetarianas, organizada a partir da exportação do Google Stitch.

## Estrutura

```text
verde-no-prato/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── app.js
└── assets/
    └── images/
```

## Como executar

Abra `index.html` no navegador ou utilize a extensão Live Server do VS Code.

A página utiliza:

- Tailwind CSS via CDN para as classes utilitárias e configuração visual;
- TheMealDB para listar receitas vegetarianas e carregar detalhes;
- MyMemory API para tradução sob demanda;
- Google Fonts e Material Symbols para tipografia e ícones.

## Observações

- A API TheMealDB fornece a categoria Vegetarian. A classificação como vegana é feita pelo código a partir dos ingredientes retornados; a análise automática por palavras não garante identificar todos os derivados animais ou ingredientes ambíguos.
- O CSS legado enviado separadamente tinha seletores de outro layout (por exemplo, `.card-pet` e `.cep-wrapper`) e não foi incorporado, pois não corresponde à estrutura atual do Verde no Prato.
- As imagens de destaque continuam apontando para URLs externas exportadas pelo Stitch. Se essas URLs deixarem de funcionar, substitua-as por arquivos locais em `assets/images/`.
