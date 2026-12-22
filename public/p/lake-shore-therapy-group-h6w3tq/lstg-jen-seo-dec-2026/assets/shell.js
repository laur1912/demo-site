(function(){
  var t=document.querySelector('.sh-tog'),n=document.getElementById('site-nav'),box=document.querySelector('.pv-toast'),timer;
  if(t)t.addEventListener('click',function(){
    var o=t.getAttribute('aria-expanded')==='true';
    t.setAttribute('aria-expanded',String(!o));n.classList.toggle('open',!o);
  });
  document.querySelectorAll('a[href*="/contact-us/"],a[href*="therapyportal.com"]').forEach(function(a){
    a.addEventListener('click',function(e){
      e.preventDefault();
      box.textContent=a.href.indexOf('therapyportal')>0?'This is a preview. On the live site this opens the client portal.':'This is a preview. On the live site this opens the contact page.';
      box.hidden=false;clearTimeout(timer);timer=setTimeout(function(){box.hidden=true;},4500);
    });
  });
})();
