/* Orlando Counseling & Supervision: SEO changes demo (LMR Digital Marketing)
   Header menu behavior copied from the live header code module, plus the
   demo contact form, which never sends anything. */
(function () {
  var MOBILE_BP = 1100;
  var nav = document.getElementById('ocs-nav');
  var btn = document.getElementById('ocs-hamburger');

  // Mark the current page in the menu
  var here = (location.pathname.split('/').pop() || '').toLowerCase();
  if (nav && here) {
    nav.querySelectorAll('a[href]').forEach(function (a) {
      if ((a.getAttribute('href') || '').toLowerCase() === here) {
        a.setAttribute('aria-current', 'page');
        var sub = a.closest('.ocs-dropdown > li');
        if (sub) sub.classList.add('ocs-current');
        var top = a.closest('#ocs-nav > li');
        if (top && !top.classList.contains('ocs-cta')) top.classList.add('ocs-current');
      }
    });
  }

  function closeAll() {
    document.querySelectorAll('#ocs-nav > li.ocs-open').forEach(function (el) {
      el.classList.remove('ocs-open');
      var a = el.querySelector('a');
      if (a) a.setAttribute('aria-expanded', 'false');
    });
  }
  function closeMobile() {
    if (nav) nav.classList.remove('ocs-mobile-open');
    if (btn) btn.setAttribute('aria-expanded', 'false');
  }
  if (nav) {
    nav.querySelectorAll(':scope > li').forEach(function (li) {
      var link = li.querySelector('a');
      var dropdown = li.querySelector('.ocs-dropdown');
      if (!link || !dropdown) return;
      link.addEventListener('click', function (e) {
        var href = link.getAttribute('href');
        if (window.innerWidth <= MOBILE_BP || !href || href === '#') {
          e.preventDefault();
          var wasOpen = li.classList.contains('ocs-open');
          closeAll();
          if (!wasOpen) { li.classList.add('ocs-open'); link.setAttribute('aria-expanded', 'true'); }
        }
      });
    });
  }
  if (btn && nav) {
    btn.addEventListener('click', function () {
      var open = nav.classList.toggle('ocs-mobile-open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      if (!open) closeAll();
    });
  }
  document.addEventListener('click', function (e) {
    var header = document.getElementById('ocs-header');
    if (header && !header.contains(e.target)) { closeAll(); closeMobile(); }
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { closeAll(); closeMobile(); }
  });
  window.addEventListener('resize', function () {
    if (window.innerWidth > MOBILE_BP) { closeMobile(); closeAll(); }
  });

  var yr = document.getElementById('ocs-foot-year');
  if (yr) yr.textContent = new Date().getFullYear();

  // Demo form: checks required fields, then shows a message. Nothing is sent.
  document.querySelectorAll('form.ocsx-form').forEach(function (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!form.checkValidity()) { form.reportValidity(); return; }
      form.classList.add('is-sent');
      var t = form.querySelector('.ocsx-thanks');
      if (t) t.focus();
    });
  });
})();
