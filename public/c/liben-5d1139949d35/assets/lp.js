/* Liben LP concepts: small helpers. No data leaves the page. */
(function(){
  // Highlight therapists who work with what was picked; dim the rest. Also lights up matching team cards.
  window.markWho=function(list, idx){
    var fit={};
    [].forEach.call(list,function(w){
      var m=(w.getAttribute('data-who')||'').split(',').filter(Boolean).map(Number);
      var on=idx.length>0 && m.some(function(x){return idx.indexOf(x)>-1});
      w.hidden=false;
      w.classList.toggle('is-match',on);
      w.classList.toggle('is-dim',idx.length>0 && !on);
      if(on) fit[w.getAttribute('data-k')]=1;
    });
    document.querySelectorAll('[data-tk]').forEach(function(c){c.classList.toggle('is-fit',!!fit[c.getAttribute('data-tk')])});
    var names=[].filter.call(list,function(w){return w.classList.contains('is-match')}).map(function(w){return w.getAttribute('data-first')}).filter(Boolean);
    document.querySelectorAll('[data-fitline]').forEach(function(el){
      if(!idx.length){el.textContent=el.getAttribute('data-empty')||'';return}
      el.textContent = names.length ? (names.length===1 ? names[0]+' works with this.' : names.slice(0,-1).join(', ')+' and '+names[names.length-1]+' often work with this.') : 'Anyone on the team can help you sort this out on the free call.';
    });
  };
})();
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
      markWho(who, idx);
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
      markWho(f.querySelectorAll('[data-who]'), idx);
      f.querySelectorAll('[data-picks]').forEach(function(t){t.value=labels.join(', ')});
      f.querySelectorAll('[data-picks-show]').forEach(function(t){t.textContent=labels.length?labels.join(', '):'Nothing picked yet (that is fine).'});
      var n=f.querySelector('[data-n]'); if(n) n.textContent=String(idx.length);
    }
    chips.forEach(function(c){c.addEventListener('change',upd)}); upd(); go(0);
  });
})();

(function(){
  // Tabs: "Book a free call" / "Request a call back"
  document.querySelectorAll('[data-tabs]').forEach(function(t){
    var bs=t.querySelectorAll('[data-tab]'), ps=t.querySelectorAll('[data-panel]');
    function show(i){bs.forEach(function(b,k){b.setAttribute('aria-selected',k===i?'true':'false')});ps.forEach(function(p,k){p.hidden=k!==i})}
    bs.forEach(function(b,k){b.addEventListener('click',function(){show(k)})});
    t.showTab=show;
  });
  document.querySelectorAll('[data-open-callback]').forEach(function(a){a.addEventListener('click',function(){
    document.querySelectorAll('[data-tabs]').forEach(function(t){if(t.showTab) t.showTab(1)});
  })});
  // Flip cards for "a few months from now"
  var flips=document.querySelectorAll('.flip');
  flips.forEach(function(f){f.addEventListener('click',function(){var on=f.getAttribute('aria-pressed')!=='true';f.setAttribute('aria-pressed',on?'true':'false')})});
  document.querySelectorAll('[data-flipall]').forEach(function(b){b.addEventListener('click',function(){
    var on=b.getAttribute('aria-pressed')!=='true'; b.setAttribute('aria-pressed',on?'true':'false');
    b.textContent=on?'Back to right now':'Show me a few months from now';
    flips.forEach(function(f,i){setTimeout(function(){f.setAttribute('aria-pressed',on?'true':'false')},i*120)});
  })});
  // Benefits check
  document.querySelectorAll('[data-ben]').forEach(function(b){
    b.querySelectorAll('[data-a]').forEach(function(btn){btn.addEventListener('click',function(){
      b.querySelectorAll('[data-a]').forEach(function(x){x.setAttribute('aria-pressed',x===btn?'true':'false')});
      b.querySelectorAll('[data-r]').forEach(function(r){r.hidden=r.getAttribute('data-r')!==btn.getAttribute('data-a')});
    })});
  });
  // "Ask about Lindsay" links preselect the therapist in the form
  document.querySelectorAll('[data-ask]').forEach(function(a){a.addEventListener('click',function(){
    var name=a.getAttribute('data-ask');
    document.querySelectorAll('[data-tabs]').forEach(function(t){if(t.showTab) t.showTab(0)});
    document.querySelectorAll('select[name=therapist]').forEach(function(s){[].forEach.call(s.options,function(o){if(o.text===name) s.value=o.value})});
  })});
})();
