/* EXPRESSÕES REGULARES */
const REGEX = {
  nome: /^[\p{L}\p{M}' \-]{3,60}$/u,
  cpf: /^\d{3}\.\d{3}\.\d{3}-\d{2}$/,
  email: /^[a-zA-Z0-9._%+\-]+@[a-zA-Z0-9.\-]+\.[a-zA-Z]{2,}$/,
  senhaForte: /^(?=.*\d)(?=.*[a-z])(?=.*[A-Z])(?=.*[\W_]).{8,}$/,
  regras: {
    tamanho: /.{8,}/,
    maiuscula: /[A-Z]/,
    minuscula: /[a-z]/,
    numero: /\d/,
    especial: /[\W_]/
  }
};

const campoNome = document.getElementById("nome");
const campoCpf = document.getElementById("cpf");
const campoEmail = document.getElementById("email");
const campoSenha = document.getElementById("senha");
const blocoForca = document.getElementById("bloco-forca");
const barraForca = document.getElementById("barra-forca");
const erroSenha = document.getElementById("erro-senha");
const msg = document.getElementById("mensagem-login");
let modoAtual = "entrar";

function trocarModo(modo) {
  modoAtual = modo;
  const ehCadastro = (modo === "cadastro");

  document.getElementById("aba-entrar").classList.toggle("ativo", !ehCadastro);
  document.getElementById("aba-cadastro").classList.toggle("ativo", ehCadastro);
  document.getElementById("grupo-nome").hidden = !ehCadastro;
  document.getElementById("grupo-cpf").hidden = !ehCadastro;
  blocoForca.hidden = !ehCadastro;

  campoNome.required = ehCadastro;
  campoCpf.required = ehCadastro;
  if (!ehCadastro) campoCpf.setCustomValidity("");
  // Senha forte só é exigida ao criar conta (contas antigas continuam entrando)
  if (ehCadastro) {
    campoSenha.setAttribute("pattern", "(?=.*\\d)(?=.*[a-z])(?=.*[A-Z])(?=.*[\\W_]).{8,}");
    campoSenha.minLength = 8;
    campoSenha.autocomplete = "new-password";
    campoSenha.placeholder = "Crie uma senha forte";
    erroSenha.textContent = "A senha não atende aos requisitos acima.";
  } else {
    campoSenha.removeAttribute("pattern");
    campoSenha.minLength = 4;
    campoSenha.autocomplete = "current-password";
    campoSenha.placeholder = "Sua senha";
    erroSenha.textContent = "Informe sua senha (mínimo 4 caracteres).";
  }

  document.getElementById("titulo-form").textContent = ehCadastro ? "Criar nova conta" : "Bem-vindo de volta";
  document.getElementById("subtitulo-form").textContent = ehCadastro
    ? "Preencha seus dados para liberar todas as ações nas páginas."
    : "Entre na sua conta para salvar favoritos, criar receitas e iniciar treinos.";
  document.getElementById("botao-enviar").textContent = ehCadastro ? "Cadastrar e entrar" : "Entrar na conta";
  msg.textContent = "";
  atualizarForca();
}

// Lista de requisitos e barra de força da senha em tempo real
function atualizarForca() {
  const valor = campoSenha.value;
  let pontos = 0;
  document.querySelectorAll("#regras-senha li").forEach(function (li) {
    const ok = REGEX.regras[li.dataset.regra].test(valor);
    li.classList.toggle("ok", ok);
    if (ok) pontos++;
  });
  const cores = ["#ff8a8a", "#ff8a8a", "#fbbf24", "#fbbf24", "#a3e635", "#34d399"];
  barraForca.style.width = (pontos * 20) + "%";
  barraForca.style.backgroundColor = cores[pontos];
}
campoSenha.addEventListener("input", atualizarForca);

// Mostrar / ocultar senha
document.getElementById("botao-mostrar").addEventListener("click", function () {
  const visivel = campoSenha.type === "text";
  campoSenha.type = visivel ? "password" : "text";
  this.textContent = visivel ? "Mostrar" : "Ocultar";
  this.setAttribute("aria-pressed", String(!visivel));
});

// Valida formato (regex) e dígitos verificadores reais do CPF
function cpfValido(cpfFormatado) {
  if (!REGEX.cpf.test(cpfFormatado)) return false;
  const digitos = cpfFormatado.replace(/\D/g, "");
  if (/^(\d)\1{10}$/.test(digitos)) return false;

  let soma = 0;
  for (let i = 0; i < 9; i++) {
    soma += parseInt(digitos.charAt(i), 10) * (10 - i);
  }
  let resto = (soma * 10) % 11;
  if (resto === 10) resto = 0;
  if (resto !== parseInt(digitos.charAt(9), 10)) return false;

  soma = 0;
  for (let i = 0; i < 10; i++) {
    soma += parseInt(digitos.charAt(i), 10) * (11 - i);
  }
  resto = (soma * 10) % 11;
  if (resto === 10) resto = 0;
  return resto === parseInt(digitos.charAt(10), 10);
}

// Máscara automática 000.000.000-00 em tempo real para o CPF
campoCpf.addEventListener("input", function (e) {
  const digitos = e.target.value.replace(/\D/g, "").slice(0, 11);
  let mascara = digitos;
  if (digitos.length > 9) {
    mascara = digitos.slice(0, 3) + "." + digitos.slice(3, 6) + "." + digitos.slice(6, 9) + "-" + digitos.slice(9, 11);
  } else if (digitos.length > 6) {
    mascara = digitos.slice(0, 3) + "." + digitos.slice(3, 6) + "." + digitos.slice(6);
  } else if (digitos.length > 3) {
    mascara = digitos.slice(0, 3) + "." + digitos.slice(3);
  }
  e.target.value = mascara;

  if (modoAtual === "cadastro" && mascara.length > 0) {
    campoCpf.setCustomValidity(cpfValido(mascara) ? "" : "CPF inválido.");
  } else {
    campoCpf.setCustomValidity("");
  }
});

// Mantém aria-invalid sincronizado com :user-invalid
function sincronizarAria(el) {
  if (el.matches && el.matches("input")) {
    el.setAttribute("aria-invalid", el.matches(":user-invalid") ? "true" : "false");
  }
}
document.addEventListener("blur", function (e) { sincronizarAria(e.target); }, true);
document.addEventListener("input", function (e) {
  if (e.target.hasAttribute && e.target.hasAttribute("aria-invalid")) sincronizarAria(e.target);
});

function validarComRegex() {
  const nome = campoNome.value.trim();
  const cpf = campoCpf.value.trim();
  const email = campoEmail.value.trim();
  const senha = campoSenha.value;

  if (modoAtual === "cadastro" && !REGEX.nome.test(nome)) return "Nome inválido: use apenas letras (3 a 60).";
  if (modoAtual === "cadastro" && !REGEX.cpf.test(cpf)) {
    campoCpf.setCustomValidity("Formato inválido.");
    return "CPF inválido: use o formato 000.000.000-00.";
  }
  if (modoAtual === "cadastro" && !cpfValido(cpf)) {
    campoCpf.setCustomValidity("CPF inválido.");
    return "CPF inválido: confira os dígitos informados.";
  }
  if (!REGEX.email.test(email)) return "E-mail inválido. Ex.: voce@exemplo.com";
  if (modoAtual === "cadastro" && !REGEX.senhaForte.test(senha))
    return "Senha fraca: use 8+ caracteres com maiúscula, minúscula, número e símbolo.";
  if (modoAtual === "entrar" && senha.length < 4) return "Informe sua senha (mínimo 4 caracteres).";
  return "";
}

function enviarFormulario(evento) {
  evento.preventDefault();
  const form = document.getElementById("formulario-login");

  const erro = validarComRegex();
  if (erro || !form.checkValidity()) {
    msg.textContent = erro || "Revise os campos destacados.";
    form.reportValidity();
    form.querySelectorAll("input").forEach(sincronizarAria);
    return;
  }

  const email = campoEmail.value.trim().toLowerCase();
  const senha = campoSenha.value;
  const nomeDigitado = campoNome.value.trim();
  const cpfDigitado = campoCpf.value.trim();

  let contas = [];
  try {
    contas = JSON.parse(localStorage.getItem("contasCadastradas")) || [];
  } catch (e) {
    contas = [];
  }

  if (modoAtual === "cadastro") {
    const existente = contas.find(function (c) { return c.email === email; });
    if (existente) {
      msg.textContent = "Este e-mail já está cadastrado. Use a aba Entrar.";
      return;
    }
    const novaConta = { nome: nomeDigitado, cpf: cpfDigitado, email: email, senha: senha };
    contas.push(novaConta);
    localStorage.setItem("contasCadastradas", JSON.stringify(contas));
    concluirLogin(novaConta);
  } else {
    const conta = contas.find(function (c) { return c.email === email && c.senha === senha; });
    if (conta) {
      concluirLogin(conta);
    } else if (!contas.some(function (c) { return c.email === email; })) {
      // Facilita os testes: se ainda não cadastrou, cria acesso rápido com o nome antes do @
      const nomePadrao = email.split("@")[0];
      const acessoRapido = { nome: nomePadrao, email: email, senha: senha };
      contas.push(acessoRapido);
      localStorage.setItem("contasCadastradas", JSON.stringify(contas));
      concluirLogin(acessoRapido);
    } else {
      msg.textContent = "Senha incorreta. Tente novamente.";
    }
  }
}

function concluirLogin(usuario) {
  localStorage.setItem("usuarioLogado", JSON.stringify({
    nome: usuario.nome,
    email: usuario.email
  }));

  const destino = localStorage.getItem("retornoLogin") || "fitmap-site/index.html";
  localStorage.removeItem("retornoLogin");
  window.location.href = destino;
}

/* FUNDO: PONTILHADO ORDENADO (BAYER 8x8) */
(function () {
  const canvas = document.getElementById("fundo-pontilhado");
  const ctx = canvas.getContext("2d");
  const ESCALA = 5; // cada "pixel" do pontilhado ocupa 5x5 px na tela
  const BAYER = [
    [0, 32, 8, 40, 2, 34, 10, 42], [48, 16, 56, 24, 50, 18, 58, 26],
    [12, 44, 4, 36, 14, 46, 6, 38], [60, 28, 52, 20, 62, 30, 54, 22],
    [3, 35, 11, 43, 1, 33, 9, 41], [51, 19, 59, 27, 49, 17, 57, 25],
    [15, 47, 7, 39, 13, 45, 5, 37], [63, 31, 55, 23, 61, 29, 53, 21]
  ].map(function (linha) { return linha.map(function (v) { return (v + 0.5) / 64; }); });

  const FUNDO = [11, 18, 32];       // #0B1220 (Noite)
  const COR = [0, 118, 255];        // #0076FF (Azul principal dos sites)
  const COR2 = [30, 64, 115];       // Azul ardósia / tom intermediário oficial
  let w, h, imagem;

  function redimensionar() {
    w = Math.ceil(window.innerWidth / ESCALA);
    h = Math.ceil(window.innerHeight / ESCALA);
    canvas.width = w;
    canvas.height = h;
    imagem = ctx.createImageData(w, h);
  }

  function desenhar(t) {
    const d = imagem.data;
    const cx1 = w * (0.82 + 0.06 * Math.sin(t * 0.0004));
    const cy1 = h * (0.3 + 0.1 * Math.cos(t * 0.0003));
    const cx2 = w * (0.12 + 0.05 * Math.cos(t * 0.00035));
    const cy2 = h * (0.85 + 0.06 * Math.sin(t * 0.0005));
    const r1 = Math.min(w, h) * 0.55;
    const r2 = Math.min(w, h) * 0.4;

    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        const d1 = Math.hypot(x - cx1, y - cy1) / r1;
        const d2 = Math.hypot(x - cx2, y - cy2) / r2;
        const v1 = Math.max(0, 1 - d1) * 0.85;
        const v2 = Math.max(0, 1 - d2) * 0.6;
        const limiar = BAYER[y & 7][x & 7];
        const i = (y * w + x) * 4;
        let c = FUNDO;
        if (v1 > limiar) c = COR;
        else if (v2 > limiar) c = COR2;
        d[i] = c[0]; d[i + 1] = c[1]; d[i + 2] = c[2]; d[i + 3] = 255;
      }
    }
    ctx.putImageData(imagem, 0, 0);
  }

  redimensionar();
  window.addEventListener("resize", function () { redimensionar(); desenhar(performance.now()); });

  const semMovimento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (semMovimento) {
    desenhar(0);
    return;
  }
  let ultimo = 0;
  function loop(t) {
    if (t - ultimo > 66) { // ~15 fps: suficiente para o efeito e leve para a CPU
      desenhar(t);
      ultimo = t;
    }
    requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop);
})();
