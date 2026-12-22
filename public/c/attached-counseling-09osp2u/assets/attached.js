/* Attached Counseling landing pages. Nothing here stores, tracks or sends anything. */
(() => {
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const calm = matchMedia('(prefers-reduced-motion:reduce)');
const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; };

/* What a visitor taps anywhere on the page, carried into every form */
const picks = new Set();
function sync() {
  $$('[data-pick]').forEach(b => b.setAttribute('aria-pressed', picks.has(b.dataset.pick)));
  $$('input[data-help]').forEach(i => { i.checked = picks.has(i.value); });
  $$('form[data-form]').forEach(f => {
    const own = new Set($$('input[data-help]', f).map(i => i.value));
    const extra = [...picks].filter(p => !own.has(p)), box = $('[data-carry]', f);
    if (box) {
      box.hidden = !extra.length;
      const list = $('.chips', box); list.innerHTML = '';
      extra.forEach(p => { const b = el('button', '', p + '  ×'); b.type = 'button'; b.setAttribute('aria-label', 'Remove: ' + p); b.onclick = () => { picks.delete(p); sync(); }; list.append(b); });
    }
    const hid = $('input[name=picked]', f); if (hid) hid.value = [...picks].join('; ');
  });
}
const only = (group, value) => { group.forEach(g => picks.delete(g)); if (value) picks.add(value); sync(); };
document.addEventListener('click', e => {
  const b = e.target.closest('[data-pick]'); if (!b) return;
  const p = b.dataset.pick; picks.has(p) ? picks.delete(p) : picks.add(p); sync();
});
document.addEventListener('change', e => {
  if (!e.target.matches('input[data-help]')) return;
  const i = e.target;
  if (i.type === 'radio') $$(`input[name="${i.name}"]`, i.form).forEach(o => picks.delete(o.value));
  i.checked ? picks.add(i.value) : picks.delete(i.value); sync();
});

/* Forms: short steps, a progress bar, plain error messages */
$$('form[data-form]').forEach(f => {
  const steps = $$('fieldset[data-step]', f), fill = $('.bar i', f), count = $('.bar b', f);
  const go = (n, focus) => {
    steps.forEach((s, i) => { s.hidden = i !== n; });
    if (fill) { fill.style.width = (n + 1) / steps.length * 100 + '%'; count.textContent = !f.dataset.questions ? `${n + 1} of ${steps.length}` : n < +f.dataset.questions ? `Question ${n + 1} of ${f.dataset.questions}` : 'Last step'; }
    if (focus) { const t = $('legend', steps[n]); t.tabIndex = -1; t.focus({ preventScroll: true }); const y = f.getBoundingClientRect().top; if (y < 80 || y > innerHeight * .7) f.scrollIntoView({ block: 'start' }); }
  };
  go(0);
  $$('.next', f).forEach(b => { b.onclick = () => go(steps.indexOf(b.closest('fieldset')) + (b.dataset.back !== undefined ? -1 : 1), true); });
  const rules = { name: v => v.trim() ? '' : 'Please add your name.', email: v => /^\S+@\S+\.\S+$/.test(v.trim()) ? '' : 'Please add an email address, like name@example.com.', phone: v => !v.trim() || v.replace(/\D/g, '').length >= 10 ? '' : 'Please check the phone number. It needs 10 digits.' };
  const check = i => { const m = rules[i.name](i.value); $('#' + i.id + '-e').textContent = m; i.setAttribute('aria-invalid', !!m); return !m; };
  const inputs = $$('input', f).filter(i => rules[i.name]);
  // Clear a message while typing, so the button never shifts under a click
  inputs.forEach(i => i.addEventListener('input', () => { if (i.getAttribute('aria-invalid') === 'true') check(i); }));
  f.noValidate = true;
  f.addEventListener('submit', e => {
    e.preventDefault();
    const bad = inputs.filter(i => !check(i));
    if (bad.length) { bad[0].focus(); return; }
    location.href = f.dataset.thanks;   // preview: nothing is sent
  });
});

/* One-tap insurance answer */
$$('.ins').forEach(s => {
  const out = $('.ans', s), btns = $$('button.plan', s);
  btns.forEach(b => b.addEventListener('click', () => { btns.forEach(o => o.setAttribute('aria-pressed', o === b)); out.textContent = b.dataset.ans; }));
});

/* Card rails */
$$('[data-rail]').forEach(s => {
  const r = $('.rail', s), [pv, nx] = $$('.arr button', s);
  const mv = d => r.scrollBy({ left: d * (r.firstElementChild.offsetWidth + 20), behavior: calm.matches ? 'auto' : 'smooth' });
  pv.onclick = () => mv(-1); nx.onclick = () => mv(1);
  const ends = () => { pv.disabled = r.scrollLeft < 4; nx.disabled = r.scrollLeft + r.clientWidth > r.scrollWidth - 4; };
  r.onscroll = ends; addEventListener('resize', ends); ends();
});

/* The pinned call and start bar steps aside for any form */
const pin = $('.pin');
if (pin && 'IntersectionObserver' in window) {
  const seen = new Set();
  const io = new IntersectionObserver(es => { es.forEach(x => x.isIntersecting ? seen.add(x.target) : seen.delete(x.target)); pin.classList.toggle('off', seen.size > 0); }, { rootMargin: '0px 0px -60px 0px' });
  $$('form[data-form]').forEach(f => io.observe(f.closest('.chat') || f));
}

/* A: follow the dot, or alternating taps */
const scr = $('#dot-screen');
if (scr) {
  const dot = $('.dot', scr), L = $('.tap.l', scr), R = $('.tap.r', scr), start = $('#dot-go'), say = $('#dot-say');
  const modes = ['Curious about eye movements', 'Curious about alternating taps'];
  let mode = 'eyes', speed = 2600, raf = 0, timer = 0, t0 = 0;
  const LENGTH = 20000;
  const stop = msg => {
    cancelAnimationFrame(raf); clearInterval(timer); raf = timer = 0;
    dot.style.transform = ''; L.classList.remove('on'); R.classList.remove('on');
    start.textContent = 'Start'; if (msg) say.textContent = msg;
  };
  const DONE = 'That is all the dot does. In a session, Emily sets the pace with you and stops whenever you ask.';
  const run = () => {
    stop(); start.textContent = 'Stop'; t0 = performance.now();
    if (mode === 'eyes') {
      say.textContent = 'Keep your head still and let your eyes follow. It stops by itself after 20 seconds.';
      const f = t => { if (t - t0 > LENGTH) return stop(DONE); dot.style.transform = `translateX(${Math.sin((t - t0) / speed * 2 * Math.PI) * (scr.clientWidth / 2 - 48)}px)`; raf = requestAnimationFrame(f); };
      raf = requestAnimationFrame(f);
    } else {
      say.textContent = 'Tap your left knee, then your right, along with the circles. It stops by itself after 20 seconds.';
      let left = true; const beat = () => { if (performance.now() - t0 > LENGTH) return stop(DONE); L.classList.toggle('on', left); R.classList.toggle('on', !left); left = !left; };
      beat(); timer = setInterval(beat, speed / 2);
    }
  };
  start.onclick = () => raf || timer ? stop('Stopped. You can always stop.') : run();
  const group = (sel, fn) => $$(sel).forEach(b => b.addEventListener('click', () => { $$(sel).forEach(o => o.setAttribute('aria-pressed', o === b)); const on = raf || timer; fn(b); if (on) run(); }));
  const setMode = m => { stop(); mode = m; scr.dataset.mode = m; };
  group('[data-dotmode]', b => { const on = raf || timer; setMode(b.dataset.dotmode); only(modes, modes[mode === 'eyes' ? 0 : 1]); if (on) run(); });
  group('[data-speed]', b => { speed = +b.dataset.speed; });
  if (calm.matches) { $('[data-dotmode=eyes]').setAttribute('aria-pressed', false); $('[data-dotmode=taps]').setAttribute('aria-pressed', true); setMode('taps'); }
}

/* Tabs: a day on guard (B) and then and now (C) */
$$('[data-tabs]').forEach(w => {
  const tabs = $$('[role=tab]', w), panels = tabs.map(t => document.getElementById(t.getAttribute('aria-controls')));
  const show = (n, focus) => { tabs.forEach((t, i) => { t.setAttribute('aria-selected', i === n); t.tabIndex = i === n ? 0 : -1; panels[i].hidden = i !== n; }); if (focus) tabs[n].focus(); };
  tabs.forEach((t, i) => {
    t.onclick = () => show(i);
    t.onkeydown = e => { const k = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1 }[e.key]; if (k !== undefined) { e.preventDefault(); show((k + tabs.length) % tabs.length, true); } };
  });
  show(0);
});
$$('.pat').forEach(p => { const d = $('.duo', p); $$('[data-turn]', p).forEach(b => { b.onclick = () => { d.dataset.t = b.dataset.turn; }; }); });

