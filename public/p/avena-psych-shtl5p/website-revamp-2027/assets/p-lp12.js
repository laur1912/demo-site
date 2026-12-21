/* Landing pages batch: therapist cards open on tap, team row scrolls with the arrows */
(function(){
document.querySelectorAll('.l12-tc>button').forEach(function(b){b.addEventListener('click',function(){b.setAttribute('aria-expanded',b.getAttribute('aria-expanded')!=='true');});});
document.querySelectorAll('.l12-arrows button').forEach(function(b){b.addEventListener('click',function(){var r=document.getElementById(b.getAttribute('aria-controls'));r.scrollBy({left:(b.dataset.d==='prev'?-1:1)*r.clientWidth*.8,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});});});
})();
