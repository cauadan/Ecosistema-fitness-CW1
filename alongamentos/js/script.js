// ==========================================================
// ALONGAMENTOS · Bootstrap 5 + Catálogo, Cronômetro e Favoritos
// ==========================================================

// Autenticação compartilhada do Portal Integrado CW1
function obterUsuarioLogado() {
  try {
    return JSON.parse(localStorage.getItem("usuarioLogado"));
  } catch (e) {
    return null;
  }
}

function exigirLogin() {
  if (obterUsuarioLogado() !== null) {
    return true;
  }
  localStorage.setItem("retornoLogin", window.location.href);
  window.location.href = "../login.html";
  return false;
}

function gerenciarConta(evento) {
  if (obterUsuarioLogado() !== null) {
    evento.preventDefault();
    localStorage.removeItem("usuarioLogado");
    atualizarLinksDeConta();
    mostrarAviso("Você saiu da sua conta.");
  } else {
    localStorage.setItem("retornoLogin", window.location.href);
  }
}

function atualizarLinksDeConta() {
  const usuario = obterUsuarioLogado();
  document.querySelectorAll(".link-autenticacao").forEach(function (link) {
    link.textContent = usuario ? "Sair" : "Entrar";
  });
}

// ==========================================================
// Base de dados de alongamentos
// ==========================================================
const ALONGAMENTOS = [
  {
    id: "cervical-lateral",
    nome: "Alongamento Cervical Lateral",
    categoria: "pescoco-ombros",
    categoriaLabel: "Pescoço & Ombros",
    musculos: "Trapézio superior e pescoço",
    tipo: "Estático",
    nivel: "Iniciante",
    segundos: 30,
    duracaoTexto: "30s cada lado",
    icone: "ri-user-smile-line",
    resumo: "Alivia rigidez na lateral do pescoço e nos ombros acumulada durante o dia ou após treinos de superiores.",
    passos: [
      "Sente-se ou fique em pé com a coluna alinhada e os ombros relaxados.",
      "Incline suavemente a cabeça levando a orelha em direção ao ombro direito.",
      "Apoie a mão direita sobre a lateral da cabeça apenas com o peso do braço, sem puxar com força.",
      "Mantenha por 30 segundos respirando fundo e repita para o lado esquerdo."
    ],
    cuidado: "Não eleve o ombro oposto e evite girar o queixo para cima durante o movimento."
  },
  {
    id: "rotacao-ombros",
    nome: "Círculos Amplos de Ombros",
    categoria: "pescoco-ombros",
    categoriaLabel: "Pescoço & Ombros",
    musculos: "Deltoides, escápulas e manguito",
    tipo: "Dinâmico",
    nivel: "Iniciante",
    segundos: 30,
    duracaoTexto: "30s contínuos",
    icone: "ri-refresh-line",
    resumo: "Lubrifica a articulação do ombro e ativa a musculatura escapular antes de flexões, barras ou supino.",
    passos: [
      "Fique em pé com os pés na largura dos quadris e braços soltos ao lado do corpo.",
      "Faça círculos amplos com os ombros para trás, unindo levemente as escápulas.",
      "Após 15 segundos, inverta o sentido realizando círculos controlados para frente.",
      "Mantenha o abdômen levemente contraído para não arquear a lombar."
    ],
    cuidado: "Execute em ritmo controlado, sem dar trancos ou encolher o pescoço."
  },
  {
    id: "gato-vaca",
    nome: "Mobilidade Gato e Vaca",
    categoria: "coluna",
    categoriaLabel: "Coluna & Lombar",
    musculos: "Coluna torácica, lombar e core",
    tipo: "Dinâmico",
    nivel: "Iniciante",
    segundos: 45,
    duracaoTexto: "45s fluidos",
    icone: "ri-align-vertically",
    resumo: "Mobiliza cada vértebra de forma sincronizada com a respiração, preparando as costas para qualquer treino.",
    passos: [
      "Posicione-se em quatro apoios com mãos abaixo dos ombros e joelhos abaixo dos quadris.",
      "Ao inspirar, abra o peito, olhe levemente para frente e curve suavemente a lombar (Vaca).",
      "Ao expirar, empurre o chão, arredonde as costas para o teto e leve o queixo ao peito (Gato).",
      "Alterne de forma lenta e contínua acompanhando o ritmo da respiração."
    ],
    cuidado: "Evite forçar a extensão do pescoço; o movimento principal deve vir da coluna."
  },
  {
    id: "postura-crianca",
    nome: "Postura da Criança (Balasana)",
    categoria: "coluna",
    categoriaLabel: "Coluna & Lombar",
    musculos: "Lombar, dorsal e quadris",
    tipo: "Estático",
    nivel: "Iniciante",
    segundos: 45,
    duracaoTexto: "45s contínuos",
    icone: "ri-leaf-line",
    resumo: "Descomprime a região lombar e alonga suavemente as costas e os ombros no final da sessão.",
    passos: [
      "Ajoelhe-se no colchonete com os dedões dos pés próximos e joelhos levemente afastados.",
      "Sente-se sobre os calcanhares e deslize as mãos para frente no chão.",
      "Relaxe a testa em direção ao solo e alongue os braços à frente.",
      "Respire profundamente sentindo a região lombar expandir a cada inspiração."
    ],
    cuidado: "Se houver desconforto nos joelhos, coloque uma almofada entre os quadris e os calcanhares."
  },
  {
    id: "posterior-sentado",
    nome: "Alongamento de Posteriores da Coxa",
    categoria: "pernas",
    categoriaLabel: "Quadril & Pernas",
    musculos: "Isquiotibiais e panturrilhas",
    tipo: "Estático",
    nivel: "Iniciante",
    segundos: 30,
    duracaoTexto: "30s cada perna",
    icone: "ri-walk-line",
    resumo: "Aumenta a flexibilidade atrás das coxas, ajudando na profundidade do agachamento e na saúde lombar.",
    passos: [
      "Sente-se no chão com a perna direita estendida e a planta do pé esquerdo encostada na coxa direita.",
      "Cresça a coluna para cima antes de inclinar o tronco à frente a partir do quadril.",
      "Leve as mãos em direção à canela ou ao pé, mantendo o peito aberto.",
      "Sustente 30 segundos sem dar trancos e troque a perna."
    ],
    cuidado: "Evite curvar excessivamente a lombar; é melhor inclinar menos mantendo a coluna longa."
  },
  {
    id: "flexor-quadril",
    nome: "Avanço para Flexores do Quadril",
    categoria: "pernas",
    categoriaLabel: "Quadril & Pernas",
    musculos: "Iliopsoas, quadríceps e glúteos",
    tipo: "Estático",
    nivel: "Iniciante",
    segundos: 30,
    duracaoTexto: "30s cada lado",
    icone: "ri-run-line",
    resumo: "Essencial para quem passa muito tempo sentado, liberando a frente do quadril e melhorando a postura.",
    passos: [
      "Apoie o joelho esquerdo no colchonete e posicione o pé direito à frente formando 90 graus.",
      "Contraia suavemente o glúteo esquerdo e projete o quadril ligeiramente para frente.",
      "Mantenha o tronco ereto; se quiser intensificar, eleve o braço esquerdo acima da cabeça.",
      "Segure por 30 segundos e repita invertendo as pernas."
    ],
    cuidado: "Não compense arqueando a lombar; mantenha o abdômen ativo durante toda a posição."
  },
  {
    id: "balanco-perna",
    nome: "Balanço Dinâmico de Pernas",
    categoria: "pernas",
    categoriaLabel: "Quadril & Pernas",
    musculos: "Quadril, posteriores e glúteos",
    tipo: "Dinâmico",
    nivel: "Intermediário",
    segundos: 30,
    duracaoTexto: "30s cada perna",
    icone: "ri-flashlight-line",
    resumo: "Prepara as pernas para corrida, calistenia e treinos de inferiores aumentando o fluxo sanguíneo.",
    passos: [
      "Fique ao lado de uma parede ou apoio firme e segure com uma das mãos.",
      "Balance a perna externa para frente e para trás de forma controlada e pendular.",
      "Aumente gradualmente a amplitude sem perder o equilíbrio do tronco.",
      "Realize por 30 segundos e troque o lado."
    ],
    cuidado: "Mantenha o tronco estável; não deixe a lombar dobrar no ponto mais alto do balanço."
  },
  {
    id: "antebraco-punhos",
    nome: "Alongamento de Punhos e Antebraços",
    categoria: "bracos",
    categoriaLabel: "Braços & Punhos",
    musculos: "Flexores e extensores do antebraço",
    tipo: "Estático",
    nivel: "Iniciante",
    segundos: 20,
    duracaoTexto: "20s cada posição",
    icone: "ri-hand-heart-line",
    resumo: "Indispensável antes de flexões, paradas de mão ou após horas digitando no teclado.",
    passos: [
      "Estenda o braço direito à frente com a palma voltada para cima.",
      "Com a mão esquerda, puxe suavemente os dedos para baixo até sentir o antebraço alongar.",
      "Mantenha por 20 segundos, depois vire o dorso da mão para frente e alongue a parte superior.",
      "Repita a sequência no braço esquerdo."
    ],
    cuidado: "Aplique pressão suave nos dedos; nunca force o punho além do conforto."
  },
  {
    id: "triceps-acima",
    nome: "Alongamento de Tríceps Acima da Cabeça",
    categoria: "bracos",
    categoriaLabel: "Braços & Punhos",
    musculos: "Tríceps braquial e lateral do tronco",
    tipo: "Estático",
    nivel: "Iniciante",
    segundos: 30,
    duracaoTexto: "30s cada braço",
    icone: "ri-arrow-up-circle-line",
    resumo: "Solta a parte posterior dos braços e melhora a mobilidade acima da cabeça após treinos de empurrar.",
    passos: [
      "Eleve o braço direito e flexione o cotovelo levando a mão em direção ao meio das costas.",
      "Com a mão esquerda, apoie suavemente sobre o cotovelo direito guiando-o para trás.",
      "Mantenha a cabeça erguida e o olhar à frente sem empurrar o queixo para baixo.",
      "Segure por 30 segundos e troque o braço."
    ],
    cuidado: "Evite projetar as costelas para frente; mantenha o abdômen levemente firme."
  }
];

