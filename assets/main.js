// Pizzaria e Restaurante Florenza — main.js
// 1) status aberto/fechado em tempo real (fuso de São Paulo, dois turnos)
// 2) mapa do Google carregado só ao clique
// 3) eventos de conversão para o GA4

(function () {
  "use strict";

  // -------- 1) status aberto/fechado --------
  // Pizzaria/delivery: todos os dias, 18h30–00h00
  // Almoço: segunda a sábado, 11h–15h
  function horaSaoPaulo() {
    var agora = new Date();
    var partes = new Intl.DateTimeFormat("en-US", {
      timeZone: "America/Sao_Paulo",
      weekday: "short", hour: "2-digit", minute: "2-digit", hour12: false
    }).formatToParts(agora);
    var mapa = {};
    partes.forEach(function (p) { mapa[p.type] = p.value; });
    var diasSemana = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
    return {
      dia: diasSemana[mapa.weekday],
      minutos: parseInt(mapa.hour, 10) * 60 + parseInt(mapa.minute, 10)
    };
  }

  function calcularStatus() {
    var agora = horaSaoPaulo();
    var almocoAtivo = agora.dia >= 1 && agora.dia <= 6 && agora.minutos >= 11 * 60 && agora.minutos < 15 * 60;
    var pizzariaAtiva = agora.minutos >= 18 * 60 + 30 || agora.minutos < 0; // 18h30–24h
    if (almocoAtivo) return { aberto: true, texto: "Aberto agora · almoço até 15h" };
    if (pizzariaAtiva) return { aberto: true, texto: "Aberto agora · pizzaria e delivery" };
    return { aberto: false, texto: "Fechado agora · abrimos às 18h30" };
  }

  function aplicarStatus() {
    var alvos = document.querySelectorAll("[data-status]");
    if (!alvos.length) return;
    var s = calcularStatus();
    alvos.forEach(function (el) {
      el.classList.toggle("fechado", !s.aberto);
      var texto = el.querySelector(".status-texto");
      if (texto) texto.textContent = s.texto;
    });
  }
  aplicarStatus();
  setInterval(aplicarStatus, 60000);

  // -------- 2) mapa sob demanda --------
  document.querySelectorAll("[data-abrir-mapa]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var alvo = document.querySelector(btn.getAttribute("data-abrir-mapa"));
      if (!alvo || alvo.classList.contains("ativo")) return;
      var src = alvo.getAttribute("data-src");
      alvo.setAttribute("src", src);
      alvo.classList.add("ativo");
      btn.style.display = "none";
    });
  });

  // -------- 3) eventos de conversão (GA4) --------
  function evento(nome, params) {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push(Object.assign({ event: nome }, params || {}));
  }

  document.addEventListener("click", function (e) {
    var el = e.target.closest("a");
    if (!el) return;
    var href = el.getAttribute("href") || "";
    if (href.indexOf("wa.me") !== -1) {
      evento("clique_whatsapp", { contexto: el.getAttribute("data-contexto") || "geral" });
    } else if (href.indexOf("tel:") === 0) {
      evento("clique_telefone", { contexto: el.getAttribute("data-contexto") || "geral" });
    } else if (href.indexOf("google.com/maps") !== -1 || href.indexOf("goo.gl/maps") !== -1) {
      evento("clique_rota", { contexto: el.getAttribute("data-contexto") || "geral" });
    } else if (href.indexOf("/cardapio/") !== -1) {
      evento("abrir_cardapio", { contexto: el.getAttribute("data-contexto") || "geral" });
    }
  });
})();
