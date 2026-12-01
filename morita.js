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

  /* ---------- Botón flotante: se oculta al llegar al final ---------- */
  var fab = document.querySelector('.wa-fab');
  var zonasFinales = [document.getElementById('contacto'), document.querySelector('.pie')].filter(Boolean);

  if (fab && zonasFinales.length && 'IntersectionObserver' in window) {
    var visibles = new WeakMap();
    var observador = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (entrada) {
        visibles.set(entrada.target, entrada.isIntersecting);
      });
      var alFinal = zonasFinales.some(function (zona) {
        return visibles.get(zona) === true;
      });
      fab.classList.toggle('wa-fab-oculto', alFinal);
      fab.setAttribute('aria-hidden', alFinal ? 'true' : 'false');
    }, { threshold: 0.05 });

    zonasFinales.forEach(function (zona) { observador.observe(zona); });
  }

  /* ---------- Catálogo: acordeón clásico ----------
     Un solo contenedor, una sola línea abierta: la primera
     (Con tu foto) al cargar; al abrir otra se cierra la anterior.    */
  var bloques = Array.prototype.slice.call(document.querySelectorAll('.cat-bloque'));

  var abrirSolo = function (destino) {
    bloques.forEach(function (bloque) {
      bloque.open = bloque === destino;
    });
  };

  if (bloques.length) abrirSolo(bloques[0]);

  bloques.forEach(function (bloque) {
    var resumen = bloque.querySelector('.cat-resumen');
    if (resumen) {
      resumen.addEventListener('click', function (e) {
        if (bloque.open) e.preventDefault(); /* siempre queda una abierta */
      });
    }
    bloque.addEventListener('toggle', function () {
      if (bloque.open) {
        bloques.forEach(function (otro) {
          if (otro !== bloque) otro.open = false;
        });
      }
    });
  });

  /* ---------- Abrir la línea si un enlace apunta a ella ---------- */
  var abrirDestino = function (href) {
    if (!href || href.charAt(0) !== '#' || href.length < 2) return;

    var destino;
    try {
      destino = document.querySelector(href);
    } catch (e) {
      return;
    }
    if (!destino) return;

    if (destino.classList && destino.classList.contains('cat-bloque')) {
      abrirSolo(destino);
      return;
    }
    var bloque = destino.closest ? destino.closest('.cat-bloque') : null;
    if (bloque) abrirSolo(bloque);
  };

  document.addEventListener('click', function (e) {
    var enlace = e.target && e.target.closest ? e.target.closest('a[href^="#"]') : null;
    if (enlace) abrirDestino(enlace.getAttribute('href'));
  });

  window.addEventListener('hashchange', function () {
    abrirDestino(window.location.hash);
  });

  if (window.location.hash) abrirDestino(window.location.hash);

  /* ---------- Año del pie ---------- */
  var anio = document.getElementById('anio');
  if (anio) anio.textContent = String(new Date().getFullYear());
})();
