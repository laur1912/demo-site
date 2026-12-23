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
  if('IntersectionObserver' in window&&!window.matchMedia('(prefers-reduced-motion: reduce)').matches){
    var sel='.mwp-head,.mwp-olive .mwp-quote,.mwp-lead > *,.mwp-copy:not(.mwp-lead .mwp-copy),.mwp-photo,.mwp-card,.mwp-stat,.mwp-post,.mwp-row,.mwp-steplist li,.mwp-vs tbody tr,.mwp-fact,.mwp-step,.mwp-pillar,.mwp-bio,.mwp-team:not(.mwp-track) .mwp-tcard,.mwp-quizbox,.mwp-formcard,.mwp-faqgrid .mwp-fi';
    var side='.mwp-row,.mwp-steplist li,.mwp-fact';
    var count=function(el){
      var end=parseInt(el.textContent.replace(/,/g,''),10),t0=null;
      var tick=function(t){
        if(t0===null)t0=t;
        var k=Math.min((t-t0)/1300,1),v=Math.round(end*(1-Math.pow(1-k,3)));
        el.textContent=v.toLocaleString('en-US');
        if(k<1)requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    };
    var seen=new IntersectionObserver(function(list){
      list.forEach(function(e){
        if(!e.isIntersecting&&e.boundingClientRect.top>0)return;
        var el=e.target;
        seen.unobserve(el);
        el.classList.remove('mwp-pre');
        el.classList.add('mwp-in');
        el.querySelectorAll('[data-count]').forEach(count);
        el.addEventListener('animationend',function done(v){
          if(v.target!==el)return;
          el.classList.remove('mwp-in','mwp-side');
          el.removeEventListener('animationend',done);
        });
      });
    },{rootMargin:'0px 0px -7% 0px'});
    root.querySelectorAll(sel).forEach(function(el){
      if(el.getBoundingClientRect().top<window.innerHeight)return;
      var n=[].indexOf.call(el.parentNode.children,el);
      el.style.setProperty('--d',Math.min(n,6)*0.09+'s');
      if(el.matches(side))el.classList.add('mwp-side');
      el.classList.add('mwp-pre');
      seen.observe(el);
    });
  }
})();
