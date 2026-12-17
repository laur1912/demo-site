/* Emerge Therapies landing pages: interactions. Preview build: forms send nothing and nothing is tracked. */
(function () {
  var d = document, root = d.documentElement;
  root.classList.add('js');
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function $(s, c) { return (c || d).querySelector(s); }
  function $$(s, c) { return Array.prototype.slice.call((c || d).querySelectorAll(s)); }

  /* ---------- What the visitor tapped, carried into every form on the page ---------- */
  var picks = {};            // key -> text line for the "How can we help you?" box
  var order = [];
  function setPick(key, label, value) {
    if (value == null || value === '') { delete picks[key]; order = order.filter(function (k) { return k !== key; }); }
    else { picks[key] = label + ': ' + value; if (order.indexOf(key) < 0) order.push(key); }
    syncForms();
  }
  function syncForms() {
    var lines = order.map(function (k) { return picks[k]; });
    $$('form[data-lead]').forEach(function (f) {
      var ta = $('textarea[name="message"]', f);
      if (ta) {
        var own = ta.dataset.own || '';
        ta.value = lines.join('\n') + (lines.length && own ? '\n' : '') + own;
      }
      var box = $('.picked', f);
      if (box) {
        box.innerHTML = '';
        order.forEach(function (k) { var s = d.createElement('span'); s.textContent = picks[k].split(': ').slice(1).join(': '); box.appendChild(s); });
        box.hidden = !order.length;
      }
    });
  }
  function setInsurance(plan) {
    $$('form[data-lead] select[name="insurance"]').forEach(function (sel) {
      var hit = false;
      $$('option', sel).forEach(function (o) { if (o.value === plan) hit = true; });
      if (hit) sel.value = plan;
    });
    $$('[data-plan]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.plan === plan)); });
    $$('[data-plan-note]').forEach(function (n) { n.textContent = plan ? plan + ' is added to your request. We verify your benefits before treatment starts.' : ''; });
  }

  /* ---------- Chips: single-choice groups that fill the form ---------- */
  $$('[data-group]').forEach(function (group) {
    var key = group.dataset.group, label = group.dataset.label || key, out = group.dataset.out ? d.getElementById(group.dataset.out) : null;
    $$('button', group).forEach(function (b) {
      b.setAttribute('aria-pressed', 'false');
      b.addEventListener('click', function () {
        var was = b.getAttribute('aria-pressed') === 'true';
        $$('button', group).forEach(function (x) { x.setAttribute('aria-pressed', 'false'); });
        b.setAttribute('aria-pressed', String(!was));
        setPick(key, label, was ? '' : (b.dataset.value || b.textContent.trim()));
        if (out) out.textContent = was ? '' : (b.dataset.say || '');
      });
    });
  });
  $$('[data-plan]').forEach(function (b) {
    b.setAttribute('aria-pressed', 'false');
    b.addEventListener('click', function () { setInsurance(b.getAttribute('aria-pressed') === 'true' ? '' : b.dataset.plan); });
  });

  /* ---------- Reason cards: tap to read more and add to the request ---------- */
  $$('.card').forEach(function (card) {
    var btn = $('.card__b', card), body = $('p', card); if (!btn || !body) return;
    btn.setAttribute('aria-expanded', 'false');
    btn.addEventListener('click', function () {
      var on = !card.classList.contains('on');
      $$('.card', card.parentNode).forEach(function (c) { c.classList.remove('on'); var b = $('.card__b', c); if (b) b.setAttribute('aria-expanded', 'false'); });
      if (on) { card.classList.add('on'); btn.setAttribute('aria-expanded', 'true'); }
      setPick('reason', 'What brought me here', on ? btn.firstChild.textContent.trim() : '');
    });
  });

  /* ---------- Tabs (visit timeline, compare, steps, clinics, paths) ---------- */
  $$('[data-tabs]').forEach(function (wrap) {
    var tabs = $$('[role="tab"]', wrap), panels = $$('[role="tabpanel"]', wrap), key = wrap.dataset.tabs, label = wrap.dataset.label;
    var sun = wrap.querySelector('.arc__sun');
    function show(i, focus, user) {
      tabs.forEach(function (t, n) { t.setAttribute('aria-selected', String(n === i)); t.tabIndex = n === i ? 0 : -1; });
      panels.forEach(function (p, n) { p.hidden = n !== i; });
      if (sun) { var f = tabs.length > 1 ? i / (tabs.length - 1) : 1; sun.style.transform = 'translate(' + (f * 86) + '%,' + (-Math.sin(f * Math.PI * 0.5 + 0.0001) * 62) + '%)'; }
      if (focus) tabs[i].focus();
      if (user && label) setPick(key, label, tabs[i].dataset.value || tabs[i].textContent.trim());
    }
    tabs.forEach(function (t, i) {
      t.addEventListener('click', function () { show(i, false, true); });
      t.addEventListener('keydown', function (e) {
        var n = e.key === 'ArrowRight' ? i + 1 : e.key === 'ArrowLeft' ? i - 1 : e.key === 'Home' ? 0 : e.key === 'End' ? tabs.length - 1 : -1;
        if (n < 0 && e.key !== 'ArrowLeft') return; e.preventDefault(); show((n + tabs.length) % tabs.length, true, true);
      });
    });
    $$('[data-next]', wrap).forEach(function (b) { b.addEventListener('click', function () { var cur = tabs.findIndex(function (t) { return t.getAttribute('aria-selected') === 'true'; }); show(Math.min(cur + 1, tabs.length - 1), true, true); }); });
    show(0, false, false);
  });

  /* ---------- Self-check ---------- */
  $$('[data-check]').forEach(function (box) {
    var qs = $$('.q', box), out = $('.check__out', box), sun = $('.arc__sun', box), ans = [];
    var texts = JSON.parse(box.dataset.check);
    function render() {
      var done = ans.filter(function (a) { return a; }).length, yes = ans.filter(function (a) { return a === 'Yes'; }).length;
      if (sun) sun.style.transform = 'translate(' + (done / qs.length * 86) + '%,' + (-Math.sin(done / qs.length * Math.PI * 0.5) * 62) + '%)';
      var h = $('h3', out), p = $('p', out), cta = $('.btn', out);
      if (done < qs.length) { h.textContent = texts.wait[0]; p.textContent = (qs.length - done) + (qs.length - done === 1 ? ' question' : ' questions') + ' to go. ' + texts.wait[1]; cta.hidden = true; }
      else { var r = yes >= 2 ? texts.yes : texts.other; h.textContent = r[0]; p.textContent = r[1]; cta.hidden = false; setPick('check', 'Self-check answers', ans.join(', ')); }
    }
    qs.forEach(function (q, i) {
      $$('.yn', q).forEach(function (b) {
        b.setAttribute('aria-pressed', 'false');
        b.addEventListener('click', function () { $$('.yn', q).forEach(function (x) { x.setAttribute('aria-pressed', 'false'); }); b.setAttribute('aria-pressed', 'true'); ans[i] = b.textContent.trim(); render(); });
      });
    });
    render();
  });

  /* ---------- Exclusive accordions ---------- */
  $$('.acc[data-one]').forEach(function (acc) {
    var all = $$('details', acc);
    all.forEach(function (dt) { dt.addEventListener('toggle', function () { if (dt.open) all.forEach(function (o) { if (o !== dt) o.open = false; }); }); });
  });

  /* ---------- Count-up numbers ---------- */
  function countUp(el) {
    var to = parseFloat(el.dataset.to), dec = (el.dataset.to.split('.')[1] || '').length, suf = el.dataset.suf || '';
    if (reduce) { el.textContent = to.toFixed(dec) + suf; return; }
    var t0 = null; function step(t) { if (!t0) t0 = t; var k = Math.min((t - t0) / 1100, 1); el.textContent = (to * (1 - Math.pow(1 - k, 3))).toFixed(dec) + suf; if (k < 1) requestAnimationFrame(step); }
    requestAnimationFrame(step);
  }

  /* ---------- Reveal on scroll ---------- */
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (!e.isIntersecting) return; e.target.classList.add('in'); $$('[data-to]', e.target).forEach(countUp); io.unobserve(e.target); }); }, { threshold: 0.12 });
    $$('.rise').forEach(function (el) { io.observe(el); });
  } else { $$('.rise').forEach(function (el) { el.classList.add('in'); }); }

  /* ---------- Lead forms: two short steps, preview only ---------- */
  $$('form[data-lead]').forEach(function (f) {
    var steps = $$('.fstep', f), bar = $('.prog__bar i', f), lab = $('.prog span', f), cur = 0;
    var ta = $('textarea[name="message"]', f);
    if (ta) ta.addEventListener('input', function () { var lines = order.map(function (k) { return picks[k]; }).join('\n'); ta.dataset.own = ta.value.indexOf(lines) === 0 ? ta.value.slice(lines.length).replace(/^\n/, '') : ta.value; });
    function go(n) { cur = n; steps.forEach(function (s, i) { s.hidden = i !== n; }); if (bar) bar.style.transform = 'scaleX(' + ((n + 1) / steps.length) + ')'; if (lab) lab.textContent = 'Step ' + (n + 1) + ' of ' + steps.length; var first = $('input,select,textarea', steps[n]); if (first && n > 0) first.focus(); }
    function valid(step) {
      var ok = true;
      $$('[required]', step).forEach(function (i) {
        var good = i.type === 'checkbox' ? i.checked : i.value.trim() !== '';
        if (good && i.type === 'email') good = /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(i.value.trim());
        if (good && i.type === 'tel') good = i.value.replace(/\D/g, '').length >= 10;
        var w = i.closest('.fld'); if (w) w.classList.toggle('bad', !good); i.setAttribute('aria-invalid', String(!good)); if (!good && ok) { i.focus(); ok = false; }
      });
      return ok;
    }
    $$('[data-fnext]', f).forEach(function (b) { b.addEventListener('click', function () { if (valid(steps[cur])) go(cur + 1); }); });
    $$('[data-fback]', f).forEach(function (b) { b.addEventListener('click', function () { go(cur - 1); }); });
    f.addEventListener('submit', function (e) {
      e.preventDefault(); if (!valid(steps[cur])) return;
      var data = new FormData(f), sum = [];
      ['firstname', 'lastname', 'email', 'phone', 'insurance', 'message'].forEach(function (k) { if (data.get(k)) sum.push(k + ': ' + data.get(k)); });
      var done = $('.fdone', f.parentNode); steps.forEach(function (s) { s.hidden = true; }); var pr = $('.prog', f); if (pr) pr.hidden = true;
      done.hidden = false; $('pre', done).textContent = sum.join('\n'); done.focus();
    });
    go(0);
  });
  syncForms();
})();
