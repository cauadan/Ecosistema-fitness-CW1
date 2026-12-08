// Também teve uma utilização de I.A para auxiliar no funcionamento do código.
// Controle de autenticação compartilhado (login obrigatório para realizar ações)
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

function atualizarLinksDeConta() {
  const usuario = obterUsuarioLogado();
  document.querySelectorAll(".link-autenticacao").forEach((link) => {
    link.textContent = usuario ? "Sair" : "Entrar";
    link.onclick = (evento) => {
      if (obterUsuarioLogado() !== null) {
        evento.preventDefault();
        localStorage.removeItem("usuarioLogado");
        atualizarLinksDeConta();
      } else {
        localStorage.setItem("retornoLogin", window.location.href);
      }
    };
  });
}
atualizarLinksDeConta();

// Lista de exercícios de calistenia
const EXERCICIOS = [
  {
    id: "flexao",
    nome: "Flexão Clássica e Diamante",
    grupo: "empurrar",
    grupoLabel: "Empurrar",
    nivel: "Iniciante",
    equipamento: "Solo",
    dica: "Mantenha cotovelos a 45 graus do tronco e abdômen firme",
    resumo: "Base para peitoral, tríceps e ombro anterior usando apenas o peso do corpo.",
    series: "4 x 10 a 15 reps",
    regressao: "Flexão inclinada no banco",
    progressao: "Flexão diamante ou arqueiro",
    passos: [
      "Posicione as mãos um pouco além da largura dos ombros com os dedos firmes no chão.",
      "Contraia o abdômen para manter o corpo alinhado da cabeça aos calcanhares.",
      "Desça controlando o movimento até o peito quase tocar o solo.",
      "Empurre o chão mantendo os ombros longe das orelhas."
    ]
  },
  {
    id: "barra-fixa",
    nome: "Barra Fixa Pronada",
    grupo: "puxar",
    grupoLabel: "Puxar",
    nivel: "Intermediário",
    equipamento: "Barra fixa",
    dica: "Inicie puxando as escápulas para baixo antes de dobrar os cotovelos",
    resumo: "Exercício principal para costas, bíceps e força de pegada na calistenia.",
    series: "4 x 5 a 10 reps",
    regressao: "Barra australiana ou descida lenta",
    progressao: "Barra fixa aberta ou com carga",
    passos: [
      "Segure a barra com as palmas voltadas para frente um pouco além dos ombros.",
      "Mantenha o tronco firme para evitar balançar as pernas.",
      "Puxe o peito na direção da barra levando os cotovelos para baixo.",
      "Desça até estender totalmente os braços antes da próxima repetição."
    ]
  },
  {
    id: "dips",
    nome: "Mergulho nas Paralelas (Dips)",
    grupo: "empurrar",
    grupoLabel: "Empurrar",
    nivel: "Intermediário",
    equipamento: "Paralelas",
    dica: "Incline levemente o tronco à frente para trabalhar mais o peitoral",
    resumo: "Movimento composto para ganho de força em tríceps, peitoral inferior e ombros.",
    series: "3 x 8 a 12 reps",
    regressao: "Mergulho no banco",
    progressao: "Mergulho nas argolas",
    passos: [
      "Apoie as mãos nas barras paralelas com os braços estendidos.",
      "Flexione os cotovelos descendo até formar cerca de 90 graus.",
      "Mantenha os antebraços alinhados durante a descida.",
      "Empurre de volta até estender os braços no topo."
    ]
  },
  {
    id: "pistol",
    nome: "Agachamento Pistol",
    grupo: "pernas",
    grupoLabel: "Pernas",
    nivel: "Avançado",
    equipamento: "Solo",
    dica: "Apoie o calcanhar inteiro no chão durante toda a execução",
    resumo: "Agachamento unilateral que trabalha força de quadríceps, equilíbrio e mobilidade.",
    series: "3 x 5 a 8 reps",
    regressao: "Agachamento búlgaro ou sentado no banco",
    progressao: "Pistol com pausa de 2 segundos embaixo",
    passos: [
      "Fique apoiado em uma perna só e estenda a outra à frente.",
      "Estenda os braços à frente para ajudar no equilíbrio.",
      "Desça devagar mantendo o joelho alinhado com a ponta do pé.",
      "Suba empurrando o chão com o pé de apoio."
    ]
  },
  {
    id: "hollow",
    nome: "Prancha Canoa (Hollow Hold)",
    grupo: "core",
    grupoLabel: "Core",
    nivel: "Iniciante",
    equipamento: "Solo",
    dica: "Não deixe a lombar desencostar do chão",
    resumo: "Isometria fundamental na calistenia para fortalecer o abdômen e estabilizar a coluna.",
    series: "4 x 30 seg",
    regressao: "Joelhos flexionados",
    progressao: "Balanço em canoa (Hollow Rocks)",
    passos: [
      "Deite de costas e pressione a região lombar contra o chão.",
      "Tire os ombros do solo e estenda os braços atrás da cabeça.",
      "Eleve as pernas estendidas a poucos centímetros do chão.",
      "Segure a posição mantendo a respiração controlada."
    ]
  },
  {
    id: "muscle-up",
    nome: "Muscle-Up na Barra",
    grupo: "puxar",
    grupoLabel: "Puxar",
    nivel: "Avançado",
    equipamento: "Barra alta",
    dica: "Puxe a barra na direção da linha da cintura fazendo um arco",
    resumo: "Combina uma puxada explosiva com transição de punho e finalização acima da barra.",
    series: "4 x 2 a 5 reps",
    regressao: "Barra explosiva até o peito",
    progressao: "Muscle-up estrito sem impulso",
    passos: [
      "Segure a barra com pegada firme e inicie com um leve balanço à frente.",
      "Faça a puxada explosiva levando o peito e a cintura na direção da barra.",
      "Gire os punhos por cima da barra na transição.",
      "Empurre até estender os cotovelos acima da barra."
    ]
  }
];

