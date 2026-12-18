/* True Haven landing pages: the few things the Wix page used to do for the embeds. */
(function () {
  var cfg = window.TH_CONFIG || {};

  // Buttons marked data-tht-cta used to ask the Wix page to scroll to the form. Same page now.
  document.addEventListener('click', function (e) {
    var cta = e.target.closest ? e.target.closest('[data-tht-cta]') : null;
    if (!cta) return;
    var form = document.getElementById('request-appointment');
    if (!form) return;
    e.preventDefault();
    form.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  // Site menu: open and close on phones, and the small arrows next to menu items.
  var head = document.querySelector('.th-head');
  var burger = document.querySelector('.th-head__burger');
  if (head && burger) {
    burger.addEventListener('click', function () {
      var open = head.classList.toggle('is-open');
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
      burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    });
    head.querySelectorAll('.th-nav__more').forEach(function (b) {
      b.addEventListener('click', function () {
        var open = b.parentNode.classList.toggle('is-open');
        b.setAttribute('aria-expanded', open ? 'true' : 'false');
      });
    });
  }

  // Optional extras, both off unless switched on in th-config.js. Live address only.
  if (window.lmrTracking === 'on') {
    if (/^G-[A-Z0-9]+$/.test(cfg.GA4_ID || '')) window.gtag('config', cfg.GA4_ID);
    if (cfg.CHAT === true) {
      var s = document.createElement('script');
      s.async = true;
      s.src = 'https://convertpilot.dudelemon.cloud/chat-frontend-v1/loader.js?instanceId=5a2b7a6e-6600-498e-9fdd-ef748ba7d30e';
      document.body.appendChild(s);
    }
  }
})();
