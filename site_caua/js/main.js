//Também teve uma utilização de I.A para auxiliar no funcionamento do código.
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

// Criar rotina (exige login)
const formRotina = document.getElementById("formulario-rotina");
const gradeRotinas = document.querySelector(".grade-rotinas");
const feedbackRotina = document.getElementById("feedback-rotina");

formRotina.addEventListener("submit", function (event) {
  event.preventDefault();
  if (!exigirLogin()) {
    return;
  }
  const seletorFoco = document.getElementById("foco-muscular");
  const radioDia = document.querySelector('input[name="dia_semana"]:checked');

  const cartao = document.createElement("article");
  cartao.classList.add("cartao-rotina");

  const titulo = document.createElement("h4");
  titulo.textContent = document.getElementById("nome-treino").value;
  const foco = document.createElement("p");
  foco.textContent = seletorFoco.options[seletorFoco.selectedIndex].text;
  const dia = document.createElement("span");
  dia.classList.add("etiqueta");
  dia.textContent = radioDia
    ? radioDia.nextElementSibling.textContent
    : "Personalizado";

  cartao.append(titulo, foco, dia);
  gradeRotinas.appendChild(cartao);
  formRotina.reset();

  if (feedbackRotina) {
    feedbackRotina.textContent = "Rotina criada com sucesso!";
    feedbackRotina.hidden = false;
    setTimeout(() => {
      feedbackRotina.hidden = true;
    }, 3500);
  }
});

document.getElementById("botao-cancelar").addEventListener("click", () => {
  formRotina.reset();
  if (feedbackRotina) feedbackRotina.hidden = true;
});

// Botão "Iniciar Treino" (exige login)
const btnIniciar = document.getElementById("botao-iniciar");
function alternarTreino() {
  if (!exigirLogin()) {
    return;
  }
  const ativo = btnIniciar.classList.toggle("botao-div-ativo");
  btnIniciar.textContent = ativo ? "Treino em andamento" : "Iniciar Treino";
  if (ativo) {
    document
      .getElementById("exercicios")
      .scrollIntoView({ behavior: "smooth" });
  }
}

btnIniciar.addEventListener("click", alternarTreino);
btnIniciar.addEventListener("keydown", function (e) {
  if (e.key === "Enter" || e.key === " ") {
    e.preventDefault();
    alternarTreino();
  }
});

// Segurança extra para ocultar o quadro do iframe após o término do tempo do banner
setTimeout(function () {
  const f = document.getElementById("iframe-propaganda");
  if (f) f.hidden = true;
}, 9500);
