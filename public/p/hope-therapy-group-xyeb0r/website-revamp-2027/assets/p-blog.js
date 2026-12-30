/* site.js [data-filter] does the filtering. This keeps the topic chips, the word "posts" and the Clear button in step. */
(function(){
var w=document.querySelector('#posts [data-filter]');if(!w)return;
var c=w.querySelector('[data-count]'),n=w.querySelector('[data-noun]'),chips=w.querySelectorAll('.chip');
new MutationObserver(function(){n.textContent=c.textContent==='1'?'post':'posts';}).observe(c,{childList:true});
w.querySelector('[data-reset]').addEventListener('click',function(){chips.forEach(function(b){b.setAttribute('aria-pressed',b.dataset.v==='');});});
})();
