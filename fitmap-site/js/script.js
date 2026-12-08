
// Chave da API do Google Maps
const CHAVE_GOOGLE = "AIzaSyBnXPyk5UlxpLYsZTvMZ-UfhQHKR_YAxCY";

// Guarda a instância entregue pela biblioteca FitMapMaps
let mapa = null;

//Confirmação se a biblioteca foi carregada
function ligarBiblioteca() {
  if (typeof FitMapMaps === "undefined") {
    mostrarStatus("A biblioteca FitMapMaps não foi carregada. Confira a tag <script> no fim do index.html.", true);
    return;
  }

//Funções visuais que a biblioteca deve avisar quando houver resultados.
  FitMapMaps.iniciar({
    chave: CHAVE_GOOGLE,
    elemento: "map",                                      // ID da <div> onde o mapa aparece
    centro: { lat: -9.931042, lng: -67.818991 },          // Rio Branco - AC (próximo ao IFAC)
    zoom: 14,
    buscas: {
      academia: "academias",
      restaurante: "restaurantes fitness e saudáveis"
    },
    pedirNotaEHorario: true,                              // traz estrelas, avaliações e horário
    pedirFoto: false,                                     // fotos desligadas para economizar cota
    aoAtualizar: desenharLista,                           // desenha os cartões quando a lista muda
    aoSelecionar: destacarCartao,                         // destaca o cartão quando clicam num pino
    aoAviso: aviso,                                       // mostra avisos rápidos abaixo da busca
    aoStatus: mostrarStatus                               // mostra/esconde o "Carregando..." do mapa
  }).then(function (instancia) {
    mapa = instancia;
    document.getElementById("botao-area").hidden = false; // exibe o botão "Buscar nesta área"
  }).catch(function () {
    // O aviso de erro já é exibido automaticamente pelo "aoStatus" acima
  });
}


// Abre e fecha o painel lateral (lista e filtros)
function alternarPainel() {
  const conteudo = document.getElementById("conteudo");
  const botao = document.getElementById("botao-painel");
  const recolhido = conteudo.classList.toggle("recolhido");

  botao.setAttribute("aria-expanded", String(!recolhido));
  botao.setAttribute("aria-label", recolhido ? "Expandir painel lateral" : "Recolher painel lateral");
  botao.title = recolhido ? "Expandir painel" : "Recolher painel";
}

// Menu suspenso do ícone de filtro
function abrirFecharFiltro() {
  const painel = document.getElementById("painel-filtro");
  const botao = document.getElementById("botao-filtro");

  if (painel.hidden) {
    painel.hidden = false;
    botao.classList.add("aberto");
    botao.setAttribute("aria-expanded", "true");
    document.getElementById("busca").focus();
  } else {
    fecharFiltro();
  }
}

function fecharFiltro() {
  const botao = document.getElementById("botao-filtro");
  document.getElementById("painel-filtro").hidden = true;
  botao.classList.remove("aberto");
  botao.setAttribute("aria-expanded", "false");
}

// Fecha o menu suspenso ao clicar fora da barra de pesquisa ou ao apertar Esc
document.addEventListener("click", function (evento) {
  if (!evento.target.closest(".pesquisa")) {
    fecharFiltro();
  }
});

document.addEventListener("keydown", function (evento) {
  if (evento.key === "Escape") {
    fecharFiltro();
  }
});

//Filtros, Busca, Localizar e Favoritos

// [FILTROS] Troca o botão pintado de azul e pede à biblioteca para filtrar pelo tipo
function escolherFiltro(botao, tipo) {
  if (tipo === "fav" && !exigirLogin()) {
    return;
  }

  const todos = document.querySelectorAll("#filtros button");
  for (let i = 0; i < todos.length; i++) {
    todos[i].classList.remove("ativo");
  }
  botao.classList.add("ativo");

  if (mapa !== null) {
    mapa.filtrarPorTipo(tipo);
  }
}

// [BUSCA] Mostra a bolinha azul no ícone de filtro e pede à biblioteca para filtrar por texto
function buscar() {
  const texto = document.getElementById("busca").value.trim();
  const botaoFiltro = document.getElementById("botao-filtro");
  botaoFiltro.classList.toggle("com-filtro", texto !== "");

  if (mapa !== null) {
    mapa.filtrarPorTexto(texto);
  }
}

// [LOCALIZAR] Envia a cidade/endereço digitado para a biblioteca localizar no mapa
function irParaCidade() {
  const texto = document.getElementById("cidade").value.trim();
  if (texto === "" || mapa === null) {
    return;
  }
  fecharFiltro();
  mapa.irParaCidade(texto);
}

// [BUSCA-AREA] Pede à biblioteca para buscar locais na área visível do mapa
function buscarNestaArea() {
  if (mapa !== null) {
    mapa.buscarNestaArea();
  }
}

