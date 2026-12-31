/* LMR landing pages, round 3 additions. Loaded after lp-r2.js. */
(function () {
  var d = document;
  var $ = function (s, r) { return (r || d).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || d).querySelectorAll(s)); };

  /* Interaction events. Each tap is pushed to dataLayer and sent through gtag when a Google tag is on the page,
     so "are people really using this?" can be answered from Google Analytics or Google Ads once the page is live. */
  window.dataLayer = window.dataLayer || [];
  function track(action, label) {
    var ev = { event: 'lp_interaction', lp_action: action, lp_label: label || '', lp_page: d.body.getAttribute('data-ag') || '', lp_version: d.body.getAttribute('data-opt') || '' };
    window.dataLayer.push(ev);
    if (typeof window.gtag === 'function') window.gtag('event', 'lp_interaction', { lp_action: action, lp_label: ev.lp_label, lp_page: ev.lp_page, lp_version: ev.lp_version });
  }
  window.LMRtrack = track;
  function secOf(el) { var s = el.closest('section'); return s ? (s.id || (s.className.split(' ')[1] || 'section')) : (el.closest('header') ? 'top bar' : el.closest('footer') ? 'footer' : el.closest('.mbar') ? 'phone bar' : 'page'); }
  d.addEventListener('click', function (ev) {
    var t = ev.target; if (!t.closest) return;
    var el;
    if ((el = t.closest('[data-q]'))) return track('plan_question', el.getAttribute('data-q') + ': ' + el.textContent.trim());
    if ((el = t.closest('[data-road]'))) return track('plan_priority', el.textContent.trim());
    if ((el = t.closest('[role=tab]'))) return track('tab', el.getAttribute('data-label') || el.textContent.trim());
    if ((el = t.closest('.flip'))) return track('flip_card', ($('h3', el) || el).textContent.trim());
    if ((el = t.closest('a[href="#start"]'))) return track('cta_click', secOf(el) + ': ' + (el.getAttribute('data-label') || el.textContent.trim()));
    if ((el = t.closest('a[href="#plan"], a[href="#results"]'))) return track('jump_link', el.getAttribute('href'));
  });
  $$('.incl').forEach(function (li) {
    var seen = false;
    function open() { if (!seen) { seen = true; track('included_line', $('.inc-t', li).textContent.trim()); } }
    li.addEventListener('click', function () { li.classList.toggle('open'); open(); });
    li.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); li.classList.toggle('open'); open(); } });
    li.addEventListener('mouseenter', open);
  });
  $$('details').forEach(function (dt) {
    dt.addEventListener('toggle', function () { if (dt.open) track(secOf(dt) === 'faq' ? 'faq_open' : 'accordion_open', $('summary', dt).textContent.trim()); });
  });

  /* Sound familiar: ticking a wide row opens its fix below it, updates the line above and lights the call bar. */
  var list = $('[data-stuck3]');
  if (list) {
    var rows = $$('.srow', list), msg = $('#stuck-msg'), cta = $('#stuck-cta'), none = msg.textContent;
    function upd(changed) {
      var on = rows.filter(function (r) { return $('input', r).checked; });
      rows.forEach(function (r) { var c = $('input', r).checked; r.classList.toggle('on', c); r.classList.toggle('dim', on.length > 0 && !c); });
      msg.textContent = on.length === 0 ? none : on.length + (on.length === 1 ? ' of these sounds' : ' of these sound') + ' like your practice. ' + (on.length >= 4 ? 'That is common, and a strategy call sorts them into an order.' : 'The fix for each one is below it.');
      if (window.LMRcarry) window.LMRcarry('stuck', on.length ? 'Stuck on: ' + on.map(function (r) { return $('input', r).getAttribute('data-short'); }).join(', ') : '');
      if (changed && cta) { cta.classList.remove('pop'); void cta.offsetWidth; if (on.length) cta.classList.add('pop'); }
    }
    rows.forEach(function (r) { $('input', r).addEventListener('change', function () { upd(true); if ($('input', r).checked) track('checklist_tick', $('input', r).getAttribute('data-short')); }); });
    upd(false);
  }

  /* "Start here" row: if the chips cannot sit on one line beside the label, switch the row to its stacked look.
     Measured on load, after fonts arrive and on resize, so it holds for any chip wording and any screen width. */
  var picks = $$('.p3-pick');
  if (picks.length) {
    function pickUpd() {
      picks.forEach(function (el) {
        el.classList.remove('wrapped');
        var lab = $('.p3-lab', el), chips = $$('.chip', el);
        if (!lab || !chips.length || !el.offsetParent) return;
        var top = chips[0].offsetTop, oneRow = chips.every(function (c) { return Math.abs(c.offsetTop - top) < 4; });
        var beside = chips[0].getBoundingClientRect().top < lab.getBoundingClientRect().bottom;
        if (!(oneRow && beside)) el.classList.add('wrapped');
      });
    }
    window.LMRpickFit = pickUpd;
    pickUpd();
    window.addEventListener('resize', pickUpd);
    window.addEventListener('load', pickUpd);
    if (d.fonts && d.fonts.ready) d.fonts.ready.then(pickUpd);
  }

  /* Senior-led accounts: the faces fan out from behind the big circle as the block scrolls up the screen,
     and tuck back in when scrolling the other way. */
  var fans = $$('[data-fan]');
  if (fans.length && !(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches)) {
    var fanTick = false, fanSent = false;
    function fanUpd() {
      fanTick = false;
      var vh = window.innerHeight || d.documentElement.clientHeight;
      fans.forEach(function (el) {
        var r = el.getBoundingClientRect();
        var from = vh * 0.8, to = vh * 0.26; /* top of the block: starts near the bottom edge, done about a third of the way down */
        if (r.height > vh * 0.6) to = Math.max(vh - r.height - 40, vh * 0.12); /* short screens: finish while the whole block is in view */
        var p = (from - r.top) / (from - to);
        p = p < 0 ? 0 : p > 1 ? 1 : p;
        el.style.setProperty('--p', p.toFixed(3));
        if (p === 1 && !fanSent) { fanSent = true; track('team_fan_open', 'Senior-led accounts'); }
      });
    }
    function fanReq() { if (!fanTick) { fanTick = true; window.requestAnimationFrame(fanUpd); } }
    window.addEventListener('scroll', fanReq, { passive: true });
    window.addEventListener('resize', fanReq);
    fanUpd();
  }

  /* 2026 data: the bars grow as the chart scrolls up the screen, and shrink again when scrolling back. */
  var grows = $$('[data-grow]');
  if (grows.length && !(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches)) {
    var growTick = false, growSent = false;
    function growUpd() {
      growTick = false;
      var vh = window.innerHeight || d.documentElement.clientHeight;
      grows.forEach(function (el) {
        var r = el.getBoundingClientRect();
        var from = vh * 0.98, to = vh * 0.62; /* bottom edge of the chart: starts as it enters the screen, full height before it reaches the middle */
        var g = (from - r.bottom) / (from - to);
        g = g < 0 ? 0 : g > 1 ? 1 : g;
        el.style.setProperty('--g', g.toFixed(3));
        if (g === 1 && !growSent) { growSent = true; track('data_bars_grown', '2026 data'); }
      });
    }
    function growReq() { if (!growTick) { growTick = true; window.requestAnimationFrame(growUpd); } }
    window.addEventListener('scroll', growReq, { passive: true });
    window.addEventListener('resize', growReq);
    growUpd();
  }
})();
