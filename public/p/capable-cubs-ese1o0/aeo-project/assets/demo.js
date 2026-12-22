(function(){
  var nav=document.getElementById('nav'),burger=document.getElementById('burger');
  burger.addEventListener('click',function(){var o=nav.classList.toggle('open');burger.setAttribute('aria-expanded',o)});
  nav.querySelectorAll('button').forEach(function(b){b.addEventListener('click',function(){
    var o=!b.parentNode.classList.contains('open');
    nav.querySelectorAll('li.open').forEach(function(l){l.classList.remove('open');l.querySelector('button').setAttribute('aria-expanded',false)});
    b.parentNode.classList.toggle('open',o);b.setAttribute('aria-expanded',o)})});
  document.addEventListener('keydown',function(e){if(e.key==='Escape')nav.querySelectorAll('li.open').forEach(function(l){l.classList.remove('open');l.querySelector('button').setAttribute('aria-expanded',false)})});
  // Pages in the SEO plan that do not exist on the live site yet
  var t;document.querySelectorAll('a[data-planned]').forEach(function(a){a.addEventListener('click',function(e){
    e.preventDefault();var d=document.getElementById('toast');d.textContent='This link goes to '+a.dataset.planned+', a page in the SEO plan that has not been built yet.';d.hidden=false;clearTimeout(t);t=setTimeout(function(){d.hidden=true},5000)})});
})();