const ROTINAS = {
  "pre-treino": {
    titulo: "Aquecimento Pré-Treino",
    ids: ["rotacao-ombros", "gato-vaca", "balanco-perna", "antebraco-punhos"]
  },
  "pos-treino": {
    titulo: "Descompressão Pós-Treino",
    ids: ["triceps-acima", "posterior-sentado", "flexor-quadril", "postura-crianca"]
  },
  "pausa-trabalho": {
    titulo: "Pausa no Computador",
    ids: ["cervical-lateral", "rotacao-ombros", "antebraco-punhos", "postura-crianca"]
  },
  "mobilidade-total": {
    titulo: "Mobilidade Corpo Todo",
    ids: ["rotacao-ombros", "gato-vaca", "flexor-quadril", "posterior-sentado", "triceps-acima"]
  }
};

// ==========================================================
// Estado da página (persistido em localStorage)
// ==========================================================
let categoriaAtual = "todos";
let tipoAtual = "todos";
let nivelAtual = "todos";
const IDS_VALIDOS = ALONGAMENTOS.map(function (a) { return a.id; });
let favoritos = carregarLista("alongamentosFavoritos").filter(function (id) { return IDS_VALIDOS.includes(id); });
let concluidos = carregarLista("alongamentosConcluidos").filter(function (id) { return IDS_VALIDOS.includes(id); });

