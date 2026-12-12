/* Abri round 2 landing pages (LMR design preview, Dec 12 2026).
   Nothing here sends data anywhere: no fetch, no cookies, no tracking. Forms show a preview message.
   Every interaction on the page writes one line into "What we'll know before we call" (the carry box),
   which travels with the form so the intake team does not have to ask twice. */
(function(){
  'use strict';
  var d = document, de = d.documentElement;
  de.classList.remove('no-js');
  var RM = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (RM) de.classList.add('rm');
  function $(s, r){ return (r || d).querySelector(s); }
  function $$(s, r){ return [].slice.call((r || d).querySelectorAll(s)); }
  function esc(s){ return String(s).replace(/[&<>"]/g, function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]; }); }
  function ph(s){ return esc(s).replace(/\[CONFIRM:([^\]]*)\]/g, '<span class="ph">[CONFIRM:$1]</span>'); }

  /* ---------- carry box ---------- */
  var C = { order: [], map: {} };
  function cset(k, label, val, flash){
    if (!val){ if (C.map[k]){ delete C.map[k]; C.order.splice(C.order.indexOf(k), 1); } }
    else { if (!C.map[k]) C.order.push(k); C.map[k] = { l: label, v: val, fresh: flash !== false }; }
    render();
  }
  function render(){
    $$('[data-carry]').forEach(function(box){
      var ul = $('.carry__list', box), em = $('.carry__empty', box), n = $('.carry__count', box);
      ul.innerHTML = C.order.map(function(k){
        var it = C.map[k];
        return '<li class="' + (it.fresh ? 'new' : '') + '"><span><b>' + esc(it.l) + ':</b> ' + esc(it.v) + '</span><button type="button" class="carry__x" data-unc="' + esc(k) + '" aria-label="Remove ' + esc(it.l) + '">&times;</button></li>';
      }).join('');
      if (em) em.hidden = C.order.length > 0;
      if (n){ n.textContent = C.order.length; n.hidden = !C.order.length; }
    });
    C.order.forEach(function(k){ C.map[k].fresh = false; });
    $$('[data-ncount]').forEach(function(x){ x.textContent = C.order.length || ''; });
  }
  var UNDO = {};
  d.addEventListener('click', function(e){
    var x = e.target.closest('[data-unc]'); if (!x) return;
    var k = x.getAttribute('data-unc');
    $$('[data-ck="' + k + '"]').forEach(function(i){ if (i.tagName === 'SELECT') i.value = ''; else i.checked = false; });
    $$('[data-add-k="' + k + '"]').forEach(function(b){ b.setAttribute('aria-pressed', 'false'); });
    if (UNDO[k]) UNDO[k]();
    cset(k, '', '');
    syncAll();
  });

  /* ---------- generic inputs: data-ck="key" data-cl="Label" ---------- */
  function labelOf(i){
    if (i.tagName === 'SELECT'){ var o = i.options[i.selectedIndex]; return i.value ? o.text : ''; }
    return i.getAttribute('data-label') || i.value;
  }
  function collect(k){
    var els = $$('[data-ck="' + k + '"]'), vals = [], lab = '';
    els.forEach(function(i){
      lab = lab || i.getAttribute('data-cl');
      if (i.tagName === 'SELECT') return;
      if (i.checked){ var v = labelOf(i); if (vals.indexOf(v) < 0) vals.push(v); }
    });
    if (!vals.length){ var s = els.filter(function(i){ return i.tagName === 'SELECT' && i.value; })[0]; if (s) vals.push(labelOf(s)); }
    cset(k, lab, vals.join('; '));
  }
  d.addEventListener('change', function(e){
    var i = e.target, k = i.getAttribute && i.getAttribute('data-ck'); if (!k) return;
    // keep twins in sync (same key + value anywhere on the page)
    $$('[data-ck="' + k + '"]').forEach(function(t){
      if (t === i) return;
      if (i.tagName === 'SELECT'){ if (t.type === 'radio') t.checked = (t.value === i.value); else if (t.tagName === 'SELECT') t.value = i.value; }
      else if (t.tagName === 'SELECT'){ if (i.type === 'radio' && i.checked) t.value = i.value; }
      else if (t.value === i.value) t.checked = i.checked;
    });
    collect(k);
    syncAll();
  });

  /* ---------- toggle buttons: data-add-k / data-add-l / data-add-v ---------- */
  d.addEventListener('click', function(e){
    var b = e.target.closest('[data-add-k]'); if (!b) return;
    var k = b.getAttribute('data-add-k'), v = b.getAttribute('data-add-v');
    var on = b.getAttribute('aria-pressed') !== 'true';
    $$('[data-add-k="' + k + '"][data-add-v="' + v.replace(/"/g, '\\"') + '"]').forEach(function(t){ t.setAttribute('aria-pressed', on ? 'true' : 'false'); });
    var vals = [];
    $$('[data-add-k="' + k + '"][aria-pressed=true]').forEach(function(t){ var x = t.getAttribute('data-add-v'); if (vals.indexOf(x) < 0) vals.push(x); });
    cset(k, b.getAttribute('data-add-l'), vals.join('; '));
    var lbl = b.getAttribute('data-on-text');
    if (lbl){ var off = b.getAttribute('data-off-text') || b.textContent; b.setAttribute('data-off-text', off); }
    $$('[data-add-k="' + k + '"]').forEach(function(t){
      var ont = t.getAttribute('data-on-text'), offt = t.getAttribute('data-off-text');
      if (ont && offt) t.textContent = t.getAttribute('aria-pressed') === 'true' ? ont : offt;
    });
  });

  /* ---------- insurance: plan details used by the checker and the form note ---------- */
  var PLANS = {
    kaiser: ['Kaiser Permanente', 'In network', 'Abri is in network with Kaiser Permanente, including Kaiser Medicare. Your intake team confirms your benefits before the first session.'],
    pacific: ['PacificSource', 'In network', 'Abri is in network with PacificSource commercial plans. PacificSource Medicare is not accepted.'],
    legacy: ['Legacy Employee Health Plan', 'In network', 'The Legacy Employee Health Plan (administered by PacificSource) is accepted.'],
    aetna: ['Aetna', 'Listed as in network', 'Abri\'s insurance page lists Aetna as accepted. [CONFIRM: Aetna is on the live insurance page, but earlier brand notes say Abri is not in network with Aetna. Confirm before launch]'],
    regence: ['Regence BlueCross BlueShield', 'Listed as in network', 'Abri\'s insurance page lists Regence BCBS as accepted. [CONFIRM: Regence is on the live insurance page, but earlier brand notes say Abri is not in network with Regence. Confirm before launch]'],
    careoregon: ['CareOregon (OHP)', 'In network, OHP primary only', 'CareOregon is accepted when OHP is your primary insurance. If you have another plan first, ask the intake team how that works.'],
    trillium: ['Trillium (OHP)', 'In network, OHP primary only', 'Trillium is accepted when OHP is your primary insurance.'],
    other: ['Another plan', 'Out of network', 'Abri is out of network with other plans. Many plans pay back part of the cost: Abri helps streamline out-of-network reimbursement, and the intake team can check your out-of-network benefits with you.'],
    self: ['Self-pay options', 'No insurance needed', 'You can use self-pay options and keep therapy off your insurance record. You get a Good Faith Estimate before you start. [CONFIRM: self-pay fee per session]'],
    unsure: ['Not sure yet', 'We can check', 'That is fine. Share your plan name on the call and the intake team will check your benefits with you.']
  };
  function insOut(v){
    var p = PLANS[v]; if (!p) return '';
    return '<span class="ok">' + esc(p[1]) + '</span><h3>' + esc(p[0]) + '</h3><p>' + ph(p[2]) + '</p>';
  }
  function syncIns(){
    var s = $('[data-ck="ins"]:checked') || $('select[data-ck="ins"]');
    var v = s ? s.value : '';
    $$('[data-insnote]').forEach(function(n){ n.innerHTML = v ? '<div class="carry" style="background:var(--cream);border-style:solid">' + insOut(v) + '</div>' : ''; });
    $$('[data-insout]').forEach(function(n){
      n.innerHTML = v ? insOut(v) + '<p style="margin-top:14px"><a class="btn btn--sm" href="#start" data-go>Add this to my request</a></p><p class="note-sm" style="margin-top:8px">Added to "What we\'ll know before we call".</p>' : n.getAttribute('data-empty');
    });
    $$('.plan').forEach(function(l){ var i = $('input', l); l.classList.toggle('on', !!(i && i.checked)); });
  }

  /* ---------- matcher ---------- */
  function syncMatcher(){
    $$('[data-matcher]').forEach(function(m){
      var keys = $$('input[data-k]:checked', m).map(function(i){ return i.getAttribute('data-k'); });
      var openOnly = $('[data-openonly]', m); openOnly = openOnly && openOnly.checked;
      var cards = $$('.tcard', m), shown = 0, fits = 0, all = m.getAttribute('data-all') === '1';
      cards.forEach(function(c){
        var f = (c.getAttribute('data-f') || '').split(' '), score = 0;
        keys.forEach(function(k){ if (f.indexOf(k) > -1) score++; });
        $$('.tags span[data-k]', c).forEach(function(s){ s.classList.toggle('hit', keys.indexOf(s.getAttribute('data-k')) > -1); });
        var isOpen = c.getAttribute('data-open') === '1';
        var show = (!keys.length || score > 0 || all) && (!openOnly || isOpen);
        c.hidden = !show;
        c.classList.toggle('fit', keys.length > 0 && score > 0);
        var fl = $('.fitlabel', c); if (fl) fl.textContent = keys.length && score ? (score > 1 ? 'Fits ' + score + ' of your picks' : 'Fits one of your picks') : '';
        c.style.order = String(100 - score * 10 - (isOpen ? 1 : 0));
        if (show){ shown++; if (score) fits++; }
      });
      var meta = $('[data-meta]', m);
      if (meta) meta.textContent = keys.length ? (fits + ' therapist' + (fits === 1 ? '' : 's') + ' focus on what you picked' + (openOnly ? ', with openings listed' : '')) : (shown + ' therapists' + (openOnly ? ' listed with immediate openings' : '') + '. Pick a focus to narrow it down.');
      if (!shown && meta) meta.textContent = 'No one matches every filter. Turn off "openings only" or ask the intake team, they know who has time.';
    });
  }

  function syncAll(){ syncIns(); syncMatcher(); }
  d.addEventListener('change', function(e){ if (e.target.closest('[data-matcher]') && e.target.hasAttribute('data-openonly')){ syncMatcher(); cset('openonly', 'Wants', e.target.checked ? 'a therapist with openings now' : ''); } });

  /* ---------- multi-step form ---------- */
  $$('[data-steps]').forEach(function(f){
    var steps = $$('.step', f), cur = 0, lab = $('[data-steplabel]', f), bars = $$('.prog i', f);
    function show(n, focus){
      cur = Math.max(0, Math.min(n, steps.length - 1));
      steps.forEach(function(s, i){ s.hidden = i !== cur; s.classList.toggle('enter', i === cur); });
      if (lab) lab.textContent = 'Step ' + (cur + 1) + ' of ' + steps.length;
      bars.forEach(function(b, i){ b.classList.toggle('on', i <= cur); });
      if (focus){ var h = $('h2', steps[cur]); if (h){ h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true }); } }
    }
    f.addEventListener('click', function(e){
      if (e.target.closest('[data-next]')){ e.preventDefault(); show(cur + 1, true); }
      if (e.target.closest('[data-back]')){ e.preventDefault(); show(cur - 1, true); }
    });
    f.addEventListener('submit', function(e){
      e.preventDefault();
      if (cur < steps.length - 1){ show(cur + 1, true); return; }
      var fn = $('[name=first]', f), pn = $('[name=phone]', f), em = $('[name=email]', f), err = $('.f-err', f);
      var ok = fn.value.trim() && ((pn && pn.value.trim()) || (em && em.value.trim()));
      if (!ok){ err.classList.add('on'); (fn.value.trim() ? pn : fn).focus(); return; }
      err.classList.remove('on');
      var lines = [];
      $$('input,select,textarea', f).forEach(function(i){
        if (!i.name || i.hasAttribute('data-ck') || i.type === 'hidden' && !i.value) return;
        if ((i.type === 'checkbox' || i.type === 'radio') && !i.checked) return;
        if (!i.value) return;
        lines.push(({first:'First name',phone:'Phone',email:'Email',message:'Message',ad_group:'Ad group'}[i.name] || i.name) + ': ' + (i.tagName === 'SELECT' ? labelOf(i) : i.value));
      });
      C.order.forEach(function(k){ lines.push(C.map[k].l + ': ' + C.map[k].v); });
      $('.f-done pre', f).textContent = lines.join('\n');
      f.classList.add('sent');
      var dn = $('.f-done', f); dn.setAttribute('tabindex', '-1'); dn.focus({ preventScroll: true });
      dn.scrollIntoView({ block: 'nearest', behavior: RM ? 'auto' : 'smooth' });
    });
    f._show = show; f._cur = function(){ return cur; };
    show(0);
  });

  // any "go to form" link: scroll to the hero form and land on the contact step if they already told us things
  d.addEventListener('click', function(e){
    var a = e.target.closest('[data-go]'); if (!a) return;
    var f = $('#start'); if (!f) return;
    e.preventDefault();
    if (f._show && C.order.length && !f.classList.contains('sent')) f._show(f.querySelectorAll('.step').length - 1);
    f.scrollIntoView({ behavior: RM ? 'auto' : 'smooth', block: 'start' });
    setTimeout(function(){ var i = $('.step:not([hidden]) input:not([type=hidden]):not([type=checkbox]):not([type=radio]), .step:not([hidden]) select', f); if (i) i.focus({ preventScroll: true }); }, RM ? 0 : 500);
  });

  /* ---------- bilateral leaf demo ---------- */
  $$('[data-leaf]').forEach(function(box){
    var btn = $('[data-play]', box), t = $('.leaf-timer', box), after = $('.leaf-after', box), left = 0, iv = null;
    var LEN = +box.getAttribute('data-secs') || 30;
    function stop(done){
      box.classList.remove('on'); clearInterval(iv); iv = null;
      btn.textContent = done ? 'Try it again' : 'Start the leaf'; btn.setAttribute('aria-pressed', 'false');
      if (done && after) after.hidden = false;
      t.textContent = '';
    }
    function start(){
      box.classList.add('on'); left = LEN; btn.textContent = 'Pause'; btn.setAttribute('aria-pressed', 'true');
      t.textContent = left + 's';
      iv = setInterval(function(){ left--; t.textContent = left + 's'; if (left <= 0) stop(true); }, 1000);
    }
    btn.addEventListener('click', function(){ if (iv) stop(false); else start(); });
    $$('input[name=speed]', box).forEach(function(r){ r.addEventListener('change', function(){ box.style.setProperty('--dur', r.value + 's'); }); });
    if ('IntersectionObserver' in window){ new IntersectionObserver(function(es){ es.forEach(function(en){ if (!en.isIntersecting && iv) stop(false); }); }).observe(box); }
  });

  /* ---------- EMDR phases explorer (tabs with a progress line) ---------- */
  $$('[data-phx]').forEach(function(px){
    var btns = $$('.phx__btn', px), panels = $$('.phx__panel', px), fill = $('.phx__fill', px), cur = 0, seen = {};
    function go(i, focus){
      cur = (i + btns.length) % btns.length; seen[cur] = 1;
      btns.forEach(function(b, j){ b.setAttribute('aria-selected', j === cur ? 'true' : 'false'); b.tabIndex = j === cur ? 0 : -1; b.classList.toggle('done', j < cur); });
      panels.forEach(function(p, j){ p.hidden = j !== cur; p.classList.toggle('enter', j === cur); });
      if (fill){ var a = btns[0].getBoundingClientRect(), b = btns[cur].getBoundingClientRect(); fill.style.height = Math.max(0, b.top - a.top) + 'px'; }
      if (focus) btns[cur].focus();
      var rail = btns[cur].parentNode.parentNode;
      if (rail.scrollWidth > rail.clientWidth) rail.scrollTo({ left: btns[cur].parentNode.offsetLeft - 20, behavior: RM ? 'auto' : 'smooth' });
      var n = Object.keys(seen).length, p = $('[data-phseen]', px);
      if (p) p.textContent = n + ' of ' + btns.length + ' phases explored';
      if (n >= 3) cset('phseen', 'Read about EMDR phases', n + ' of ' + btns.length, false);
    }
    btns.forEach(function(b, i){
      b.addEventListener('click', function(){ go(i); });
      b.addEventListener('keydown', function(e){
        var k = e.key; if (k === 'ArrowDown' || k === 'ArrowRight'){ e.preventDefault(); go(cur + 1, true); }
        if (k === 'ArrowUp' || k === 'ArrowLeft'){ e.preventDefault(); go(cur - 1, true); }
        if (k === 'Home'){ e.preventDefault(); go(0, true); } if (k === 'End'){ e.preventDefault(); go(btns.length - 1, true); }
      });
    });
    px.addEventListener('click', function(e){ if (e.target.closest('[data-pnext]')) go(cur + 1); if (e.target.closest('[data-pprev]')) go(cur - 1); });
    go(0); seen = { 0: 1 };
    window.addEventListener('resize', function(){ go(cur); });
  });

  /* ---------- tabs ---------- */
  $$('[data-tabs]').forEach(function(w){
    var tabs = $$('[role=tab]', w);
    function sel(t, focus){
      tabs.forEach(function(x){ var on = x === t; x.setAttribute('aria-selected', on ? 'true' : 'false'); x.tabIndex = on ? 0 : -1; var p = d.getElementById(x.getAttribute('aria-controls')); if (p) p.hidden = !on; });
      if (focus) t.focus();
    }
    tabs.forEach(function(t, i){
      t.addEventListener('click', function(){ sel(t); });
      t.addEventListener('keydown', function(e){ if (e.key === 'ArrowRight'){ e.preventDefault(); sel(tabs[(i + 1) % tabs.length], true); } if (e.key === 'ArrowLeft'){ e.preventDefault(); sel(tabs[(i - 1 + tabs.length) % tabs.length], true); } });
    });
    sel(tabs[0]);
  });

  /* ---------- statement groups with a live count (data-count-for) ---------- */
  $$('[data-countout]').forEach(function(out){
    var k = out.getAttribute('data-countout');
    function upd(){
      var n = $$('[data-ck="' + k + '"]:checked').length;
      out.innerHTML = n ? (out.getAttribute('data-msg') || '').replace('{n}', n).replace('{s}', n === 1 ? '' : 's') : (out.getAttribute('data-msg0') || '');
    }
    d.addEventListener('change', function(e){ if (e.target.getAttribute && e.target.getAttribute('data-ck') === k) upd(); });
    UNDO[k] = upd; upd();
  });

  /* ---------- over-control / under-control reflection sliders (not a diagnosis) ---------- */
  $$('[data-refl]').forEach(function(w){
    var rs = $$('input[type=range]', w), pin = $('.meter__pin', w), out = $('.meter__out', w), touched = {};
    var txt = {
      over: '<b>You lean toward over-control.</b> You may hold feelings in, keep standards high and plan ahead to stay safe. Those are real strengths, and they can also leave you tired and lonely. Radically Open DBT was built for this pattern, and it is what Abri specializes in.',
      mid: '<b>A mix of both.</b> Most people use both styles depending on the day. The intake team can talk through whether RO DBT, EMDR, ACT or another approach fits what you are working on.',
      under: '<b>You lean toward under-control.</b> Feelings may come fast and big, and acting on urges can be hard to stop. Standard DBT is often built for this pattern. Call anyway: the intake team will help you find the right fit, at Abri or with a trusted referral.',
      none: 'Move any slider to see where you land. There is no score to pass and nothing is saved.'
    };
    function upd(){
      var n = Object.keys(touched).length;
      var tk = Object.keys(touched), pool = tk.length ? tk.map(function(i){ return rs[i]; }) : rs; var avg = pool.reduce(function(a, r){ return a + (+r.value); }, 0) / pool.length;
      pin.style.left = avg + '%';
      if (!n){ out.innerHTML = txt.none; return; }
      var band = avg >= 60 ? 'over' : avg <= 40 ? 'under' : 'mid';
      out.innerHTML = txt[band] + '<span class="sr"> Your position: ' + Math.round(avg) + ' out of 100.</span>';
      var word = { over: 'leans toward over-control', mid: 'a mix of over- and under-control', under: 'leans toward under-control' }[band];
      cset('refl', 'Self-reflection (not a diagnosis)', word + ', ' + n + ' of ' + rs.length + ' sliders moved');
    }
    rs.forEach(function(r, i){
      r.addEventListener('input', function(){ touched[i] = 1; r.setAttribute('aria-valuetext', r.value < 34 ? r.getAttribute('data-l') : r.value > 66 ? r.getAttribute('data-r') : 'Somewhere in between'); upd(); });
    });
    UNDO.refl = function(){ touched = {}; rs.forEach(function(r){ r.value = 50; }); upd(); };
    upd();
  });

  /* ---------- approach finder ---------- */
  var APPR = {
    rodbt: ['Radically Open DBT', 'For over-control: perfectionism, rigid habits, keeping feelings in, loneliness. Individual therapy plus a weekly skills class.'],
    emdr: ['EMDR therapy', 'For memories that still feel close: trauma, PTSD, and fears that started after something specific.'],
    cpt: ['Cognitive Processing Therapy', 'A structured, talk-based therapy for PTSD. Cat Godi, LPC, offers it.'],
    act: ['Acceptance and Commitment Therapy', 'For anxiety, low mood and life changes: making room for hard feelings while moving toward what matters to you.'],
    nutr: ['Nutrition therapy', 'When food and body are part of it, Valerie Edwards, RDN, works alongside your therapist.'],
    talk: ['Supportive individual therapy', 'A steady weekly space for anxiety, depression, grief and transitions, shaped around your goals.']
  };
  $$('[data-qz]').forEach(function(q){
    var out = $('[data-qzout]', q);
    function upd(){
      var tally = {}, any = 0;
      $$('input:checked', q).forEach(function(i){ any++; (i.getAttribute('data-a') || '').split(' ').forEach(function(a){ if (a) tally[a] = (tally[a] || 0) + 1; }); });
      if (!any){ out.innerHTML = out.getAttribute('data-empty'); return; }
      var top = Object.keys(tally).sort(function(a, b){ return tally[b] - tally[a]; }).slice(0, 2);
      out.innerHTML = '<span class="eyebrow">Worth asking about</span>' + top.map(function(a){ return '<div class="appr"><h4>' + APPR[a][0] + '</h4><p>' + esc(APPR[a][1]) + '</p></div>'; }).join('') +
        '<p class="note-sm" style="margin-top:12px">A starting point for the intake call, not a prescription. Your therapist decides with you.</p><p style="margin-top:12px"><a class="btn btn--sm" href="#start" data-go>Continue my request</a></p>';
      cset('appr', 'Approaches to ask about', top.map(function(a){ return APPR[a][0]; }).join('; '));
    }
    q.addEventListener('change', upd);
    UNDO.appr = function(){ $$('input', q).forEach(function(i){ i.checked = false; }); upd(); };
    upd();
  });

  /* ---------- sticky mobile bar ---------- */
  var mbar = $('.mbar'), form = $('#start');
  if (mbar && form && 'IntersectionObserver' in window){
    new IntersectionObserver(function(es){ es.forEach(function(en){ mbar.classList.toggle('on', !en.isIntersecting && en.boundingClientRect.top < 0 || !en.isIntersecting && window.scrollY > 600); }); }, { threshold: 0 }).observe(form);
  } else if (mbar) mbar.classList.add('on');

  /* ---------- reveal on scroll ---------- */
  if (!RM && 'IntersectionObserver' in window){
    var io = new IntersectionObserver(function(es){ es.forEach(function(en){ if (en.isIntersecting){ en.target.classList.add('in'); io.unobserve(en.target); } }); }, { rootMargin: '0px 0px -8% 0px' });
    $$('.rv').forEach(function(el){ io.observe(el); });
  } else $$('.rv').forEach(function(el){ el.classList.add('in'); });

  // initial state (pre-checked inputs on a page count as interactions the visitor can remove)
  var keys = {}; $$('[data-ck]').forEach(function(i){ keys[i.getAttribute('data-ck')] = 1; });
  Object.keys(keys).forEach(function(k){ if ($$('[data-ck="' + k + '"]').some(function(i){ return i.checked || (i.tagName === 'SELECT' && i.value); })) collect(k); });
  C.order.forEach(function(k){ C.map[k].fresh = false; });
  syncAll(); render();
})();
/* shelter mirror: shows what you picked under the arch */
(function(){
  'use strict';
  var boxes = [].slice.call(document.querySelectorAll('[data-mirror]'));
  if (!boxes.length) return;
  function upd(){
    boxes.forEach(function(b){
      var k = b.getAttribute('data-mirror'), seen = [], ul = b.querySelector('.shelter__list'), msg = b.querySelector('.shelter__msg');
      [].slice.call(document.querySelectorAll('[data-ck="' + k + '"]:checked')).forEach(function(i){ if (seen.indexOf(i.value) < 0) seen.push(i.value); });
      var have = [].slice.call(ul.children).map(function(li){ return li.textContent; });
      [].slice.call(ul.children).forEach(function(li){ if (seen.indexOf(li.textContent) < 0) ul.removeChild(li); });
      seen.forEach(function(v){ if (have.indexOf(v) < 0){ var li = document.createElement('li'); li.textContent = v; ul.appendChild(li); } });
      msg.innerHTML = seen.length ? (seen.length === 1 ? 'One thing under the roof. ' : seen.length + ' things under the roof. ') + 'You do not have to carry them alone.' : msg.getAttribute('data-empty');
    });
  }
  document.addEventListener('change', upd);
  document.addEventListener('click', function(e){ if (e.target.closest('[data-unc]')) setTimeout(upd, 0); });
  upd();
})();
