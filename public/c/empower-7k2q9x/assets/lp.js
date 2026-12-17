(function () {
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var state = { heavy: '', want: '', outs: [] };
  var note = $('[data-note]'), carry = $('[data-carry]'), lastAuto = '';

  function compose() {
    var parts = [];
    if (state.heavy) parts.push('Heaviest lately: ' + state.heavy + '.');
    if (state.want) parts.push('Would like more of: ' + state.want + '.');
    if (state.outs.length) parts.push('Hoping for: ' + state.outs.join(', ') + '.');
    return parts.join(' ');
  }
  function sync() {
    var txt = compose();
    if (note && (note.value === '' || note.value === lastAuto)) { note.value = txt; }
    lastAuto = txt;
    if (carry) { carry.hidden = !txt; $('em', carry).textContent = txt; }
    $$('.obar__n').forEach(function (n) {
      var c = state.outs.length;
      n.textContent = c ? c + ' picked. We\u2019ll add ' + (c === 1 ? 'it' : 'them') + ' to your message.' : 'Nothing picked yet.';
    });
  }
  function press(btn, on) { btn.setAttribute('aria-pressed', on ? 'true' : 'false'); }

  // single-choice chips (heavy / want)
  $$('[data-pick]').forEach(function (b) {
    b.addEventListener('click', function () {
      var grp = b.getAttribute('data-pick'), val = b.getAttribute('data-val');
      var on = b.getAttribute('aria-pressed') !== 'true';
      $$('[data-pick="' + grp + '"]').forEach(function (o) { press(o, false); });
      $$('[data-pick="' + grp + '"][data-val="' + val.replace(/"/g, '\\"') + '"]').forEach(function (o) { press(o, on); });
      state[grp] = on ? val : '';
      sync();
      var ask = b.closest('[data-ask]');
      if (ask) $('.ask__a', ask).hidden = !on;
      var ci = b.closest('[data-checkin]');
      if (ci && on) checkinGo(ci, grp === 'heavy' ? 2 : 3);
    });
  });
  function checkinGo(ci, step) {
    $$('[data-step]', ci).forEach(function (s) { s.hidden = s.getAttribute('data-step') !== String(step); });
    var dots = $$('.dotrow i', ci); dots.forEach(function (d, i) { d.classList.toggle('on', i < Math.min(step, 2)); });
    if (step === 3) {
      $('.checkin__sum', ci).textContent = 'Less \u201c' + state.heavy.toLowerCase() + '\u201d, more \u201c' + state.want.toLowerCase() + '\u201d. We\u2019ve added that to your message, so you won\u2019t have to retype it.';
    }
    var f = $('[data-step="' + step + '"] button, [data-step="' + step + '"] a', ci); if (f && step > 1) f.focus({ preventScroll: true });
  }
  $$('[data-checkin-reset]').forEach(function (b) {
    b.addEventListener('click', function () {
      state.heavy = ''; state.want = ''; $$('[data-pick]').forEach(function (o) { press(o, false); });
      checkinGo(b.closest('[data-checkin]'), 1); sync();
    });
  });

  // multi-choice outcomes
  $$('[data-out]').forEach(function (b) {
    b.addEventListener('click', function () {
      var v = b.getAttribute('data-out'), i = state.outs.indexOf(v);
      if (i > -1) state.outs.splice(i, 1); else state.outs.push(v);
      press(b, i === -1); sync();
    });
  });
  // flip cards
  $$('.flip__btn').forEach(function (b) {
    b.addEventListener('click', function () { press(b, b.getAttribute('aria-pressed') !== 'true'); });
  });

  // gut check
  $$('[data-deck]').forEach(function (d) {
    var items = $$('.deck__list li', d), i = 0, yes = 0, total = items.length;
    var btns = $('.deck__btns', d), end = $('.deck__end', d), list = $('.deck__list', d);
    function step(isYes) {
      if (isYes) yes++;
      items[i].hidden = true; i++;
      if (i < total) { items[i].hidden = false; return; }
      list.hidden = true; btns.hidden = true; end.hidden = false;
      $('.deck__res', d).textContent = yes === 0
        ? 'None of these landed, and that is fine. If something else brought you here, a free call is a good place to say it out loud.'
        : 'You said \u201cthat\u2019s me\u201d to ' + yes + ' of ' + total + '. That is worth a conversation. This is not a diagnosis, only a place to start.';
    }
    $('[data-deck-yes]', d).addEventListener('click', function () { step(true); });
    $('[data-deck-no]', d).addEventListener('click', function () { step(false); });
    $('[data-deck-reset]', d).addEventListener('click', function () {
      i = 0; yes = 0; items.forEach(function (li, n) { li.hidden = n !== 0; }); list.hidden = false; btns.hidden = false; end.hidden = true;
    });
  });

  // breath
  $$('[data-breath]').forEach(function (b) {
    var t, txt = $('.orb__txt', b);
    function cycle() { txt.textContent = 'Breathe in'; t = setTimeout(function () { txt.textContent = 'Breathe out'; t = setTimeout(cycle, 6000); }, 4000); }
    b.addEventListener('click', function () {
      var on = b.getAttribute('aria-pressed') !== 'true'; press(b, on); clearTimeout(t);
      if (on) cycle(); else txt.textContent = 'Tap to begin';
    });
  });

  // tabs
  $$('[data-tabs]').forEach(function (w) {
    var tabs = $$('[role=tab]', w), pans = $$('[role=tabpanel]', w);
    function sel(n, focus) {
      tabs.forEach(function (t, i) { t.setAttribute('aria-selected', i === n ? 'true' : 'false'); t.tabIndex = i === n ? 0 : -1; pans[i].hidden = i !== n; });
      if (focus) tabs[n].focus();
    }
    tabs.forEach(function (t, i) {
      t.addEventListener('click', function () { sel(i); });
      t.addEventListener('keydown', function (ev) {
        if (ev.key === 'ArrowDown' || ev.key === 'ArrowRight') { ev.preventDefault(); sel((i + 1) % tabs.length, true); }
        if (ev.key === 'ArrowUp' || ev.key === 'ArrowLeft') { ev.preventDefault(); sel((i - 1 + tabs.length) % tabs.length, true); }
      });
    });
  });

  // one-open accordions fallback for browsers without details[name]
  $$('details[name]').forEach(function (d) {
    d.addEventListener('toggle', function () { if (d.open) $$('details[name="' + d.getAttribute('name') + '"]').forEach(function (o) { if (o !== d) o.open = false; }); });
  });

  // form
  $$('[data-form]').forEach(function (f) {
    var steps = $$('[data-fstep]', f), cur = 0, bar = $('.prog i', f), pt = $('.prog__t', f);
    function valid(scope) {
      var ok = true;
      $$('input,textarea,select', scope).forEach(function (el) {
        var good = el.checkValidity(); el.classList.toggle('bad', !good); el.setAttribute('aria-invalid', good ? 'false' : 'true');
        if (!good && ok) { el.focus(); ok = false; }
      });
      return ok;
    }
    function show(n) {
      cur = n; steps.forEach(function (s, i) { s.hidden = i !== n; });
      if (bar) bar.style.width = ((n + 1) / steps.length * 100) + '%';
      if (pt) pt.textContent = 'Step ' + (n + 1) + ' of ' + steps.length;
      var first = $('input,textarea,select', steps[n]); if (first) first.focus({ preventScroll: true });
    }
    $$('[data-next]', f).forEach(function (b) { b.addEventListener('click', function () { if (valid(steps[cur])) show(cur + 1); }); });
    $$('[data-back]', f).forEach(function (b) { b.addEventListener('click', function () { show(cur - 1); }); });
    f.addEventListener('submit', function (ev) {
      ev.preventDefault();
      if (!valid(steps.length ? steps[cur] : f)) return;
      f.hidden = true; var done = $('.formdone', f.parentNode); done.hidden = false; done.setAttribute('tabindex', '-1'); done.focus();
    });
  });
  $$('[data-carry-clear]').forEach(function (b) {
    b.addEventListener('click', function () {
      state.heavy = ''; state.want = ''; state.outs = [];
      $$('[data-pick],[data-out]').forEach(function (o) { press(o, false); });
      if (note && note.value === lastAuto) note.value = '';
      sync();
    });
  });

  // reveal on scroll
  var rv = $$('.rv');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) { es.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add('in'); io.unobserve(x.target); } }); }, { rootMargin: '0px 0px -8% 0px' });
    rv.forEach(function (el) { io.observe(el); });
    // hide the phone bar while the form is on screen so nothing floats over it
    var mbar = $('.mbar'), form = $('#ewt-form .formcard');
    if (mbar && form) new IntersectionObserver(function (es) { mbar.classList.toggle('hide', es[0].isIntersecting); }, { threshold: 0.15 }).observe(form);
  } else { rv.forEach(function (el) { el.classList.add('in'); }); }
})();
