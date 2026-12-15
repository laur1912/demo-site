/* Matrescence landing pages: shared pieces added in the Dec 14 pass. Sends nothing anywhere. */
(function(){
  'use strict';
  var MX = window.MX; if (!MX) return;
  function $(s, r){ return (r || document).querySelector(s); }
  function $$(s, r){ return [].slice.call((r || document).querySelectorAll(s)); }
  function setExtra(prefix, text, quiet){
    MX.ctx.extra.slice().forEach(function(x){ if (x.indexOf(prefix) === 0) MX.drop(x); });
    if (text) MX.add(prefix + text, quiet);
  }
  MX.setExtra = setExtra;

  /* rows that add to the request */
  $$('[data-row]').forEach(function(b){
    b.setAttribute('aria-pressed', 'false');
    b.addEventListener('click', function(){
      var on = !b.classList.contains('is-on'); b.classList.toggle('is-on', on); b.setAttribute('aria-pressed', on ? 'true' : 'false');
      if (on) MX.add(b.getAttribute('data-row')); else MX.drop(b.getAttribute('data-row'));
    });
  });

  /* phase strip */
  $$('[data-phz]').forEach(function(box){
    var out = $('.phz__out', box.parentNode), btns = $$('button', box);
    btns.forEach(function(b){
      b.setAttribute('aria-pressed', b.hasAttribute('data-here') ? 'true' : 'false');
      b.addEventListener('click', function(){
        btns.forEach(function(x){ x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
        MX.setStage(b.getAttribute('data-phase'));
        if (out) out.textContent = b.getAttribute('data-say') || '';
      });
    });
  });

  /* sorter: taps fill three meters */
  $$('[data-sorter]').forEach(function(box){
    var res = $('[data-res]', box), add = $('[data-sortadd]', box), groups = (box.getAttribute('data-sorter') || '').split('|');
    function run(){
      var on = $$('input:checked', box), n = {}, total = on.length;
      groups.forEach(function(g){ n[g] = 0; });
      on.forEach(function(i){ n[i.getAttribute('data-g')]++; });
      groups.forEach(function(g){
        var all = $$('input[data-g="' + g + '"]', box).length, m = $('[data-m="' + g + '"] i', box);
        if (m) m.style.width = (all ? Math.round(100 * n[g] / all) : 0) + '%';
      });
      if (!total){ res.textContent = box.getAttribute('data-empty'); add.hidden = true; return; }
      var top = groups.slice().sort(function(a, b){ return n[b] - n[a]; }), lead = top.filter(function(g){ return n[g] === n[top[0]]; });
      var key = lead.length > 1 ? 'mix' : top[0];
      res.textContent = box.getAttribute('data-say-' + key) || '';
      add.hidden = false;
    }
    box.addEventListener('change', run);
    add.addEventListener('click', function(){
      setExtra(box.getAttribute('data-prefix'), $$('input:checked', box).map(function(i){ return i.value; }).join(', '));
    });
    run();
  });

  /* load list: a moon that fills as you tap */
  $$('[data-load]').forEach(function(box){
    var path = $('.bigmoon path', box), res = $('[data-res]', box), add = $('[data-loadadd]', box), cnt = $('[data-cnt]', box);
    var says = JSON.parse(box.getAttribute('data-load'));
    function run(){
      var on = $$('input:checked', box), all = $$('input', box).length, n = on.length;
      if (path) path.setAttribute('d', MX.moonD(n / all));
      cnt.textContent = n + ' of ' + all;
      var s = says[0]; says.forEach(function(x){ if (n >= x.min) s = x; });
      res.textContent = s.t; add.hidden = !n;
    }
    box.addEventListener('change', run);
    add.addEventListener('click', function(){ setExtra(box.getAttribute('data-prefix'), $$('input:checked', box).map(function(i){ return i.value; }).join(', ')); });
    run();
  });

  /* weeks since birth */
  $$('[data-weeks]').forEach(function(box){
    var r = $('input[type=range]', box), n = $('.weeks__n', box), t = $('[data-wt]', box), b = $('[data-wb]', box), add = $('[data-weekadd]', box);
    var bands = JSON.parse(box.getAttribute('data-weeks'));
    function lab(w){ return w === 0 ? 'Just home' : w >= 52 ? 'A year or more' : w < 9 ? w + (w === 1 ? ' week' : ' weeks') : Math.round(w / 4.345) + ' months'; }
    function run(){
      var w = +r.value, band = bands[0]; bands.forEach(function(x){ if (w >= x.from) band = x; });
      n.textContent = lab(w); r.setAttribute('aria-valuetext', lab(w)); t.textContent = band.t; b.textContent = band.b;
    }
    r.addEventListener('input', run);
    add.addEventListener('click', function(){ setExtra('Postpartum: ', n.textContent.toLowerCase()); });
    run();
  });

  /* sentence builder */
  $$('[data-sent]').forEach(function(box){
    var add = $('[data-sentadd]', box);
    add.addEventListener('click', function(){
      var sels = $$('select', box), any = sels.some(function(s){ return s.value; });
      if (!any){ MX.toast('Pick at least one word first'); return; }
      var tpl = box.getAttribute('data-sent').split('|'), out = '';
      sels.forEach(function(s, k){ out += tpl[k] + (s.value ? s.options[s.selectedIndex].text : '...'); });
      setExtra('In my words: ', out + (tpl[sels.length] || ''));
    });
  });

  /* plan builder */
  $$('[data-plan]').forEach(function(box){
    var add = $('[data-planadd]', box);
    add.addEventListener('click', function(){
      var v = $$('input:checked', box).map(function(i){ return i.value; });
      if (!v.length){ MX.toast('Tick anything you want in your plan'); return; }
      setExtra(box.getAttribute('data-plan'), v.join(', '));
    });
  });

  /* closing form */
  $$('form[data-mini]').forEach(function(f){
    f.addEventListener('submit', function(e){
      e.preventDefault();
      if (!f.checkValidity()){ f.reportValidity(); return; }
      var c = MX.ctx, lines = [];
      $$('input,select', f).forEach(function(el){ if (el.name && el.value && el.type !== 'hidden') lines.push(el.name + ': ' + el.value); });
      if (c.stage) lines.push('phase: ' + c.stage);
      if (c.focus.length) lines.push('wants help with: ' + c.focus.join('; '));
      if (c.extra.length) lines.push('also shared: ' + c.extra.join('; '));
      if (c.therapist) lines.push('asked for: ' + c.therapist);
      if (c.cover) lines.push('coverage: ' + c.cover);
      lines.push('ad group: ' + (f.getAttribute('data-mini') || ''));
      $('pre', f).textContent = lines.join('\n');
      f.classList.add('is-sent'); $('.f-done', f).setAttribute('tabindex', '-1'); $('.f-done', f).focus();
    });
  });

  /* second question in the hero form goes into the request */
  $$('[data-q2] input').forEach(function(i){
    i.addEventListener('change', function(){ setExtra(i.closest('[data-q2]').getAttribute('data-q2'), i.value, true); });
  });
})();

/* keep the toast off the form on phones */
(function(){
  var f = document.getElementById('start');
  if (!f || !('IntersectionObserver' in window)) return;
  new IntersectionObserver(function(es){ document.documentElement.classList.toggle('at-form', es[0].isIntersecting); }, {threshold:0.15}).observe(f);
})();