let filtroGrupo = "todos";
let filtroNivel = "todos";
let exercicioAtualId = null;

// Inicializa os tooltips do Bootstrap
function ativarTooltips() {
  if (typeof bootstrap === "undefined") return;
  document.querySelectorAll('[data-bs-toggle="tooltip"]').forEach((el) => {
    const instancia = bootstrap.Tooltip.getInstance(el);
    if (instancia) instancia.dispose();
    new bootstrap.Tooltip(el);
  });
}

function obterConcluidos() {
  try {
    const salvos = JSON.parse(localStorage.getItem("calisteniaConcluidos"));
    return Array.isArray(salvos) ? salvos : [];
  } catch (e) {
    return [];
  }
}

function salvarConcluidos(lista) {
  localStorage.setItem("calisteniaConcluidos", JSON.stringify(lista));
}

function marcarExercicio(id) {
  if (!exigirLogin()) return;
  const lista = obterConcluidos();
  const pos = lista.indexOf(id);
  if (pos === -1) {
    lista.push(id);
  } else {
    lista.splice(pos, 1);
  }
  salvarConcluidos(lista);
  atualizarBarraSemana();
  desenharCartoes();
}

function atualizarBarraSemana() {
  const concluidos = obterConcluidos();
  const total = EXERCICIOS.length;
  const feitos = concluidos.length;
  const porcentagem = Math.round((feitos / total) * 100);

  const texto = document.getElementById("calistenia-checklist-texto");
  const barra = document.getElementById("barra-checklist-calistenia");

  if (texto) texto.textContent = feitos + " / " + total + " concluídos";
  if (barra) {
    barra.style.width = porcentagem + "%";
    barra.textContent = porcentagem + "% concluído";
    barra.parentElement.setAttribute("aria-valuenow", String(porcentagem));
  }
}

function corNivel(nivel) {
  if (nivel === "Iniciante") return "text-bg-success";
  if (nivel === "Intermediário") return "text-bg-primary";
  return "text-bg-warning text-dark";
}