/* B: a slow breath around the loop, 5 breaths a minute */
const br = $('#breath');
if (br) {
  const cue = $('.cue span', br), path = $('.m', br), btn = $('#breath-go'), IN = 4000, OUT = 8000, ROUNDS = 5;
  let raf = 0;
  const stop = msg => { cancelAnimationFrame(raf); raf = 0; path.style.strokeDashoffset = ''; path.style.strokeDasharray = ''; cue.textContent = msg; btn.textContent = 'Start a slow breath'; };
  btn.onclick = () => {
    if (raf) return stop('Stopped');
    btn.textContent = 'Stop'; const t0 = performance.now(); let last = '';
    const f = t => {
      const all = t - t0, n = Math.floor(all / (IN + OUT)), c = all % (IN + OUT);
      if (n >= ROUNDS) return stop('One minute done');
      const inn = c < IN, k = inn ? c / IN / 2 : .5 + (c - IN) / OUT / 2;
      if (!calm.matches) { path.style.strokeDasharray = `${Math.max(k, .01)} 1`; path.style.strokeDashoffset = 0; }
      const w = inn ? 'Breathe in' : 'Breathe out'; if (w !== last) { cue.textContent = w; last = w; }
      raf = requestAnimationFrame(f);
    };
    raf = requestAnimationFrame(f);
  };
}

