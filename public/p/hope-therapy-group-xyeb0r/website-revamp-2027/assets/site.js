(function(){
var d=document,R=matchMedia('(prefers-reduced-motion: reduce)').matches;
function all(s,r){return [].slice.call((r||d).querySelectorAll(s));}
d.documentElement.classList.remove('no-js');
var hd=d.querySelector('.hd');function onS(){if(hd)hd.classList.toggle('is-scrolled',scrollY>30);}addEventListener('scroll',onS,{passive:true});onS();
var els=all('[data-reveal]');
if(R||!('IntersectionObserver' in window))els.forEach(function(e){e.classList.add('is-in');});
else{var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('is-in');io.unobserve(e.target);}});},{rootMargin:'0px 0px -6% 0px'});els.forEach(function(e){io.observe(e);});}
/* Menu */
var items=all('.hd nav.main li').filter(function(li){return li.querySelector('.drop');});
function shut(x){items.forEach(function(li){if(li!==x){li.classList.remove('is-open');li.querySelector('button').setAttribute('aria-expanded','false');}});}
items.forEach(function(li){var b=li.querySelector('button'),h,p=li.querySelector('.drop');
function set(o){shut(li);li.classList.toggle('is-open',o);b.setAttribute('aria-expanded',o);if(o){p.style.marginLeft='0';var r=p.getBoundingClientRect();if(r.right>innerWidth-16)p.style.marginLeft=(innerWidth-16-r.right)+'px';}}
b.addEventListener('click',function(){set(h?true:!li.classList.contains('is-open'));});
li.addEventListener('pointerenter',function(e){if(e.pointerType==='mouse'){h=true;clearTimeout(li._t);set(true);}});
li.addEventListener('pointerleave',function(e){if(e.pointerType==='mouse'){h=false;li._t=setTimeout(function(){set(false);},160);}});});
d.addEventListener('click',function(e){if(!e.target.closest('nav.main'))shut();});
var bg=d.querySelector('.burger'),mob=d.getElementById('mob');
function ms(o){mob.classList.toggle('is-open',o);bg.setAttribute('aria-expanded',o);bg.setAttribute('aria-label',o?'Close menu':'Open menu');}
if(bg){bg.addEventListener('click',function(){ms(!mob.classList.contains('is-open'));});mob.addEventListener('click',function(e){if(e.target.closest('a'))ms(false);});}
d.addEventListener('keydown',function(e){if(e.key==='Escape'){shut();if(mob&&mob.classList.contains('is-open')){ms(false);bg.focus();}}});
function press(bs,b){bs.forEach(function(x){x.setAttribute('aria-pressed',x===b);});}
/* Hero matcher */
all('[data-matcher]').forEach(function(w){var who,where,s2=w.querySelector('[data-s2]'),s3=w.querySelector('[data-s3]'),sel=w.querySelector('select'),res=w.querySelector('.m__result'),dots=all('.m__steps i',w);
function up(){var st=!who?1:!where?2:3;dots.forEach(function(x,i){x.classList.toggle('on',i<st);});w.querySelector('.m__steps').setAttribute('aria-label','Step '+st+' of 3');s2.hidden=!who;s3.hidden=!(who&&where);
var p=sel.value,ok=who&&where&&p;res.hidden=!ok;if(!ok)return;
var note=p==='self'?'Self-pay is $155 with a licensed therapist or $120 with an associate.':p==='other'?"We'll check your out-of-network benefits for you.":p+" is in network. We'll check your benefits before your first visit.";
var t=w.querySelector('[data-out]');t.textContent='';var b=d.createElement('b');b.textContent=who.dataset.name;t.appendChild(b);t.appendChild(d.createTextNode(', '+(where.value==='online'?'online from home':where.value+' office')+'. '+note+' Most clients are matched within 48 hours.'));
var l=w.querySelector('[data-svc]');l.href=who.dataset.href;l.textContent='Read about '+who.dataset.name;}
all('[data-who]',w).forEach(function(b,i,a){b.addEventListener('click',function(){who=b;press(a,b);up();});});
all('[data-where]',w).forEach(function(b,i,a){b.addEventListener('click',function(){where=b;press(a,b);up();});});
sel.addEventListener('change',up);});
/* Sun arc */
all('[data-arc]').forEach(function(w){var ts=all('[role=tab]',w),ps=all('[role=tabpanel]',w),sun=w.querySelector('.arc__sun'),P=[[10,88],[32,46],[60,34],[88,36]];
function go(i,f){ts.forEach(function(t,n){t.setAttribute('aria-selected',n===i);t.tabIndex=n===i?0:-1;ps[n].hidden=n!==i;});sun.style.left=P[i][0]+'%';sun.style.top=P[i][1]+'%';if(f)ts[i].focus();}
ts.forEach(function(t,i){t.addEventListener('click',function(){go(i);});t.addEventListener('keydown',function(e){var k={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[e.key];if(k){e.preventDefault();go((i+k+ts.length)%ts.length,true);}});});go(0);});
/* Insurance */
all('[data-ins]').forEach(function(w){var bs=all('.ins__chips button',w),y=w.querySelector('[data-yes]'),o=w.querySelector('[data-other]'),n=w.querySelector('[data-none]');
bs.forEach(function(b){b.addEventListener('click',function(){press(bs,b);var x=b.classList.contains('ins__other');n.hidden=true;o.hidden=!x;y.hidden=x;if(!x)y.querySelector('span').textContent=b.textContent.trim();});});});
/* Office map */
all('.omap').forEach(function(w){var pins=all('.omap__pin',w);all('.omap__list li[data-o]',w).forEach(function(li){var p=pins[+li.dataset.o];['mouseenter','focusin'].forEach(function(e){li.addEventListener(e,function(){p.classList.add('on');});});['mouseleave','focusout'].forEach(function(e){li.addEventListener(e,function(){p.classList.remove('on');});});});});
/* Tabs */
all('.tabs').forEach(function(w){var ts=all('[role=tab]',w),ps=all('[role=tabpanel]',w);function go(i,f){ts.forEach(function(t,n){t.setAttribute('aria-selected',n===i);t.tabIndex=n===i?0:-1;ps[n].hidden=n!==i;});if(f)ts[i].focus();}
ts.forEach(function(t,i){t.addEventListener('click',function(){go(i);});t.addEventListener('keydown',function(e){var k={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[e.key];if(k){e.preventDefault();go((i+k+ts.length)%ts.length,true);}});});go(0);});
/* Turn-over cards */
all('.turn').forEach(function(b){b.addEventListener('click',function(){var o=b.getAttribute('aria-expanded')!=='true';b.setAttribute('aria-expanded',o);var h=b.querySelector('.hint');if(h){h.dataset.t=h.dataset.t||h.textContent;h.textContent=o?'Turn back':h.dataset.t;}});});
/* Tick what fits: never a score or a diagnosis */
all('.check').forEach(function(w){var o=w.querySelector('.out');if(!o)return;var base=o.textContent;w.addEventListener('change',function(){o.textContent=w.querySelector('input:checked')?(w.dataset.some||base):base;});});
/* Filters: [data-filter] wraps selects/chips with data-key and items with data-<key> */
all('[data-filter]').forEach(function(w){var st={},it=all('[data-item]',w),c=w.querySelector('[data-count]'),no=w.querySelector('[data-empty]'),q=w.querySelector('input[type=search]');
function run(){var n=0;it.forEach(function(i){var on=Object.keys(st).every(function(k){return !st[k]||('|'+(i.getAttribute('data-'+k)||'')+'|').indexOf('|'+st[k]+'|')>-1;});if(on&&q&&q.value.trim())on=i.textContent.toLowerCase().indexOf(q.value.trim().toLowerCase())>-1;i.hidden=!on;if(on)n++;});if(c)c.textContent=n;if(no)no.hidden=!!n;}
all('select[data-key]',w).forEach(function(s){s.addEventListener('change',function(){st[s.dataset.key]=s.value;run();});});
all('.chip[data-key]',w).forEach(function(b,i,a){b.addEventListener('click',function(){press(a.filter(function(x){return x.dataset.key===b.dataset.key;}),b);st[b.dataset.key]=b.dataset.v;run();});});
if(q)q.addEventListener('input',run);var r=w.querySelector('[data-reset]');if(r)r.addEventListener('click',function(){st={};all('select',w).forEach(function(s){s.value='';});if(q)q.value='';run();});});
/* Click to load embeds */
all('.embed[data-src]').forEach(function(w){w.querySelector('button').addEventListener('click',function(){var f=d.createElement('iframe');f.src=w.dataset.src;f.title=w.dataset.title||'Video';f.allow='autoplay; encrypted-media; picture-in-picture';f.allowFullscreen=true;w.innerHTML='';w.appendChild(f);});});
/* Column names for tables that stack on phones */
all('.tbl table').forEach(function(t){var h=all('thead th',t).map(function(x){return x.textContent.trim();});if(!h.length)return;all('tbody tr',t).forEach(function(r){[].forEach.call(r.children,function(c,i){if(c.tagName==='TD'&&h[i])c.setAttribute('data-l',h[i]);});});});
})();