// [FAVORITOS] Alterna o coração do cartão e salva na biblioteca (exige login)
function favoritar(botao) {
  if (!exigirLogin() || mapa === null) {
    return;
  }
  const id = botao.closest(".item").dataset.id;
  const virouFavorito = mapa.alternarFavorito(id);

  botao.classList.toggle("ativo", virouFavorito);
  botao.innerHTML = virouFavorito ? '<i class="ri-heart-fill"></i>' : '<i class="ri-heart-line"></i>';
}

// [LOGIN] Verifica se o usuário está logado antes de permitir ações; se não estiver, envia ao login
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

function atualizarBotaoConta() {
  const usuario = obterUsuarioLogado();
  const texto = usuario ? "Sair" : "Entrar";
  document.querySelectorAll(".link-autenticacao, #link-conta").forEach(function (link) {
    link.textContent = texto;
  });
}

// Ações internas acionadas pelo Menu Sanduíche
function irParaBuscaDrawer() {
  if (window.MenuSandwich) {
    window.MenuSandwich.fechar(function () {
      const elCidade = document.getElementById("cidade");
      if (elCidade) elCidade.focus();
    });
  }
}

function filtrarPeloDrawer(tipo) {
  if (window.MenuSandwich) {
    window.MenuSandwich.fechar(function () {
      const mapIndice = { todos: 0, restaurante: 1, academia: 2, fav: 3 };
      const botoes = document.querySelectorAll("#filtros button");
      const alvo = botoes[mapIndice[tipo] ?? 0];
      if (alvo) escolherFiltro(alvo, tipo);
    });
  }
}

function buscarAreaPeloDrawer() {
  if (window.MenuSandwich) {
    window.MenuSandwich.fechar(function () {
      buscarNestaArea();
    });
  }
}

function gerenciarConta(evento) {
  if (obterUsuarioLogado() !== null) {
    evento.preventDefault();
    localStorage.removeItem("usuarioLogado");
    atualizarBotaoConta();
    aviso("Você saiu da conta.");
    setTimeout(function () { aviso(""); }, 3000);
  } else {
    localStorage.setItem("retornoLogin", window.location.href);
  }
}


//Desenha os cartões e os avisos visuais na página.

// Chamada pela biblioteca sempre que a lista de locais visíveis muda
function desenharLista(visiveis, textoContagem, mensagemVazia) {
  document.getElementById("contagem").textContent = textoContagem;

  const lista = document.getElementById("lista");
  lista.innerHTML = "";

  if (visiveis.length === 0) {
    lista.innerHTML = '<p class="vazio">' + mensagemVazia + "</p>";
    return;
  }

  for (let i = 0; i < visiveis.length; i++) {
    const l = visiveis[i];
    const cartao = document.createElement("div");
    cartao.className = "item" + (l.foto ? " com-foto" : "") + (l.selecionado ? " sel" : "");
    cartao.dataset.id = l.id;

    cartao.innerHTML = `
      <div class="info">
        <h3>${l.iconeHtml} ${FitMapMaps.escapar(l.nome)}</h3>
        ${l.notaHtml}
        <p>${FitMapMaps.escapar(l.resumo)}</p>
        ${l.statusHtml}
      </div>
      ${l.fotoHtml}
      <button class="fav ${l.favorito ? "ativo" : ""}" type="button" onclick="favoritar(this)" aria-label="Favoritar">${l.favorito ? '<i class="ri-heart-fill"></i>' : '<i class="ri-heart-line"></i>'}</button>`;

    cartao.querySelector(".info").onclick = function () {
      mapa.selecionar(l.id);
    };

    lista.appendChild(cartao);
  }
}

// Destaca com borda azul o cartão selecionado e rola a lista até ele
function destacarCartao(id) {
  const cartoes = document.querySelectorAll("#lista .item");
  for (let i = 0; i < cartoes.length; i++) {
    const escolhido = cartoes[i].dataset.id === id;
    cartoes[i].classList.toggle("sel", escolhido);
    if (escolhido) {
      cartoes[i].scrollIntoView({ block: "nearest", behavior: "smooth" });
    }
  }
}

// Mensagem rápida abaixo da barra de pesquisa
function aviso(texto) {
  document.getElementById("aviso").textContent = texto;
}

// Mensagem central por cima do mapa ("Carregando..." ou erro)
function mostrarStatus(texto, ehErro) {
  const caixa = document.getElementById("mapa-status");
  caixa.textContent = texto;
  caixa.classList.toggle("erro", ehErro === true);
  caixa.hidden = (texto === "");
}

// [PROPAGANDA] Segurança extra para ocultar o quadro do banner após o tempo limite
setTimeout(function () {
  const quadro = document.getElementById("iframe-propaganda");
  if (quadro) quadro.hidden = true;
}, 9500);

// Inicia o site ligando a biblioteca e atualizando o status da conta
atualizarBotaoConta();
ligarBiblioteca();
