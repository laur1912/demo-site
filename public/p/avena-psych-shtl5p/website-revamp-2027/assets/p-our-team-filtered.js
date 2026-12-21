/* State choice on top of the shared focus filter: a card shows only if it matches both */
(function(){var w=document.querySelector('.ot');if(!w)return;
var ss=[].slice.call(w.querySelectorAll('.ot-state')),cards=[].slice.call(w.querySelectorAll('[data-tags]')),c=w.querySelector('[data-count]'),none=w.querySelector('.ot-none');
function count(){var s=w.dataset.state,n=cards.filter(function(x){return !x.hidden&&(s==='all'||(' '+x.dataset.tags+' ').indexOf(' '+s+' ')>-1);}).length;c.textContent=n;none.hidden=n>0;}
ss.forEach(function(b){b.addEventListener('click',function(){w.dataset.state=b.dataset.s;ss.forEach(function(x){x.setAttribute('aria-pressed',x===b);});count();});});
w.addEventListener('click',function(e){if(e.target.closest('.av-chip'))count();});})();
