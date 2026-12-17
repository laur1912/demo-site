/* Freelife landing pages on start.freelifebh.com: page behavior + HubSpot form hand-off.
   The form ids and the thank-you address come from window.FL_FORM, set in each page. */
(function(){
  var HS=window.FL_FORM||{}; var IS_LIVE=location.hostname===HS.liveHost;
  var d=document, root=d.getElementById('fl-lp'); if(!root||root.getAttribute('data-fl-ready')) return;
  root.setAttribute('data-fl-ready','1'); root.classList.add('fl-js');
  var $=function(s,c){return (c||root).querySelector(s)}, $$=function(s,c){return Array.prototype.slice.call((c||root).querySelectorAll(s))};
  var live=$('#fl-live');
  function say(t){ if(live){ live.textContent=''; setTimeout(function(){live.textContent=t},30);} }

  /* ---- what the visitor taps is carried into the HubSpot form ---- */
  var note=[], S={therapist:'',format:'',insurance:''};
  function renderNote(){
    $$('[data-note-list]').forEach(function(ul){
      ul.innerHTML='';
      note.forEach(function(t){
        var li=d.createElement('li'); li.appendChild(d.createTextNode(t));
        var b=d.createElement('button'); b.type='button'; b.setAttribute('aria-label','Remove '+t); b.textContent='\u00d7';
        b.addEventListener('click',function(){ toggleNote(t,false); });
        li.appendChild(b); ul.appendChild(li);
      });
    });
    $$('[data-note-empty]').forEach(function(e){ e.hidden = note.length>0; });
    $$('[data-note-count]').forEach(function(e){ e.textContent = note.length; });
    $$('[data-note-some]').forEach(function(e){ e.hidden = note.length===0; });
    $$('[data-add]').forEach(function(b){ b.setAttribute('aria-pressed', note.indexOf(b.dataset.add)>-1 ? 'true':'false'); });
    sync();
  }
  function toggleNote(t,on){
    var i=note.indexOf(t);
    if(on===undefined) on = i<0;
    if(on && i<0){ note.push(t); say('Added to your note: '+t); }
    if(!on && i>-1){ note.splice(i,1); say('Removed from your note: '+t); }
    renderNote();
  }
  function setField(k,v){
    if(k in S){ S[k]=v; }
    else { var el=$('[name="'+k+'"]'); if(el) el.value=v; }
    $$('[data-show="'+k+'"]').forEach(function(o){ o.textContent=v; if(o.parentElement && o.parentElement.hasAttribute('data-show-wrap')) o.parentElement.hidden=false; });
    say(v+' carried into the form'); sync();
  }
  root.addEventListener('click',function(e){
    var b=e.target.closest('[data-add]'); if(b){ toggleNote(b.dataset.add); }
    var s=e.target.closest('[data-set]');
    if(s){ var kv=s.dataset.set.split('::'); setField(kv[0],kv[1]); if(s.dataset.go){ var t=$(s.dataset.go); if(t) t.scrollIntoView(); } }
    var p=e.target.closest('[data-plan]');
    if(p){
      var v=p.dataset.plan, on=p.getAttribute('aria-pressed')!=='true';
      $$('[data-plan]').forEach(function(x){ x.setAttribute('aria-pressed', on && x.dataset.plan===v ? 'true':'false'); });
      S.insurance = on ? v : '';
      var msg = on ? v+' is added to your form. Tap it again to remove it.' : 'Tap your plan and it is added to your form.';
      $$('[data-plan-out]').forEach(function(o){ o.textContent=msg; });
      say(on ? v+' added to your form' : v+' removed from your form'); sync();
    }
  });

  /* ---- HubSpot form: find it, then keep it filled from the taps ---- */
  var touched={}, applied={}, hooked=null;
  function hsRoot(){
    var box=d.getElementById('fl-hsform'); if(!box) return null;
    var f=box.querySelector('iframe');
    if(f){ try{ var doc=f.contentDocument; if(doc && doc.querySelector('form')) return doc; }catch(e){} return null; }
    return box.querySelector('form') ? box : null;
  }
  function setVal(el,v){
    var w=el.ownerDocument.defaultView||window;
    var proto=el.tagName==='TEXTAREA' ? w.HTMLTextAreaElement.prototype : w.HTMLInputElement.prototype;
    var desc=Object.getOwnPropertyDescriptor(proto,'value');
    if(desc && desc.set) desc.set.call(el,v); else el.value=v;
    el.dispatchEvent(new w.Event('input',{bubbles:true}));
    el.dispatchEvent(new w.Event('change',{bubbles:true}));
  }
  function val(id){ var e=d.getElementById(id); return e ? e.value.trim() : ''; }
  var FORMAT={'Online':'Telehealth','In person':'In Person','Either':'both'};
  function sync(){
    var r=hsRoot(); if(!r) return;
    if(hooked!==r){
      hooked=r; touched={}; applied={};
      var mark=function(e){ if(e.isTrusted && e.target && e.target.name) touched[e.target.name]=1; };
      r.addEventListener('input',mark,true); r.addEventListener('click',mark,true);
      if(!IS_LIVE){
        r.addEventListener('submit',function(e){ e.preventDefault(); e.stopImmediatePropagation(); },true);
        Array.prototype.forEach.call(r.querySelectorAll('input[type=submit],button[type=submit]'),function(b){ b.disabled=true; b.value='Preview: sending is switched off'; });
        var pn=d.getElementById('fl-preview-note'); if(pn) pn.hidden=false;
      }
    }
    var lines=[], goby=val('fl-goby'), pro=val('fl-pro');
    if(goby) lines.push('Name I go by: '+goby+'.');
    if(pro) lines.push('Pronouns: '+pro+'.');
    if(S.therapist) lines.push('Therapist I would like: '+S.therapist+'.');
    if(note.length) lines.push('I tapped: '+note.join('; ')+'.');
    var want={message:lines.join('\n'), insurance:S.insurance};
    Object.keys(want).forEach(function(k){
      var el=r.querySelector('[name="'+k+'"]'); if(!el || touched[k]) return;
      if(want[k]===(applied[k]||'')) return;
      setVal(el,want[k]); applied[k]=want[k];
    });
    var fmt=FORMAT[S.format]||'';
    if(fmt!==(applied.format||'') && !touched.telehealth_or_in_person){
      Array.prototype.forEach.call(r.querySelectorAll('[name="telehealth_or_in_person"]'),function(c){
        if(c.checked!==(c.value===fmt)) c.click();
      });
      applied.format=fmt;
    }
  }
  function startForm(){
    var box=d.getElementById('fl-hsform'); if(!box) return;
    var tries=0;
    (function make(){
      if(window.hbspt && hbspt.forms && hbspt.forms.create){
        hbspt.forms.create({portalId:HS.portalId, formId:HS.formId, region:HS.region, target:'#fl-hsform', redirectUrl:HS.redirectUrl});
      } else if(tries++<100){ setTimeout(make,150); }
    })();
    setInterval(sync,500);
  }
  root.addEventListener('input',function(e){ if(e.target && (e.target.id==='fl-goby'||e.target.id==='fl-pro'||e.target.id==='h-goby')) sync(); });

  /* ---- check-in and chat: short question flows in the hero ---- */
  $$('[data-checkin]').forEach(function(box){
    var qs=$$('fieldset',box), res=$('.fl-result',box), dots=$$('.fl-steps-dots i',box), picked=[];
    if(qs[0]) qs[0].classList.add('fl-on');
    if(res) res.hidden=true;
    qs.forEach(function(fs,i){
      $$('button[data-a]',fs).forEach(function(btn){
        btn.addEventListener('click',function(){
          $$('button[data-a]',fs).forEach(function(x){x.setAttribute('aria-pressed','false')});
          btn.setAttribute('aria-pressed','true');
          picked[i]=btn.dataset.a;
          if(btn.dataset.note!=='0') toggleNote(btn.dataset.a,true);
          if(btn.dataset.setk) setField(btn.dataset.setk,btn.dataset.setv||btn.dataset.a);
          if(dots[i]) dots[i].classList.add('fl-on');
          if(box.dataset.checkin==='chat'){
            var me=d.createElement('p'); me.className='fl-bubble fl-me'; me.textContent=btn.textContent; fs.appendChild(me);
            $$('.fl-chips',fs).forEach(function(c){c.hidden=true});
          } else { fs.classList.remove('fl-on'); }
          if(qs[i+1]){ qs[i+1].classList.add('fl-on'); var f=$('button',qs[i+1]); if(f) f.focus({preventScroll:true}); }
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
      picked=[]; qs.forEach(function(fs,i){ fs.classList.toggle('fl-on',i===0); $$('.fl-me',fs).forEach(function(m){m.remove()}); $$('.fl-chips',fs).forEach(function(c){c.hidden=false}); $$('button[data-a]',fs).forEach(function(x){x.setAttribute('aria-pressed','false')}); });
      dots.forEach(function(x){x.classList.remove('fl-on')}); res.hidden=true;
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
          k.classList.toggle('fl-hit',hit); k.classList.toggle('fl-dim',on&&!hit); if(hit) n++;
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
    'new':{n:[[150,100,'You',1],[70,55,''],[235,60,''],[225,155,'']],l:[[0,1,1],[0,2,1],[0,3,1]]}
  };
  $$('[data-map]').forEach(function(svg){
    function draw(k){
      var m=L[k]||L.solo, ns='http://www.w3.org/2000/svg'; svg.innerHTML='';
      m.l.forEach(function(e){ var a=m.n[e[0]],b=m.n[e[1]],ln=d.createElementNS(ns,'line'); ln.setAttribute('x1',a[0]);ln.setAttribute('y1',a[1]+(e[2]&&k==='ds'?10:0));ln.setAttribute('x2',b[0]);ln.setAttribute('y2',b[1]+(e[2]&&k==='ds'?10:0)); if(e[2]) ln.setAttribute('class','fl-dash'); svg.appendChild(ln); });
      m.n.forEach(function(p){ var c=d.createElementNS(ns,'circle'); c.setAttribute('cx',p[0]);c.setAttribute('cy',p[1]);c.setAttribute('r',p[3]?17:13); if(p[3]) c.setAttribute('class','fl-you'); svg.appendChild(c);
        if(p[2]){ var t=d.createElementNS(ns,'text'); t.setAttribute('x',p[0]);t.setAttribute('y',p[1]+32);t.setAttribute('text-anchor','middle'); t.textContent=p[2]; svg.appendChild(t);} });
    }
    var box=svg.closest('[data-tabs]'), keys=(svg.dataset.map||'').split(',');
    if(box){ box._onshow=function(i){ draw(keys[i]); }; }
    draw(keys[0]);
  });

  /* one open item per accordion group */
  $$('[data-accgroup]').forEach(function(g){
    var items=$$('details',g);
    items.forEach(function(it){ it.addEventListener('toggle',function(){ if(it.open) items.forEach(function(o){ if(o!==it) o.open=false; }); }); });
  });

  /* fade sections in as they arrive */
  var rv=$$('.fl-rv');
  if('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches){
    var io=new IntersectionObserver(function(es){ es.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add('fl-in'); io.unobserve(e.target);} }); },{rootMargin:'0px 0px -8% 0px'});
    rv.forEach(function(el){ io.observe(el); });
  } else { rv.forEach(function(el){ el.classList.add('fl-in'); }); }
  renderNote();
  startForm();
})();
