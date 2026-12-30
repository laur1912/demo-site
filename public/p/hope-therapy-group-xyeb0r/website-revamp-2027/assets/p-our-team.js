/* Runs after site.js [data-filter]: name search ignores supervisors' names, phones start short, language buttons set the filter. */
(function(){
var d=document,w=d.querySelector('#find [data-filter]');if(!w)return;
var items=[].slice.call(w.querySelectorAll('[data-item]')),q=w.querySelector('input[type=search]'),c=w.querySelector('[data-count]'),noun=w.querySelector('[data-noun]'),no=w.querySelector('[data-empty]'),more=w.querySelector('.ot-more'),box=w.querySelector('.ot-filters'),mq=matchMedia('(max-width:860px)'),open=false;
function fit(){box.open=!mq.matches;open=false;after();}
function after(){var t=q.value.trim().toLowerCase(),n=0;items.forEach(function(i){if(!i.hidden&&t&&i.dataset.name.indexOf(t)<0)i.hidden=true;if(!i.hidden)n++;i.classList.toggle('ot-late',!i.hidden&&mq.matches&&!open&&n>12);});c.textContent=n;noun.textContent=n===1?'therapist':'therapists';no.hidden=!!n;more.hidden=!(mq.matches&&!open&&n>12);more.textContent='Show all '+n+' therapists';}
w.querySelectorAll('select').forEach(function(s){s.addEventListener('change',after);});
q.addEventListener('input',after);w.querySelector('[data-reset]').addEventListener('click',after);
w.querySelector('form').addEventListener('submit',function(e){e.preventDefault();});
more.addEventListener('click',function(){var f=items.filter(function(i){return i.classList.contains('ot-late');})[0];open=true;after();if(f)f.querySelector('a').focus();});
mq.addEventListener('change',fit);
d.querySelectorAll('[data-setlang]').forEach(function(b){b.addEventListener('click',function(){w.querySelector('[data-reset]').click();var s=w.querySelector('select[data-key=lang]');s.value=b.dataset.setlang;s.dispatchEvent(new Event('change'));d.getElementById('find').scrollIntoView();});});
fit();
})();
