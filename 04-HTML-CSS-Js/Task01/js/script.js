const aumentarFonte = document.getElementById("aumentar-fonte");
const diminuirFonte = document.getElementById("diminuir-fonte");

let tamanhoFontePercentual = 100;

const MIN_TAMANHO_FONTE = 50;
const MAX_TAMANHO_FONTE = 160;
const PASSO_TAMANHO_FONTE = 10;

function atualizarTamanhoFonte() {
    document.documentElement.style.fontSize = `${tamanhoFontePercentual}%`;
}

aumentarFonte?.addEventListener("click", () => {
    if (tamanhoFontePercentual < MAX_TAMANHO_FONTE) {
        tamanhoFontePercentual += PASSO_TAMANHO_FONTE;
        atualizarTamanhoFonte();
    }
});

diminuirFonte?.addEventListener("click", () => {
    if (tamanhoFontePercentual > MIN_TAMANHO_FONTE) {
        tamanhoFontePercentual -= PASSO_TAMANHO_FONTE;
        atualizarTamanhoFonte();
    }
});

const anoAtual = document.getElementById("ano-atual");

if (anoAtual) {
    anoAtual.textContent = new Date().getFullYear();
}

const filtroImagem = document.getElementById("filtro-imagem");
const imagemFamilia = document.getElementById("imagem-familia");

const filtrosImagem = [
    "none",
    "grayscale(100%)",
    "contrast(1.25) saturate(1.2)"
];

let indiceFiltro = 0;

filtroImagem?.addEventListener("click", () => {
    if (!imagemFamilia) return;

    indiceFiltro = (indiceFiltro + 1) % filtrosImagem.length;
    imagemFamilia.style.filter = filtrosImagem[indiceFiltro];
    filtroImagem.setAttribute("aria-pressed", String(indiceFiltro !== 0));
});

const botaoContraste = document.getElementById("alto-contraste");

const contrasteAtivado = localStorage.getItem("altoContraste") === "true";

document.body.classList.toggle("alto-contraste", contrasteAtivado);

botaoContraste?.setAttribute("aria-pressed", String(contrasteAtivado));

botaoContraste?.addEventListener("click", () => {
    const ativado = document.body.classList.toggle("alto-contraste");

    localStorage.setItem("altoContraste", ativado);

    botaoContraste.setAttribute("aria-pressed", String(ativado));
});