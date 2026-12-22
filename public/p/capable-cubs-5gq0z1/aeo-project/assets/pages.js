(function(){
  document.querySelectorAll('.ccx .slider').forEach(function(s){
    var t=s.querySelector('.track');
    function go(d){
      var w=t.clientWidth+16,n=t.children.length,i=Math.round(t.scrollLeft/w);
      t.scrollTo({left:((i+d+n)%n)*w,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});
    }
    s.querySelector('.prev').addEventListener('click',function(){go(-1)});
    s.querySelector('.next').addEventListener('click',function(){go(1)});
    t.addEventListener('keydown',function(e){
      if(e.key==='ArrowLeft'){e.preventDefault();go(-1)}
      if(e.key==='ArrowRight'){e.preventDefault();go(1)}
    });
  });
})();
