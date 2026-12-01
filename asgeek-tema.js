/* ==========================================================================
   ASGEEK — script do tema (Montink tema3)
   Colar em: Editor de Temas > Configs > Scripts & CSS Personalizados > Script Head
   O que faz: cria a faixa "Escolha seu personagem" na página inicial,
   logo antes do primeiro catálogo. Resiste a re-renderizações do React.
   ========================================================================== */
(function () {
  "use strict";

  // ---- CONFIGURAÇÃO ------------------------------------------------------
  // img:  URL pública da imagem (veja o guia: subir no GitHub Pages ou num
  //       bloco "Imagem livre" da própria Montink e copiar o endereço).
  // href: link da coleção/categoria do personagem na loja.
  var BASE_IMG = "https://thiagpixel.github.io/asgeek-tema/assets/";
  var SQUAD = [
    { nome: "Magni",  papel: "A mente estratégica",  cor: "#1f8bff", img: BASE_IMG + "magni.webp",  href: "/magni" },
    { nome: "Radar",  papel: "O racional (ou tenta)", cor: "#29c4ff", img: BASE_IMG + "radar.webp",  href: "/radar" },
    { nome: "Fofoca", papel: "A onipresente",        cor: "#ff4fd8", img: BASE_IMG + "fofoca.webp", href: "/fofoca" },
    { nome: "Sharko", papel: "O impulsivo criativo", cor: "#3d7bff", img: BASE_IMG + "sharko.webp", href: "/sharko" },
    { nome: "Coco",   papel: "O estiloso observador", cor: "#7b61ff", img: BASE_IMG + "coco.webp",   href: "/coco" }
  ];
  var TITULO = 'Escolha seu <span>personagem</span>';
  var SUBTITULO = "Cada mascote tem sua coleção. Qual é a sua vibe?";
  var SO_NA_HOME = true;
  // ------------------------------------------------------------------------

  var ID = "ag-squad";

  function isHome() {
    var p = location.pathname.replace(/\/+$/, "");
    return p === "" || p === "/index";
  }

  function build() {
    var sec = document.createElement("section");
    sec.id = ID;
    sec.className = "ag-squad";
    sec.setAttribute("aria-label", "Personagens ASGeek");

    var cards = SQUAD.map(function (m) {
      return (
        '<a class="ag-card" href="' + m.href + '" style="--ag-c:' + m.cor + '">' +
          '<span class="ag-card__cta">VER ▸</span>' +
          '<img class="ag-card__img" src="' + m.img + '" alt="' + m.nome + ', ' + m.papel + '" loading="lazy" width="360" height="360">' +
          '<span class="ag-card__body">' +
            '<span class="ag-card__name">' + m.nome + "</span>" +
            '<span class="ag-card__role">' + m.papel + "</span>" +
          "</span>" +
        "</a>"
      );
    }).join("");

    sec.innerHTML =
      '<div class="ag-squad__head"><div>' +
        '<h2 class="ag-squad__title">' + TITULO + "</h2>" +
        '<p class="ag-squad__sub">' + SUBTITULO + "</p>" +
      "</div></div>" +
      '<div class="ag-squad__grid">' + cards + "</div>";
    return sec;
  }

  // Onde inserir: antes do 1º catálogo; se não houver, logo após o cabeçalho.
  function anchor() {
    var cat = document.querySelector('#root section[id^="catalogo"]');
    if (cat) return { el: cat, pos: "beforebegin" };
    var header = document.querySelector("#cabecalho");
    if (header) return { el: header, pos: "afterend" };
    return null;
  }

  function ensure() {
    var existing = document.getElementById(ID);
    if (SO_NA_HOME && !isHome()) {
      if (existing) existing.remove();
      return;
    }
    var a = anchor();
    if (!a) return;
    // já está no lugar certo? não faz nada
    if (existing && existing.isConnected &&
        (a.pos === "beforebegin" ? existing.nextElementSibling === a.el : existing.previousElementSibling === a.el)) {
      return;
    }
    if (existing) existing.remove();
    a.el.insertAdjacentElement(a.pos, build());
  }

  var scheduled = false;
  function schedule() {
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(function () { scheduled = false; ensure(); });
  }

  // Navegação de SPA (pushState/replaceState/voltar)
  ["pushState", "replaceState"].forEach(function (fn) {
    var orig = history[fn];
    history[fn] = function () { var r = orig.apply(this, arguments); schedule(); return r; };
  });
  window.addEventListener("popstate", schedule);

  function start() {
    ensure();
    var root = document.getElementById("root") || document.body;
    new MutationObserver(schedule).observe(root, { childList: true, subtree: true });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();
})();
