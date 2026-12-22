(function(){
  var b=document.querySelector('.burger'),n=document.querySelector('.hd nav');
  if(b)b.addEventListener('click',function(){b.setAttribute('aria-expanded',n.classList.toggle('open'))});
  document.querySelectorAll('.hd li>button').forEach(function(x){
    x.addEventListener('click',function(){x.setAttribute('aria-expanded',x.parentNode.classList.toggle('open'))});
  });
  document.addEventListener('keydown',function(e){
    if(e.key==='Escape')document.querySelectorAll('.hd li.open').forEach(function(l){l.classList.remove('open');l.firstElementChild.setAttribute('aria-expanded',false)});
  });
  document.querySelectorAll('form[data-preview]').forEach(function(f){
    f.addEventListener('submit',function(e){
      e.preventDefault();
      f.querySelector('output').textContent='This is a design preview, so nothing was sent.';
    });
  });
})();
