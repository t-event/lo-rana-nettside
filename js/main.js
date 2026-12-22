/* LO i Rana og omegn – JavaScript for nettsiden */
(function () {
  'use strict';

  // ── Skygge på menylinjen når man har scrollet ──
  var header = document.getElementById('site-header');
  function onScroll() { header.classList.toggle('scrolled', window.scrollY > 8); }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // ── Hamburgermeny (mobil) ──
  var hamburger = document.querySelector('.hamburger');
  var navLinks = document.getElementById('nav-menu');

  function setMenu(open, returnFocus) {
    hamburger.setAttribute('aria-expanded', String(open));
    hamburger.setAttribute('aria-label', open ? 'Lukk meny' : 'Åpne meny');
    navLinks.classList.toggle('open', open);
    if (!open && returnFocus) hamburger.focus();
  }
  hamburger.addEventListener('click', function () {
    setMenu(hamburger.getAttribute('aria-expanded') !== 'true');
  });
  navLinks.addEventListener('click', function (e) {
    if (e.target.closest('a')) setMenu(false);
  });
  document.addEventListener('pointerdown', function (e) {
    if (!navLinks.classList.contains('open')) return;
    if (!hamburger.contains(e.target) && !navLinks.contains(e.target)) setMenu(false);
  });
  // Lukk menyen hvis vinduet blir bredt nok til vanlig meny
  var mobileMenu = window.matchMedia('(max-width: 960px)');
  var onMediaChange = function (e) { if (!e.matches) setMenu(false); };
  if (mobileMenu.addEventListener) mobileMenu.addEventListener('change', onMediaChange);
  else if (mobileMenu.addListener) mobileMenu.addListener(onMediaChange);
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && navLinks.classList.contains('open')) setMenu(false, true);
  });
  // Lukk menyen når tastaturfokus går ut av den
  navLinks.addEventListener('focusout', function (e) {
    if (navLinks.classList.contains('open') && e.relatedTarget &&
        !navLinks.contains(e.relatedTarget) && e.relatedTarget !== hamburger) {
      setMenu(false);
    }
  });

  // ── Like høye kjernesak-kort (bare når de står ved siden av hverandre) ──
  var cards = Array.prototype.slice.call(document.querySelectorAll('.cards .card'));
  function equalizeCardHeights() { window.requestAnimationFrame(doEqualize); }
  function doEqualize() {
    cards.forEach(function (c) { c.style.minHeight = ''; });
    var multiColumn = cards.length > 1 && cards[0].offsetTop === cards[1].offsetTop;
    if (!multiColumn) return;
    var closed = cards.filter(function (c) { return !c.querySelector('details[open]'); });
    var max = 0;
    closed.forEach(function (c) { max = Math.max(max, c.offsetHeight); });
    closed.forEach(function (c) { c.style.minHeight = max + 'px'; });
  }
  var resizeTimer;
  window.addEventListener('resize', function () {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(equalizeCardHeights, 150);
  });
  cards.forEach(function (c) {
    var d = c.querySelector('details');
    if (d) d.addEventListener('toggle', equalizeCardHeights);
  });
  equalizeCardHeights();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(equalizeCardHeights);

  // ── Klikk-for-å-laste: Facebook og Google Maps ──
  // Ingenting hentes fra Meta eller Google før besøkende trykker på knappen.
  document.querySelectorAll('[data-embed]').forEach(function (box) {
    var btn = box.querySelector('.embed-load');
    if (!btn) return;
    btn.hidden = false; // knappen virker bare med JavaScript
    btn.addEventListener('click', function () {
      var iframe = document.createElement('iframe');
      iframe.className = 'embed-frame';
      iframe.title = box.getAttribute('data-title');
      iframe.setAttribute('loading', 'eager');
      iframe.setAttribute('referrerpolicy', 'strict-origin-when-cross-origin');

      if (box.getAttribute('data-embed') === 'facebook') {
        var width = Math.max(180, Math.min(500, Math.floor(box.clientWidth)));
        var height = 600;
        iframe.src = 'https://www.facebook.com/plugins/page.php?href=' +
          encodeURIComponent(box.getAttribute('data-src')) +
          '&tabs=timeline&width=' + width + '&height=' + height +
          '&small_header=true&adapt_container_width=true&hide_cover=true&show_facepile=false&locale=nb_NO';
        iframe.width = width;
        iframe.height = height;
        iframe.style.height = height + 'px';
        iframe.setAttribute('allow', 'encrypted-media');
      } else {
        iframe.src = box.getAttribute('data-src');
        iframe.setAttribute('allowfullscreen', '');
      }
      box.replaceWith(iframe);
      iframe.focus();
    });
  });

  // ── Utskrift: vis all tekst bak «Les mer» ──
  var openedForPrint = [];
  window.addEventListener('beforeprint', function () {
    openedForPrint = Array.prototype.filter.call(document.querySelectorAll('.card-more'), function (d) { return !d.open; });
    openedForPrint.forEach(function (d) { d.open = true; });
  });
  window.addEventListener('afterprint', function () {
    openedForPrint.forEach(function (d) { d.open = false; });
    openedForPrint = [];
  });

  // ── Årstall i bunnteksten ──
  var year = document.getElementById('footer-year');
  if (year) year.textContent = new Date().getFullYear();
})();
