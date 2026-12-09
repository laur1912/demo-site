/* Liben LP concepts: small helpers. No data leaves the page. */
(function(){
  // 1) Preview forms never submit anywhere
  document.querySelectorAll('form[data-preview]').forEach(function(f){
    f.addEventListener('submit',function(e){
      e.preventDefault();
      if(!f.reportValidity()) return;
      f.classList.add('is-sent');
      var d=f.querySelector('.f-done'); if(d) d.scrollIntoView({block:'nearest'});
    });
  });

  // 2) Sticky mobile bar appears once the hero is out of view
  var bar=document.querySelector('.mbar'), hero=document.querySelector('[data-hero]');
  if(bar&&hero&&'IntersectionObserver' in window){
    new IntersectionObserver(function(es){bar.classList.toggle('is-on',!es[0].isIntersecting)}).observe(hero);
  }

  // 3) Checklist: count + matched therapists (number written as real text, so it reads correctly everywhere)
  document.querySelectorAll('[data-chk]').forEach(function(box){
    var inputs=box.querySelectorAll('input[type=checkbox]');
    var count=box.querySelector('[data-count]'), who=box.querySelectorAll('[data-who]');
    var total=inputs.length;
    function upd(){
      var picked=[].filter.call(inputs,function(i){return i.checked});
      var n=picked.length;
      count.textContent = n===0 ? 'Tap anything that sounds familiar.' : 'You picked ' + n + ' of ' + total + '.';
      var idx=picked.map(function(i){return +i.value});
      who.forEach(function(w){
        var m=(w.getAttribute('data-who')||'').split(',').filter(Boolean).map(Number);
        w.hidden = n===0 ? false : (m.length && !m.some(function(x){return idx.indexOf(x)>-1}));
      });
      // carry picks into any message field on the page
      var labels=picked.map(function(i){return i.getAttribute('data-label')});
      document.querySelectorAll('[data-picks]').forEach(function(t){t.value=labels.join(', ')});
      document.querySelectorAll('[data-picks-show]').forEach(function(t){t.textContent=labels.length?labels.join(', '):'Nothing picked yet (that is fine).'});
    }
    inputs.forEach(function(i){i.addEventListener('change',upd)}); upd();
  });

  // 4) Multi-step funnel
  document.querySelectorAll('[data-funnel]').forEach(function(f){
    var steps=f.querySelectorAll('.funnel__step'), bars=f.querySelectorAll('.funnel__bar i'), i=0;
    function go(n){i=n;steps.forEach(function(s,k){s.classList.toggle('on',k===i)});bars.forEach(function(b,k){b.classList.toggle('on',k<=i)});
      var first=steps[i].querySelector('input,select,textarea'); }
    f.querySelectorAll('[data-next]').forEach(function(b){b.addEventListener('click',function(){
      var req=steps[i].querySelectorAll('[required]'); for(var k=0;k<req.length;k++){ if(!req[k].reportValidity()) return; }
      go(i+1); f.scrollIntoView({block:'start',behavior:'smooth'});
    })});
    f.querySelectorAll('[data-back]').forEach(function(b){b.addEventListener('click',function(){go(Math.max(0,i-1))})});
    // match therapists from chip picks
    var chips=f.querySelectorAll('.chips input[type=checkbox]');
    function upd(){
      var idx=[].filter.call(chips,function(c){return c.checked}).map(function(c){return +c.value});
      var labels=[].filter.call(chips,function(c){return c.checked}).map(function(c){return c.getAttribute('data-label')});
      f.querySelectorAll('[data-who]').forEach(function(w){var m=(w.getAttribute('data-who')||'').split(',').filter(Boolean).map(Number);w.hidden= idx.length===0 ? false : (m.length && !m.some(function(x){return idx.indexOf(x)>-1}))});
      f.querySelectorAll('[data-picks]').forEach(function(t){t.value=labels.join(', ')});
      f.querySelectorAll('[data-picks-show]').forEach(function(t){t.textContent=labels.length?labels.join(', '):'Nothing picked yet (that is fine).'});
      var n=f.querySelector('[data-n]'); if(n) n.textContent=String(idx.length);
    }
    chips.forEach(function(c){c.addEventListener('change',upd)}); upd(); go(0);
  });
})();
