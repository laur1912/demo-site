// Preview behaviour only. Nothing on these pages sends data anywhere.
(function(){
  // image fallbacks (client CDN images are hotlinked in this preview)
  document.querySelectorAll('img[data-fb]').forEach(function(img){
    function fail(){var p=img.closest(img.dataset.fb);if(p)p.classList.add('noimg')}
    if(img.complete&&img.naturalWidth===0)fail();
    img.addEventListener('error',fail);
  });
  // chips: single (data-single) or multi select
  document.querySelectorAll('.chips').forEach(function(g){
    g.addEventListener('click',function(e){
      var c=e.target.closest('.chip');if(!c)return;e.preventDefault();
      if(g.hasAttribute('data-single'))g.querySelectorAll('.chip').forEach(function(x){if(x!==c)x.setAttribute('aria-pressed','false')});
      c.setAttribute('aria-pressed',c.getAttribute('aria-pressed')==='true'?'false':'true');
      g.dispatchEvent(new CustomEvent('chips',{bubbles:true}));
    });
  });
  // preview forms
  document.querySelectorAll('form[data-preview]').forEach(function(f){
    f.addEventListener('submit',function(e){
      e.preventDefault();
      var s=f.querySelector('.sent');if(s){s.classList.add('on');s.scrollIntoView({block:'nearest',behavior:'smooth'})}
    });
  });
  // "Ask about" buttons fill the therapist field
  document.querySelectorAll('[data-ask]').forEach(function(b){
    b.addEventListener('click',function(){
      var t=document.querySelector('[name="therapist"]');
      if(t){t.value=b.getAttribute('data-ask');}
      var f=document.getElementById('start');if(f)f.scrollIntoView({behavior:'smooth'});
      if(t)setTimeout(function(){t.focus()},500);
    });
  });
  window.lcsChosen=function(g){return Array.prototype.map.call(document.querySelectorAll(g+' .chip[aria-pressed="true"]'),function(c){return c.dataset.v||c.textContent.trim()})};
})();

// Dec 12 rework: circle badge letters, one-open accordion, scroll reveal
(function(){
  document.documentElement.classList.add('js');
  document.querySelectorAll('.ring[data-text]').forEach(function(r){
    var t=r.getAttribute('data-text'),n=t.length;
    for(var i=0;i<n;i++){var s=document.createElement('span');s.textContent=t[i];s.style.transform='rotate('+(360/n*i)+'deg)';r.appendChild(s)}
  });
  document.querySelectorAll('.why-list').forEach(function(l){
    l.querySelectorAll('details').forEach(function(d){
      d.addEventListener('toggle',function(){if(d.open)l.querySelectorAll('details[open]').forEach(function(o){if(o!==d)o.open=false})});
    });
  });
  var rv=document.querySelectorAll('.rv');
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{rootMargin:'0px 0px -8% 0px'});
    rv.forEach(function(e){io.observe(e)});
  }else rv.forEach(function(e){e.classList.add('in')});
})();
