// Live form loader for Awake & Rooted landing pages.
// Reads window.lpForm (set on each page). The HubSpot form itself is the embed
// from the client's HubSpot: a <div class="hs-form-html"> plus HubSpot's developer script,
// which draws the form as part of the page so lp.css can style it.
(function () {
  var cfg = window.lpForm; if (!cfg) return;
  var slots = [].slice.call(document.querySelectorAll('.hs-slot'));
  if (!slots.length) return;
  var isLive = location.hostname === cfg.host;

  // The real HubSpot form loads everywhere, previews included, so a preview shows what a visitor gets.
  // Outside the live hostname a short note warns that a test sent from it is a real contact.
  // Add ?form=off to a preview address to look at a page without loading the form.
  if (/[?&]form=off(&|$)/.test(location.search)) {
    slots.forEach(function (s) {
      var frame = s.querySelector('.hs-form-html'); if (frame) frame.hidden = true;
      var n = document.createElement('div'); n.className = 'hs-note';
      n.innerHTML = '<b>Form switched off for this view</b>Remove form=off from the address to load the HubSpot form.';
      s.appendChild(n);
    });
    return;
  }
  if (!isLive) {
    slots.forEach(function (s) {
      var n = document.createElement('p'); n.className = 'hs-preview';
      n.textContent = 'Preview link: this is the real form. A test sent from here creates a real contact in HubSpot.';
      s.insertBefore(n, s.firstChild);
    });
  }

  // What the visitor tapped on the page, as one line of text.
  function answers() {
    var box = document.querySelector('[data-lp-answers]'); var parts = [];
    if (box) {
      var picked = [].slice.call(box.querySelectorAll('[aria-pressed="true"]')).map(function (b) {
        return b.getAttribute('data-p') || (b.firstChild && b.firstChild.textContent || b.textContent).trim();
      });
      if (picked.length) parts.push(picked.join(', '));
      var sel = box.querySelector('select'); if (sel && sel.value) parts.push(sel.value);
      var range = box.querySelector('input[type="range"]');
      if (range && range.getAttribute('data-touched')) parts.push('Last two weeks, 1 lighter to 5 very heavy: ' + range.value);
    }
    var ticks = [].slice.call(document.querySelectorAll('[data-checks][data-carry] input:checked')).map(function (i) {
      return i.parentElement.textContent.trim();
    });
    if (ticks.length) parts.push('Quick check: ' + ticks.join(' | '));
    return parts.length ? cfg.page + ' page: ' + parts.join('. ') : '';
  }
  function carry() {
    if (!cfg.answersField || !window.HubSpotFormsV4) return;
    var text = answers();
    try {
      window.HubSpotFormsV4.getForms().forEach(function (f) {
        try { f.setFieldValue(cfg.answersField, text); } catch (e) {}
      });
    } catch (e) {}
  }
  var range = document.querySelector('[data-lp-answers] input[type="range"]');
  if (range) range.addEventListener('input', function () { range.setAttribute('data-touched', '1'); });
  ['click', 'change', 'input'].forEach(function (ev) {
    document.addEventListener(ev, function () { setTimeout(carry, 0); });
  });

  // Listeners are registered before HubSpot's script is added, as HubSpot's docs ask.
  window.addEventListener('hs-form-event:on-ready', carry);
  window.addEventListener('hs-form-event:on-submission:success', function (event) {
    // Marks this submit so the thank-you page counts it once (see tracking.js).
    try { sessionStorage.setItem('lp_submit', 'form-' + Date.now()); } catch (e) {}
    // The form's own redirect (set in HubSpot) sends the visitor to the thank-you page.
    // If no redirect is set on the form yet, send them there from here so the lead still counts.
    var url = '';
    try { url = window.HubSpotFormsV4.getFormFromEvent(event).getRedirectUrl() || ''; } catch (e) {}
    if (!url) setTimeout(function () { location.href = isLive ? 'thank-you' : 'thank-you.html'; }, 600);
  });

  var s = document.createElement('script');
  s.src = 'https://js-' + cfg.region + '.hsforms.net/forms/embed/developer/' + cfg.portalId + '.js';
  s.defer = true;
  s.onerror = fallback;
  document.head.appendChild(s);

  // If the form has not drawn after a while (blocked script, network), show another way to reach the team.
  function fallback() {
    slots.forEach(function (sl) {
      var frame = sl.querySelector('.hs-form-html');
      if (sl.querySelector('.hs-note') || (frame && frame.childElementCount)) return;
      var n = document.createElement('div'); n.className = 'hs-note';
      n.innerHTML = '<b>The form is taking a while to load.</b>You can call <a href="tel:+14435712279">443-571-2279</a> or email ' +
        '<a href="mailto:info@awakeandrootedwellness.com">info@awakeandrootedwellness.com</a>.';
      sl.appendChild(n);
    });
  }
  setTimeout(fallback, 9000);
})();
