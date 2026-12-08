document.addEventListener('DOMContentLoaded', () => {
    /*
       CONTROLE DE AUTENTICAÇÃO COMPARTILHADO (LOGIN OBRIGATÓRIO PARA AÇÕES)
       */
    function obterUsuarioLogado() {
        try {
            return JSON.parse(localStorage.getItem('usuarioLogado'));
        } catch (e) {
            return null;
        }
    }

    function exigirLogin() {
        if (obterUsuarioLogado() !== null) {
            return true;
        }
        localStorage.setItem('retornoLogin', window.location.href);
        window.location.href = '../login.html';
        return false;
    }

    function atualizarLinksDeConta() {
        const usuario = obterUsuarioLogado();
        document.querySelectorAll('.link-autenticacao').forEach((link) => {
            link.textContent = usuario ? 'Sair' : 'Entrar';
            link.onclick = (evento) => {
                if (obterUsuarioLogado() !== null) {
                    evento.preventDefault();
                    localStorage.removeItem('usuarioLogado');
                    atualizarLinksDeConta();
                } else {
                    localStorage.setItem('retornoLogin', window.location.href);
                }
            };
        });
    }
    atualizarLinksDeConta();

    /*
       INTEGRAÇÃO COM MENU SANDUÍCHE UNIFICADO E PROPAGANDA FLUTUANTE
       */
    function setDrawerState(isOpen) {
        if (!isOpen && window.MenuSandwich) {
            window.MenuSandwich.fechar();
        } else if (isOpen && window.MenuSandwich) {
            window.MenuSandwich.abrir();
        }
    }

    setTimeout(() => {
        const adIframe = document.getElementById('iframe-propaganda');
        if (adIframe) adIframe.hidden = true;
    }, 9500);

    /*
       FILTROS DE CATEGORIA/CLASSE
       */
    const filterChips = document.querySelectorAll('.chip-filtro');
    const menuFilterTriggers = document.querySelectorAll('.gatilho-filtro');
    const recipeCountBadge = document.getElementById('selo-contagem-receitas');
    const noResultsMsg = document.getElementById('mensagem-sem-resultados');
    let currentFilter = 'all';

    function filterRecipes() {
        const recipeCards = document.querySelectorAll('.cartao-receita');
        let visibleCount = 0;

        recipeCards.forEach((card) => {
            const category = card.getAttribute('data-category') || '';
            const metabolicClass = card.getAttribute('data-class') || '';

            const matchesFilter =
                currentFilter === 'all' ||
                category.toLowerCase() === currentFilter.toLowerCase() ||
                metabolicClass.toLowerCase() === currentFilter.toLowerCase();

            if (matchesFilter) {
                card.style.display = 'flex';
                visibleCount++;
            } else {
                card.style.display = 'none';
            }
        });

        if (recipeCountBadge) {
            recipeCountBadge.textContent =
                visibleCount === 1 ? '1 prato no cardápio' : `${visibleCount} pratos no cardápio`;
        }

        if (noResultsMsg) {
            noResultsMsg.hidden = visibleCount > 0;
        }
    }

    function setActiveFilter(filterValue) {
        currentFilter = filterValue || 'all';
        filterChips.forEach((chip) => {
            chip.classList.toggle('ativo', chip.getAttribute('data-filter') === currentFilter);
        });
        filterRecipes();
    }

    filterChips.forEach((chip) => {
        chip.addEventListener('click', () => {
            setActiveFilter(chip.getAttribute('data-filter'));
        });
    });

    menuFilterTriggers.forEach((trigger) => {
        trigger.addEventListener('click', () => {
            const targetFilter = trigger.getAttribute('data-filter');
            if (targetFilter) {
                setActiveFilter(targetFilter);
            }
            setDrawerState(false);
        });
    });

    /*
       FUNCIONALIDADE 2: SISTEMA DO BOTÃO "FAVORITAR" (DIV INTERATIVA)
       */
    const favoritesCountEl = document.getElementById('contagem-favoritos');
    const favoritesListEl = document.getElementById('lista-favoritos');
    const activeFavorites = new Set();

    function updateFavoritesSidebar() {
        if (!favoritesCountEl || !favoritesListEl) return;

        const count = activeFavorites.size;
        favoritesCountEl.textContent = count === 1 ? '1 salva' : `${count} salvas`;
        favoritesListEl.innerHTML = '';

        if (count === 0) {
            const emptyItem = document.createElement('li');
            emptyItem.className = 'favoritos-vazio';
            emptyItem.textContent = 'Você ainda não salvou nenhuma receita. Clique em "Salvar no Caderno" nos pratos ao lado.';
            favoritesListEl.appendChild(emptyItem);
            return;
        }

        activeFavorites.forEach((recipeName) => {
            const li = document.createElement('li');
            li.textContent = `★ ${recipeName}`;
            favoritesListEl.appendChild(li);
        });
    }

    function toggleFavorite(divButton) {
        if (!exigirLogin()) return;
        const recipeName = divButton.getAttribute('data-recipe') || 'Receita';
        const isFavorited = divButton.classList.toggle('favoritado');

        divButton.setAttribute('aria-pressed', String(isFavorited));

        if (isFavorited) {
            divButton.textContent = '★ Salva no Caderno';
            activeFavorites.add(recipeName);
        } else {
            divButton.textContent = '☆ Salvar no Caderno';
            activeFavorites.delete(recipeName);
        }

        updateFavoritesSidebar();
    }

    function attachFavoriteEvents(btn) {
        btn.addEventListener('click', () => toggleFavorite(btn));
        btn.addEventListener('keydown', (event) => {
            if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                toggleFavorite(btn);
            }
        });
    }

    document.querySelectorAll('.botao-favorito').forEach((btn) => attachFavoriteEvents(btn));

    /*
       PÁGINAS INTERNAS FUNCIONAIS (JANELA INTERATIVA PARA LINKS DE PÁGINAS)
       */
    const pageModal = document.getElementById('janela-pagina');
    const modalTitle = document.getElementById('janela-titulo');
    const modalBody = document.getElementById('janela-corpo');
    const closeModalBtn = document.getElementById('botao-fechar-janela');

    const pageContents = {
        calculadora: {
            title: 'Calculadora Prática de Macronutrientes',
            html: `
                <p class="texto-esquerda">Estime a sua meta diária de calorias e divisão de macros de acordo com o seu peso atual:</p>
                <div class="caixa-calculo-macros">
                    <div class="grupo-do-campo">
                        <label for="calculo-peso">Seu Peso Atual (kg)</label>
                        <input type="number" id="calculo-peso" value="75" min="35" max="220">
                    </div>
                    <div class="grupo-do-campo">
                        <label for="calculo-objetivo">Objetivo Atual</label>
                        <select id="calculo-objetivo">
                            <option value="hiper">Hipercalórico (Ganho de Massa)</option>
                            <option value="hipo">Hipocalórico (Definição / Cutting)</option>
                        </select>
                    </div>
                </div>
                <button type="button" id="botao-calcular" class="botao-primario">Calcular Minha Meta</button>
                <div id="calculo-resultado" class="resultado-macros">
                    Para 75 kg (Hipercalórico): <strong>2.700 kcal/dia</strong> • 165g Proteína • 338g Carboidrato • 75g Gorduras.
                </div>
            `
        },
        suplementos: {
            title: 'Suplementos que Realmente Valem o Investimento',
            html: `
                <p class="texto-esquerda">O que tem eficácia comprovada na prática clínica e esportiva (Consenso do Comitê Olímpico Internacional):</p>
                <ul class="lista-ingredientes">
                    <li><strong>Creatina Monohidratada:</strong> 3g a 5g todos os dias (inclusive nos dias sem treino) para ganho de força e volume celular.</li>
                    <li><strong>Whey Protein:</strong> Comida em pó prática para bater de 1,6g a 2,2g de proteína por quilo corporal quando falta tempo.</li>
                    <li><strong>Cafeína:</strong> 3mg a 6mg por quilo corporal cerca de 40 minutos antes de treinos longos ou pesados.</li>
                    <li><strong>Beta-Alanina:</strong> 3,2g a 6,4g/dia dividida em doses para treinos de alta intensidade e explosão muscular.</li>
                </ul>
            `
        },
        planos: {
            title: 'Sugestões de Combinação no Dia a Dia',
            html: `
                <p class="texto-esquerda">Como combinar os pratos do cardápio FitChef ao longo do dia:</p>
                <ul class="lista-ingredientes">
                    <li><strong>Dia de Definição (~1.850 kcal):</strong> Crepioca de Ricota pela manhã + Bowl de Frango com Quinoa no pós-treino + Mousse Gelado de Cacau à noite.</li>
                    <li><strong>Dia de Ganho de Massa (~2.950 kcal):</strong> Panqueca Dourada de Aveia no pré-treino + Escondidinho de Batata-Doce no almoço + Smoothie de Açaí à tarde.</li>
                </ul>
            `
        },
        termos: {
            title: 'Nota Editorial e Responsabilidade Nutricional',
            html: `
                <p class="texto-esquerda">Os cálculos e fichas técnicas deste guia servem como referência gastronômica e educativa para adultos saudáveis. Para ajustes clínicos individuais, consulte sempre um nutricionista registrado no CFN.</p>
            `
        }
    };

    function openPageModal(pageKey) {
        const content = pageContents[pageKey] || pageContents.calculadora;
        if (!pageModal || !modalTitle || !modalBody) return;
        modalTitle.textContent = content.title;
        modalBody.innerHTML = content.html;
        pageModal.hidden = false;
        setDrawerState(false);

        const calcBtn = document.getElementById('botao-calcular');
        if (calcBtn) {
            calcBtn.addEventListener('click', () => {
                const peso = parseFloat(document.getElementById('calculo-peso').value) || 70;
                const obj = document.getElementById('calculo-objetivo').value;
                const kcal = Math.round(peso * (obj === 'hiper' ? 36 : 26));
                const prot = Math.round(peso * 2.2);
                const fat = Math.round(peso * 0.9);
                const carb = Math.round((kcal - prot * 4 - fat * 9) / 4);
                const label = obj === 'hiper' ? 'Hipercalórico' : 'Hipocalórico';
                document.getElementById('calculo-resultado').innerHTML =
                    `Para ${peso} kg (${label}): <strong>${kcal} kcal/dia</strong> • ${prot}g Proteína • ${carb}g Carboidrato • ${fat}g Gorduras.`;
            });
        }
    }

    document.querySelectorAll('a.link-pagina').forEach((link) => {
        link.addEventListener('click', (event) => {
            event.preventDefault();
            const pageKey = link.getAttribute('data-page') || 'sobre';
            openPageModal(pageKey);
        });
    });

    if (closeModalBtn && pageModal) {
        closeModalBtn.addEventListener('click', () => {
            pageModal.hidden = true;
        });
        pageModal.addEventListener('click', (e) => {
            if (e.target === pageModal) pageModal.hidden = true;
        });
    }

    /*
       FUNCIONALIDADE 3: VALIDADOR DE FORMULÁRIO COM EXPRESSÃO REGULAR ESTRITA (CPF E TELEFONE)
       */
    const recipeForm = document.getElementById('formulario-receita');
    const cpfInput = document.getElementById('autor-cpf');
    const phoneInput = document.getElementById('autor-telefone');
    const cpfError = document.getElementById('erro-cpf');
    const phoneError = document.getElementById('erro-telefone');
    const formFeedback = document.getElementById('retorno-formulario');
    const recipesGrid = document.getElementById('categorias');

    // Expressões regulares estritas, conforme pedido no enunciado: CPF 000.000.000-00 e Telefone (00) 00000-0000
    const cpfRegex = /^\d{3}\.\d{3}\.\d{3}-\d{2}$/;
    const phoneRegex = /^\(\d{2}\)\s\d{5}-\d{4}$/;

    // Algoritmo complementar para validar dígitos verificadores reais de CPF
    function isValidCPFDigits(cpfFormatted) {
        const digits = cpfFormatted.replace(/\D/g, '');
        if (digits.length !== 11 || /^(\d)\1{10}$/.test(digits)) {
            return false;
        }

        let sum = 0;
        for (let i = 0; i < 9; i++) {
            sum += parseInt(digits.charAt(i), 10) * (10 - i);
        }
        let firstVerifier = (sum * 10) % 11;
        if (firstVerifier === 10) firstVerifier = 0;
        if (firstVerifier !== parseInt(digits.charAt(9), 10)) {
            return false;
        }

        sum = 0;
        for (let i = 0; i < 10; i++) {
            sum += parseInt(digits.charAt(i), 10) * (11 - i);
        }
        let secondVerifier = (sum * 10) % 11;
        if (secondVerifier === 10) secondVerifier = 0;
        return secondVerifier === parseInt(digits.charAt(10), 10);
    }

    // Máscara automática em tempo real
    if (cpfInput) {
        cpfInput.addEventListener('input', (e) => {
            const digits = e.target.value.replace(/\D/g, '').slice(0, 11);
            let masked = digits;
            if (digits.length > 9) {
                masked = `${digits.slice(0, 3)}.${digits.slice(3, 6)}.${digits.slice(6, 9)}-${digits.slice(9, 11)}`;
            } else if (digits.length > 6) {
                masked = `${digits.slice(0, 3)}.${digits.slice(3, 6)}.${digits.slice(6)}`;
            } else if (digits.length > 3) {
                masked = `${digits.slice(0, 3)}.${digits.slice(3)}`;
            }
            e.target.value = masked;
            cpfInput.classList.remove('campo-com-erro');
            cpfError.textContent = '';
        });
    }

    if (phoneInput) {
        phoneInput.addEventListener('input', (e) => {
            const digits = e.target.value.replace(/\D/g, '').slice(0, 11);
            let masked = digits;
            if (digits.length > 7) {
                masked = `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7, 11)}`;
            } else if (digits.length > 2) {
                masked = `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
            }
            e.target.value = masked;
            phoneInput.classList.remove('campo-com-erro');
            phoneError.textContent = '';
        });
    }

    if (recipeForm) {
        recipeForm.addEventListener('submit', (event) => {
            if (!exigirLogin()) {
                event.preventDefault();
                return;
            }
            let isValid = true;
            formFeedback.className = 'retorno-formulario';
            formFeedback.textContent = '';

            // Validação estrita do CPF (se o campo estiver presente no formulário)
            if (cpfInput) {
                const cpfValue = cpfInput.value.trim();
                if (!cpfRegex.test(cpfValue)) {
                    isValid = false;
                    cpfInput.classList.add('campo-com-erro');
                    if (cpfError) cpfError.textContent = 'Formato inválido. Use exatamente o padrão 000.000.000-00.';
                } else if (!isValidCPFDigits(cpfValue)) {
                    isValid = false;
                    cpfInput.classList.add('campo-com-erro');
                    if (cpfError) cpfError.textContent = 'CPF inválido. Confira os números digitados.';
                } else {
                    cpfInput.classList.remove('campo-com-erro');
                    if (cpfError) cpfError.textContent = '';
                }
            }

            // Validação estrita do Telefone Brasileiro (se o campo estiver presente no formulário)
            if (phoneInput) {
                const phoneValue = phoneInput.value.trim();
                if (!phoneRegex.test(phoneValue)) {
                    isValid = false;
                    phoneInput.classList.add('campo-com-erro');
                    if (phoneError) phoneError.textContent = 'Formato inválido. Use o padrão com DDD: (00) 00000-0000.';
                } else {
                    phoneInput.classList.remove('campo-com-erro');
                    if (phoneError) phoneError.textContent = '';
                }
            }

            // Verifica demais campos obrigatórios
            const requiredFields = recipeForm.querySelectorAll('[required]');
            requiredFields.forEach((field) => {
                if (!field.value.trim()) {
                    isValid = false;
                    field.classList.add('campo-com-erro');
                } else if (field !== cpfInput && field !== phoneInput) {
                    field.classList.remove('campo-com-erro');
                }
            });

            // Bloqueia o envio caso incorreto
            if (!isValid) {
                event.preventDefault();
                formFeedback.classList.add('erro');
                formFeedback.textContent = 'Quase lá: revise os campos destacados em vermelho antes de publicar.';
                return;
            }

            event.preventDefault();

            // Adiciona dinamicamente a nova receita criada pelo usuário ao catálogo
            const autor = document.getElementById('autor-nome').value.trim();
            const titulo = document.getElementById('receita-titulo').value.trim();
            const momento = document.getElementById('receita-momento').value;
            const classe = document.getElementById('receita-classe').value;
            const preparoTexto = document.getElementById('receita-ingredientes').value.trim();

            if (recipesGrid) {
                const newCard = document.createElement('article');
                newCard.className = 'cartao-receita';
                newCard.setAttribute('data-category', momento);
                newCard.setAttribute('data-class', classe);

                const badgeClass = classe === 'Hipercalórico' ? 'classe-hiper' : 'classe-hipo';
                const steps = preparoTexto
                    .split('\n')
                    .map((line) => line.trim())
                    .filter(Boolean)
                    .map((line) => `<li>${line}</li>`)
                    .join('');

                newCard.innerHTML = `
                    <div class="cartao-topo">
                        <div class="cartao-midia">
                            <img src="https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=700&q=80" alt="Prato saudável enviado por ${autor}" loading="lazy">
                            <div class="selos">
                                <span class="selo selo-categoria">${momento}</span>
                                <span class="selo ${badgeClass}">${classe}</span>
                            </div>
                            <span class="pilula-tempo-preparo">Comunidade</span>
                        </div>
                        <div class="cartao-conteudo">
                            <h3>${titulo}</h3>
                            <h4>Por ${autor} • Receita da Comunidade</h4>
                            <p class="texto-esquerda">Receita autoral enviada por leitor e adicionada ao caderno colaborativo do FitChef.</p>
                            <details class="detalhes-receita">
                                <summary class="detalhes-resumo">
                                    <span>Abrir ficha de preparo e pesos</span>
                                    <span class="icone-seta">▾</span>
                                </summary>
                                <div class="detalhes-corpo">
                                    <h5>Ingredientes &amp; Preparo:</h5>
                                    <ul class="lista-ingredientes">${steps}</ul>
                                </div>
                            </details>
                        </div>
                    </div>
                    <div class="botao-favorito" role="button" tabindex="0" data-recipe="${titulo}" aria-pressed="false">
                        ☆ Salvar no Caderno
                    </div>
                `;

                recipesGrid.prepend(newCard);
                const newFavBtn = newCard.querySelector('.botao-favorito');
                if (newFavBtn) attachFavoriteEvents(newFavBtn);
                filterRecipes();
            }

            formFeedback.classList.add('sucesso');
            formFeedback.textContent = `Pronto! "${titulo}" já está publicado no topo do cardápio.`;
            recipeForm.reset();
        });

        recipeForm.addEventListener('reset', () => {
            if (cpfError) cpfError.textContent = '';
            if (phoneError) phoneError.textContent = '';
            formFeedback.className = 'retorno-formulario';
            formFeedback.textContent = '';
            recipeForm.querySelectorAll('.campo-com-erro').forEach((el) => el.classList.remove('campo-com-erro'));
        });
    }

    /*
       PLAYER DO YOUTUBE SHORTS (ACIONAMENTO DO BANNER E REPRODUÇÃO)
       */
    const ytPlayTrigger = document.getElementById('gatilho-reproduzir-yt');
    const ytShortsIframe = document.getElementById('iframe-yt-shorts');

    if (ytPlayTrigger && ytShortsIframe) {
        ytPlayTrigger.addEventListener('click', () => {
            ytPlayTrigger.classList.add('reproduzindo');
            ytShortsIframe.src = 'https://www.youtube.com/embed/ZCEcszVzyw4?autoplay=1&rel=0&playsinline=1';
        });
    }
});