// Monta os cartões de exercícios na grade do Bootstrap
function desenharCartoes() {
  const grade = document.getElementById("grid-calistenia");
  if (!grade) return;

  const concluidos = obterConcluidos();
  const filtrados = EXERCICIOS.filter((ex) => {
    const bateGrupo = filtroGrupo === "todos" || ex.grupo === filtroGrupo;
    const bateNivel = filtroNivel === "todos" || ex.nivel === filtroNivel;
    return bateGrupo && bateNivel;
  });

  if (filtrados.length === 0) {
    grade.innerHTML =
      '<div class="col-12"><div class="alert alert-info mb-0">Nenhum exercício encontrado para esse filtro.</div></div>';
    return;
  }

  grade.innerHTML = filtrados
    .map((ex) => {
      const feito = concluidos.includes(ex.id);
      return `
        <div class="col-12 col-md-6 col-lg-4">
          <article class="card cartao-rotina h-100">
            <div class="card-body d-flex flex-column">
              <div class="d-flex justify-content-between align-items-start gap-2 mb-2">
                <span class="badge ${corNivel(ex.nivel)}" data-bs-toggle="tooltip" title="Nível recomendado">${ex.nivel}</span>
                <span class="etiqueta texto-mono" data-bs-toggle="tooltip" title="Equipamento utilizado">${ex.equipamento}</span>
              </div>
              <h3 class="h5 card-title mb-1">${ex.nome}</h3>
              <p class="small text-primary mb-2 fw-semibold">${ex.grupoLabel} • <span class="texto-mono">${ex.series}</span></p>
              <p class="card-text small flex-grow-1">${ex.resumo}</p>
              <div class="d-flex flex-wrap gap-2 mt-3">
                <button type="button" class="btn btn-sm botao-primario flex-grow-1 btn-ver-execucao" data-id="${ex.id}">
                  Ver Execução
                </button>
                <button type="button" class="btn btn-sm ${feito ? "btn-success" : "btn-outline-light"} btn-marcar" data-id="${ex.id}" data-bs-toggle="tooltip" title="${ex.dica}">
                  ${feito ? "Concluído" : "Marcar"}
                </button>
              </div>
            </div>
          </article>
        </div>
      `;
    })
    .join("");

  grade.querySelectorAll(".btn-ver-execucao").forEach((botao) => {
    botao.addEventListener("click", () => abrirModalExecucao(botao.dataset.id));
  });

  grade.querySelectorAll(".btn-marcar").forEach((botao) => {
    botao.addEventListener("click", () => marcarExercicio(botao.dataset.id));
  });

  ativarTooltips();
}

function abrirModalExecucao(id) {
  const ex = EXERCICIOS.find((item) => item.id === id);
  if (!ex) return;
  exercicioAtualId = ex.id;

  document.getElementById("modalExecucaoBadge").textContent = ex.grupoLabel + " • " + ex.nivel;
  document.getElementById("modalExecucaoTitulo").textContent = ex.nome;
  document.getElementById("modalExecucaoResumo").textContent = ex.resumo;
  document.getElementById("modalExecucaoSeries").textContent = ex.series;
  document.getElementById("modalExecucaoRegressao").textContent = ex.regressao;
  document.getElementById("modalExecucaoProgressao").textContent = ex.progressao;

  const listaPassos = document.getElementById("modalExecucaoPassos");
  listaPassos.innerHTML = ex.passos.map((p) => `<li class="mb-1">${p}</li>`).join("");

  const feito = obterConcluidos().includes(ex.id);
  const btnConcluir = document.getElementById("modalExecucaoConcluir");
  btnConcluir.textContent = feito ? "Desmarcar da Semana" : "Marcar como Concluído";
  btnConcluir.className = feito ? "btn btn-outline-success" : "btn btn-success";

  bootstrap.Modal.getOrCreateInstance(document.getElementById("modalExecucao")).show();
}

// Circuito personalizado salvo pelo formulário do modal
function desenharCircuitoSalvo() {
  const secao = document.getElementById("secao-circuito-salvo");
  const titulo = document.getElementById("circuito-titulo");
  const detalhes = document.getElementById("circuito-detalhes");
  if (!secao || !titulo || !detalhes) return;

  let circuito = null;
  try {
    circuito = JSON.parse(localStorage.getItem("circuitoCalistenia"));
  } catch (e) {
    circuito = null;
  }

  if (!circuito) {
    secao.classList.add("d-none");
    return;
  }

  secao.classList.remove("d-none");
  titulo.textContent = `${circuito.nome} (${circuito.nivel} • ${circuito.descanso}s de descanso)`;
  detalhes.innerHTML = circuito.itens
    .map(
      (item) => `
      <div class="col-12 col-md-4">
        <div class="p-3 rounded border border-secondary-subtle bg-dark-subtle h-100">
          <small class="text-primary d-block">${item.grupoLabel}</small>
          <strong>${item.nome}</strong>
          <div class="small texto-mono texto-secundario mt-1">${item.series}</div>
        </div>
      </div>
    `
    )
    .join("");
}