// Estado do cronômetro
const CIRCUNFERENCIA = 2 * Math.PI * 70; // r=70 -> 439.82
let filaAtual = [ALONGAMENTOS[0]];
let indiceFila = 0;
let nomeRotinaAtual = "Sessão Livre";
let duracaoTotal = ALONGAMENTOS[0].segundos;
let segundosRestantes = duracaoTotal;
let intervaloTimer = null;
let somAtivo = true;

function carregarLista(chave) {
  try {
    const salvo = JSON.parse(localStorage.getItem(chave));
    return Array.isArray(salvo) ? salvo : [];
  } catch (e) {
    return [];
  }
}

function salvarLista(chave, lista) {
  try {
    localStorage.setItem(chave, JSON.stringify(lista));
  } catch (e) {
    // Ignora falhas de storage em modo privado
  }
}

function mostrarAviso(texto) {
  const el = document.getElementById("aviso");
  if (!el) return;
  el.textContent = texto || "";
}

// ==========================================================
// 7) Tooltips Bootstrap + 2) Controles do Carrossel
// ==========================================================
function inicializarTooltips() {
  if (typeof bootstrap === "undefined" || !bootstrap.Tooltip) return;
  document.querySelectorAll('[data-bs-toggle="tooltip"]').forEach(function (el) {
    bootstrap.Tooltip.getOrCreateInstance(el);
  });
}

