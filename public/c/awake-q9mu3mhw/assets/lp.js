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
