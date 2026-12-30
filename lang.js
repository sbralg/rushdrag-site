/* The EN | PT switch (A102): flips the page in place and remembers the choice. The first pick happens in <head>. */
(function () {
  var d = document.documentElement, buttons = document.querySelectorAll('.lang button');
  function hasParam() { return new URLSearchParams(location.search).has('lang'); }
  function show(l) {
    rdLang(l);
    buttons.forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.set === l); });
    // A ?lang= in the address follows to the other page (the app opens /privacy/?lang=pt).
    document.querySelectorAll('header a, footer a').forEach(function (a) {
      if (a.protocol === 'mailto:') return;
      var u = new URL(a.href); u.search = hasParam() ? '?lang=' + l : ''; a.href = u.href;
    });
  }
  buttons.forEach(function (b) {
    b.addEventListener('click', function () {
      var l = b.dataset.set;
      try { localStorage.setItem('rd-lang', l); } catch (e) {}
      if (hasParam()) {
        var u = new URL(location.href); u.searchParams.set('lang', l);
        history.replaceState(null, '', u);
      }
      show(l);
    });
  });
  show(d.getAttribute('data-lang') || 'en');
})();