function inicializarCarrossel() {
  const carouselEl = document.getElementById("carouselAlongamentos");
  if (!carouselEl || typeof bootstrap === "undefined" || !bootstrap.Carousel) return;

  const instancia = bootstrap.Carousel.getOrCreateInstance(carouselEl, {
    interval: 5000,
    ride: "carousel"
  });

  let pausado = false;
  const btnPrev = document.getElementById("btnCarouselPrev");
  const btnNext = document.getElementById("btnCarouselNext");
  const btnToggle = document.getElementById("btnCarouselToggle");

  if (btnPrev) {
    btnPrev.addEventListener("click", function () {
      instancia.prev();
    });
  }
  if (btnNext) {
    btnNext.addEventListener("click", function () {
      instancia.next();
    });
  }
  if (btnToggle) {
    btnToggle.addEventListener("click", function () {
      if (pausado) {
        instancia.cycle();
        btnToggle.textContent = "Pausar";
        pausado = false;
      } else {
        instancia.pause();
        btnToggle.textContent = "Retomar";
        pausado = true;
      }
    });
  }
}

// ==========================================================
// 8) Atualização das Progress Bar Labels
// ==========================================================
function atualizarProgresso() {
  const total = ALONGAMENTOS.length;
  const feitos = concluidos.length;
  const pctGeral = Math.round((feitos / total) * 100);

  const contadorTopo = document.getElementById("contador-concluidos");
  if (contadorTopo) contadorTopo.textContent = feitos + " / " + total + " concluídos";

  const badgeGeral = document.getElementById("progresso-geral-badge");
  if (badgeGeral) badgeGeral.textContent = feitos + " / " + total + " concluídos";

  const barraGeral = document.getElementById("barra-progresso-geral");
  if (barraGeral) {
    barraGeral.style.width = pctGeral + "%";
    barraGeral.textContent = pctGeral + "% concluído";
    barraGeral.parentElement.setAttribute("aria-valuenow", String(pctGeral));
  }

  const regioes = [
    { chave: "pescoco-ombros", barraId: "barra-pescoco", labelId: "label-prog-pescoco", nomeCurto: "Pescoço" },
    { chave: "coluna", barraId: "barra-coluna", labelId: "label-prog-coluna", nomeCurto: "Coluna" },
    { chave: "pernas", barraId: "barra-pernas", labelId: "label-prog-pernas", nomeCurto: "Pernas" },
    { chave: "bracos", barraId: "barra-bracos", labelId: "label-prog-bracos", nomeCurto: "Braços" }
  ];

  regioes.forEach(function (reg) {
    const daRegiao = ALONGAMENTOS.filter(function (a) { return a.categoria === reg.chave; });
    const feitosRegiao = daRegiao.filter(function (a) { return concluidos.includes(a.id); }).length;
    const pct = daRegiao.length > 0 ? Math.round((feitosRegiao / daRegiao.length) * 100) : 0;

    const labelEl = document.getElementById(reg.labelId);
    if (labelEl) labelEl.textContent = feitosRegiao + "/" + daRegiao.length;

    const barraEl = document.getElementById(reg.barraId);
    if (barraEl) {
      barraEl.style.width = pct + "%";
      barraEl.textContent = pct + "% • " + reg.nomeCurto;
      barraEl.parentElement.setAttribute("aria-valuenow", String(pct));
    }
  });
}

// ==========================================================
// 4, 5, 9) Catálogo (Grid System + Cards + Dropdowns + Pílulas)
// ==========================================================
function escolherCategoria(botao, categoria) {
  if (categoria === "fav" && !exigirLogin()) {
    return;
  }

  document.querySelectorAll("#filtros button").forEach(function (btn) {
    btn.classList.remove("ativo");
  });
  botao.classList.add("ativo");
  categoriaAtual = categoria;
  mostrarAviso("");
  filtrarCatalogo();
}

