/* Title search on top of the shared topic chips; opens year groups while a filter is on */
document.querySelectorAll('[data-blog]').forEach(function(w){
var q=w.querySelector('input'),it=[].slice.call(w.querySelectorAll('[data-tags]')),ys=[].slice.call(w.querySelectorAll('.mb-year')),st=ys.map(function(y){return y.open;}),was=false;
function run(){var v=q.value.trim().toLowerCase(),on=!!v||w.querySelector('.av-chip[aria-pressed=true]').dataset.f!=='all',n=0;
it.forEach(function(i){i.classList.toggle('mb-off',!!v&&i.querySelector('.av-h3,a').textContent.toLowerCase().indexOf(v)<0);if(!i.hidden&&!i.classList.contains('mb-off'))n++;});
w.querySelector('[data-count]').textContent=n;w.querySelector('.mb-none').hidden=n>0;w.classList.toggle('mb-is-on',on);
if(on!==was){ys.forEach(function(y,k){y.open=on||st[k];});was=on;}}
q.addEventListener('input',run);w.addEventListener('click',function(e){if(e.target.closest('.av-chip'))run();});});
