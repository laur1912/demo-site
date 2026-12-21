(function(){
  var t=document.querySelector('.site-tog'),n=document.getElementById('site-nav');
  if(t)t.addEventListener('click',function(){
    var o=t.getAttribute('aria-expanded')==='true';
    t.setAttribute('aria-expanded',String(!o));n.classList.toggle('open',!o);
  });
  document.querySelectorAll('.mwp-demoform').forEach(function(f){
    f.addEventListener('submit',function(e){
      e.preventDefault();
      f.querySelector('.mwp-sent').textContent='This is a preview. Nothing was sent.';
    });
  });
})();
