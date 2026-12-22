(function(){
  document.querySelectorAll('.lst .lst-q').forEach(function(b){
    b.addEventListener('click',function(){
      var open=b.getAttribute('aria-expanded')==='true';
      b.setAttribute('aria-expanded',open?'false':'true');
      document.getElementById(b.getAttribute('aria-controls')).hidden=open;
    });
  });
  document.querySelectorAll('.lst .lst-signs').forEach(function(root){
    var pills=root.querySelectorAll('.lst-pill'),empty=root.querySelector('.lst-empty');
    pills.forEach(function(p){
      p.addEventListener('click',function(){
        var was=p.getAttribute('aria-expanded')==='true';
        pills.forEach(function(q){
          q.setAttribute('aria-expanded','false');
          document.getElementById(q.getAttribute('aria-controls')).hidden=true;
        });
        empty.hidden=!was;
        if(!was){p.setAttribute('aria-expanded','true');document.getElementById(p.getAttribute('aria-controls')).hidden=false;}
      });
    });
  });
})();
