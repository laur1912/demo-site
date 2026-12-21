/* start-anxiety, start-depression, start-trauma, start-couples landing pages */
(function(){
function all(s,r){return [].slice.call((r||document).querySelectorAll(s));}
all('.lps-check').forEach(function(w){var o=w.querySelector('.res p'),base=o.textContent;
all('li button',w).forEach(function(b){b.addEventListener('click',function(){b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!=='true');
var n=all('[aria-pressed=true]',w).length;o.textContent=!n?base:n===1?w.dataset.one:w.dataset.a+n+w.dataset.b;});});});
all('.lps-p').forEach(function(b){b.addEventListener('click',function(){var o=b.getAttribute('aria-expanded')!=='true';all('.lps-p').forEach(function(x){x.setAttribute('aria-expanded',x===b&&o);});});});
all('.lps-arr button').forEach(function(b){b.addEventListener('click',function(){var t=b.closest('section').querySelector('[data-scroll]');t.scrollBy({left:b.dataset.d*t.clientWidth*.8,behavior:'smooth'});});});
all('.lps-acc').forEach(function(w){var ds=all('details',w);ds.forEach(function(d){d.addEventListener('toggle',function(){if(d.open)ds.forEach(function(x){if(x!==d)x.open=false;});});});});
})();