/* C: the short match chat */
const chat = $('#chat');
if (chat) {
  const log = $('.log', chat), opts = $('.opts', chat), last = $('#chat-form'), status = $('#chat-status');
  const Q = [
    { ask: 'What brings you here today?', key: [
      ['Something from childhood', 'That is a big part of what Emily does. Her focus is complex trauma and attachment wounds, the kind that build over years.'],
      ['Nothing that bad happened, but I feel stuck', 'Many people start there. Emily often finds a story underneath, made of years of small moments. You do not need one big event.'],
      ['One event I can\'t shake', 'Emily works with single events too, like an accident or an assault. EMDR was built for memories that still feel active.'],
      ['I\'m not sure yet', 'That is fine. Emily often starts with what you feel now and traces it back.']] },
    { ask: 'What feels hardest about starting?', key: [
      ['Telling the whole story', 'You won\'t have to. EMDR does not need every detail, and you stay in control of what you share.'],
      ['Being pushed too fast', 'Emily builds steadiness first. You go at a pace you can hold.'],
      ['Explaining who I am', 'Emily is part of the LGBTQIA+ community, and every client is met without having to defend who they are.'],
      ['Whether it will help', 'A fair thing to ask on the call. Results are never guaranteed, and Emily will tell you honestly what she thinks therapy can do.']] }];
  const all = Q.flatMap(q => q.key.map(k => k[0]));
  const bub = (t, me) => { log.append(el('p', 'bub' + (me ? ' me' : ''), t)); };
  const ask = n => {
    opts.innerHTML = '';
    if (n === Q.length) {
      bub('It sounds worth a free 15-minute call. Where can Emily reach you?'); last.hidden = false;
      const b = el('button', 'chip', 'Start over'); b.type = 'button'; b.onclick = begin; opts.append(b); return;
    }
    bub(Q[n].ask);
    Q[n].key.forEach(([label, reply]) => { const b = el('button', 'chip', label); b.type = 'button'; b.onclick = () => {
      picks.add(label); sync(); log.innerHTML = ''; bub(label, true); bub(reply); ask(n + 1); status.textContent = reply;
      const next = $('button', opts) ; if (n + 1 === Q.length) { const h = $('legend', last); h.tabIndex = -1; h.focus({ preventScroll: true }); } else next.focus({ preventScroll: true });
    }; opts.append(b); });
  };
  const begin = () => { log.innerHTML = ''; last.hidden = true; all.forEach(p => picks.delete(p)); sync(); ask(0); };
  begin();
}
sync();
})();