function inicializarDropdownsFiltro() {
  document.querySelectorAll(".filtro-tipo-item").forEach(function (btn) {
    btn.addEventListener("click", function () {
      tipoAtual = btn.dataset.tipo || "todos";
      document.querySelectorAll(".filtro-tipo-item").forEach(function (i) {
        i.classList.toggle("active", i === btn);
      });
      const labelBtn = document.getElementById("dropdownTipoBtn");
      if (labelBtn) {
        labelBtn.textContent = tipoAtual === "todos" ? "Tipo: Todos" : "Tipo: " + tipoAtual;
      }
      filtrarCatalogo();
    });
  });

  document.querySelectorAll(".filtro-nivel-item").forEach(function (btn) {
    btn.addEventListener("click", function () {
      nivelAtual = btn.dataset.nivel || "todos";
      document.querySelectorAll(".filtro-nivel-item").forEach(function (i) {
        i.classList.toggle("active", i === btn);
      });
      const labelBtn = document.getElementById("dropdownNivelBtn");
      if (labelBtn) {
        labelBtn.textContent = nivelAtual === "todos" ? "Nível: Todos" : "Nível: " + nivelAtual;
      }
      filtrarCatalogo();
    });
  });
}

function filtrarCatalogo() {
  const termo = (document.getElementById("busca-alongamento").value || "").trim().toLowerCase();

  const filtrados = ALONGAMENTOS.filter(function (item) {
    if (categoriaAtual === "fav") {
      if (!favoritos.includes(item.id)) return false;
    } else if (categoriaAtual !== "todos" && item.categoria !== categoriaAtual) {
      return false;
    }

    if (tipoAtual !== "todos" && item.tipo !== tipoAtual) {
      return false;
    }

    if (nivelAtual !== "todos" && item.nivel !== nivelAtual) {
      return false;
    }

    if (termo) {
      const textoBusca = (item.nome + " " + item.musculos + " " + item.categoriaLabel + " " + item.resumo).toLowerCase();
      if (!textoBusca.includes(termo)) return false;
    }

    return true;
  });

  desenharCatalogo(filtrados);
}

function desenharCatalogo(lista) {
  const container = document.getElementById("lista-alongamentos");
  const contagem = document.getElementById("contagem");

  contagem.textContent =
    lista.length === 1
      ? "Mostrando 1 alongamento"
      : "Mostrando " + lista.length + " alongamentos";

  if (lista.length === 0) {
    container.innerHTML =
      '<div class="col-12"><div class="vazio">' +
      (categoriaAtual === "fav"
        ? "Você ainda não favoritou nenhum alongamento. Clique no coração de um cartão para salvar."
        : "Nenhum alongamento encontrado com esses filtros. Tente limpar a busca ou os dropdowns.") +
      "</div></div>";
    return;
  }

  container.innerHTML = lista
    .map(function (item) {
      const ehFav = favoritos.includes(item.id);
      const ehOk = concluidos.includes(item.id);

      return (
        '<div class="col-12 col-md-6 col-lg-4">' +
          '<article class="card h-100 item' + (ehOk ? " concluido" : "") + '">' +
            '<div class="card-body d-flex flex-column">' +
              '<button type="button" class="fav' + (ehFav ? " ativo" : "") + '" ' +
                'onclick="alternarFavorito(\'' + item.id + '\')" ' +
                'aria-label="' + (ehFav ? "Remover dos favoritos" : "Salvar nos favoritos") + '" ' +
                'title="' + (ehFav ? "Remover dos favoritos" : "Favoritar") + '">' +
                '<i class="' + (ehFav ? "ri-heart-fill" : "ri-heart-line") + '"></i>' +
              "</button>" +
              '<div class="item-cabecalho">' +
                '<div class="item-icone"><i class="' + item.icone + '"></i></div>' +
                "<div>" +
                  '<h3 class="card-title">' + item.nome + "</h3>" +
                  '<p class="item-musculos">' + item.musculos + "</p>" +
                "</div>" +
              "</div>" +
              '<p class="card-text item-resumo flex-grow-1">' + item.resumo + "</p>" +
              '<div class="item-tags">' +
                '<span class="tag-meta"><i class="ri-time-line"></i> ' + item.duracaoTexto + "</span>" +
                '<span class="tag-meta">' + item.tipo + "</span>" +
                '<span class="tag-meta">' + item.nivel + "</span>" +
                (ehOk ? '<span class="tag-meta status-ok"><i class="ri-check-line"></i> Feito</span>' : "") +
              "</div>" +
              '<div class="item-acoes mt-auto">' +
                '<button type="button" onclick="abrirModal(\'' + item.id + '\')">' +
                  '<i class="ri-eye-line"></i> Detalhes' +
                "</button>" +
                '<button type="button" onclick="carregarUnicoNoTimer(\'' + item.id + '\', true)">' +
                  '<i class="ri-timer-line"></i> Timer' +
                "</button>" +
                '<button type="button" class="' + (ehOk ? "btn-check-ok" : "") + '" onclick="alternarConcluido(\'' + item.id + '\')" title="Marcar como concluído">' +
                  '<i class="' + (ehOk ? "ri-checkbox-circle-fill" : "ri-checkbox-blank-circle-line") + '"></i>' +
                "</button>" +
              "</div>" +
            "</div>" +
          "</article>" +
        "</div>"
      );
    })
    .join("");
}

