document.documentElement.classList.add('js');
// Toggle chips (multi-select unless data-single on the group)
document.querySelectorAll('.chips').forEach(g => {
  g.addEventListener('click', e => {
    const b = e.target.closest('.chip'); if (!b) return;
    const on = b.getAttribute('aria-pressed') === 'true';
    if (g.hasAttribute('data-single')) g.querySelectorAll('.chip').forEach(c => c.setAttribute('aria-pressed', 'false'));
    b.setAttribute('aria-pressed', on && !g.hasAttribute('data-single') ? 'false' : 'true');
    g.dispatchEvent(new CustomEvent('chips', { bubbles: true }));
  });
});

// ---- Dec 12 polish pass ----
// Shadow under the top bar once the page scrolls
(function(){
  const bar = document.querySelector('.topbar'); if (!bar) return;
  const on = () => bar.classList.toggle('scrolled', window.scrollY > 8);
  on(); window.addEventListener('scroll', on, { passive: true });
})();
// Fade sections in as they scroll into view. Skipped for reduced motion and old browsers.
(function(){
  const els = document.querySelectorAll('main > section:not(.hero) .wrap > *');
  if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const io = new IntersectionObserver(list => list.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  }), { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
  els.forEach(el => { el.classList.add('rv'); io.observe(el); });
})();
// Tabs
document.querySelectorAll('[data-tabs]').forEach(t => {
  const tabs = [...t.querySelectorAll('[role="tab"]')];
  const pick = b => tabs.forEach(x => {
    const on = x === b;
    x.setAttribute('aria-selected', on ? 'true' : 'false');
    x.tabIndex = on ? 0 : -1;
    const p = document.getElementById(x.getAttribute('aria-controls')); if (p) p.hidden = !on;
  });
  pick(tabs.find(x => x.getAttribute('aria-selected') === 'true') || tabs[0]); t.classList.add('ready');
  tabs.forEach((b, i) => {
    b.addEventListener('click', () => pick(b));
    b.addEventListener('keydown', e => {
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
      const n = tabs[(i + (e.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length];
      pick(n); n.focus();
    });
  });
});
// Tick lists with a running count
document.querySelectorAll('[data-checks]').forEach(c => {
  const out = c.querySelector('.checks__out span'); if (!out) return;
  const upd = () => {
    const n = c.querySelectorAll('input:checked').length;
    out.textContent = n ? c.dataset.some.replace('{n}', n) : c.dataset.none;
  };
  c.addEventListener('change', upd); upd();
});
// "Why people choose" accordion: one open at a time, photo follows the open item
document.querySelectorAll('[data-why]').forEach(w => {
  const items = [...w.querySelectorAll('details')], figs = [...w.querySelectorAll('figure')];
  items.forEach(d => d.addEventListener('toggle', () => {
    if (!d.open) return;
    items.forEach(o => { if (o !== d) o.open = false; });
    figs.forEach(f => f.classList.toggle('on', f.dataset.ph === d.dataset.ph));
  }));
});
// ---- Dec 22: step 1, step 2 cards ----
document.querySelectorAll('[data-steps]').forEach(f => {
  const steps = [...f.querySelectorAll('.step')], bars = [...f.querySelectorAll('.bar i')];
  const next = f.querySelector('[data-next]'), back = f.querySelector('[data-back]'), txt = f.querySelector('[data-steptxt]');
  let i = 0;
  const go = n => {
    i = Math.max(0, Math.min(steps.length - 1, n));
    steps.forEach((s, k) => s.classList.toggle('on', k === i));
    bars.forEach((b, k) => b.classList.toggle('on', k <= i));
    back.hidden = i === 0; next.hidden = i === steps.length - 1;
    txt.textContent = 'Step ' + (i + 1) + ' of ' + steps.length;
    if (f.getBoundingClientRect().top < 70) f.scrollIntoView();
    const q = steps[i].querySelector('.q'); if (q) q.focus({ preventScroll: true });
  };
  next.addEventListener('click', () => go(i + 1));
  back.addEventListener('click', () => go(i - 1));
  f.querySelectorAll('[data-advance]').forEach(g => g.addEventListener('click', e => {
    if (e.target.closest('.opt')) setTimeout(() => go(i + 1), 180);
  }));
});
