/* Loads Tro Counseling's HubSpot form into every .hs-slot. Settings are in window.lpForm on each page.
   The redirect to the thank-you page is set on the form itself in HubSpot. */
(function () {
  'use strict';
  var cfg = window.lpForm, slots = [].slice.call(document.querySelectorAll('.hs-slot'));
  if (!cfg || !slots.length) return;
  var isLive = location.hostname === cfg.LIVE_HOST;

  function note(slot, cls, htmlText) {
    var n = document.createElement('div'); n.className = cls; n.innerHTML = htmlText;
    slot.insertBefore(n, slot.firstChild);
  }

  // On a preview the real form shows, but sending is switched off so no contact is created.
  if (!isLive) {
    slots.forEach(function (s) { note(s, 'hs-preview', 'Test address: this is the real form, with sending switched off.'); });
    var stop = function (e) {
      if (!e.target.closest || !e.target.closest('.hs-slot')) return;
      if (e.type === 'click' && !e.target.closest('button[type=submit],input[type=submit]')) return;
      e.preventDefault(); e.stopImmediatePropagation();
    };
    window.addEventListener('submit', stop, true);
    window.addEventListener('click', stop, true);
  }

  // Remember that a form was sent, so thank-you.html counts one lead for it.
  window.addEventListener('hs-form-event:on-submission:success', function (event) {
    try { localStorage.setItem('tro_lead_pending', String(Date.now())); } catch (e) {}
    // If the form has no redirect in HubSpot, go to the thank-you page from here.
    var url = '';
    try { url = window.HubSpotFormsV4.getFormFromEvent(event).getRedirectUrl() || ''; } catch (e) {}
    if (!url) setTimeout(function () { location.href = isLive ? 'thank-you' : 'thank-you.html'; }, 1500);
  });

  var s = document.createElement('script');
  // HubSpot's developer embed draws the form as part of the page, so lp.css can style it.
  s.src = 'https://js-' + cfg.region + '.hsforms.net/forms/embed/developer/' + cfg.portalId + '.js';
  s.defer = true;
  s.onerror = fallback;
  document.head.appendChild(s);

  // If the form has not drawn after a while, show another way to reach the practice.
  function fallback() {
    slots.forEach(function (slot) {
      var frame = slot.querySelector('.hs-form-html');
      if (slot.querySelector('.hs-note') || (frame && frame.childElementCount)) return;
      note(slot, 'hs-note', '<b>The form is taking a while to load.</b>You can call <a href="tel:+14132039693">(413) 203-9693</a> or email <a href="mailto:johanna@trocounseling.com">johanna@trocounseling.com</a>.');
    });
  }
  setTimeout(fallback, 9000);
})();
