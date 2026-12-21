(function(){
  var root=document.querySelector('.mwp');
  if(!root)return;
  root.querySelectorAll('.mwp-fi button').forEach(function(b){
    b.addEventListener('click',function(){
      var open=b.getAttribute('aria-expanded')==='true';
      b.setAttribute('aria-expanded',open?'false':'true');
      document.getElementById(b.getAttribute('aria-controls')).hidden=open;
    });
  });
  var quiz=root.querySelector('.mwp-quizbox');
  if(quiz){
    var cards=[].slice.call(quiz.querySelectorAll('.mwp-q')),btn=quiz.querySelector('.mwp-qbtn'),
        count=quiz.querySelector('.mwp-qcount'),res=quiz.querySelector('.mwp-qres'),
        msg=JSON.parse(quiz.getAttribute('data-messages'));
    var picked=function(){return cards.filter(function(c){return c.getAttribute('aria-checked')==='true';}).length;};
    var update=function(){var n=picked();count.textContent=n+' of '+cards.length+' selected';btn.disabled=n===0;res.hidden=true;};
    var toggle=function(c){c.setAttribute('aria-checked',c.getAttribute('aria-checked')==='true'?'false':'true');update();};
    cards.forEach(function(c){
      c.addEventListener('click',function(){toggle(c);});
      c.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();toggle(c);}});
    });
    btn.addEventListener('click',function(){
      var n=picked(),m=n>=(cards.length>4?4:3)?msg[2]:(n>=2?msg[1]:msg[0]);
      res.querySelector('h3').textContent=m[0];
      res.querySelector('p').textContent=m[1];
      res.hidden=false;
      res.scrollIntoView({behavior:'smooth',block:'nearest'});
    });
    quiz.querySelector('.mwp-qreset').addEventListener('click',function(){
      cards.forEach(function(c){c.setAttribute('aria-checked','false');});update();
    });
  }
  var track=root.querySelector('.mwp-track');
  if(track){
    var a=root.querySelectorAll('.mwp-arrow');
    var step=function(){return track.querySelector('.mwp-tcard').getBoundingClientRect().width+22;};
    var upd=function(){a[0].disabled=track.scrollLeft<=2;a[1].disabled=track.scrollLeft+track.clientWidth>=track.scrollWidth-2;};
    a[0].addEventListener('click',function(){track.scrollBy({left:-step(),behavior:'smooth'});});
    a[1].addEventListener('click',function(){track.scrollBy({left:step(),behavior:'smooth'});});
    track.addEventListener('scroll',upd,{passive:true});
    window.addEventListener('resize',upd);
    upd();
  }
})();
