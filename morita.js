/* Morita · interacciones del sitio (sin dependencias) */
(function () {
  'use strict';

  /* ---------- Menú móvil ---------- */
  var menuBtn = document.getElementById('menuBtn');
  var nav = document.getElementById('navPrinc');

  if (menuBtn && nav) {
    menuBtn.addEventListener('click', function () {
      var abierto = nav.classList.toggle('abierto');
      menuBtn.setAttribute('aria-expanded', String(abierto));
      menuBtn.setAttribute('aria-label', abierto ? 'Cerrar menú' : 'Abrir menú');
    });

    nav.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') {
        nav.classList.remove('abierto');
        menuBtn.setAttribute('aria-expanded', 'false');
        menuBtn.setAttribute('aria-label', 'Abrir menú');
      }
    });
  }

  /* ---------- Sombra de cabecera al hacer scroll ---------- */
  var cabecera = document.getElementById('cabecera');
  if (cabecera) {
    var alScroll = function () {
      cabecera.classList.toggle('fija', window.scrollY > 8);
    };
    alScroll();
    window.addEventListener('scroll', alScroll, { passive: true });
  }

  /* ---------- Filtros del catálogo ---------- */
  var botones = document.querySelectorAll('.filtro');
  var productos = document.querySelectorAll('.producto');
  var notaVacia = document.getElementById('notaVacia');

  botones.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var filtro = btn.dataset.filtro;
      var visibles = 0;

      botones.forEach(function (b) {
        var activo = b === btn;
        b.classList.toggle('activo', activo);
        b.setAttribute('aria-pressed', String(activo));
      });

      productos.forEach(function (card) {
        var coincide = filtro === 'todos' || card.dataset.categoria === filtro;
        card.classList.toggle('oculto', !coincide);
        if (coincide) visibles++;
      });

      if (notaVacia) notaVacia.hidden = visibles > 0;
    });
  });

  /* ---------- Año del pie ---------- */
  var anio = document.getElementById('anio');
  if (anio) anio.textContent = String(new Date().getFullYear());
})();
