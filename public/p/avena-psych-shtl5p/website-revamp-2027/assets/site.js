(function(){
var d=document,R=matchMedia('(prefers-reduced-motion: reduce)').matches;
function all(s,r){return [].slice.call((r||d).querySelectorAll(s));}
d.documentElement.classList.remove('no-js');
/* Header, reveals, marker swipes */
var hd=d.querySelector('.av-header'),dock=d.querySelector('.av-dock');
function onS(){if(hd)hd.classList.toggle('is-scrolled',scrollY>24);if(dock)dock.classList.toggle('is-visible',scrollY>520);}
addEventListener('scroll',onS,{passive:true});onS();
var els=all('[data-reveal],.av-mark');
if(R||!('IntersectionObserver' in window))els.forEach(function(e){e.classList.add('is-in');});
else{var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('is-in');io.unobserve(e.target);}});},{threshold:.08});els.forEach(function(e){io.observe(e);});}
/* Menu: hover with a mouse, click or keyboard for everyone */
var items=all('.av-nav li').filter(function(li){return li.querySelector('.av-drop');});
function shut(x){items.forEach(function(li){if(li!==x){li.classList.remove('is-open');li.querySelector('button').setAttribute('aria-expanded','false');}});}
function fit(li){var p=li.querySelector('.av-drop');p.style.marginLeft='0';var r=p.getBoundingClientRect(),m=0;if(r.left<16)m=16-r.left;else if(r.right>innerWidth-16)m=innerWidth-16-r.right;p.style.marginLeft=m+'px';}
items.forEach(function(li){var b=li.querySelector('button'),h;
function set(o){shut(li);li.classList.toggle('is-open',o);b.setAttribute('aria-expanded',o);if(o)fit(li);}
b.addEventListener('click',function(){set(h?true:!li.classList.contains('is-open'));});
li.addEventListener('pointerenter',function(e){if(e.pointerType==='mouse'){h=true;clearTimeout(li._t);set(true);}});
li.addEventListener('pointerleave',function(e){if(e.pointerType==='mouse'){h=false;li._t=setTimeout(function(){set(false);},160);}});});
d.addEventListener('click',function(e){if(!e.target.closest('.av-nav'))shut();});
var bg=d.querySelector('.av-burger'),mob=d.getElementById('avMob');
function mobSet(o){mob.classList.toggle('is-open',o);bg.setAttribute('aria-expanded',o);bg.setAttribute('aria-label',o?'Close menu':'Open menu');}
if(bg)bg.addEventListener('click',function(){mobSet(!mob.classList.contains('is-open'));});
if(mob)mob.addEventListener('click',function(e){if(e.target.closest('a'))mobSet(false);});
/* Contact dock */
if(dock){var db=dock.querySelector('.av-dock-btn'),dp=dock.querySelector('.av-dock-panel'),ds=function(o){dp.hidden=!o;dock.classList.toggle('is-open',o);db.setAttribute('aria-expanded',o);db.querySelector('span').textContent=o?'Close':'Reach us';};
db.addEventListener('click',function(){ds(dp.hidden);});dp.addEventListener('click',function(e){if(e.target.closest('a'))ds(false);});}
d.addEventListener('keydown',function(e){if(e.key==='Escape'){shut();if(mob&&mob.classList.contains('is-open')){mobSet(false);bg.focus();}if(dock&&!dp.hidden)ds(false);}});
/* Video with a pause control */
all('[data-video]').forEach(function(w){var v=w.querySelector('video'),b=w.querySelector('button');function p(){b.setAttribute('aria-label',v.paused?'Play background video':'Pause background video');b.classList.toggle('is-paused',v.paused);}
if(R)v.pause();b.addEventListener('click',function(){if(v.paused){var q=v.play();q&&q.catch(function(){});}else v.pause();});v.addEventListener('play',p);v.addEventListener('pause',p);p();});
/* Services explorer */
all('[data-svc]').forEach(function(w){var bs=all('.av-svc-item',w),cs=all('.av-svc-card',w),fs=all('.av-chip',w);
function pick(k){bs.forEach(function(b){b.setAttribute('aria-pressed',b.dataset.k===k);});cs.forEach(function(c){c.hidden=c.dataset.k!==k;});}
bs.forEach(function(b){b.addEventListener('click',function(){pick(b.dataset.k);});b.addEventListener('pointerenter',function(e){if(e.pointerType==='mouse')pick(b.dataset.k);});});
fs.forEach(function(f){f.addEventListener('click',function(){fs.forEach(function(x){x.setAttribute('aria-pressed',x===f);});var first;bs.forEach(function(b){var on=f.dataset.f==='all'||b.dataset.c===f.dataset.f;b.parentNode.hidden=!on;if(on&&!first)first=b;});if(first)pick(first.dataset.k);});});});
/* Insurance picker */
all('[data-ins]').forEach(function(w){var bs=all('.av-ins-chip',w),ps=all('[data-plan]',w),box=w.querySelector('.av-ins-answer');
bs.forEach(function(b){b.addEventListener('click',function(){var on=b.getAttribute('aria-pressed')!=='true';bs.forEach(function(x){x.setAttribute('aria-pressed',on&&x===b);});box.classList.toggle('is-open',on);ps.forEach(function(p){p.hidden=p.dataset.plan!==(on?b.dataset.p:'none');});});});});
/* Tabs */
all('.av-tabs').forEach(function(w){var ts=all('[role=tab]',w),ps=all('[role=tabpanel]',w);function go(i,f){ts.forEach(function(t,n){t.setAttribute('aria-selected',n===i);t.tabIndex=n===i?0:-1;ps[n].hidden=n!==i;});if(f)ts[i].focus();}
ts.forEach(function(t,i){t.addEventListener('click',function(){go(i);});t.addEventListener('keydown',function(e){var k={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[e.key];if(k){e.preventDefault();go((i+k+ts.length)%ts.length,true);}});});
go(Math.max(0,ts.findIndex(function(t){return t.getAttribute('aria-selected')==='true';})));});
/* Turn-over cards */
all('.av-turn').forEach(function(b){b.addEventListener('click',function(){var o=b.getAttribute('aria-expanded')!=='true';b.setAttribute('aria-expanded',o);var h=b.querySelector('.hint');if(h){h.dataset.t=h.dataset.t||h.textContent;h.textContent=o?'Close':h.dataset.t;}});});
/* Tick-what-fits */
all('.av-check').forEach(function(w){var o=w.querySelector('.out');if(!o)return;var base=o.textContent;w.addEventListener('change',function(){var n=all('input:checked',w).length;o.textContent=!n?base:n<3?(w.dataset.some||base):(w.dataset.many||w.dataset.some||base);});});
/* Card filters: [data-filter] wraps .av-chip[data-f] buttons and [data-tags] items */
all('[data-filter]').forEach(function(w){var bs=all('.av-chip',w),it=all('[data-tags]',w),c=w.querySelector('[data-count]');bs.forEach(function(b){b.addEventListener('click',function(){bs.forEach(function(x){x.setAttribute('aria-pressed',x===b);});var n=0;it.forEach(function(i){var on=b.dataset.f==='all'||(' '+i.dataset.tags+' ').indexOf(' '+b.dataset.f+' ')>-1;i.hidden=!on;if(on)n++;});if(c)c.textContent=n;});});});
/* Click to load embeds */
all('.av-embed[data-src]').forEach(function(w){var b=w.querySelector('button');b.addEventListener('click',function(){var f=d.createElement('iframe');f.src=w.dataset.src;f.title=w.dataset.title||'Video';f.allow='autoplay; encrypted-media; picture-in-picture';f.allowFullscreen=true;w.innerHTML='';w.appendChild(f);});});
})();
