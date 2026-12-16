/* Freelife landing pages: shared behavior. Preview build: the form submits nothing. */
(function(){
  var d=document, root=d.documentElement; root.classList.add('js');
  var $=function(s,c){return (c||d).querySelector(s)}, $$=function(s,c){return Array.prototype.slice.call((c||d).querySelectorAll(s))};
  var live=$('#live');
  function say(t){ if(live){ live.textContent=''; setTimeout(function(){live.textContent=t},30);} }

  /* ---- note: everything a visitor taps is carried into the form ---- */
  var note=[];
  function renderNote(){
    $$('[data-note-list]').forEach(function(ul){
      ul.innerHTML='';
      note.forEach(function(t){
        var li=d.createElement('li'); li.appendChild(d.createTextNode(t));
        var b=d.createElement('button'); b.type='button'; b.setAttribute('aria-label','Remove '+t); b.textContent='×';
        b.addEventListener('click',function(){ toggleNote(t,false); });
        li.appendChild(b); ul.appendChild(li);
      });
    });
    $$('[data-note-empty]').forEach(function(e){ e.hidden = note.length>0; });
    $$('[data-note-count]').forEach(function(e){ e.textContent = note.length; });
    $$('[data-note-some]').forEach(function(e){ e.hidden = note.length===0; });
    var ta=$('#f-note'); if(ta && !ta.dataset.touched){ ta.value = note.length ? 'I tapped: '+note.join('; ')+'.' : ''; }
    $$('[data-add]').forEach(function(b){ b.setAttribute('aria-pressed', note.indexOf(b.dataset.add)>-1 ? 'true':'false'); });
  }
  function toggleNote(t,on){
    var i=note.indexOf(t);
    if(on===undefined) on = i<0;
    if(on && i<0){ note.push(t); say('Added to your note: '+t); }
    if(!on && i>-1){ note.splice(i,1); say('Removed from your note: '+t); }
    renderNote();
  }
  d.addEventListener('click',function(e){
    var b=e.target.closest('[data-add]'); if(b){ toggleNote(b.dataset.add); }
    var s=e.target.closest('[data-set]');
    if(s){ var kv=s.dataset.set.split('::'); setField(kv[0],kv[1]); if(s.dataset.go){ var t=$(s.dataset.go); if(t) t.scrollIntoView(); } }
  });
  function setField(k,v){
    var el=d.getElementsByName(k);
    if(el.length){
      if(el[0].type==='radio'){ Array.prototype.forEach.call(el,function(r){ r.checked = (r.value===v); }); }
      else { el[0].value=v; }
    }
    $$('[data-show="'+k+'"]').forEach(function(o){ o.textContent=v; if(o.parentElement && o.parentElement.hasAttribute('data-show-wrap')) o.parentElement.hidden=false; });
    say(v+' carried into the form');
  }
  /* ---- insurance: tap a plan to carry it into the form ---- */
  d.addEventListener('click',function(e){
    var b=e.target.closest('[data-plan]'); if(!b) return;
    var v=b.dataset.plan, on=b.getAttribute('aria-pressed')!=='true';
    $$('[data-plan]').forEach(function(x){ x.setAttribute('aria-pressed', on && x.dataset.plan===v ? 'true':'false'); });
    var f=d.getElementsByName('insurance')[0]; if(f) f.value = on ? v : '';
    var msg = on ? v+' is added to your form. Tap it again to remove it.' : 'Tap your plan and it is added to your form.';
    $$('[data-plan-out]').forEach(function(o){ o.textContent=msg; });
    say(on ? v+' added to your form' : v+' removed from your form');
  });
  var ta0=$('#f-note'); if(ta0){ ta0.addEventListener('input',function(){ ta0.dataset.touched='1'; }); }

  /* ---- check-in and chat: short question flows in the hero ---- */
  $$('[data-checkin]').forEach(function(box){
    var qs=$$('fieldset',box), res=$('.result',box), dots=$$('.steps-dots i',box), picked=[];
    if(qs[0]) qs[0].classList.add('on');
    if(res) res.hidden=true;
    qs.forEach(function(fs,i){
      $$('button[data-a]',fs).forEach(function(btn){
        btn.addEventListener('click',function(){
          $$('button[data-a]',fs).forEach(function(x){x.setAttribute('aria-pressed','false')});
          btn.setAttribute('aria-pressed','true');
          picked[i]=btn.dataset.a;
          if(btn.dataset.note!=='0') toggleNote(btn.dataset.a,true);
          if(btn.dataset.setk) setField(btn.dataset.setk,btn.dataset.setv||btn.dataset.a);
          if(dots[i]) dots[i].classList.add('on');
          if(box.dataset.checkin==='chat'){
            var me=d.createElement('p'); me.className='bubble me'; me.textContent=btn.textContent; fs.appendChild(me);
            $$('.chips',fs).forEach(function(c){c.hidden=true});
          } else { fs.classList.remove('on'); }
          if(qs[i+1]){ qs[i+1].classList.add('on'); var f=$('button',qs[i+1]); if(f) f.focus({preventScroll:true}); }
          else if(res){
            res.hidden=false;
            var out=$('[data-picked]',res); if(out) out.textContent=picked.filter(Boolean).join(' and ').toLowerCase();
            var extra=$('[data-reply-'+(btn.dataset.r||'x')+']',res); $$('[data-reply]',res).forEach(function(x){x.hidden=true}); if(extra) extra.hidden=false;
            res.setAttribute('tabindex','-1'); res.focus({preventScroll:true});
          }
        });
      });
    });
    var again=$('[data-again]',box);
    if(again) again.addEventListener('click',function(){
      picked=[]; qs.forEach(function(fs,i){ fs.classList.toggle('on',i===0); $$('.me',fs).forEach(function(m){m.remove()}); $$('.chips',fs).forEach(function(c){c.hidden=false}); $$('button[data-a]',fs).forEach(function(x){x.setAttribute('aria-pressed','false')}); });
      dots.forEach(function(x){x.classList.remove('on')}); res.hidden=true;
    });
  });

  /* ---- tabs (also used for path pickers and format toggles) ---- */
  $$('[data-tabs]').forEach(function(box){
    var tabs=$$('[role=tab]',box), panels=$$('[role=tabpanel]',box);
    function show(i,focus){
      tabs.forEach(function(t,j){ t.setAttribute('aria-selected', j===i?'true':'false'); t.tabIndex = j===i?0:-1; });
      panels.forEach(function(p,j){ p.hidden = j!==i; });
      if(focus) tabs[i].focus();
      if(box._onshow) box._onshow(i);
    }
    tabs.forEach(function(t,i){
      t.addEventListener('click',function(){ show(i); });
      t.addEventListener('keydown',function(e){
        if(e.key==='ArrowRight'||e.key==='ArrowDown'){ e.preventDefault(); show((i+1)%tabs.length,true); }
        if(e.key==='ArrowLeft'||e.key==='ArrowUp'){ e.preventDefault(); show((i-1+tabs.length)%tabs.length,true); }
      });
    });
    box._show=show; show(0);
  });

  /* ---- therapist matcher ---- */
  $$('[data-matcher]').forEach(function(box){
    var chips=$$('[data-f]',box), cards=$$('[data-tags]',box), out=$('[data-match-out]',box);
    chips.forEach(function(c){
      c.addEventListener('click',function(){
        var on=c.getAttribute('aria-pressed')!=='true';
        chips.forEach(function(x){x.setAttribute('aria-pressed','false')});
        c.setAttribute('aria-pressed',on?'true':'false');
        var n=0;
        cards.forEach(function(k){
          var hit = on && (' '+k.dataset.tags+' ').indexOf(' '+c.dataset.f+' ')>-1;
          k.classList.toggle('hit',hit); k.classList.toggle('dim',on&&!hit); if(hit) n++;
        });
        var msg = on ? (n+(n===1?' therapist lists':' therapists list')+' this in their bio: '+c.textContent.trim()+'.') : 'Showing the whole team.';
        if(out) out.textContent=msg; say(msg);
        if(on && c.dataset.note!=='0') toggleNote('Looking for: '+c.textContent.trim(),true);
      });
    });
  });

  /* ---- constellation map ---- */
  var L={
    solo:{n:[[150,100,'You',1]],l:[]},
    two:{n:[[105,100,'You',1],[195,100,'Partner']],l:[[0,1]]},
    open:{n:[[105,100,'You',1],[195,100,'Partner'],[60,40,''],[240,160,'']],l:[[0,1],[0,2,1],[1,3,1]]},
    vee:{n:[[150,60,'You',1],[80,150,'Partner'],[220,150,'Partner']],l:[[0,1],[0,2]]},
    triad:{n:[[150,50,'You',1],[80,150,'Partner'],[220,150,'Partner']],l:[[0,1],[0,2],[1,2]]},
    poly:{n:[[110,70,'You',1],[190,60,''],[240,130,''],[150,160,''],[60,140,'']],l:[[0,1],[1,2],[0,3],[0,4],[2,3,1]]},
    ds:{n:[[105,100,'You',1],[195,100,'Partner']],l:[[0,1],[0,1,1]]},
    new:{n:[[150,100,'You',1],[70,55,''],[235,60,''],[225,155,'']],l:[[0,1,1],[0,2,1],[0,3,1]]}
  };
  $$('[data-map]').forEach(function(svg){
    function draw(k){
      var m=L[k]||L.solo, ns='http://www.w3.org/2000/svg'; svg.innerHTML='';
      m.l.forEach(function(e){ var a=m.n[e[0]],b=m.n[e[1]],ln=d.createElementNS(ns,'line'); ln.setAttribute('x1',a[0]);ln.setAttribute('y1',a[1]+(e[2]&&k==='ds'?10:0));ln.setAttribute('x2',b[0]);ln.setAttribute('y2',b[1]+(e[2]&&k==='ds'?10:0)); if(e[2]) ln.setAttribute('class','dash'); svg.appendChild(ln); });
      m.n.forEach(function(p){ var c=d.createElementNS(ns,'circle'); c.setAttribute('cx',p[0]);c.setAttribute('cy',p[1]);c.setAttribute('r',p[3]?17:13); if(p[3]) c.setAttribute('class','you'); svg.appendChild(c);
        if(p[2]){ var t=d.createElementNS(ns,'text'); t.setAttribute('x',p[0]);t.setAttribute('y',p[1]+32);t.setAttribute('text-anchor','middle'); t.textContent=p[2]; svg.appendChild(t);} });
    }
    var box=svg.closest('[data-tabs]'), keys=(svg.dataset.map||'').split(',');
    if(box){ box._onshow=function(i){ draw(keys[i]); }; }
    draw(keys[0]);
  });

  /* ---- two-step form with progress bar; preview only ---- */
  $$('form[data-lead]').forEach(function(form){
    var steps=$$('.fstep',form), bar=$('.progress i',form), lab=$('[data-step-label]',form), cur=0;
    function go(i){ cur=i; steps.forEach(function(s,j){ s.classList.toggle('on',j===i); }); if(bar) bar.style.width=((i+1)/steps.length*100)+'%'; if(lab) lab.textContent='Step '+(i+1)+' of '+steps.length; var f=$('input,textarea,select',steps[i]); if(f) f.focus({preventScroll:true}); }
    function valid(s){
      var ok=true; $$('.err',s).forEach(function(e){e.remove()});
      $$('[required]',s).forEach(function(f){
        var bad=!f.value.trim() || (f.type==='email' && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(f.value));
        f.setAttribute('aria-invalid',bad?'true':'false');
        if(bad){ ok=false; var e=d.createElement('p'); e.className='err'; e.id=f.id+'-err'; e.textContent = f.type==='email' ? 'Please enter an email address we can reply to.' : 'Please fill this in so we can reach you.'; f.setAttribute('aria-describedby',e.id); f.parentNode.appendChild(e); }
      });
      if(!ok){ var b=$('[aria-invalid=true]',s); if(b) b.focus(); }
      return ok;
    }
    $$('[data-next]',form).forEach(function(b){ b.addEventListener('click',function(){ if(valid(steps[cur])) go(cur+1); }); });
    $$('[data-back]',form).forEach(function(b){ b.addEventListener('click',function(){ go(cur-1); }); });
    form.addEventListener('submit',function(e){
      e.preventDefault();
      if(!valid(steps[cur])) return;
      var name=(form.elements['goby']||{}).value||'';
      var done=$('[data-sent]',form.parentNode); form.hidden=true;
      if(done){ done.hidden=false; var n=$('[data-sent-name]',done); if(n) n.textContent = name ? ', '+name : ''; done.setAttribute('tabindex','-1'); done.focus(); }
      say('Preview only. Nothing was sent.');
    });
    go(0); var f0=d.activeElement; if(f0 && form.contains(f0)) f0.blur();
  });

  /* one open item per accordion group */
  $$('[data-accgroup]').forEach(function(g){
    var items=$$('details',g);
    items.forEach(function(it){ it.addEventListener('toggle',function(){ if(it.open) items.forEach(function(o){ if(o!==it) o.open=false; }); }); });
  });

  /* fade sections in as they arrive */
  var rv=$$('.rv');
  if('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches){
    var io=new IntersectionObserver(function(es){ es.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target);} }); },{rootMargin:'0px 0px -8% 0px'});
    rv.forEach(function(el){ io.observe(el); });
  } else { rv.forEach(function(el){ el.classList.add('in'); }); }
  renderNote();
})();
