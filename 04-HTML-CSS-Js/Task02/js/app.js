/**
 * Verde no Prato — Lógica Principal (JavaScript Vanilla Puro)
 * Integração com TheMealDB, classificação vegana/vegetariana,
 * tradução automática via MyMemory API com cache, WhatsApp e acessibilidade.
 */

(function () {
  'use strict';

  /* --------------------------------------------------------------------------
     Constantes de APIs e Classificação
     -------------------------------------------------------------------------- */
  const THEMEALDB_LIST_URL = 'https://www.themealdb.com/api/json/v1/1/filter.php?c=Vegetarian';
  const THEMEALDB_LOOKUP_URL = 'https://www.themealdb.com/api/json/v1/1/lookup.php?i=';
  const MYMEMORY_API_URL = 'https://api.mymemory.translated.net/get';

  const NON_VEGAN_TOKENS = [
    'milk', 'cheese', 'butter', 'cream', 'egg', 'eggs', 'honey',
    'yogurt', 'yoghurt', 'ghee', 'paneer', 'parmesan', 'parmigiano',
    'mozzarella', 'cheddar', 'feta', 'ricotta', 'halloumi', 'pecorino',
    'brie', 'camembert', 'mascarpone', 'buttermilk', 'whey', 'casein',
    'gelatin', 'mayonnaise', 'custard', 'creme fraiche', 'crème fraîche',
    'sour cream', 'condensed milk', 'evaporated milk', 'ice cream',
    'milk chocolate', 'white chocolate', 'pesto', 'gorgonzola', 'gruyere',
    'gouda', 'manchego', 'quark', 'fromage'
  ];

  const VEGAN_EXCEPTIONS = [
    'coconut milk', 'almond milk', 'soy milk', 'soya milk', 'oat milk',
    'rice milk', 'cashew milk', 'hemp milk', 'plant milk', 'dairy-free milk',
    'coconut cream', 'vegan cheese', 'vegan butter', 'peanut butter',
    'almond butter', 'cashew butter', 'cocoa butter', 'shea butter',
    'cream of tartar', 'eggplant', 'vegan mayonnaise', 'vegan yogurt'
  ];

  const MIN_FONT_SCALE = 0.85;
  const MAX_FONT_SCALE = 1.35;
  const FONT_STEP = 0.1;

  /* --------------------------------------------------------------------------
     Estado e Caches em Memória
     -------------------------------------------------------------------------- */
  const state = {
    allMeals: [],
    filteredMeals: [],
    visibleCount: 9,
    pageSize: 9,
    activeFilter: 'todas',
    searchQuery: '',
    sortBy: 'relevancia',
    initialLoadDone: false,
    currentMeal: null,
    lastFocusedElement: null,
    currentFontScale: 1.0
  };

  const detailsCache = new Map();
  const textTranslationCache = new Map();
  const mealTranslationCache = new Map();

  /* --------------------------------------------------------------------------
     Referências ao DOM
     -------------------------------------------------------------------------- */
  const gridReceitas = document.getElementById('grid-receitas');
  const estadoCarregamento = document.getElementById('estado-carregamento');
  const estadoErro = document.getElementById('estado-erro');
  const mensagemErro = document.getElementById('mensagem-erro');
  const estadoVazio = document.getElementById('estado-vazio');
  const contadorReceitas = document.getElementById('contador-receitas');
  const containerCarregarMais = document.getElementById('container-carregar-mais');
  const btnCarregarMais = document.getElementById('btn-carregar-mais');
  const campoPesquisa = document.getElementById('campo-pesquisa');
  const seletorOrdenacao = document.getElementById('seletor-ordenacao');
  const filterButtons = document.querySelectorAll('.filter-btn');
  const btnTentarNovamente = document.getElementById('btn-tentar-novamente');
  const btnLimparFiltros = document.getElementById('btn-limpar-filtros');

  // Modal
  const modalReceita = document.getElementById('modal-receita');
  const btnFecharModal = document.getElementById('btn-fechar-modal');
  const modalImagem = document.getElementById('modal-imagem');
  const modalTitulo = document.getElementById('modal-titulo');
  const modalDescricao = document.getElementById('modal-descricao');
  const modalBadgeDieta = document.getElementById('modal-badge-dieta');
  const modalCategoriaOrigem = document.getElementById('modal-categoria-origem');
  const modalIngredientes = document.getElementById('modal-ingredientes');
  const modalInstrucoes = document.getElementById('modal-instrucoes');
  const btnWhatsappModal = document.getElementById('btn-whatsapp-modal');
  const linkReceitaOriginal = document.getElementById('link-receita-original');

  // Menu mobile e acessibilidade
  const btnMenuMobile = document.getElementById('btn-menu-mobile');
  const iconMenuMobile = document.getElementById('icon-menu-mobile');
  const menuMobile = document.getElementById('menu-mobile');
  const acessibilidadeWidget = document.getElementById('acessibilidade-widget');
  const btnAcessibilidadeFab = document.getElementById('btn-acessibilidade-fab');
  const painelAcessibilidade = document.getElementById('painel-acessibilidade');
  const btnFecharAcessibilidade = document.getElementById('btn-fechar-acessibilidade');
  const btnHighContrast = document.getElementById('btn-high-contrast');
  const statusHighContrast = document.getElementById('status-high-contrast');
  const btnFontDecrease = document.getElementById('btn-font-decrease');
  const btnFontReset = document.getElementById('btn-font-reset');
  const btnFontIncrease = document.getElementById('btn-font-increase');
  const fontScaleStatus = document.getElementById('font-scale-status');

  /* --------------------------------------------------------------------------
     Acessibilidade: Painel Flutuante, Alto Contraste e Tamanho de Fonte
     -------------------------------------------------------------------------- */

  /** Abre ou fecha o painel compacto de acessibilidade. */
  function toggleAccessibilityPanel(forceOpen) {
    const isOpen = typeof forceOpen === 'boolean'
      ? forceOpen
      : painelAcessibilidade.hasAttribute('hidden');

    if (isOpen) {
      painelAcessibilidade.removeAttribute('hidden');
      btnAcessibilidadeFab.setAttribute('aria-expanded', 'true');
      btnAcessibilidadeFab.setAttribute('aria-label', 'Fechar opções de acessibilidade');
    } else {
      painelAcessibilidade.setAttribute('hidden', '');
      btnAcessibilidadeFab.setAttribute('aria-expanded', 'false');
      btnAcessibilidadeFab.setAttribute('aria-label', 'Abrir opções de acessibilidade');
    }
  }

  /** Ativa ou desativa o modo de alto contraste editorial botânico. */
  function setHighContrast(enabled) {
    document.documentElement.classList.toggle('high-contrast', enabled);
    btnHighContrast.setAttribute('aria-pressed', String(enabled));
    btnHighContrast.setAttribute(
      'aria-label',
      enabled ? 'Desativar modo de alto contraste' : 'Ativar modo de alto contraste'
    );
    statusHighContrast.textContent = enabled ? 'Ativado' : 'Desativado';

    try {
      localStorage.setItem('verdeNoPrato_highContrast', enabled ? '1' : '0');
    } catch (e) {}
  }

  /** Aplica escala gradual de fonte nos elementos de texto sem quebrar o layout. */
  function applyFontScale(scale) {
    state.currentFontScale = Math.round(
      Math.min(MAX_FONT_SCALE, Math.max(MIN_FONT_SCALE, scale)) * 100
    ) / 100;

    const targets = document.querySelectorAll('h1, h2, h3, p, a, button, input, select, li, span');

    targets.forEach(function (el) {
      if (
        el.closest('#acessibilidade-widget') ||
        el.classList.contains('material-symbols-outlined')
      ) {
        return;
      }

      if (!el.dataset.vnpBaseFontSize) {
        const computed = window.getComputedStyle(el);
        const baseFs = parseFloat(computed.fontSize);
        const baseLh = parseFloat(computed.lineHeight);

        if (!isNaN(baseFs)) el.dataset.vnpBaseFontSize = String(baseFs);
        if (!isNaN(baseLh)) el.dataset.vnpBaseLineHeight = String(baseLh);
      }

      const baseFs = parseFloat(el.dataset.vnpBaseFontSize);
      const baseLh = parseFloat(el.dataset.vnpBaseLineHeight);

      if (state.currentFontScale === 1) {
        el.style.fontSize = '';
        el.style.lineHeight = '';
      } else {
        if (!isNaN(baseFs)) {
          el.style.fontSize = (baseFs * state.currentFontScale).toFixed(1) + 'px';
        }

        if (!isNaN(baseLh)) {
          el.style.lineHeight = (baseLh * state.currentFontScale).toFixed(1) + 'px';
        }
      }
    });

    fontScaleStatus.textContent = Math.round(state.currentFontScale * 100) + '%';
    btnFontDecrease.disabled = state.currentFontScale <= MIN_FONT_SCALE;
    btnFontIncrease.disabled = state.currentFontScale >= MAX_FONT_SCALE;

    try {
      localStorage.setItem('verdeNoPrato_fontScale', String(state.currentFontScale));
    } catch (e) {}
  }

  /** Restaura preferências de acessibilidade salvas no localStorage. */
  function restoreAccessibilityPreferences() {
    try {
      if (localStorage.getItem('verdeNoPrato_highContrast') === '1') {
        setHighContrast(true);
      }

      const savedScale = parseFloat(localStorage.getItem('verdeNoPrato_fontScale'));

      if (
        !isNaN(savedScale) &&
        savedScale >= MIN_FONT_SCALE &&
        savedScale <= MAX_FONT_SCALE &&
        savedScale !== 1
      ) {
        applyFontScale(savedScale);
      }
    } catch (e) {}
  }

  /* --------------------------------------------------------------------------
     Menu Mobile
     -------------------------------------------------------------------------- */

  /** Abre ou fecha o menu de navegação móvel. */
  function toggleMobileMenu(forceState) {
    const isOpen = typeof forceState === 'boolean'
      ? forceState
      : menuMobile.hasAttribute('hidden');

    if (isOpen) {
      menuMobile.removeAttribute('hidden');
      btnMenuMobile.setAttribute('aria-expanded', 'true');
      btnMenuMobile.setAttribute('aria-label', 'Fechar menu de navegação');
      iconMenuMobile.textContent = 'close';
    } else {
      menuMobile.setAttribute('hidden', '');
      btnMenuMobile.setAttribute('aria-expanded', 'false');
      btnMenuMobile.setAttribute('aria-label', 'Abrir menu de navegação');
      iconMenuMobile.textContent = 'menu';
    }
  }

  /* --------------------------------------------------------------------------
     Classificação e Utilitários de Receitas (TheMealDB)
     -------------------------------------------------------------------------- */

  /** Extrai pares de ingrediente e medida dos campos strIngredient1..20 e strMeasure1..20. */
  function extractIngredients(meal) {
    const items = [];

    for (let i = 1; i <= 20; i++) {
      const ing = (meal['strIngredient' + i] || '').trim();
      const measure = (meal['strMeasure' + i] || '').trim();

      if (ing) {
        items.push({
          ingredient: ing,
          measure: measure,
          fullText: measure ? (measure + ' ' + ing) : ing
        });
      }
    }

    return items;
  }

  /** Verifica se um ingrediente é compatível com dieta vegana. */
  function isIngredientVegan(rawIngredient) {
    let normalized = rawIngredient.toLowerCase().trim();

    VEGAN_EXCEPTIONS.forEach(function (exc) {
      normalized = normalized.replace(new RegExp(exc, 'gi'), '');
    });

    for (let i = 0; i < NON_VEGAN_TOKENS.length; i++) {
      const token = NON_VEGAN_TOKENS[i];
      const regex = new RegExp(
        '\\b' + token.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\b',
        'i'
      );

      if (regex.test(normalized)) {
        return false;
      }
    }

    return true;
  }

  /** Classifica a receita como Vegana apenas quando todos os ingredientes são confirmados veganos. */
  function classifyMealDiet(meal) {
    const full = detailsCache.get(meal.idMeal) || meal;
    const ingredients = extractIngredients(full);

    if (ingredients.length === 0) {
      return { isVegan: false, isVegetarian: true, label: 'Vegetariana' };
    }

    const allVegan = ingredients.every(function (item) {
      return isIngredientVegan(item.ingredient);
    });

    return {
      isVegan: allVegan,
      isVegetarian: true,
      label: allVegan ? 'Vegana' : 'Vegetariana'
    };
  }

  function getMealExternalUrl(meal) {
    return meal.strSource || meal.strYoutube || ('https://www.themealdb.com/meal/' + meal.idMeal);
  }

  function getMealDescription(meal) {
    const parts = [];

    if (meal.strCategory) parts.push('Categoria: ' + meal.strCategory);
    if (meal.strArea) parts.push('Culinária ' + meal.strArea);
    if (meal.strTags) parts.push('Tags: ' + meal.strTags.split(',').join(', '));

    return parts.length > 0
      ? parts.join(' • ')
      : 'Receita vegetariana selecionada da coleção TheMealDB.';
  }

  function buildWhatsAppUrl(meal) {
    const recipeUrl = getMealExternalUrl(meal);
    const message = 'Olha essa receita deliciosa que encontrei no Verde no Prato: "' +
      meal.strMeal + '". Confira os ingredientes e o preparo aqui: ' + recipeUrl;

    return 'https://wa.me/?text=' + encodeURIComponent(message);
  }

  /* --------------------------------------------------------------------------
     Consumo da API TheMealDB
     -------------------------------------------------------------------------- */

  /** Carrega a lista inicial de receitas vegetarianas da TheMealDB. */
  async function fetchVegetarianMeals() {
    estadoCarregamento.removeAttribute('hidden');
    estadoErro.setAttribute('hidden', '');
    estadoVazio.setAttribute('hidden', '');
    gridReceitas.innerHTML = '';
    contadorReceitas.textContent = 'Carregando receitas...';

    try {
      const response = await fetch(THEMEALDB_LIST_URL);

      if (!response.ok) {
        throw new Error('Erro HTTP ' + response.status);
      }

      const data = await response.json();
      state.allMeals = Array.isArray(data.meals) ? data.meals : [];
      state.initialLoadDone = true;
      estadoCarregamento.setAttribute('hidden', '');
      applyFiltersAndRender();

      // Enriquece primeiro lote em segundo plano para análise vegana e busca por ingredientes
      enrichMealsBatch(state.allMeals.slice(0, 18)).then(function () {
        applyFiltersAndRender();
      });
    } catch (error) {
      estadoCarregamento.setAttribute('hidden', '');
      mensagemErro.textContent = 'Não foi possível conectar à API TheMealDB. Verifique sua conexão e tente novamente.';
      estadoErro.removeAttribute('hidden');
      contadorReceitas.textContent = '0 receitas encontradas';
    }
  }

  /** Busca detalhes completos de uma receita pelo ID na TheMealDB. */
  async function fetchMealDetailsById(idMeal) {
    if (detailsCache.has(idMeal)) {
      return detailsCache.get(idMeal);
    }

    const response = await fetch(THEMEALDB_LOOKUP_URL + encodeURIComponent(idMeal));

    if (!response.ok) {
      throw new Error('Erro ao carregar detalhes (' + response.status + ')');
    }

    const data = await response.json();
    const detail = Array.isArray(data.meals) && data.meals[0]
      ? data.meals[0]
      : null;

    if (detail) {
      detailsCache.set(idMeal, detail);

      const idx = state.allMeals.findIndex(function (m) {
        return m.idMeal === idMeal;
      });

      if (idx !== -1) {
        state.allMeals[idx] = Object.assign({}, state.allMeals[idx], detail);
      }
    }

    return detail;
  }

  /** Enriquece uma lista de receitas em paralelo para análise de ingredientes. */
  async function enrichMealsBatch(mealList) {
    const pending = mealList.filter(function (m) {
      return !detailsCache.has(m.idMeal);
    });

    if (pending.length === 0) return;

    await Promise.allSettled(
      pending.map(function (m) {
        return fetchMealDetailsById(m.idMeal);
      })
    );
  }

    /* --------------------------------------------------------------------------
     Filtragem, Ordenação e Renderização dos Cards
     -------------------------------------------------------------------------- */

  function applyFiltersAndRender() {
    const query = state.searchQuery.trim().toLowerCase();

    const filtered = state.allMeals.filter(function (meal) {
      const full = detailsCache.get(meal.idMeal) || meal;
      const diet = classifyMealDiet(full);

      if (state.activeFilter === 'vegan' && !diet.isVegan) return false;
      if (state.activeFilter === 'vegetarian' && !diet.isVegetarian) return false;

      if (query) {
        const nameMatch = (full.strMeal || '').toLowerCase().includes(query);
        const translatedNameMatch = (meal._translatedName || '').toLowerCase().includes(query);
        const areaMatch = (full.strArea || '').toLowerCase().includes(query);
        const catMatch = (full.strCategory || '').toLowerCase().includes(query);

        const ingList = extractIngredients(full)
          .map(function (i) {
            return i.fullText.toLowerCase();
          })
          .join(' ');

        return nameMatch || translatedNameMatch || areaMatch || catMatch || ingList.includes(query);
      }

      return true;
    });

    if (state.sortBy === 'nome') {
      filtered.sort(function (a, b) {
        const nameA = a._translatedName || a.strMeal || '';
        const nameB = b._translatedName || b.strMeal || '';
        return nameA.localeCompare(nameB, 'pt-BR');
      });
    } else if (state.sortBy === 'origem') {
      filtered.sort(function (a, b) {
        return (a.strArea || 'ZZZ').localeCompare(b.strArea || 'ZZZ', 'pt-BR');
      });
    }

    state.filteredMeals = filtered;
    renderRecipes();
  }

  function renderRecipes() {
    gridReceitas.innerHTML = '';

    const total = state.filteredMeals.length;
    const toShow = state.filteredMeals.slice(0, state.visibleCount);

    contadorReceitas.textContent = total === 1
      ? '1 receita encontrada'
      : total + ' receitas encontradas';

    if (total === 0 && state.initialLoadDone) {
      estadoVazio.removeAttribute('hidden');
      containerCarregarMais.setAttribute('hidden', '');
      return;
    }

    estadoVazio.setAttribute('hidden', '');

    const fragment = document.createDocumentFragment();

    toShow.forEach(function (meal) {
      fragment.appendChild(createRecipeCard(meal));
    });

    gridReceitas.appendChild(fragment);

    if (state.visibleCount < total) {
      containerCarregarMais.removeAttribute('hidden');
    } else {
      containerCarregarMais.setAttribute('hidden', '');
    }

    if (state.currentFontScale !== 1) {
      applyFontScale(state.currentFontScale);
    }

    autoTranslateVisibleCards(toShow);
  }

  function createRecipeCard(meal) {
    const full = detailsCache.get(meal.idMeal) || meal;
    const diet = classifyMealDiet(full);
    const cachedMeal = mealTranslationCache.get(full.idMeal);

    const displayName = (cachedMeal && cachedMeal.name) ||
      meal._translatedName ||
      full.strMeal ||
      'Receita sem título';

    const card = document.createElement('article');
    card.className = 'recipe-card';
    card.setAttribute('data-meal-id', full.idMeal);

    const media = document.createElement('div');
    media.className = 'recipe-card-media';

    const img = document.createElement('img');
    img.src = full.strMealThumb || 'images/hero_pratos_naturais.jpg';
    img.alt = 'Fotografia do prato ' + displayName;
    img.className = 'recipe-card-img';

    img.addEventListener('error', function () {
      img.src = 'images/hero_pratos_naturais.jpg';
    });

    const badge = document.createElement('span');
    badge.className = 'recipe-diet-badge';
    badge.textContent = diet.label;

    media.appendChild(img);
    media.appendChild(badge);

    const body = document.createElement('div');
    body.className = 'recipe-card-body';

    const header = document.createElement('header');
    header.className = 'recipe-card-header';

    const meta = document.createElement('p');
    meta.className = 'recipe-card-meta';
    meta.textContent = (full.strCategory || 'Vegetariana') +
      ' • ' +
      (full.strArea || 'Internacional');

    const title = document.createElement('h3');
    title.className = 'recipe-card-title';
    title.textContent = displayName;

    header.appendChild(meta);
    header.appendChild(title);

    const descWrap = document.createElement('div');
    descWrap.className = 'recipe-card-desc-wrap';

    const desc = document.createElement('p');
    desc.className = 'recipe-card-desc';
    desc.textContent = 'Clique em "Ver receita" para conferir ingredientes, medidas e modo de preparo completo.';

    descWrap.appendChild(desc);

    const footer = document.createElement('footer');
    footer.className = 'recipe-card-footer';

    const btnVer = document.createElement('button');
    btnVer.type = 'button';
    btnVer.className = 'btn btn-primary recipe-card-btn';
    btnVer.textContent = 'Ver receita';

    btnVer.addEventListener('click', function () {
      openRecipeModal(full, btnVer);
    });

    const btnWhatsApp = document.createElement('a');
    btnWhatsApp.href = buildWhatsAppUrl(full);
    btnWhatsApp.target = '_blank';
    btnWhatsApp.rel = 'noopener noreferrer';
    btnWhatsApp.className = 'btn-icon';
    btnWhatsApp.setAttribute(
      'aria-label',
      'Compartilhar ' + (full.strMeal || 'receita') + ' no WhatsApp'
    );
    btnWhatsApp.setAttribute('title', 'Compartilhar no WhatsApp');
    btnWhatsApp.innerHTML = '<span class="material-symbols-outlined" aria-hidden="true">share</span>';

    footer.appendChild(btnVer);
    footer.appendChild(btnWhatsApp);

    body.appendChild(header);
    body.appendChild(descWrap);
    body.appendChild(footer);

    card.appendChild(media);
    card.appendChild(body);

    return card;
  }

  /* --------------------------------------------------------------------------
     Modal de Detalhes da Receita
     -------------------------------------------------------------------------- */

  async function openRecipeModal(mealSummary, triggerElement) {
    state.lastFocusedElement = triggerElement || document.activeElement;
    state.currentMeal = mealSummary;

    const initialName = mealSummary._translatedName || mealSummary.strMeal || '';

    modalImagem.src = mealSummary.strMealThumb || 'images/hero_pratos_naturais.jpg';
    modalImagem.alt = 'Fotografia do prato ' + (initialName || 'vegetariano');

    modalImagem.onerror = function () {
      modalImagem.src = 'images/hero_pratos_naturais.jpg';
    };

    modalTitulo.textContent = initialName;
    modalDescricao.textContent = getMealDescription(mealSummary);
    modalBadgeDieta.textContent = 'Carregando...';
    modalCategoriaOrigem.textContent = mealSummary.strArea || '';

    modalIngredientes.innerHTML = '<li class="ingredient-item">Carregando ingredientes...</li>';
    modalInstrucoes.innerHTML = '<p>Carregando modo de preparo...</p>';

    modalReceita.showModal();
    btnFecharModal.focus();

    try {
      const fullMeal = await fetchMealDetailsById(mealSummary.idMeal);

      if (!fullMeal || (state.currentMeal && state.currentMeal.idMeal !== mealSummary.idMeal)) {
        return;
      }

      state.currentMeal = fullMeal;

      const diet = classifyMealDiet(fullMeal);
      modalBadgeDieta.textContent = diet.label;

      const metaParts = [];

      if (fullMeal.strCategory) metaParts.push(fullMeal.strCategory);
      if (fullMeal.strArea) metaParts.push(fullMeal.strArea);

      modalCategoriaOrigem.textContent = metaParts.join(' • ');

      btnWhatsappModal.href = buildWhatsAppUrl(fullMeal);
      linkReceitaOriginal.href = getMealExternalUrl(fullMeal);

      const cached = mealTranslationCache.get(fullMeal.idMeal);

      if (cached) {
        renderModalTextContent(fullMeal, cached);
        return;
      }

      // Exibe imediatamente os dados da API e traduz automaticamente em seguida
      renderModalTextContent(fullMeal, null);

      const translated = await translateFullMeal(fullMeal);

      if (translated && state.currentMeal && state.currentMeal.idMeal === fullMeal.idMeal) {
        renderModalTextContent(fullMeal, translated);
      }
    } catch (error) {
      modalIngredientes.innerHTML = '<li class="ingredient-item">Não foi possível carregar os ingredientes desta receita.</li>';
      modalInstrucoes.innerHTML = '<p>Não foi possível carregar o modo de preparo. Tente novamente.</p>';
    }
  }

  function renderModalTextContent(meal, translated) {
    const cachedTitle = meal.strMeal
      ? textTranslationCache.get(meal.strMeal.trim())
      : '';

    modalTitulo.textContent = (translated && translated.name) ||
      meal._translatedName ||
      cachedTitle ||
      meal.strMeal ||
      '';

    modalDescricao.textContent = (translated && translated.description) ||
      getMealDescription(meal);

    modalIngredientes.innerHTML = '';

    const ingredientsList = (translated && translated.ingredients) ||
      extractIngredients(meal).map(function (item) {
        return item.fullText;
      });

    if (ingredientsList.length === 0) {
      const li = document.createElement('li');
      li.className = 'ingredient-item';
      li.textContent = 'Ingredientes não informados para esta receita.';
      modalIngredientes.appendChild(li);
    } else {
      ingredientsList.forEach(function (itemText) {
        const li = document.createElement('li');
        li.className = 'ingredient-item';

        li.innerHTML = '<span class="material-symbols-outlined" aria-hidden="true">check_circle</span>';

        const span = document.createElement('span');
        span.textContent = itemText;

        li.appendChild(span);
        modalIngredientes.appendChild(li);
      });
    }

    modalInstrucoes.innerHTML = '';

    const rawInstructions = (translated && translated.instructions) ||
      meal.strInstructions ||
      '';

    const paragraphs = rawInstructions
      .split(/\r?\n+/)
      .map(function (p) {
        return p.trim();
      })
      .filter(Boolean);

    if (paragraphs.length === 0) {
      const p = document.createElement('p');
      p.textContent = 'Modo de preparo não disponível.';
      modalInstrucoes.appendChild(p);
    } else {
      paragraphs.forEach(function (text) {
        const p = document.createElement('p');
        p.textContent = text;
        modalInstrucoes.appendChild(p);
      });
    }

    if (state.currentFontScale !== 1) {
      applyFontScale(state.currentFontScale);
    }
  }

  function closeRecipeModal() {
    if (modalReceita.open) {
      modalReceita.close();
    }

    if (state.lastFocusedElement && typeof state.lastFocusedElement.focus === 'function') {
      state.lastFocusedElement.focus();
    }
  }

    /* --------------------------------------------------------------------------
     Tradução Automática com Cache (MyMemory API)
     -------------------------------------------------------------------------- */

  /** Traduz um trecho curto para pt-BR usando cache em memória. */
  async function translateText(text) {
    if (!text || !text.trim()) return text;

    const key = text.trim();

    if (textTranslationCache.has(key)) {
      return textTranslationCache.get(key);
    }

    try {
      const url = MYMEMORY_API_URL +
        '?q=' + encodeURIComponent(key) +
        '&langpair=' + encodeURIComponent('en|pt-BR');

      const response = await fetch(url);

      if (!response.ok) return text;

      const data = await response.json();
      const translated = data &&
        data.responseData &&
        data.responseData.translatedText;

      if (translated && translated.trim()) {
        textTranslationCache.set(key, translated);
        return translated;
      }
    } catch (error) {
      return text;
    }

    return text;
  }

  /** Traduz instruções longas em blocos menores. */
  async function translateLongText(text) {
    if (!text || !text.trim()) return text;

    const lines = text
      .split(/\r?\n+/)
      .map(function (line) {
        return line.trim();
      })
      .filter(Boolean);

    const translatedLines = await Promise.all(
      lines.map(async function (line) {
        if (line.length <= 450) {
          return translateText(line);
        }

        const sentences = line.match(/[^.!?]+[.!?]+|[^.!?]+$/g) || [line];
        let buffer = '';
        const chunks = [];

        for (let i = 0; i < sentences.length; i++) {
          const sentence = sentences[i].trim();

          if ((buffer + ' ' + sentence).trim().length > 450 && buffer) {
            chunks.push(buffer.trim());
            buffer = sentence;
          } else {
            buffer = (buffer + ' ' + sentence).trim();
          }
        }

        if (buffer) {
          chunks.push(buffer.trim());
        }

        const translatedParts = await Promise.all(
          chunks.map(translateText)
        );

        return translatedParts.join(' ');
      })
    );

    return translatedLines.join('\n');
  }

  /** Traduz os títulos dos cards visíveis sem bloquear a renderização. */
  async function autoTranslateVisibleCards(meals) {
    await Promise.allSettled(
      meals.map(async function (meal) {
        if (!meal || !meal.strMeal || meal._translatedName) return;

        const translatedName = await translateText(meal.strMeal);

        if (translatedName && translatedName !== meal.strMeal) {
          meal._translatedName = translatedName;

          const cardEl = gridReceitas.querySelector(
            '[data-meal-id="' + meal.idMeal + '"]'
          );

          if (cardEl) {
            const titleEl = cardEl.querySelector('.recipe-card-title');
            const imgEl = cardEl.querySelector('.recipe-card-img');
            const waEl = cardEl.querySelector('.btn-icon');

            if (titleEl) titleEl.textContent = translatedName;
            if (imgEl) imgEl.alt = 'Fotografia do prato ' + translatedName;

            if (waEl) {
              waEl.setAttribute(
                'aria-label',
                'Compartilhar ' + translatedName + ' no WhatsApp'
              );
            }
          }
        }
      })
    );
  }

  /** Traduz uma receita completa e salva o resultado em cache. */
  async function translateFullMeal(meal) {
    if (!meal || !meal.idMeal) return null;

    if (mealTranslationCache.has(meal.idMeal)) {
      return mealTranslationCache.get(meal.idMeal);
    }

    try {
      const originalName = meal.strMeal || '';
      const originalDesc = getMealDescription(meal);
      const rawIngredients = extractIngredients(meal);
      const originalInstructions = meal.strInstructions || '';

      const [
        translatedName,
        translatedDesc,
        translatedInstructions
      ] = await Promise.all([
        translateText(originalName),
        translateText(originalDesc),
        translateLongText(originalInstructions)
      ]);

      const translatedIngredients = await Promise.all(
        rawIngredients.map(async function (item) {
          const translatedIngredient = await translateText(item.ingredient);

          return item.measure
            ? item.measure + ' ' + translatedIngredient
            : translatedIngredient;
        })
      );

      if (translatedName) {
        meal._translatedName = translatedName;
      }

      const result = {
        name: translatedName || originalName,
        description: translatedDesc || originalDesc,
        ingredients: translatedIngredients,
        instructions: translatedInstructions || originalInstructions
      };

      mealTranslationCache.set(meal.idMeal, result);

      return result;
    } catch (error) {
      return null;
    }
  }

  /* --------------------------------------------------------------------------
     Registro de Eventos
     -------------------------------------------------------------------------- */

  function bindEvents() {
    btnAcessibilidadeFab.addEventListener('click', function () {
      toggleAccessibilityPanel();
    });

    btnFecharAcessibilidade.addEventListener('click', function () {
      toggleAccessibilityPanel(false);
      btnAcessibilidadeFab.focus();
    });

    document.addEventListener('click', function (event) {
      if (
        !painelAcessibilidade.hasAttribute('hidden') &&
        !acessibilidadeWidget.contains(event.target)
      ) {
        toggleAccessibilityPanel(false);
      }
    });

    btnHighContrast.addEventListener('click', function () {
      const isActive = document.documentElement.classList.contains('high-contrast');
      setHighContrast(!isActive);
    });

    btnFontDecrease.addEventListener('click', function () {
      applyFontScale(state.currentFontScale - FONT_STEP);
    });

    btnFontIncrease.addEventListener('click', function () {
      applyFontScale(state.currentFontScale + FONT_STEP);
    });

    btnFontReset.addEventListener('click', function () {
      applyFontScale(1.0);
    });

    btnMenuMobile.addEventListener('click', function () {
      toggleMobileMenu();
    });

    document.querySelectorAll('.mobile-nav-link').forEach(function (link) {
      link.addEventListener('click', function () {
        toggleMobileMenu(false);
      });
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') {
        if (!painelAcessibilidade.hasAttribute('hidden')) {
          toggleAccessibilityPanel(false);
          btnAcessibilidadeFab.focus();
        } else if (!menuMobile.hasAttribute('hidden')) {
          toggleMobileMenu(false);
          btnMenuMobile.focus();
        }
      }
    });

    campoPesquisa.addEventListener('input', function (event) {
      state.searchQuery = event.target.value;
      state.visibleCount = state.pageSize;
      applyFiltersAndRender();
    });

    seletorOrdenacao.addEventListener('change', function (event) {
      state.sortBy = event.target.value;
      applyFiltersAndRender();
    });

    filterButtons.forEach(function (button) {
      button.addEventListener('click', async function () {
        const selected = button.getAttribute('data-filter');

        state.activeFilter = selected;
        state.visibleCount = state.pageSize;

        filterButtons.forEach(function (btn) {
          const isSelected = btn.getAttribute('data-filter') === selected;

          btn.setAttribute('aria-pressed', String(isSelected));
          btn.classList.toggle('is-active', isSelected);
        });

        if (
          selected === 'vegan' &&
          detailsCache.size < state.allMeals.length
        ) {
          contadorReceitas.textContent = 'Analisando ingredientes...';

          await enrichMealsBatch(state.allMeals.slice(0, 36));
        }

        applyFiltersAndRender();
      });
    });

    btnCarregarMais.addEventListener('click', async function () {
      const nextEnd = state.visibleCount + state.pageSize;

      state.visibleCount = nextEnd;
      applyFiltersAndRender();

      btnCarregarMais.disabled = true;

      await enrichMealsBatch(state.allMeals.slice(0, nextEnd + 6));

      btnCarregarMais.disabled = false;

      applyFiltersAndRender();
    });

    btnTentarNovamente.addEventListener('click', fetchVegetarianMeals);

    btnLimparFiltros.addEventListener('click', function () {
      state.searchQuery = '';
      campoPesquisa.value = '';

      state.activeFilter = 'todas';
      state.visibleCount = state.pageSize;

      filterButtons[0].click();
    });

    btnFecharModal.addEventListener('click', closeRecipeModal);

    modalReceita.addEventListener('click', function (event) {
      if (event.target === modalReceita) {
        closeRecipeModal();
      }
    });

    modalReceita.addEventListener('close', function () {
      if (
        state.lastFocusedElement &&
        typeof state.lastFocusedElement.focus === 'function'
      ) {
        state.lastFocusedElement.focus();
      }
    });
  }

  /* --------------------------------------------------------------------------
     Inicialização da Aplicação
     -------------------------------------------------------------------------- */

  function init() {
    restoreAccessibilityPreferences();
    bindEvents();
    fetchVegetarianMeals();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();