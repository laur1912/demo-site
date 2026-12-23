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

  // What the visitor tapped in step 1, as one line of text: "Who would join: A teen. Working through: Grief".
  function answers() {
    return [].slice.call(document.querySelectorAll('[data-lp-answers] [data-q]')).map(function (g) {
      var v = '';
      if (g.tagName === 'SELECT') v = g.value;
      else if (g.type === 'range') v = g.getAttribute('data-touched') ? g.value : '';
      else v = [].slice.call(g.querySelectorAll('[aria-pressed="true"]')).map(function (b) {
        return b.getAttribute('data-p') || b.textContent.trim();
      }).join(', ');
      return v && g.getAttribute('data-q') + ': ' + v;
    }).filter(Boolean).join('. ');
  }

  // The HubSpot question that receives the answers: "Anything you'd like us to know before we reach out?".
  // Found by its label, or as the one question that is not a name, email or phone.
  function answersField(values) {
    if (cfg.answersField) return cfg.answersField;
    var labels = [].slice.call(document.querySelectorAll('.hs-slot label'));
    for (var i = 0; i < labels.length; i++) {
      if (!/like us to know/i.test(labels[i].textContent)) continue;
      var el = labels[i].htmlFor && document.getElementById(labels[i].htmlFor);
      el = el || (labels[i].parentElement && labels[i].parentElement.querySelector('input,textarea'));
      if (el && /^\d+-\d+\//.test(el.name)) return el.name;
    }
    var rest = values.map(function (v) { return v.name; }).filter(function (n) {
      return !/\/(firstname|lastname|email|phone|mobilephone|hs_.*)$/.test(n);
    });
    return rest.length === 1 ? rest[0] : '';
  }

  // Writes the answers into that question, where the visitor can see and change them.
  // Once a visitor has typed there, their own words are left alone.
  var written = {}, timer;
  function carry() { clearTimeout(timer); timer = setTimeout(write, 120); }
  function write() {
    if (!window.HubSpotFormsV4) return;
    var text = answers();
    window.HubSpotFormsV4.getForms().forEach(function (f) {
      Promise.resolve(f.getFormFieldValues()).then(function (values) {
        var id = f.getInstanceId(), last = written[id] || '', name = answersField(values);
        if (!name || last === null) return;
        var now = values.filter(function (v) { return v.name === name; })[0];
        now = String((now && now.value) || '');
        if (now !== last) { written[id] = null; return; }
        if (text === last) return;
        f.setFieldValue(name, text);
        written[id] = text;
        [].slice.call(document.querySelectorAll('[data-carried]')).forEach(function (n) { n.hidden = !text; });
      }).catch(function () {});
    });
  }
  var range = document.querySelector('[data-lp-answers] input[type="range"]');
  if (range) range.addEventListener('input', function () { range.setAttribute('data-touched', '1'); });
  ['click', 'change', 'input'].forEach(function (ev) {
    document.addEventListener(ev, function (e) { if (!e.target.closest || !e.target.closest('.hs-slot')) carry(); });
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
