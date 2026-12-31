/* Demo pages: nothing on this page is sent or stored. */
(function(){
var d=document,$=function(s,r){return (r||d).querySelector(s)},$$=function(s,r){return [].slice.call((r||d).querySelectorAll(s))};
d.documentElement.classList.add('js');
var calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
var pick={topic:'',who:'',forWhom:'',msg:''};
function go(el){el.scrollIntoView({behavior:calm?'auto':'smooth',block:'start'})}
function esc(s){var e=d.createElement('i');e.textContent=s;return e.innerHTML}
function paint(){
  $$('[data-picked]').forEach(function(p){
    var a=[];
    if(pick.forWhom)a.push('Looking for: <b>'+esc(pick.forWhom)+'</b>');
    if(pick.topic)a.push('You tapped: <b>'+esc(pick.topic)+'</b>');
    if(pick.who)a.push('You would like to ask about: <b>'+esc(pick.who)+'</b>');
    if(pick.msg)a.push('Your message: '+esc(pick.msg));
    p.innerHTML=a.join('<br>');
  });
}
/* tabs with arrow keys */
$$('[role=tablist]').forEach(function(t){
  var b=$$('[role=tab]',t);
  function on(i,f){b.forEach(function(x,j){x.setAttribute('aria-selected',j===i);x.tabIndex=j===i?0:-1;d.getElementById(x.getAttribute('aria-controls')).hidden=j!==i});if(f)b[i].focus();var r=$('#ride');if(r&&t.hasAttribute('data-ride'))r.style.strokeDashoffset=1-(i+1)/b.length}
  b.forEach(function(x,i){x.addEventListener('click',function(){on(i)});x.addEventListener('keydown',function(e){var k={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[e.key];if(k){e.preventDefault();on((i+k+b.length)%b.length,1)}})});
  on(0);
});
/* one-tap answer in the hero */
$$('[data-for]').forEach(function(b){b.addEventListener('click',function(){$$('[data-for]').forEach(function(x){x.setAttribute('aria-pressed',x===b)});pick.forWhom=b.textContent;paint();var o=$('#for-out');if(o)o.textContent=b.dataset.for})});
/* version A: the wall */
var wall=$('#wall');
if(wall){
  var stat=$('#wall-stat'),cards=$$('.grid li',wall),all=$('#wall-all');
  function filter(k,label,jump){
    var n=0;cards.forEach(function(c){var ok=!k||c.dataset.k.split(' ').indexOf(k)>-1;c.classList.toggle('dim',!ok);if(ok)n++});
    $$('[data-k-btn]').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.kBtn===k&&!!k)});
    stat.textContent=k?n+' of our clinicians work with this. Tap a face to see how they trained.':'All '+n+' clinicians. Tap a face to see how they trained.';
    pick.topic=k?label:'';all.hidden=!k;paint();if(jump)go(wall);
  }
  $$('[data-k-btn]').forEach(function(b){b.addEventListener('click',function(){var same=b.getAttribute('aria-pressed')==='true'&&!b.hasAttribute('data-jump');filter(same?'':b.dataset.kBtn,b.textContent,b.hasAttribute('data-jump'))})});
  all.addEventListener('click',function(){filter('','');stat.focus&&stat.focus()});
  $$('.pb',wall).forEach(function(b){var m=d.getElementById(b.getAttribute('aria-controls'));m.hidden=true;b.setAttribute('aria-expanded','false');
    b.addEventListener('click',function(){var o=b.getAttribute('aria-expanded')==='true';$$('.pb',wall).forEach(function(x){x.setAttribute('aria-expanded','false');d.getElementById(x.getAttribute('aria-controls')).hidden=true});if(!o){b.setAttribute('aria-expanded','true');m.hidden=false}})});
  filter('','');
}
$$('[data-ask]').forEach(function(b){b.addEventListener('click',function(){pick.who=b.dataset.ask;paint();var s=$('#start');go(s);var h=$('h2',s);h.tabIndex=-1;h.focus({preventScroll:true})})});
/* version B: the first message */
var say=$('#say');
if(say){
  var S=$$('select',say),out=$('#match'),people=JSON.parse($('#people').textContent);
  function build(){
    var v=S.map(function(s){s.classList.toggle('set',!!s.value);return s.value});
    var m=[];
    if(v[0])m.push('I\u2019ve been feeling '+v[0]+(v[1]?' for '+v[1]:'')+(v[2]?', mostly about '+v[2]:'')+'.');
    else if(v[1]||v[2])m.push('Something has been on my mind'+(v[1]?' for '+v[1]:'')+(v[2]?', mostly about '+v[2]:'')+'.');
    if(v[3])m.push('I\u2019d like to talk with someone '+v[3]+'.');
    pick.msg=m.join(' ');
    var key=S[3].selectedOptions[0].dataset.h,p=(key?people.filter(function(x){return x.h.indexOf(key)>-1}):[people[0],people[1],people[5]]).slice(0,3);
    out.innerHTML='<h3>'+(key?'People here whose own bios sound like that':'Three people your message could lead to')+'</h3>'+(key?'':'<p>Fill in the last blank to see who describes their work that way.</p>')+'<div class="mm">'+p.map(function(x,i){return '<article><div class="ph '+(i%2?'cup':'arch')+'"><img src="/c/mindwell-7qk3vd/assets/ph/'+x.s+'.webp" alt="'+x.n+'" width="480" height="614"></div><div><b>'+x.n+'</b><p>'+x.m+' '+x.t+'</p></div></article>'}).join('')+'</div>';
    S.forEach(function(q){var r=d.createElement('span');r.style.cssText='position:absolute;visibility:hidden;white-space:pre;font-weight:400';r.textContent=q.selectedOptions[0].textContent;say.appendChild(r);q.style.width='calc('+(r.offsetWidth/parseFloat(getComputedStyle(say).fontSize)).toFixed(2)+'em + .5em)';r.remove()});
    paint();
  }
  S.forEach(function(s){s.addEventListener('change',build)});build();if(d.fonts)d.fonts.ready.then(build);
}
/* forms: nothing leaves the page */
$$('form').forEach(function(f){
  var steps=$$('[data-step]',f),i=0,bar=$('.bar i',f),lab=$('[data-count]',f);
  function show(n,focus){i=n;steps.forEach(function(s,j){s.hidden=j!==n});if(bar)bar.style.width=((n+1)/steps.length*100)+'%';if(lab)lab.textContent='Step '+(n+1)+' of '+steps.length;if(focus){var t=$('input,textarea,button,select',steps[n]);t&&t.focus()}}
  if(steps.length){show(0);$$('[data-next]',f).forEach(function(b){b.addEventListener('click',function(){show(i+1,1)})});$$('[data-back]',f).forEach(function(b){b.addEventListener('click',function(){show(i-1,1)})})}
  $$('[data-where]',f).forEach(function(b){b.addEventListener('click',function(){$$('[data-where]',f).forEach(function(x){x.setAttribute('aria-pressed',x===b)});$('[data-where-out]',f).textContent=b.dataset.where})});
  function bad(inp,on){inp.setAttribute('aria-invalid',on);d.getElementById(inp.getAttribute('aria-describedby')).hidden=!on}
  f.addEventListener('submit',function(e){e.preventDefault();var first;
    $$('[data-req]',f).forEach(function(n){var v=n.value.trim(),ok=n.dataset.req==='name'?v.length>0:(/^\S+@\S+\.\S+$/.test(v)||v.replace(/\D/g,'').length>=10);bad(n,!ok);if(!ok&&!first)first=n});
    if(first){first.focus();return}
    location.href=f.getAttribute('action');
  });
  $$('[data-req]',f).forEach(function(n){n.addEventListener('input',function(){if(n.getAttribute('aria-invalid')==='true')bad(n,false)})});
});
/* phone bar steps aside for forms */
var st=$('.sticky');
if(st&&'IntersectionObserver'in window){var seen=new Set();var io=new IntersectionObserver(function(es){es.forEach(function(e){e.isIntersecting?seen.add(e.target):seen.delete(e.target)});st.classList.toggle('off',seen.size>0)},{rootMargin:'0px 0px -80px 0px'});$$('form').forEach(function(f){io.observe(f)})}
})();
