(function(){
var d=document;function all(s,r){return [].slice.call((r||d).querySelectorAll(s));}
/* Tap what fits: same replies as the live page */
all('[data-pick]').forEach(function(w){var m=JSON.parse(w.dataset.msgs),o=w.querySelector('[data-out]'),b=all('.lpx-pick button',w);
b.forEach(function(x){x.addEventListener('click',function(){x.setAttribute('aria-pressed',x.getAttribute('aria-pressed')!=='true');
var n=b.filter(function(y){return y.getAttribute('aria-pressed')==='true';}).length;o.textContent=m[Math.min(n,2)].replace('{n}',n);});});});
/* Therapist cards: one bio open at a time */
var ps=all('.lpx-p');ps.forEach(function(p){var b=p.querySelector('.tap');b.addEventListener('click',function(){var on=!p.classList.contains('is-open');
ps.forEach(function(x){var y=x===p&&on;x.classList.toggle('is-open',y);x.querySelector('.tap').setAttribute('aria-expanded',y);});});});
all('[data-scroller]').forEach(function(w){var r=w.querySelector('.rail');all('.lpx-arrows button',w).forEach(function(b){b.addEventListener('click',function(){r.scrollBy({left:b.dataset.dir*310,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});});});});
})();
