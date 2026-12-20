/* Blissful Minds shared behavior: menu, reveal, condition cloud, state picker, reviews, home widgets. */
(function(){
var d=document,root=d.documentElement;root.classList.add('js');root.classList.remove('no-js');
var reduce=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* Header: dropdowns and mobile menu */
var nav=d.querySelector('.bm-nav');
if(nav){
  var tops=nav.querySelectorAll('.bm-menu>li>button');
  function closeAll(ex){nav.querySelectorAll('.bm-menu>li.open').forEach(function(li){if(li!==ex){li.classList.remove('open');li.querySelector('button').setAttribute('aria-expanded','false');}});}
  tops.forEach(function(b){
    var li=b.parentNode;
    b.addEventListener('click',function(e){e.stopPropagation();var o=!li.classList.contains('open');closeAll(li);li.classList.toggle('open',o);b.setAttribute('aria-expanded',o?'true':'false');});
    li.addEventListener('mouseenter',function(){if(window.matchMedia('(hover:hover)').matches){closeAll(li);li.classList.add('open');b.setAttribute('aria-expanded','true');}});
    li.addEventListener('mouseleave',function(){if(window.matchMedia('(hover:hover)').matches){li.classList.remove('open');b.setAttribute('aria-expanded','false');}});
  });
  d.addEventListener('click',function(e){if(!e.target.closest('.bm-menu'))closeAll();});
  d.addEventListener('keydown',function(e){if(e.key==='Escape'){closeAll();if(nav.classList.contains('open')){nav.classList.remove('open');var bb=nav.querySelector('.bm-burger');bb.setAttribute('aria-expanded','false');bb.focus();}}});
  var burger=nav.querySelector('.bm-burger');
  if(burger)burger.addEventListener('click',function(){var o=!nav.classList.contains('open');nav.classList.toggle('open',o);burger.setAttribute('aria-expanded',o?'true':'false');burger.setAttribute('aria-label',o?'Close menu':'Open menu');});
  /* current page */
  var here=location.pathname.split('/').pop()||'home.html';
  nav.querySelectorAll('a[href]').forEach(function(a){if(a.getAttribute('href')===here)a.setAttribute('aria-current','page');});
}

/* Scroll reveal */
var rv=d.querySelectorAll('[data-rv]');
if(reduce||!('IntersectionObserver' in window)){rv.forEach(function(el){el.classList.add('in');});}
else{var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}});},{threshold:.08,rootMargin:'0px 0px -40px 0px'});rv.forEach(function(el){io.observe(el);});}

/* Condition cloud */
d.querySelectorAll('.bm-cloud').forEach(function(c){
  c.querySelectorAll('.bm-c>button').forEach(function(b){
    b.addEventListener('click',function(){var it=b.parentNode,o=!it.classList.contains('open');
      c.querySelectorAll('.bm-c.open').forEach(function(x){x.classList.remove('open');x.querySelector('button').setAttribute('aria-expanded','false');});
      it.classList.toggle('open',o);b.setAttribute('aria-expanded',o?'true':'false');});
  });
});

/* State picker with live clocks */
d.querySelectorAll('[data-states]').forEach(function(w){
  var tabs=[].slice.call(w.querySelectorAll('[role=tab]')),panels=[].slice.call(w.querySelectorAll('[role=tabpanel]'));
  function pick(i,focus){tabs.forEach(function(t,j){var on=i===j;t.setAttribute('aria-selected',on?'true':'false');t.tabIndex=on?0:-1;panels[j].hidden=!on;});if(focus)tabs[i].focus();}
  tabs.forEach(function(t,i){t.addEventListener('click',function(){pick(i);});});
  w.querySelector('[role=tablist]').addEventListener('keydown',function(e){var i=tabs.indexOf(d.activeElement);if(i<0)return;
    if(e.key==='ArrowDown'||e.key==='ArrowRight'){e.preventDefault();pick((i+1)%tabs.length,true);}
    if(e.key==='ArrowUp'||e.key==='ArrowLeft'){e.preventDefault();pick((i+tabs.length-1)%tabs.length,true);}});
  function tick(){panels.forEach(function(p){var tz=p.getAttribute('data-tz'),t=p.querySelector('[data-time]'),dy=p.querySelector('[data-day]');if(!tz||!t)return;var n=new Date();
    try{t.textContent=new Intl.DateTimeFormat('en-US',{timeZone:tz,hour:'numeric',minute:'2-digit'}).format(n);if(dy)dy.textContent=new Intl.DateTimeFormat('en-US',{timeZone:tz,weekday:'long'}).format(n)+' in '+p.getAttribute('data-city');}catch(e){}});}
  tick();setInterval(tick,15000);
  var start=parseInt(w.getAttribute('data-start')||'0',10);pick(start);
});

/* Generic tabs: [data-tabs] with [role=tab] and [role=tabpanel] */
d.querySelectorAll('[data-tabs]').forEach(function(w){
  var tabs=[].slice.call(w.querySelectorAll('[role=tab]')),panels=[].slice.call(w.querySelectorAll('[role=tabpanel]'));
  function pick(i,f){tabs.forEach(function(t,j){var on=i===j;t.setAttribute('aria-selected',on?'true':'false');t.tabIndex=on?0:-1;if(panels[j])panels[j].hidden=!on;});if(f)tabs[i].focus();}
  tabs.forEach(function(t,i){t.addEventListener('click',function(){pick(i);});t.addEventListener('keydown',function(e){if(e.key==='ArrowRight'||e.key==='ArrowDown'){e.preventDefault();pick((i+1)%tabs.length,true);}if(e.key==='ArrowLeft'||e.key==='ArrowUp'){e.preventDefault();pick((i+tabs.length-1)%tabs.length,true);}});});
  pick(0);
});

/* Reviews: read more */
d.querySelectorAll('.bm-r button').forEach(function(b){b.addEventListener('click',function(){var r=b.closest('.bm-r'),o=!r.classList.contains('full');r.classList.toggle('full',o);b.textContent=o?'Show less':'Read full review';b.setAttribute('aria-expanded',o?'true':'false');});});

/* Home: service panels */
d.querySelectorAll('.bm-panels').forEach(function(w){var ps=[].slice.call(w.querySelectorAll('.bm-p'));
  function on(i){ps.forEach(function(p,j){p.classList.toggle('on',i===j);p.setAttribute('aria-expanded',i===j?'true':'false');});}
  ps.forEach(function(p,i){p.addEventListener('mouseenter',function(){on(i);});p.addEventListener('focusin',function(){on(i);});p.addEventListener('click',function(){on(i);});});});

/* Home: what's on your mind */
d.querySelectorAll('[data-matcher]').forEach(function(w){var bs=[].slice.call(w.querySelectorAll('.bm-chip')),rs=[].slice.call(w.querySelectorAll('.bm-res'));
  bs.forEach(function(b,i){b.addEventListener('click',function(){bs.forEach(function(x,j){x.setAttribute('aria-pressed',i===j?'true':'false');rs[j].hidden=i!==j;});});});});
})();
/* Click-to-load embeds */
(function(){document.querySelectorAll('.bm-embed[data-src]').forEach(function(w){var b=w.querySelector('button');if(!b)return;b.addEventListener('click',function(){var f=document.createElement('iframe');f.src=w.getAttribute('data-src');f.title=w.getAttribute('data-title')||'Embedded content';f.loading='lazy';f.allow='accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen';f.referrerPolicy='strict-origin-when-cross-origin';w.innerHTML='';w.appendChild(f);});});})();