function alternarFavorito(id) {
  if (!exigirLogin()) return;

  if (favoritos.includes(id)) {
    favoritos = favoritos.filter(function (f) { return f !== id; });
  } else {
    favoritos.push(id);
  }
  salvarLista("alongamentosFavoritos", favoritos);
  filtrarCatalogo();
}

function alternarConcluido(id) {
  if (concluidos.includes(id)) {
    concluidos = concluidos.filter(function (c) { return c !== id; });
  } else {
    concluidos.push(id);
  }
  salvarLista("alongamentosConcluidos", concluidos);
  atualizarProgresso();
  filtrarCatalogo();
}

// ==========================================================
// 6) Modais Bootstrap (Detalhes + Montar Série Personalizada)
// ==========================================================
function abrirModal(id) {
  const item = ALONGAMENTOS.find(function (a) { return a.id === id; });
  if (!item) return;

  document.getElementById("modal-categoria").textContent = item.categoriaLabel;
  document.getElementById("modal-titulo").textContent = item.nome;
  document.getElementById("modal-resumo").textContent = item.resumo;
  document.getElementById("modal-duracao").textContent = item.duracaoTexto;
  document.getElementById("modal-tipo").textContent = item.tipo;
  document.getElementById("modal-nivel").textContent = item.nivel;
  document.getElementById("modal-cuidado").textContent = item.cuidado;

  const listaPassos = document.getElementById("modal-passos");
  listaPassos.innerHTML = item.passos
    .map(function (p) { return "<li>" + p + "</li>"; })
    .join("");

  const modalEl = document.getElementById("modalDetalhe");
  const modalInstancia = bootstrap.Modal.getOrCreateInstance(modalEl);

  const btnTimer = document.getElementById("modal-btn-timer");
  btnTimer.onclick = function () {
    modalInstancia.hide();
    carregarUnicoNoTimer(item.id, true);
  };

  modalInstancia.show();
}

function inicializarFormularioSerie() {
  const form = document.getElementById("formSeriePersonalizada");
  if (!form) return;

  form.addEventListener("submit", function (evento) {
    evento.preventDefault();

    const nome = (document.getElementById("serie-nome").value || "").trim() || "Série Personalizada";
    const regiao = document.getElementById("serie-regiao").value;
    const segundos = Number(document.getElementById("serie-segundos").value) || 30;
    const tipo = document.getElementById("serie-tipo").value;

    let selecionados = ALONGAMENTOS.filter(function (item) {
      const okRegiao = regiao === "todos" || item.categoria === regiao;
      const okTipo = tipo === "todos" || item.tipo === tipo;
      return okRegiao && okTipo;
    });

    if (selecionados.length === 0) {
      selecionados = ALONGAMENTOS.slice(0, 4);
    }

    filaAtual = selecionados.map(function (item) {
      return Object.assign({}, item, { segundos: segundos });
    });
    indiceFila = 0;
    nomeRotinaAtual = nome;

    document.querySelectorAll(".cartao-rotina").forEach(function (card) {
      card.classList.remove("ativa");
    });

    const modalEl = document.getElementById("modalSerie");
    if (modalEl && typeof bootstrap !== "undefined") {
      bootstrap.Modal.getOrCreateInstance(modalEl).hide();
    }

    carregarExercicioDaFila(true);
    mostrarAviso('Série "' + nome + '" carregada com ' + filaAtual.length + " alongamentos de " + segundos + "s.");

    const secaoTimer = document.getElementById("cronometro");
    if (secaoTimer) {
      secaoTimer.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  });
}

// ==========================================================
// Cronômetro Interativo & Rotinas Guiadas
// ==========================================================
function formatarTempo(seg) {
  const m = Math.floor(seg / 60);
  const s = seg % 60;
  return String(m).padStart(2, "0") + ":" + String(s).padStart(2, "0");
}

function tocarSinalSonoro() {
  if (!somAtivo) return;
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(528, ctx.currentTime);
    gain.gain.setValueAtTime(0.08, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.45);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.45);
  } catch (e) {
    // Ignora caso o navegador bloqueie áudio sem interação
  }
}

