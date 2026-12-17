/* Acacia home page demos: menu, audience tabs, tree switch. Preview only. Nothing leaves the page. */
(function(){
  var $=function(s,r){return (r||document).querySelector(s)}, $$=function(s,r){return [].slice.call((r||document).querySelectorAll(s))};

  // Menu dropdowns: hover and focus work in CSS; this adds tap and keyboard
  var drops=$$('.nav__btn');
  function closeAll(except){drops.forEach(function(b){if(b!==except) b.setAttribute('aria-expanded','false')})}
  drops.forEach(function(b){
    b.addEventListener('click',function(e){e.stopPropagation();var open=b.getAttribute('aria-expanded')==='true';closeAll(b);b.setAttribute('aria-expanded',open?'false':'true')});
  });
  document.addEventListener('click',function(){closeAll()});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'){closeAll();setDrawer(false)}});

  // Phone menu
  var burger=$('.burger'), drawer=$('#drawer');
  function setDrawer(on){ if(!burger||!drawer) return; burger.setAttribute('aria-expanded',on?'true':'false'); burger.setAttribute('aria-label',on?'Close menu':'Open menu'); drawer.hidden=!on; }
  if(burger){ burger.addEventListener('click',function(){setDrawer(drawer.hidden)}); }
  $$('[data-drawer-close]').forEach(function(a){a.addEventListener('click',function(){setDrawer(false)})});

  // Who is therapy for
  var box=$('[data-audbox]');
  function aud(k){
    if(!box) return;
    $$('[data-aud]',box).forEach(function(t){t.setAttribute('aria-selected',t.getAttribute('data-aud')===k?'true':'false')});
    $$('[data-audp]',box).forEach(function(p){p.classList.toggle('is-on',p.getAttribute('data-audp')===k)});
  }
  if(box){ $$('[data-aud]',box).forEach(function(t){t.addEventListener('click',function(){aud(t.getAttribute('data-aud'))})}); }
  $$('[data-aud-team]').forEach(function(b){b.addEventListener('click',function(){
    Acacia.setTopic(b.getAttribute('data-aud-topic')); Acacia.filterTeam(b.getAttribute('data-aud-team'),''); Acacia.go('team');
  })});
  $$('[data-aud-form]').forEach(function(a){a.addEventListener('click',function(){Acacia.setTopic(a.getAttribute('data-aud-form'))})});
  $$('[data-spot]').forEach(function(a){a.addEventListener('click',function(){Acacia.setNote(a.getAttribute('data-spot'))})});

  // Hero picks on the first version: jump to the matching part of the page
  $$('[data-home-pick]').forEach(function(b){b.addEventListener('click',function(){
    var v=b.getAttribute('data-home-pick');
    $$('[data-home-pick]').forEach(function(x){x.setAttribute('aria-pressed',x===b?'true':'false')});
    if(v==='eval'){Acacia.setTopic('An evaluation or testing');Acacia.go('evaluations');return}
    aud(v); var t=$('[data-aud-team]',$('[data-audp="'+v+'"]')); if(t) Acacia.setTopic(t.getAttribute('data-aud-topic'));
    Acacia.go('who');
  })});

  // Name story tree
  var t2=$('[data-t2]'), cap=$('[data-t2c]');
  var caps={leafy:'In a nutrient-rich environment the acacia grows full and leafy.',thorny:'In a less supportive environment the same tree grows thorns to protect itself.'};
  $$('[data-t2b]').forEach(function(b){b.addEventListener('click',function(){
    var v=b.getAttribute('data-t2b'); t2.setAttribute('data-t2',v); if(cap) cap.textContent=caps[v];
    $$('[data-t2b]').forEach(function(x){x.setAttribute('aria-pressed',x===b?'true':'false')});
  })});

  window.AcaciaHome={aud:aud};
})();
