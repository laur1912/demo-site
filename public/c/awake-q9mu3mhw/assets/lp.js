document.documentElement.classList.add('js');
// Preview behaviour only. Forms never send anything.
document.querySelectorAll('form[data-preview]').forEach(f => {
  f.addEventListener('submit', e => {
    e.preventDefault();
    const box = f.querySelector('.sent');
    if (box) { box.classList.add('on'); box.focus && box.focus(); }
  });
});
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
  // Carry what was ticked into the page's forms, so the team sees it with the request.
  const forms = c.hasAttribute('data-carry') ? [...document.querySelectorAll('form[data-preview]')] : [];
  const carry = () => {
    const picked = [...c.querySelectorAll('input:checked')].map(i => i.parentElement.textContent.trim());
    forms.forEach(f => {
      let h = f.querySelector('input[name="quick_check"]'), line = f.querySelector('.carry');
      if (!h) { h = document.createElement('input'); h.type = 'hidden'; h.name = 'quick_check'; f.appendChild(h); }
      if (!line) { line = document.createElement('p'); line.className = 'carry'; line.setAttribute('role', 'status');
        const btn = f.querySelector('[type="submit"]'); btn.parentNode.insertBefore(line, btn); }
      h.value = picked.join(' | ');
      line.hidden = !picked.length;
      line.textContent = picked.length ? 'From your quick check: ' + picked.length + ' ticked. We\'ll have that in front of us when we call.' : '';
    });
  };
  c.addEventListener('change', () => { upd(); carry(); }); upd();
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
