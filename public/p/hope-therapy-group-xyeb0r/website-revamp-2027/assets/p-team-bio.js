/* Swaps in the person from ?t=<slug>. The page's own HTML is Jennifer Whetstone's bio. */
(function(){
var d=document,k=new URLSearchParams(location.search).get('t'),T=window.HOPE_TEAM;if(!k||!T)return;
function $(s){return d.querySelector(s);}
function all(s){return [].slice.call(d.querySelectorAll(s));}
function el(t,x,c){var e=d.createElement(t);if(x)e.textContent=x;if(c)e.className=c;return e;}
function text(s,x){var e=$(s);e.textContent=x||'';e.hidden=!x;}
function fill(s,a){var e=$(s);e.textContent='';a.forEach(function(n){e.appendChild(n);});}
function meta(t,m){d.title=t;$('meta[name=description]').content=m;$('meta[property="og:title"]').content=t;$('meta[property="og:description"]').content=m;}
var ld=$('script[type="application/ld+json"]'),p=Object.prototype.hasOwnProperty.call(T,k)?T[k]:null,bh=$('#book h2'),bp=$('#book .book__copy h2+p');
function book(h,x){bh.textContent=h;if(bp)bp.textContent=x;}
if(!p){
meta('Team member not found | HOPE Therapy Group',"We couldn't find that team member. See everyone who works at HOPE Therapy Group on our team page.");
$('.tb-hero').hidden=$('[data-quote-sec]').hidden=$('[data-about]').hidden=$('[data-helps]').hidden=$('[data-nav]').hidden=true;
var miss=$('[data-missing]');miss.hidden=false;var h=$('[data-h1]'),m2=miss.querySelector('h2'),h1=el('h1',m2.textContent);h1.className='tb-missh';h.remove();m2.replaceWith(h1);
if(ld)ld.remove();book("Let's find your therapist","Tell us what you need and we'll match you with a therapist who fits.");return;}
var A=function(x){return p[x]||[];},f=p.f;
meta(p.title,p.desc);
$('[data-crumb]').textContent=p.n;$('[data-h1]').textContent=p.h;$('[data-role]').textContent=p.r;
text('[data-sup]',p.sup);text('[data-lic]',p.lic?'License No. '+p.lic:'');text('[data-note]',p.note);
var im=$('[data-photo]');im.src=p.img;im.width=p.w;im.height=p.ht;im.alt=k==='yogi'?'Yogi, a curly golden dog, asleep on a blue armchair':p.h;
var ic={};all('[data-facts] li').forEach(function(li){ic[/Telehealth/.test(li.textContent)?'v':'p']=li.querySelector('svg').cloneNode(true);});
fill('[data-facts]',A('loc').map(function(x){var li=el('li');li.appendChild(ic[x==='Telehealth'?'v':'p'].cloneNode(true));li.appendChild(d.createTextNode(x));return li;}));$('[data-facts]').hidden=!A('loc').length;
all('[data-bookbtn]').forEach(function(b){b.textContent=p.staff?'Find a therapist':'Book with '+f;if(p.staff)b.href='our-team.html#find';});
if(p.staff){all('.tb-hero .btn--ghost').forEach(function(b){b.textContent='Contact the office';b.href='contact-us.html';});}
text('[data-quote]',p.q);$('[data-quote-sec]').hidden=!p.q;
$('[data-about]').hidden=!!p.staff;
var bio=A('bio');$('[data-bio-col]').hidden=!bio.length;$('.tb-grid').classList.toggle('tb-wide',!bio.length);
$('[data-h-about]').textContent='About '+f;var ul,nodes=[];bio.forEach(function(b){if(b[0]==='l'){if(!ul){ul=el('ul');nodes.push(ul);}ul.appendChild(el('li',b[1]));}else{ul=null;nodes.push(el(b[0]==='h'?'h3':'p',b[1]));}});fill('[data-bio]',nodes);
['loc','pop','lang'].forEach(function(x){var r=$('[data-row='+x+']');r.hidden=!A(x).length;r.querySelector('dd').textContent=A(x).join(', ');});
$('[data-h-spec]').textContent='What '+f+' can help with';$('[data-h-mod]').textContent='How '+f+' works';
function pill(x){return el('li',x,'pill');}
fill('[data-spec]',A('spec').map(pill));fill('[data-mod]',A('mod').map(pill));$('[data-specs]').hidden=!A('spec').length;$('[data-mods]').hidden=!A('mod').length;$('[data-helps]').hidden=!A('spec').length&&!A('mod').length;
fill('[data-links]',A('links').map(function(l){var a=el('a','','card');a.href=l[0];a.appendChild(el('b',l[1]));a.appendChild(el('span',l[2]));a.appendChild(el('span','Read more','link'));return a;}));
[['prev',p.prev],['next',p.next]].forEach(function(x){var a=$('[data-'+x[0]+']'),q=T[x[1]],i=a.querySelector('img');a.href='team-bio.html?t='+x[1];i.src=q.img;i.width=q.w;i.height=q.ht;a.querySelector('b').textContent=q.n;});
if(p.staff)book("Let's find your therapist","Tell us what you need and we'll match you with a therapist who fits.");
else book('Book with '+f,'Ask for '+f+" by name. If the schedule or fit isn't right, we'll suggest someone else on the team.");
if(ld)try{var j=JSON.parse(ld.textContent),old=/\/teams\/jenniferwhetstone/g;j=JSON.parse(JSON.stringify(j).replace(old,'/teams/'+k));
j['@graph']=j['@graph'].filter(function(g){return g['@type']!=='Person'||k!=='yogi';});
j['@graph'].forEach(function(g){if(g['@type']==='ProfilePage'){g.name=p.title;g.description=p.desc;if(k==='yogi')g['@type']='WebPage';}
if(g['@type']==='BreadcrumbList')g.itemListElement[g.itemListElement.length-1].name=p.n;
if(g['@type']==='Person'){g.name=p.n;g.jobTitle=p.r;g.image=p.img;if(p.c)g.honorificSuffix=p.c;else delete g.honorificSuffix;if(A('lang').length)g.knowsLanguage=p.lang;else delete g.knowsLanguage;var ka=A('spec').concat(A('mod'));if(ka.length)g.knowsAbout=ka;else delete g.knowsAbout;if(p.lic)g.hasCredential.name='License No. '+p.lic;else delete g.hasCredential;}});
ld.textContent=JSON.stringify(j);}catch(e){}
})();
