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

  /* ---------- Taller: carrusel automático de fotos ---------- */
  var carruel = document.querySelector('.carruel');
  if (carruel) {
    var pista = carruel.querySelector('.carruel-pista');
    var botonPausa = carruel.querySelector('.carruel-pausa');
    var pagina = 0;
    var pausado = false;      /* hover o foco */
    var detenido = false;     /* botón de pausa */
    var aLaVista = false;     /* el carrusel está en pantalla */
    var temporizador = null;
    var movimientoReducido = window.matchMedia('(prefers-reduced-motion: reduce)');

    var totalPaginas = function () {
      return Math.max(1, Math.round(pista.scrollWidth / pista.clientWidth));
    };

    var salto = function () {
      var slide = pista.firstElementChild;
      if (!slide) return pista.clientWidth;
      var ancho = slide.getBoundingClientRect().width + (parseFloat(getComputedStyle(pista).columnGap) || 0);
      var porVista = Math.max(1, Math.round(pista.clientWidth / ancho));
      return ancho * porVista;
    };

    var pintar = function () {
      var tope = Math.max(0, pista.scrollWidth - pista.clientWidth);
      var x = Math.min(pagina * salto(), tope);
      pista.style.transform = 'translateX(' + (-x) + 'px)';
    };

    var siguiente = function () {
      if (pausado || detenido || !aLaVista || document.hidden) return;
      pagina = (pagina + 1) % totalPaginas();
      pintar();
    };

    var arrancar = function () {
      if (temporizador || movimientoReducido.matches) return;
      temporizador = window.setInterval(siguiente, 5000);
    };

    /* No mueve fotos que nadie está viendo (batería y WCAG 2.2.2) */
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (entradas) {
        aLaVista = entradas[0].isIntersecting;
      }, { threshold: 0.25 }).observe(carruel);
    } else {
      aLaVista = true;
    }

    if (botonPausa) {
      botonPausa.addEventListener('click', function () {
        detenido = !detenido;
        botonPausa.setAttribute('aria-pressed', String(detenido));
        botonPausa.setAttribute(
          'aria-label',
          detenido ? 'Reanudar el carrusel del taller' : 'Pausar el carrusel del taller'
        );
      });
    }

    carruel.addEventListener('mouseenter', function () { pausado = true; });
    carruel.addEventListener('mouseleave', function () { pausado = false; });
    carruel.addEventListener('focusin', function () { pausado = true; });
    carruel.addEventListener('focusout', function () { pausado = false; });
    document.addEventListener('visibilitychange', function () { pausado = document.hidden; });

    window.addEventListener('resize', function () {
      pagina = Math.min(pagina, totalPaginas() - 1);
      pintar();
    });

    pintar();
    arrancar();
  }

  /* ---------- Año del pie ---------- */
  var anio = document.getElementById('anio');
  if (anio) anio.textContent = String(new Date().getFullYear());
})();
