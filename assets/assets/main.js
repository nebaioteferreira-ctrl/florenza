/* Pizzaria e Restaurante Florenza — script único.
   Faz três coisas, todas leves e sem dependência externa:
   1. indicador "Aberto agora / Fechado" em horário de Brasília;
   2. mapa do Google carregado somente ao clique (não pesa no carregamento);
   3. eventos de conversão para o GA4 (WhatsApp, telefone, rota, cardápio).
*/
(function () {
  'use strict';

  /* ---------------------------------------------------------------
     1. HORÁRIOS
     Pizzaria e delivery: todos os dias, 18h30 às 00h00
     Restaurante (almoço): segunda a sábado, 11h00 às 15h00
     Domingo = 0 ... Sábado = 6
  ----------------------------------------------------------------*/
  var HORARIOS = {
    pizzaria: { dias: [0, 1, 2, 3, 4, 5, 6], abre: 18 * 60 + 30, fecha: 24 * 60 },
    almoco:   { dias: [1, 2, 3, 4, 5, 6],    abre: 11 * 60,      fecha: 15 * 60 }
  };

  function agoraEmBrasilia() {
    // Usa o fuso de São Paulo mesmo que o visitante esteja em outro fuso.
    try {
      var f = new Intl.DateTimeFormat('pt-BR', {
        timeZone: 'America/Sao_Paulo',
        weekday: 'short', hour: '2-digit', minute: '2-digit', hour12: false
      });
      var p = {};
      f.formatToParts(new Date()).forEach(function (x) { p[x.type] = x.value; });
      var mapa = { 'dom': 0, 'seg': 1, 'ter': 2, 'qua': 3, 'qui': 4, 'sex': 5, 'sáb': 6, 'sab': 6 };
      var chave = (p.weekday || '').toLowerCase().replace('.', '').slice(0, 3);
      return { dia: mapa[chave], minutos: parseInt(p.hour, 10) * 60 + parseInt(p.minute, 10) };
    } catch (e) {
      var d = new Date();
      return { dia: d.getDay(), minutos: d.getHours() * 60 + d.getMinutes() };
    }
  }

  function estaAberto(faixa, t) {
    return faixa.dias.indexOf(t.dia) !== -1 && t.minutos >= faixa.abre && t.minutos < faixa.fecha;
  }

  function atualizarStatus() {
    var alvos = document.querySelectorAll('[data-status]');
    if (!alvos.length) return;
    var t = agoraEmBrasilia();
    if (typeof t.dia !== 'number') return;

    var pizzaria = estaAberto(HORARIOS.pizzaria, t);
    var almoco = estaAberto(HORARIOS.almoco, t);
    var texto, estado;

    if (pizzaria) {
      texto = 'Aberto agora — pizzaria até 00h00';
      estado = 'aberto';
    } else if (almoco) {
      texto = 'Aberto agora — almoço até 15h';
      estado = 'aberto';
    } else if (t.minutos < HORARIOS.almoco.abre && HORARIOS.almoco.dias.indexOf(t.dia) !== -1) {
      texto = 'Fechado — almoço a partir das 11h';
      estado = 'fechado';
    } else {
      texto = 'Fechado — abrimos às 18h30';
      estado = 'fechado';
    }

    for (var i = 0; i < alvos.length; i++) {
      alvos[i].setAttribute('data-estado', estado);
      var rotulo = alvos[i].querySelector('.rotulo');
      if (rotulo) rotulo.textContent = texto;
    }
  }

  /* ---------------------------------------------------------------
     2. MAPA SOB DEMANDA
  ----------------------------------------------------------------*/
  function ligarMapa() {
    var botao = document.querySelector('[data-mapa]');
    if (!botao) return;
    botao.addEventListener('click', function () {
      var caixa = botao.parentNode;
      var iframe = document.createElement('iframe');
      iframe.src = 'https://www.google.com/maps?q=R.+Irm%C3%A3+Luc%C3%ADlia,+12+-+Massagua%C3%A7u,+Caraguatatuba+-+SP,+11677-061&output=embed';
      iframe.setAttribute('title', 'Mapa com a localização da Pizzaria e Restaurante Florenza em Massaguaçu');
      iframe.setAttribute('loading', 'lazy');
      iframe.setAttribute('referrerpolicy', 'no-referrer-when-downgrade');
      caixa.innerHTML = '';
      caixa.appendChild(iframe);
    });
  }

  /* ---------------------------------------------------------------
     3. EVENTOS DE CONVERSÃO (GA4)
     Dispara mesmo antes do GA existir: acumula em dataLayer.
  ----------------------------------------------------------------*/
  function enviar(nome, parametros) {
    window.dataLayer = window.dataLayer || [];
    if (typeof window.gtag === 'function') {
      window.gtag('event', nome, parametros);
    } else {
      window.dataLayer.push(Object.assign({ event: nome }, parametros));
    }
  }

  function ligarEventos() {
    document.addEventListener('click', function (ev) {
      var a = ev.target.closest ? ev.target.closest('a') : null;
      if (!a || !a.href) return;
      var href = a.getAttribute('href') || '';
      var contexto = a.getAttribute('data-contexto') || document.body.getAttribute('data-pagina') || '';

      if (href.indexOf('wa.me') !== -1) {
        enviar('clique_whatsapp', { pagina: document.body.getAttribute('data-pagina'), contexto: contexto });
      } else if (href.indexOf('tel:') === 0) {
        enviar('clique_telefone', { pagina: document.body.getAttribute('data-pagina'), numero: href.replace('tel:', '') });
      } else if (href.indexOf('google.com/maps') !== -1 || href.indexOf('maps.app') !== -1) {
        enviar('clique_rota', { pagina: document.body.getAttribute('data-pagina') });
      } else if (href.indexOf('/cardapio') !== -1) {
        enviar('abrir_cardapio', { pagina: document.body.getAttribute('data-pagina'), contexto: contexto });
      }
    }, true);
  }

  function iniciar() {
    atualizarStatus();
    ligarMapa();
    ligarEventos();
    setInterval(atualizarStatus, 60000);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', iniciar);
  } else {
    iniciar();
  }
})();