function alternarSom() {
  somAtivo = !somAtivo;
  const btn = document.getElementById("btn-som");
  btn.setAttribute("aria-pressed", String(somAtivo));
  btn.innerHTML = somAtivo
    ? '<i class="ri-volume-up-line"></i> Som ativo'
    : '<i class="ri-volume-mute-line"></i> Sem som';
}

function atualizarVisualTimer() {
  const display = document.getElementById("timer-display");
  const anel = document.getElementById("anel-ativo");
  const etapa = document.getElementById("timer-etapa");
  const btnPlay = document.getElementById("btn-timer-play");
  const pulso = document.querySelector(".pulso-respiracao");

  display.textContent = formatarTempo(segundosRestantes);

  const proporcao = duracaoTotal > 0 ? segundosRestantes / duracaoTotal : 0;
  const offset = CIRCUNFERENCIA * (1 - proporcao);
  anel.style.strokeDasharray = String(CIRCUNFERENCIA);
  anel.style.strokeDashoffset = String(offset);

  if (segundosRestantes === 0) {
    anel.classList.add("concluido");
    etapa.textContent = "Concluído!";
  } else {
    anel.classList.remove("concluido");
    if (intervaloTimer) {
      etapa.textContent = "Alongando...";
    } else if (segundosRestantes < duracaoTotal) {
      etapa.textContent = "Pausado";
    } else {
      etapa.textContent = "Pronto";
    }
  }

  if (intervaloTimer) {
    btnPlay.innerHTML = '<i class="ri-pause-fill"></i> <span>Pausar</span>';
    pulso.classList.add("rodando");
  } else {
    btnPlay.innerHTML = '<i class="ri-play-fill"></i> <span>' + (segundosRestantes === 0 ? "Repetir" : "Iniciar") + "</span>";
    pulso.classList.remove("rodando");
  }

  document.querySelectorAll(".chip-tempo").forEach(function (chip) {
    chip.classList.toggle("ativo", Number(chip.dataset.segundos) === duracaoTotal);
  });
}

function carregarExercicioDaFila(iniciarAutomatico) {
  pausarTimer();
  const atual = filaAtual[indiceFila];
  if (!atual) return;

  duracaoTotal = atual.segundos;
  segundosRestantes = duracaoTotal;

  document.getElementById("timer-rotina-badge").textContent =
    filaAtual.length > 1
      ? nomeRotinaAtual + " · " + (indiceFila + 1) + "/" + filaAtual.length
      : nomeRotinaAtual;
  document.getElementById("titulo-timer").textContent = atual.nome;
  document.getElementById("timer-instrucao").textContent = atual.passos[0] + " " + atual.passos[1];

  const filaEl = document.getElementById("fila-timer");
  if (filaAtual.length > 1) {
    filaEl.innerHTML = filaAtual
      .map(function (item, idx) {
        return '<span class="item-fila' + (idx === indiceFila ? " atual" : "") + '">' + (idx + 1) + ". " + item.nome + "</span>";
      })
      .join("");
  } else {
    filaEl.innerHTML = "";
  }

  atualizarVisualTimer();

  if (iniciarAutomatico) {
    iniciarTimer();
  }
}

function iniciarRotina(chaveRotina, iniciarAutomatico) {
  const rotina = ROTINAS[chaveRotina];
  if (!rotina) return;

  filaAtual = rotina.ids
    .map(function (id) {
      return ALONGAMENTOS.find(function (a) { return a.id === id; });
    })
    .filter(Boolean);
  indiceFila = 0;
  nomeRotinaAtual = rotina.titulo;

  document.querySelectorAll(".cartao-rotina").forEach(function (card) {
    card.classList.toggle("ativa", card.dataset.rotina === chaveRotina);
  });

  carregarExercicioDaFila(iniciarAutomatico === true);

  const secaoTimer = document.getElementById("cronometro");
  if (secaoTimer) {
    secaoTimer.scrollIntoView({ behavior: "smooth", block: "center" });
  }
}

