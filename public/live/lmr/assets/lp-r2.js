/* LMR landing pages, round 2. Every tool works without a build step. */
(function () {
  var d = document;
  d.documentElement.classList.remove('nojs');
  var $ = function (s, r) { return (r || d).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || d).querySelectorAll(s)); };

  /* reveal on scroll */
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px' });
    $$('.rv').forEach(function (el) { io.observe(el); });
  } else { $$('.rv').forEach(function (el) { el.classList.add('in'); }); }

  /* what the visitor tapped carries into every form */
  var carry = {};
  function setCarry(key, text) {
    if (text) carry[key] = text; else delete carry[key];
    var parts = Object.keys(carry).map(function (k) { return carry[k]; });
    $$('.carry').forEach(function (c) {
      c.classList.toggle('on', parts.length > 0);
      var t = $('.carry-text', c); if (t) t.textContent = parts.join(' · ');
    });
    $$('input[name=context]').forEach(function (i) { i.value = parts.join(' | '); });
  }
  window.LMRcarry = setCarry;

  /* tabs */
  $$('[data-tabs]').forEach(function (root) {
    var tabs = $$('[role=tab]', root), panels = $$('[role=tabpanel]', root);
    function pick(i, focus) {
      tabs.forEach(function (t, j) { t.setAttribute('aria-selected', j === i ? 'true' : 'false'); t.tabIndex = j === i ? 0 : -1; });
      panels.forEach(function (p, j) { p.hidden = j !== i; });
      if (focus) tabs[i].focus();
    }
    tabs.forEach(function (t, i) {
      t.addEventListener('click', function () { pick(i); if (root.getAttribute('data-carry')) setCarry(root.getAttribute('data-carry'), t.textContent.trim()); });
      t.addEventListener('keydown', function (e) {
        if (e.key === 'ArrowRight') pick((i + 1) % tabs.length, true);
        if (e.key === 'ArrowLeft') pick((i + tabs.length - 1) % tabs.length, true);
      });
    });
    pick(0);
  });

  /* single-choice chip groups that only carry into the form */
  $$('[data-pick]').forEach(function (g) {
    var key = g.getAttribute('data-pick'), label = g.getAttribute('data-label') || '';
    $$('.chip', g).forEach(function (c) {
      c.addEventListener('click', function () {
        var was = c.getAttribute('aria-pressed') === 'true';
        $$('.chip', g).forEach(function (x) { x.setAttribute('aria-pressed', 'false'); });
        c.setAttribute('aria-pressed', was ? 'false' : 'true');
        setCarry(key, was ? '' : label + c.textContent.trim());
      });
    });
  });

  /* Option A: plan builder */
  var pb = $('[data-planbuilder]');
  if (pb) {
    var data = JSON.parse($('#plan-data').textContent);
    var state = { who: null, goal: null, now: null };
    var steps = $$('[data-step]', pb), bar = $('.progress i', pb), lab = $('.steplabel', pb);
    function show(n) {
      steps.forEach(function (s, i) { s.hidden = i !== n; });
      bar.style.width = ((n + 1) / steps.length * 100) + '%';
      lab.textContent = n < 3 ? 'Question ' + (n + 1) + ' of 3' : 'Your plan is ready';
      var h = $('h3, legend', steps[n]); if (h && n > 0) { h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true }); }
    }
    function render() {
      var r = data.roads[state.goal || data.defaultGoal];
      $('#plan-title').textContent = r.title;
      $('#plan-for').textContent = state.who ? 'Built for a ' + data.who[state.who].toLowerCase() + '.' : '';
      $$('#plan-road li').forEach(function (li, i) {
        $('.wk', li).textContent = r.steps[i][0]; $('h4', li).textContent = r.steps[i][1]; $('p', li).textContent = r.steps[i][2];
      });
      $('#plan-outcome').textContent = r.outcome;
      $('#plan-start').textContent = state.now ? data.now[state.now][1] : '';
      $('#plan-case').textContent = r.proof;
      $('#plan-mix').textContent = r.mix;
      var live = $('#plan-live'); if (live) live.textContent = 'Plan updated: ' + r.title;
      var parts = [];
      if (state.who) parts.push(data.who[state.who]);
      if (state.goal) parts.push('Goal: ' + r.short);
      if (state.now) parts.push('Now: ' + data.now[state.now][0]);
      setCarry('plan', parts.join(', '));
    }
    $$('[data-q]', pb).forEach(function (b) {
      b.addEventListener('click', function () {
        var q = b.getAttribute('data-q'), v = b.getAttribute('data-v');
        state[q] = v;
        $$('[data-q="' + q + '"]', pb).forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
        render();
        var idx = ['who', 'goal', 'now'].indexOf(q);
        /* the chosen answer shows for a moment before the next question */
        setTimeout(function () { show(idx + 1); }, 320);
        if (idx === 2) { var t = $('#plan-result') || $('#plan'); if (t && window.innerWidth < 900) t.scrollIntoView({ behavior: 'smooth' }); }
      });
    });
    $$('[data-back]', pb).forEach(function (b) { b.addEventListener('click', function () { show(+b.getAttribute('data-back')); }); });
    /* roadmap tabs under the hero also switch the plan */
    $$('[data-road]').forEach(function (b) {
      b.addEventListener('click', function () {
        state.goal = b.getAttribute('data-road');
        $$('[data-road]').forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
        $$('[data-q="goal"]', pb).forEach(function (x) { x.setAttribute('aria-pressed', x.getAttribute('data-v') === state.goal ? 'true' : 'false'); });
        render();
      });
    });
    show(0);
    $('#plan-nojs').hidden = true; $('#plan-js').hidden = false;
    render(); setCarry('plan', '');
  }

  /* Option B: lead estimator */
  var est = $('[data-estimator]');
  if (est) {
    var themes = JSON.parse($('#est-data').textContent);
    var sel = $('select', est), rng = $('input[type=range]', est);
    var fmt = function (n) { return n.toLocaleString('en-US'); };
    function calc() {
      var t = themes[sel.value], b = +rng.value;
      var lo = Math.floor(b / t.hi), hi = Math.floor(b / t.lo);
      $('#est-budget').textContent = '$' + fmt(b);
      $('#est-leads').textContent = lo === hi ? hi : lo + ' to ' + hi;
      $('#est-cpl').textContent = '$' + t.lo + ' to $' + t.hi;
      $('#est-clients').textContent = Math.round(lo * 0.4) + ' to ' + Math.round(hi * 0.4);
      $('#est-n').textContent = t.n;
      $('#est-theme').textContent = t.name.toLowerCase();
      var bars = $$('.bars i', est), max = 10000 / 53;
      bars.forEach(function (bar, i) {
        var v = (i + 1) / bars.length; bar.style.height = Math.max(10, v * 100) + '%';
        bar.classList.toggle('on', v <= Math.min(1, hi / max * 2.2) + 0.001);
      });
      rng.setAttribute('aria-valuetext', '$' + fmt(b) + ' a month');
    }
    var touched = false;
    function onChange() { calc(); touched = true; setCarry('est', 'Estimate: ' + themes[sel.value].name + ', $' + fmt(+rng.value) + ' a month in ad spend'); }
    sel.addEventListener('change', onChange); rng.addEventListener('input', onChange);
    calc();
  }

  /* Option B (SEO): title and description checker */
  var ck = $('[data-checker]');
  if (ck) {
    var kw = $('#ck-kw'), ti = $('#ck-title'), de = $('#ck-desc');
    var ctas = ['call', 'book', 'schedule', 'contact', 'request', 'get started', 'reach out', 'learn more', 'free consult'];
    function set(id, ok, msg) { var li = $(id); li.className = ok === null ? '' : (ok ? 'pass' : 'fail'); $('span', li).textContent = msg; }
    function run() {
      var k = kw.value.trim().toLowerCase(), t = ti.value.trim(), m = de.value.trim();
      $('#ck-tn').textContent = t.length + ' / 60'; $('#ck-dn').textContent = m.length + ' / 155';
      $('#serp-t').textContent = t || 'Your page title shows here'; $('#serp-d').textContent = m || 'Your description shows here. Type in the boxes to see how your page would look in a Google result.';
      if (!t && !m) { ['#c1', '#c2', '#c3', '#c4'].forEach(function (i) { $(i).className = ''; }); return; }
      set('#c1', t.length >= 50 && t.length <= 60, t.length < 50 ? 'Title is ' + t.length + ' characters. Aim for 50 to 60 so Google shows all of it.' : t.length > 60 ? 'Title is ' + t.length + ' characters. Google may cut it off after about 60.' : 'Title length is right at ' + t.length + ' characters.');
      set('#c2', m.length >= 120 && m.length <= 155, m.length < 120 ? 'Description is ' + m.length + ' characters. Aim for 120 to 155.' : m.length > 155 ? 'Description is ' + m.length + ' characters. Google may cut it off after about 155.' : 'Description length is right at ' + m.length + ' characters.');
      var words = k.split(/\s+/).filter(Boolean), inT = words.every(function (x) { return t.toLowerCase().indexOf(x) > -1; }), inM = words.every(function (x) { return m.toLowerCase().indexOf(x) > -1; });
      set('#c3', k ? (inT && inM) : null, !k ? 'Add your target keyword above to check where it appears.' : !inT ? 'Your keyword is missing from the title.' : !inM ? 'Your keyword is in the title but missing from the description.' : 'Your keyword is in the title and the description.');
      var has = ctas.some(function (c) { return m.toLowerCase().indexOf(c) > -1; });
      set('#c4', m ? has : null, !m ? 'Add a description to check for a next step.' : has ? 'The description tells people what to do next.' : 'The description has no next step. Add one, such as "Book a free consult".');
      var pass = $$('.chk li.pass', ck).length;
      $('#ck-live').textContent = pass + ' of 4 checks passed';
      setCarry('ck', 'SEO check' + (k ? ' for "' + kw.value.trim() + '"' : '') + ': ' + pass + ' of 4 passed');
    }
    [kw, ti, de].forEach(function (i) { i.addEventListener('input', run); });
    $('#ck-sample').addEventListener('click', function () {
      kw.value = 'anxiety therapist denver'; ti.value = 'Anxiety Therapy | Home'; de.value = 'We are a counseling practice offering many services for adults, teens and couples.'; run();
    });
  }

  /* Option C: stuck checklist */
  var st = $('[data-stuck]');
  if (st) {
    var boxes = $$('input[type=checkbox]', st), fixes = $$('.fixes li');
    function upd() {
      var on = boxes.filter(function (b) { return b.checked; });
      fixes.forEach(function (f, i) { f.classList.toggle('hit', boxes[i].checked); f.classList.toggle('dim', on.length > 0 && !boxes[i].checked); });
      var msg = on.length === 0 ? st.getAttribute('data-none') : on.length + (on.length === 1 ? ' of these sounds' : ' of these sound') + ' like your practice. ' + (on.length >= 4 ? 'That is common, and a strategy call sorts them into an order.' : 'Each one has a known fix, shown below.');
      $$('.stuck-count').forEach(function (e) { e.textContent = msg; });
      setCarry('stuck', on.length ? 'Stuck on: ' + on.map(function (b) { return b.getAttribute('data-short'); }).join(', ') : '');
      $$('.stuck-go').forEach(function (b) { b.hidden = on.length === 0; });
    }
    boxes.forEach(function (b) { b.addEventListener('change', upd); });
    upd();
  }

  /* flip cards: tap toggles, hover and focus flip through CSS */
  $$('.flip').forEach(function (f) { f.addEventListener('click', function () { f.setAttribute('aria-pressed', f.getAttribute('aria-pressed') === 'true' ? 'false' : 'true'); }); });

  /* images hosted on marketinglmr.com: fall back to initials or names if one does not load */
  function imgFail(im) {
    var p = im.parentNode; if (!p) return;
    if (p.classList.contains('mlogo')) { var m = p.closest('.marquee'); if (m && !m.getAttribute('data-fb')) { m.setAttribute('data-fb', '1'); var names = JSON.parse(m.getAttribute('data-names')); var h = names.concat(names).map(function (n) { return '<span class="mlogo txt">' + n + '</span>'; }).join(''); $('.track', m).innerHTML = h; } return; }
    if (p.getAttribute('data-ini')) { p.classList.add('noimg'); p.appendChild(d.createTextNode(p.getAttribute('data-ini'))); return; }
    im.style.display = 'none';
  }
  $$('img[data-fb], .mlogo img').forEach(function (im) {
    if (im.complete && im.naturalWidth === 0 && im.currentSrc) imgFail(im);
    im.addEventListener('error', function () { imgFail(im); });
  });

  /* bid or skip */
  var bids = $('[data-bids]');
  if (bids) {
    var rows = $$('li', bids), right = 0, done = 0;
    rows.forEach(function (li) {
      $$('button', li).forEach(function (b) {
        b.addEventListener('click', function () {
          if (li.classList.contains('right') || li.classList.contains('wrong')) return;
          var ok = b.getAttribute('data-g') === li.getAttribute('data-a');
          li.classList.add(ok ? 'right' : 'wrong'); b.setAttribute('aria-pressed', 'true');
          $$('button', li).forEach(function (x) { x.disabled = true; });
          var w = $('.why', li); w.hidden = false; $('b', w).textContent = (ok ? 'Same call we would make.' : 'We would ' + li.getAttribute('data-a') + ' this one.');
          done++; if (ok) right++;
          $('#bid-score').textContent = done === rows.length ? 'You matched us on ' + right + ' of ' + rows.length + '. ' + (right >= 5 ? 'You have good instincts. We will bring the search terms report to the call.' : 'Every skipped click is budget back for the right ones. We will show you yours on the call.') : right + ' of ' + done + ' so far.';
          setCarry('bid', 'Bid or skip: ' + right + ' of ' + done);
        });
      });
    });
  }

  /* HubSpot form, same embed as the live pages. Loads near the screen, on a click toward #start, or after 3 seconds. */

  /* Off the live hostname (previews, local copies) the form shows but cannot send, so a test never makes a real lead. */
  function lockPreview(box) {
    var docs = [d]; $$('iframe', box).forEach(function (f) { try { if (f.contentDocument) docs.push(f.contentDocument); } catch (e) {} });
    docs.forEach(function (doc) {
      Array.prototype.forEach.call(doc.querySelectorAll('form'), function (f) { if (doc !== d || box.contains(f)) f.addEventListener('submit', function (e) { e.preventDefault(); e.stopImmediatePropagation(); }, true); });
      Array.prototype.forEach.call(doc.querySelectorAll('input[type=submit],button[type=submit]'), function (b) { if (doc !== d || box.contains(b)) { b.disabled = true; b.value = 'Preview: sending is switched off'; if (b.tagName === 'BUTTON') b.textContent = 'Preview: sending is switched off'; } });
    });
    box.setAttribute('data-preview-locked', '1');
  }
  var cfg = window.LMR_HS, hsBoxes = $$('.hs');
  if (cfg && hsBoxes.length) {
    var started = false, tries = 0;
    function fail() { started = false; hsBoxes.forEach(function (box) { if (box.classList.contains('is-made')) return; var w = $('.wait', box); if (!w) return; w.textContent = 'The form is taking longer than usual. '; var r = d.createElement('button'); r.type = 'button'; r.className = 'retry'; r.textContent = 'Try again'; r.addEventListener('click', function () { w.textContent = 'Loading the form…'; load(); }); w.appendChild(r); }); }
    function make() { hsBoxes.forEach(function (box) { if (box.classList.contains('is-made')) return; box.classList.add('is-made'); window.hbspt.forms.create({ region: cfg.region, portalId: cfg.portalId, formId: cfg.formId, target: '#' + box.id, redirectUrl: cfg.redirectUrl, onFormReady: function () { box.classList.add('is-ready'); if (!cfg.live) lockPreview(box); } }); }); }
    function check() { if (window.hbspt && window.hbspt.forms) { make(); return; } tries++; if (tries > 60) { fail(); return; } setTimeout(check, 200); }
    function load() { if (started) return; started = true; tries = 0; if (window.hbspt) { check(); return; } var s = d.createElement('script'); s.src = 'https://js.hsforms.net/forms/embed/v2.js'; s.charset = 'utf-8'; s.async = true; s.onload = check; s.onerror = fail; d.head.appendChild(s); }
    if ('IntersectionObserver' in window) { var hio = new IntersectionObserver(function (es) { es.forEach(function (x) { if (x.isIntersecting) { hio.disconnect(); load(); } }); }, { rootMargin: '900px 0px' }); hsBoxes.forEach(function (b) { hio.observe(b); }); }
    var later = function () { setTimeout(load, 3000); };
    if (d.readyState === 'complete') later(); else window.addEventListener('load', later);
    d.addEventListener('click', function (ev) { if (ev.target.closest && ev.target.closest('a[href="#start"]')) load(); });
  }
})();
