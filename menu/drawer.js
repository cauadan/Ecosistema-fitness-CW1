/* (Utilização de I.A para implementação) */
(function () {
  function initMenuSandwich() {
    const drawer = document.getElementById("gaveta");
    const openBtn = document.getElementById("gaveta-abrir");
    if (!drawer || !openBtn) return;

    // Garante que o elemento não tenha o popover nativo travando cliques
    if (drawer.hasAttribute("popover")) {
      drawer.removeAttribute("popover");
    }

    const sheet = drawer.querySelector(".gaveta-folha, .gaveta-painel");
    if (!sheet) return;

    // Garante a existência do fundo clicável caso não esteja no HTML
    let backdrop = drawer.querySelector(".gaveta-fundo, .gaveta-fundo");
    if (!backdrop) {
      backdrop = document.createElement("div");
      backdrop.className = "gaveta-fundo";
      backdrop.id = "gaveta-fundo";
      drawer.insertBefore(backdrop, drawer.firstChild);
    }

    function openDrawer() {
      drawer.classList.add("aberta");
      drawer.setAttribute("aria-hidden", "false");
      openBtn.setAttribute("aria-expanded", "true");
      document.body.style.overflow = "hidden";
      sheet.focus();
    }

    function closeDrawer(callback) {
      drawer.classList.remove("aberta");
      drawer.setAttribute("aria-hidden", "true");
      openBtn.setAttribute("aria-expanded", "false");
      document.body.style.overflow = "";

      if (typeof callback === "function") {
        setTimeout(callback, 220);
      }
    }

    // Abre/fecha ao clicar no botão hambúrguer
    openBtn.addEventListener("click", function (e) {
      e.preventDefault();
      e.stopPropagation();
      if (drawer.classList.contains("aberta")) {
        closeDrawer();
      } else {
        openDrawer();
      }
    });

    // Clique no botão "X"
    const closeBtns = drawer.querySelectorAll("#gaveta-botao-x, .gaveta-fechar, .gaveta-botao-fechar");
    closeBtns.forEach(function (btn) {
      btn.addEventListener("click", function (e) {
        e.preventDefault();
        e.stopPropagation();
        closeDrawer();
      });
    });

    // Clique no fundo escuro (fora da folha)
    backdrop.addEventListener("click", function (e) {
      e.preventDefault();
      e.stopPropagation();
      closeDrawer();
    });

    // Clique fora da folha como camada adicional de segurança
    drawer.addEventListener("click", function (e) {
      if (!sheet.contains(e.target)) {
        closeDrawer();
      }
    });

    // Tecla ESC para sair
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && drawer.classList.contains("aberta")) {
        closeDrawer();
      }
    });

    // Navegação ao clicar em links/botões da gaveta
    sheet.addEventListener("click", function (event) {
      const closeBtnMatch = event.target.closest("#gaveta-botao-x, .gaveta-fechar, .gaveta-botao-fechar");
      if (closeBtnMatch) return; // tratado acima

      const target = event.target.closest("a, button");
      if (!target) return;

      const href = target.getAttribute("href");
      if (href && href.startsWith("#") && href.length > 1) {
        event.preventDefault();
        closeDrawer(function () {
          const dest = document.querySelector(href);
          if (dest) {
            dest.scrollIntoView({ behavior: "smooth" });
          }
          history.pushState(null, "", href);
        });
      } else if (target.tagName === "BUTTON") {
        closeDrawer();
      } else if (href && !href.startsWith("#")) {
        closeDrawer();
      }
    });

    window.MenuSandwich = {
      abrir: openDrawer,
      fechar: closeDrawer,
      toggle: function () {
        if (drawer.classList.contains("aberta")) closeDrawer();
        else openDrawer();
      }
    };
  }

  window.addEventListener("message", function (event) {
    if (event.data === "fecharBanner") {
      const iframe = document.getElementById("iframe-propaganda");
      if (iframe) iframe.hidden = true;
    }
  });

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initMenuSandwich);
  } else {
    initMenuSandwich();
  }
})();
