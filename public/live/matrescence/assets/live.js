/* Loads the client's HubSpot form into every .hs-slot. Settings are in window.lpForm on each page.
   The form's redirect is set on the form itself in HubSpot. */
(function () {
  'use strict';
  var cfg = window.lpForm, slots = [].slice.call(document.querySelectorAll('.hs-slot'));
  if (!cfg || !slots.length) return;
  var isLive = location.hostname === cfg.LIVE_HOST;

  function note(slot, cls, htmlText) {
    var n = document.createElement('div'); n.className = cls; n.innerHTML = htmlText;
    slot.insertBefore(n, slot.firstChild);
  }
  // Add ?form=off to a test address to look at a page without loading the form.
  if (!isLive && /[?&]form=off(&|$)/.test(location.search)) {
    slots.forEach(function (s) { note(s, 'hs-note', '<b>Form switched off for this view</b>Remove form=off from the address to load the form.'); });
    return;
  }
  if (!isLive) slots.forEach(function (s) { note(s, 'hs-preview', 'Test address: this is the real form. Do not submit it here, because it would create a real contact.'); });

  // Remember that a form was sent, so thank-you.html counts one lead for it.
  window.addEventListener('hs-form-event:on-submission:success', function (event) {
    try { localStorage.setItem('mx_lead_pending', String(Date.now())); } catch (e) {}
    // If the form has no redirect in HubSpot, go to the thank-you page from here.
    var url = '';
    try { url = window.HubSpotFormsV4.getFormFromEvent(event).getRedirectUrl() || ''; } catch (e) {}
    if (!url) setTimeout(function () { location.href = isLive ? 'thank-you' : 'thank-you.html'; }, 1500);
  });

  var s = document.createElement('script');
  // HubSpot's developer embed draws the form as part of the page, so fin.css can style it.
  s.src = 'https://js.hsforms.net/forms/embed/developer/' + cfg.portalId + '.js';
  s.defer = true;
  s.onerror = fallback;
  document.head.appendChild(s);

  // If the form has not drawn after a while, show another way to reach the practice.
  function fallback() {
    slots.forEach(function (slot) {
      var frame = slot.querySelector('.hs-form-html');
      if (slot.querySelector('.hs-note') || (frame && frame.childElementCount)) return;
      note(slot, 'hs-note', '<b>The form is taking a while to load.</b>You can call <a href="tel:+12249990591">224-999-0591</a> or email <a href="mailto:connect@matrescence-therapy.com">connect@matrescence-therapy.com</a>.');
    });
  }
  setTimeout(fallback, 9000);
})();