// Controles do carrossel
const elCarrossel = document.getElementById("carouselCalistenia");
if (elCarrossel && typeof bootstrap !== "undefined") {
  const carrossel = bootstrap.Carousel.getOrCreateInstance(elCarrossel, { interval: 4500 });
  let pausado = false;
  const btnToggle = document.getElementById("btnCarouselToggle");

  document.getElementById("btnCarouselPrev").addEventListener("click", () => carrossel.prev());
  document.getElementById("btnCarouselNext").addEventListener("click", () => carrossel.next());
  btnToggle.addEventListener("click", () => {
    pausado = !pausado;
    if (pausado) {
      carrossel.pause();
      btnToggle.textContent = "Retomar";
    } else {
      carrossel.cycle();
      btnToggle.textContent = "Pausar";
    }
  });
}

// Filtros por grupo muscular (Button Group) e nível (Dropdown)
document.querySelectorAll(".filtro-grupo").forEach((botao) => {
  botao.addEventListener("click", () => {
    filtroGrupo = botao.dataset.grupo;
    document.querySelectorAll(".filtro-grupo").forEach((b) => {
      const ativo = b === botao;
      b.classList.toggle("active", ativo);
      b.classList.toggle("btn-primary", ativo);
      b.classList.toggle("btn-outline-light", !ativo);
    });
    desenharCartoes();
  });
});

document.querySelectorAll(".filtro-nivel").forEach((item) => {
  item.addEventListener("click", () => {
    filtroNivel = item.dataset.nivel;
    document.querySelectorAll(".filtro-nivel").forEach((el) => {
      el.classList.toggle("active", el === item);
    });
    document.getElementById("dropdownNivelBtn").textContent =
      "Nível: " + (filtroNivel === "todos" ? "Todos" : filtroNivel);
    desenharCartoes();
  });
});

document.getElementById("modalExecucaoConcluir").addEventListener("click", () => {
  if (!exercicioAtualId) return;
  marcarExercicio(exercicioAtualId);
  bootstrap.Modal.getOrCreateInstance(document.getElementById("modalExecucao")).hide();
});

document.getElementById("formCircuito").addEventListener("submit", (event) => {
  event.preventDefault();
  if (!exigirLogin()) return;

  const nome = document.getElementById("circuito-nome").value.trim();
  const nivel = document.getElementById("circuito-nivel").value;
  const descanso = document.getElementById("circuito-descanso").value;
  const foco = document.getElementById("circuito-foco").value;

  let escolhidos = [EXERCICIOS[0], EXERCICIOS[1], EXERCICIOS[3]];
  if (foco === "Upper Body") {
    escolhidos = [EXERCICIOS[0], EXERCICIOS[1], EXERCICIOS[2]];
  } else if (foco === "Core e Explosão") {
    escolhidos = [EXERCICIOS[4], EXERCICIOS[1], EXERCICIOS[5]];
  }

  const novoCircuito = {
    nome: nome,
    nivel: nivel,
    descanso: descanso,
    itens: escolhidos.map((ex) => ({
      nome: ex.nome,
      grupoLabel: ex.grupoLabel,
      series: ex.series
    }))
  };

  localStorage.setItem("circuitoCalistenia", JSON.stringify(novoCircuito));
  desenharCircuitoSalvo();
  bootstrap.Modal.getOrCreateInstance(document.getElementById("modalCircuito")).hide();
  event.target.reset();
});

document.getElementById("btn-limpar-circuito").addEventListener("click", () => {
  localStorage.removeItem("circuitoCalistenia");
  desenharCircuitoSalvo();
});

atualizarBarraSemana();
desenharCartoes();
desenharCircuitoSalvo();
ativarTooltips();

// Segurança extra para ocultar o quadro do iframe após o término do tempo do banner
setTimeout(function () {
  const f = document.getElementById("iframe-propaganda");
  if (f) f.hidden = true;
}, 9500);
