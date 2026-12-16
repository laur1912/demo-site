/* Surge ABA landing page previews. Forms here send nothing. */
(function () {
  var root = document.querySelector('.su');
  if (!root) return;
  root.classList.add('js');
  var $ = function (s, c) { return (c || root).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || root).querySelectorAll(s)); };

  /* ---- what the visitor tapped, carried into every form ---- */
  var state = { age: '', concerns: [], question: '', focus: '', insurance: '' };
  function summary() {
    var parts = [];
    if (state.age) parts.push('Child is ' + state.age);
    if (state.focus) parts.push('Hardest right now: ' + state.focus);
    if (state.concerns.length) parts.push('On your mind: ' + state.concerns.join(', '));
    if (state.question) parts.push('You asked: ' + state.question.replace(/[?.]+$/, ''));
    if (state.insurance) parts.push('Insurance: ' + state.insurance);
    return parts;
  }
  function sync() {
    var parts = summary();
    $$('[data-picked]').forEach(function (el) {
      el.classList.toggle('on', parts.length > 0);
      el.innerHTML = parts.length ? '<b>We will pass this along:</b> ' + parts.map(esc).join('. ') + '.' : '';
    });
    $$('input[name="context"]').forEach(function (i) { i.value = parts.join(' | '); });
    $$('[data-age]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-age') === state.age)); });
    $$('[data-concern]').forEach(function (b) { b.setAttribute('aria-pressed', String(state.concerns.indexOf(b.getAttribute('data-concern')) > -1)); });
    $$('[data-ins-plan]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-ins-plan') === state.insurance)); });
  }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  /* age chips (single choice) */
  $$('[data-age]').forEach(function (b) {
    b.addEventListener('click', function () {
      var v = b.getAttribute('data-age');
      state.age = state.age === v ? '' : v;
      sync();
    });
  });

  /* concerns board (multi choice) with a live reply */
  var reply = $('[data-reply]');
  $$('[data-concern]').forEach(function (b) {
    b.addEventListener('click', function () {
      var v = b.getAttribute('data-concern');
      var i = state.concerns.indexOf(v);
      if (i > -1) state.concerns.splice(i, 1); else state.concerns.push(v);
      sync();
      if (reply) {
        var n = state.concerns.length;
        var h = $('[data-reply-h]', reply), list = $('[data-reply-list]', reply), p = $('[data-reply-p]', reply);
        if (!n) {
          h.textContent = reply.getAttribute('data-empty-h');
          p.textContent = reply.getAttribute('data-empty-p');
          list.innerHTML = '';
        } else {
          h.textContent = n === 1 ? 'That is something we work on.' : 'Those are things we work on.';
          p.textContent = 'Your BCBA starts with an assessment, then sets goals around what matters most at home. Your list so far:';
          list.innerHTML = state.concerns.map(function (c) {
            var src = $$('[data-concern]').filter(function (x) { return x.getAttribute('data-concern') === c; })[0];
            var d = src ? src.getAttribute('data-desc') : '';
            return '<li><b>' + esc(c) + '</b>' + (d ? '<span>' + esc(d) + '</span>' : '') + '</li>';
          }).join('');
        }
      }
    });
  });

  /* tabs */
  $$('[data-tabs]').forEach(function (box) {
    var tabs = $$('[role="tab"]', box), panels = $$('[role="tabpanel"]', box);
    function pick(i, focus) {
      tabs.forEach(function (t, j) { t.setAttribute('aria-selected', String(i === j)); t.tabIndex = i === j ? 0 : -1; });
      panels.forEach(function (p, j) { p.hidden = i !== j; });
      if (focus) tabs[i].focus();
    }
    tabs.forEach(function (t, i) {
      t.addEventListener('click', function () { pick(i); });
      t.addEventListener('keydown', function (e) {
        if (e.key === 'ArrowRight' || e.key === 'ArrowDown') { e.preventDefault(); pick((i + 1) % tabs.length, true); }
        if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') { e.preventDefault(); pick((i - 1 + tabs.length) % tabs.length, true); }
      });
    });
    pick(0);
  });

  /* accordions: one open at a time inside a group */
  $$('[data-acc]').forEach(function (g) {
    var ds = $$('details', g);
    ds.forEach(function (d) {
      d.addEventListener('toggle', function () {
        if (d.open) ds.forEach(function (o) { if (o !== d) o.open = false; });
      });
    });
  });

  /* insurance: tap your plan, see where you stand, carry it into the form */
  $$('[data-ins]').forEach(function (box) {
    var out = $('[data-ins-reply]', box);
    $$('[data-ins-plan]', box).forEach(function (b) {
      b.addEventListener('click', function () {
        var v = b.getAttribute('data-ins-plan'), kind = b.getAttribute('data-ins-kind');
        if (state.insurance === v) { state.insurance = ''; out.hidden = true; sync(); return; }
        state.insurance = v;
        $$('[data-ins-for]', out).forEach(function (p) { p.hidden = p.getAttribute('data-ins-for') !== kind; });
        $$('[data-ins-name]', out).forEach(function (n) { n.textContent = v; });
        out.hidden = false;
        sync();
      });
    });
  });

  /* worry cards */
  $$('.worry').forEach(function (w) {
    w.setAttribute('aria-expanded', 'false');
    w.addEventListener('click', function () {
      w.setAttribute('aria-expanded', String(w.getAttribute('aria-expanded') !== 'true'));
    });
  });

  /* ask first: tap a question, read the answer, carry it into the form */
  $$('[data-ask]').forEach(function (box) {
    var out = $('[data-answer]', box);
    $$('[data-q]', box).forEach(function (b) {
      b.addEventListener('click', function () {
        $$('[data-q]', box).forEach(function (o) { o.setAttribute('aria-selected', String(o === b)); });
        state.question = b.textContent.trim();
        $('[data-answer-text]', out).textContent = b.getAttribute('data-q');
        out.hidden = false;
        sync();
      });
    });
  });

  /* check-in: two taps, then a short plan and the form */
  $$('[data-checkin]').forEach(function (box) {
    var steps = $$('[data-step]', box), bar = $('.prog i', box), label = $('[data-stepn]', box);
    function go(n) {
      steps.forEach(function (s) { s.classList.toggle('on', s.getAttribute('data-step') === String(n)); });
      if (bar) bar.style.width = (n / steps.length * 100) + '%';
      if (label) label.textContent = 'Step ' + n + ' of ' + steps.length;
      var on = steps[n - 1], f = on && on.querySelector('h2,h3,legend');
      if (f && n > 1) { f.setAttribute('tabindex', '-1'); f.focus({ preventScroll: true }); }
    }
    $$('[data-ci-age]', box).forEach(function (b) {
      b.addEventListener('click', function () { state.age = b.getAttribute('data-ci-age'); sync(); go(2); });
    });
    $$('[data-ci-focus]', box).forEach(function (b) {
      b.addEventListener('click', function () {
        state.focus = b.textContent.trim();
        var key = b.getAttribute('data-ci-focus');
        $$('[data-result]', box).forEach(function (r) { r.hidden = r.getAttribute('data-result') !== key; });
        $$('[data-result-age]', box).forEach(function (a) { a.textContent = state.age ? 'For a child who is ' + state.age + ': ' : ''; });
        sync(); go(3);
      });
    });
    $$('[data-go]', box).forEach(function (b) { b.addEventListener('click', function () { go(Number(b.getAttribute('data-go'))); }); });
    go(1);
  });

  /* forms: preview only */
  $$('[data-form]').forEach(function (wrap) {
    var form = $('form', wrap);
    if (!form) return;
    form.setAttribute('novalidate', '');
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var ok = true, first = null;
      $$('.field', form).forEach(function (f) {
        var i = f.querySelector('input,textarea');
        if (!i || !i.required) return;
        var v = i.value.trim(), bad = !v;
        if (i.type === 'tel') bad = v.replace(/\D/g, '').length < 10;
        f.classList.toggle('bad', bad);
        i.setAttribute('aria-invalid', String(bad));
        if (bad) { ok = false; first = first || i; }
      });
      if (!ok) { first.focus(); return; }
      var name = (form.elements.first_name && form.elements.first_name.value.trim()) || '';
      var d = $('.done', wrap);
      $('[data-done-name]', d).textContent = name ? ', ' + name : '';
      var parts = summary();
      $('[data-done-sent]', d).textContent = parts.length ? ' Your note would include: ' + parts.join('. ') + '.' : '';
      wrap.classList.add('sent');
      d.setAttribute('tabindex', '-1'); d.focus({ preventScroll: true });
    });
    $$('input,textarea', form).forEach(function (i) {
      i.addEventListener('input', function () { var f = i.closest('.field'); if (f) f.classList.remove('bad'); });
    });
  });

  /* open now, from the posted hours (Central time) */
  (function () {
    var els = $$('[data-open]');
    if (!els.length) return;
    var txt = 'Mon to Fri 8 AM to 6 PM, Sat 8 AM to 12 PM', open = false;
    try {
      var p = new Intl.DateTimeFormat('en-US', { timeZone: 'America/Chicago', weekday: 'short', hour: 'numeric', minute: 'numeric', hour12: false }).formatToParts(new Date());
      var o = {}; p.forEach(function (x) { o[x.type] = x.value; });
      var m = (Number(o.hour) % 24) * 60 + Number(o.minute), d = o.weekday;
      if (d === 'Sat') { open = m >= 480 && m < 720; txt = open ? 'Open now until 12 PM' : 'Closed now. Opens Monday at 8 AM'; }
      else if (d === 'Sun') { txt = 'Closed today. Opens Monday at 8 AM'; }
      else {
        open = m >= 480 && m < 1080;
        txt = open ? 'Open now until 6 PM' : (m < 480 ? 'Opens today at 8 AM' : (d === 'Fri' ? 'Closed now. Opens Saturday at 8 AM' : 'Closed now. Opens tomorrow at 8 AM'));
      }
    } catch (e) {}
    els.forEach(function (el) { el.classList.toggle('is-open', open); var t = el.querySelector('[data-open-text]'); if (t) t.textContent = txt; });
  })();

  /* reveal on scroll */
  var rv = $$('.rv');
  if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }); }, { rootMargin: '0px 0px -8% 0px' });
    rv.forEach(function (el) { io.observe(el); });
  } else rv.forEach(function (el) { el.classList.add('in'); });

  /* pinned phone bar steps aside while a form is on screen */
  var pin = $('.pin');
  if (pin && 'IntersectionObserver' in window) {
    var seen = new Set();
    var fo = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) seen.add(e.target); else seen.delete(e.target); });
      pin.classList.toggle('hide', seen.size > 0);
    }, { threshold: 0.15 });
    $$('[data-form],[data-checkin]').forEach(function (f) { fo.observe(f); });
  }
  sync();
})();
