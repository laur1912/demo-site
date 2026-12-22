(function(){
  var t=document.querySelector('.tog'),m=document.querySelector('.hd .menu');
  if(t)t.addEventListener('click',function(){var o=m.classList.toggle('open');t.setAttribute('aria-expanded',o)});
  document.querySelectorAll('.hd .menu button').forEach(function(b){b.addEventListener('click',function(){var o=b.parentNode.classList.toggle('open');b.setAttribute('aria-expanded',o)})});
})();