function carregarUnicoNoTimer(id, rolarAteTimer) {
  const item = ALONGAMENTOS.find(function (a) { return a.id === id; });
  if (!item) return;

  filaAtual = [item];
  indiceFila = 0;
  nomeRotinaAtual = "Sessão Individual";

  document.querySelectorAll(".cartao-rotina").forEach(function (card) {
    card.classList.remove("ativa");
  });

  carregarExercicioDaFila(false);

  if (rolarAteTimer) {
    const secaoTimer = document.getElementById("cronometro");
    if (secaoTimer) {
      secaoTimer.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }
}

function definirTempoManual(segundos) {
  pausarTimer();
  duracaoTotal = segundos;
  segundosRestantes = segundos;
  atualizarVisualTimer();
}

function iniciarTimer() {
  if (intervaloTimer) return;
  if (segundosRestantes <= 0) {
    segundosRestantes = duracaoTotal;
  }

  intervaloTimer = window.setInterval(function () {
    segundosRestantes -= 1;

    const textoResp = document.getElementById("texto-respiracao");
    if (textoResp && segundosRestantes > 0) {
      const ciclo = Math.floor((duracaoTotal - segundosRestantes) / 4) % 2;
      textoResp.textContent =
        ciclo === 0
          ? "Inspire devagar pelo nariz (4s)..."
          : "Expire suavemente relaxando os músculos (4s)...";
    }

    if (segundosRestantes <= 0) {
      segundosRestantes = 0;
      pausarTimer();
      tocarSinalSonoro();

      const atual = filaAtual[indiceFila];
      if (atual && !concluidos.includes(atual.id)) {
        concluidos.push(atual.id);
        salvarLista("alongamentosConcluidos", concluidos);
        atualizarProgresso();
        filtrarCatalogo();
      }
    }

    atualizarVisualTimer();
  }, 1000);

  atualizarVisualTimer();
}

function pausarTimer() {
  if (intervaloTimer) {
    window.clearInterval(intervaloTimer);
    intervaloTimer = null;
  }
  atualizarVisualTimer();
}

function alternarTimer() {
  if (intervaloTimer) {
    pausarTimer();
  } else {
    iniciarTimer();
  }
}

function reiniciarTimer() {
  pausarTimer();
  segundosRestantes = duracaoTotal;
  document.getElementById("texto-respiracao").textContent =
    "Dica: respire de forma lenta e contínua (4s inspirar · 4s expirar)";
  atualizarVisualTimer();
}

function proximoNaFila() {
  if (filaAtual.length <= 1) {
    const atualId = filaAtual[0] ? filaAtual[0].id : ALONGAMENTOS[0].id;
    const pos = ALONGAMENTOS.findIndex(function (a) { return a.id === atualId; });
    const prox = ALONGAMENTOS[(pos + 1) % ALONGAMENTOS.length];
    carregarUnicoNoTimer(prox.id, false);
    return;
  }
  indiceFila = (indiceFila + 1) % filaAtual.length;
  carregarExercicioDaFila(false);
}

function anteriorNaFila() {
  if (filaAtual.length <= 1) {
    const atualId = filaAtual[0] ? filaAtual[0].id : ALONGAMENTOS[0].id;
    const pos = ALONGAMENTOS.findIndex(function (a) { return a.id === atualId; });
    const ant = ALONGAMENTOS[(pos - 1 + ALONGAMENTOS.length) % ALONGAMENTOS.length];
    carregarUnicoNoTimer(ant.id, false);
    return;
  }
  indiceFila = (indiceFila - 1 + filaAtual.length) % filaAtual.length;
  carregarExercicioDaFila(false);
}

// ==========================================================
// Inicialização
// ==========================================================
document.addEventListener("DOMContentLoaded", function () {
  atualizarLinksDeConta();
  atualizarProgresso();
  inicializarTooltips();
  inicializarCarrossel();
  inicializarDropdownsFiltro();
  inicializarFormularioSerie();
  filtrarCatalogo();
  carregarExercicioDaFila(false);
});
