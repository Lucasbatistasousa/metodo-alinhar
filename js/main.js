/*
 * Comportamentos gerais do site:
 *  - menu do celular
 *  - links de contato (lidos de js/config.js)
 *  - ano atual no rodapé
 */
(function () {
  "use strict";

  document.documentElement.classList.remove("sem-js");

  var config = window.ALINHAR_CONFIG || {};
  var contatos = config.contatos || {};

  /* ---------- Menu do celular ---------- */
  var botao = document.querySelector(".menu-botao");
  var menu = document.getElementById("menu-principal");

  function fecharMenu() {
    if (!botao || !menu) return;
    botao.setAttribute("aria-expanded", "false");
    menu.classList.remove("esta-aberto");
  }

  if (botao && menu) {
    botao.addEventListener("click", function () {
      var aberto = botao.getAttribute("aria-expanded") === "true";
      botao.setAttribute("aria-expanded", String(!aberto));
      menu.classList.toggle("esta-aberto", !aberto);
    });
    menu.addEventListener("click", function (evento) {
      if (evento.target.closest("a")) fecharMenu();
    });
    document.addEventListener("keydown", function (evento) {
      if (evento.key === "Escape" && botao.getAttribute("aria-expanded") === "true") {
        fecharMenu();
        botao.focus();
      }
    });
  }

  /* ---------- Contatos ---------- */
  function soDigitos(texto) {
    return String(texto || "").replace(/\D/g, "");
  }

  function formatarTelefone(numero) {
    // 55 + DDD (2) + 9 dígitos -> +55 (11) 99999-8888
    var m = numero.match(/^(\d{2})(\d{2})(\d{4,5})(\d{4})$/);
    return m ? "+" + m[1] + " (" + m[2] + ") " + m[3] + "-" + m[4] : "+" + numero;
  }

  var whatsapp = soDigitos(contatos.whatsapp);
  var instagram = String(contatos.instagram || "").replace(/^@/, "").trim();
  var email = String(contatos.email || "").trim();

  var destinos = {
    whatsapp: function (elemento) {
      var mensagem = elemento.getAttribute("data-mensagem") || contatos.whatsappMensagem || "";
      return "https://wa.me/" + whatsapp + (mensagem ? "?text=" + encodeURIComponent(mensagem) : "");
    },
    instagram: function () { return "https://www.instagram.com/" + encodeURIComponent(instagram) + "/"; },
    email: function () { return "mailto:" + email; }
  };

  var textos = {
    whatsapp: whatsapp ? formatarTelefone(whatsapp) : "",
    instagram: instagram ? "@" + instagram : "",
    email: email
  };

  document.querySelectorAll("[data-contato]").forEach(function (elemento) {
    var tipo = elemento.getAttribute("data-contato");
    if (destinos[tipo] && textos[tipo]) {
      elemento.setAttribute("href", destinos[tipo](elemento));
    }
  });

  document.querySelectorAll("[data-contato-texto]").forEach(function (elemento) {
    var tipo = elemento.getAttribute("data-contato-texto");
    if (textos[tipo]) elemento.textContent = textos[tipo];
  });

  /* ---------- Ano no rodapé ---------- */
  document.querySelectorAll("[data-ano]").forEach(function (elemento) {
    elemento.textContent = String(new Date().getFullYear());
  });
})();
