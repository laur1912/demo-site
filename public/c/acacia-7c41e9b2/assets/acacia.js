/* Acacia landing pages: small helpers. Preview only. Nothing leaves the page. */
(function(){
  var $=function(s,r){return (r||document).querySelector(s)}, $$=function(s,r){return [].slice.call((r||document).querySelectorAll(s))};

  // Photos: if a photo cannot load, show the initials behind it
  $$('img[data-fallback]').forEach(function(i){function h(){i.style.display='none'} if(i.complete&&i.naturalWidth===0&&i.src) h(); i.addEventListener('error',h)});

  // Preview forms never submit anywhere
  $$('form[data-preview]').forEach(function(f){
    f.addEventListener('submit',function(e){
      e.preventDefault();
      if(!f.reportValidity()) return;
      f.classList.add('is-sent');
      var d=$('.f-done',f); if(d){d.setAttribute('tabindex','-1');d.focus({preventScroll:true});d.scrollIntoView({block:'nearest'})}
    });
  });

  // Pinned call bar on phones, once the hero is out of view
  var bar=$('.mbar'), hero=$('[data-hero]');
  if(bar&&hero&&'IntersectionObserver' in window){
    new IntersectionObserver(function(es){bar.classList.toggle('is-on',!es[0].isIntersecting)}).observe(hero);
  }

  // Accordion: one open at a time
  $$('.acc').forEach(function(acc){
    var btns=$$('.acc__btn',acc);
    btns.forEach(function(b){b.addEventListener('click',function(){
      var open=b.getAttribute('aria-expanded')==='true';
      btns.forEach(function(x){x.setAttribute('aria-expanded','false')});
      b.setAttribute('aria-expanded',open?'false':'true');
    })});
  });

  // Tabs
  $$('[data-tabs]').forEach(function(box){
    var tabs=$$('.tab',box), panels=$$('.tabpanel',box);
    function go(k){tabs.forEach(function(t){t.setAttribute('aria-selected',t.getAttribute('data-k')===k?'true':'false')});
      panels.forEach(function(p){p.classList.toggle('is-on',p.getAttribute('data-k')===k)});}
    tabs.forEach(function(t){t.addEventListener('click',function(){go(t.getAttribute('data-k'))})});
    box._go=go;
  });

  // Team directory filter
  var team=$('[data-team]');
  var state={tag:'',loc:''};
  function applyTeam(){
    if(!team) return;
    var cards=$$('.tcard',team), n=0;
    cards.forEach(function(c){
      var tags=' '+c.getAttribute('data-tags')+' ', loc=c.getAttribute('data-loc');
      var ok=(!state.tag||tags.indexOf(' '+state.tag+' ')>-1)&&(!state.loc||loc.indexOf(state.loc)>-1);
      c.classList.toggle('is-hidden',!ok); if(ok) n++;
    });
    $$('[data-f]',team).forEach(function(ch){
      var p=ch.getAttribute('data-f').split(':');
      ch.setAttribute('aria-pressed',state[p[0]]===p[1]?'true':'false');
    });
    var st=$('.filter__status',team);
    if(st){
      var any=state.tag||state.loc;
      st.textContent = !any ? 'Showing everyone who is taking new clients. Pick a filter to narrow it down.'
        : n===0 ? 'No one matches both filters. Clear one, or call and a care coordinator will help.'
        : n===1 ? '1 therapist matches. Your consult call confirms openings.'
        : n+' therapists match. Your consult call confirms who has openings.';
    }
  }
  if(team){
    $$('[data-f]',team).forEach(function(ch){ch.addEventListener('click',function(){
      var p=ch.getAttribute('data-f').split(':');
      state[p[0]] = state[p[0]]===p[1] ? '' : p[1];
      applyTeam();
    })});
    var init=team.getAttribute('data-init'); if(init) state.tag=init;
    applyTeam();
  }

  // Plan checker
  $$('[data-plancheck]').forEach(function(box){
    var sel=$('select',box), out=$('.plancheck__out',box);
    var msg=JSON.parse(box.getAttribute('data-msg'));
    sel.addEventListener('change',function(){
      var m=msg[sel.value]; out.className='plancheck__out'+(m?' is-'+m[0]:''); out.textContent=m?m[1]:'';
    });
  });

  // Reveal on scroll
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('is-in');io.unobserve(e.target)}})},{rootMargin:'0px 0px -8% 0px'});
    $$('.rv').forEach(function(el){io.observe(el)});
  } else { $$('.rv').forEach(function(el){el.classList.add('is-in')}); }

  // Helpers pages can call
  window.Acacia={
    // carry what the visitor picked into every form on the page
    setTopic:function(label){
      $$('select[name=topic]').forEach(function(s){
        var o=[].filter.call(s.options,function(o){return o.text===label})[0];
        if(!o){o=new Option(label,label);s.add(o)} s.value=o.value;
      });
    },
    setNote:function(text){$$('textarea[name=message]').forEach(function(t){t.value=text})},
    setPlace:function(v){$$('select[name=place]').forEach(function(s){s.value=v})},
    filterTeam:function(tag,loc){ if(tag!==undefined&&tag!==null) state.tag=tag; if(loc!==undefined&&loc!==null) state.loc=loc; applyTeam(); },
    office:function(k){var b=$('#offices [data-tabs]'); if(b&&b._go) b._go(k)},
    go:function(id){var el=document.getElementById(id); if(el) el.scrollIntoView({behavior:'smooth',block:'start'})}
  };
})();
