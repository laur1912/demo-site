/* Tro Counseling ad landing pages. Demo build: bookings go through Google Calendar appointment scheduling; nothing else is sent or tracked. */
(function(){
  var d=document; d.documentElement.classList.add('js');
  function $all(s,r){return Array.prototype.slice.call((r||d).querySelectorAll(s));}
  var picks={focus:'',sounds:[],thought:'',state:'',start:''};

  /* ---------- prefill: what the visitor tapped carries into every form ---------- */
  function summary(){
    var parts=[];
    if(picks.focus)parts.push('Looking for help with: '+picks.focus+'.');
    if(picks.sounds.length)parts.push('What I tapped: '+picks.sounds.join('; ')+'.');
    if(picks.thought)parts.push('A thought I would like to change: "'+picks.thought+'"');
    if(picks.start)parts.push('How I would like to start: '+picks.start+'.');
    return parts.join('\n');
  }
  function refresh(){
    var s=summary();
    $all('form.lp-form').forEach(function(f){
      var ta=f.querySelector('textarea[name="message"]');
      if(ta&&!ta.dataset.touched){ta.value=s;}
      var box=f.querySelector('.lp-picked');
      if(box){box.textContent=s?'We added what you tapped to your note. You can change it.':'';box.classList.toggle('is-on',!!s);}
      if(picks.state){var sel=f.querySelector('select[name="state"]');if(sel&&!sel.dataset.touched){sel.value=picks.state;}}
    });
  }
  $all('form.lp-form textarea[name="message"]').forEach(function(t){t.addEventListener('input',function(){t.dataset.touched='1';});});
  $all('form.lp-form select[name="state"]').forEach(function(t){t.addEventListener('change',function(){t.dataset.touched='1';});});

  /* ---------- hero chips (one choice) ---------- */
  $all('[data-chips]').forEach(function(group){
    var note=group.parentNode.querySelector('.lp-chip-note');
    $all('.troc-hero__chip',group).forEach(function(c){
      c.addEventListener('click',function(){
        var on=c.getAttribute('aria-pressed')!=='true';
        $all('.troc-hero__chip',group).forEach(function(x){x.setAttribute('aria-pressed','false');});
        c.setAttribute('aria-pressed',on?'true':'false');
        picks.focus=on?c.dataset.value:'';
        if(note)note.textContent=on?c.dataset.reply:'';
        refresh();
      });
    });
  });

  /* ---------- "Does this sound familiar?" check-in (design module 03) ---------- */
  var card=d.querySelector('.troc-check__card');
  $all('.troc-check__item').forEach(function(b){
    b.addEventListener('click',function(){
      b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')==='true'?'false':'true');
      picks.sounds=$all('.troc-check__item[aria-pressed="true"]').map(function(x){return x.querySelector('.troc-check__text').textContent.trim();});
      if(card){card.classList.toggle('is-active',picks.sounds.length>0);
        var n=card.querySelector('.troc-check__count');
        if(n)n.textContent=picks.sounds.length?('You tapped '+picks.sounds.length+'. We will add '+(picks.sounds.length>1?'them':'it')+' to your note so you do not have to explain twice.'):'';}
      refresh();
    });
  });

  /* ---------- reframe cards (design module 06) + "this one's mine" ---------- */
  $all('.troc-flip').forEach(function(b){
    b.addEventListener('click',function(){
      var on=b.classList.toggle('is-flipped');
      b.setAttribute('aria-pressed',on?'true':'false');
      b.querySelector('.troc-flip__front').setAttribute('aria-hidden',on?'true':'false');
      b.querySelector('.troc-flip__back').setAttribute('aria-hidden',on?'false':'true');
    });
  });
  $all('.lp-mine').forEach(function(m){
    m.addEventListener('click',function(){
      var on=m.getAttribute('aria-pressed')!=='true';
      $all('.lp-mine').forEach(function(x){x.setAttribute('aria-pressed','false');x.textContent='This one sounds like me';});
      m.setAttribute('aria-pressed',on?'true':'false');
      if(on)m.textContent='Added to your note';
      picks.thought=on?m.dataset.thought:'';
      refresh();
    });
  });

  /* ---------- tabs (design module 05) ---------- */
  $all('.troc-spec').forEach(function(root){
    var tabs=$all('.troc-spec__tab',root),holder=root.querySelector('.troc-spec__panels');if(!tabs.length||!holder)return;
    var mq=window.matchMedia('(max-width:980px)');
    function panelOf(t){return d.getElementById(t.getAttribute('aria-controls'));}
    function place(){tabs.forEach(function(t){var p=panelOf(t);if(!p)return;if(mq.matches){t.insertAdjacentElement('afterend',p);}else{holder.appendChild(p);}});}
    function select(t){tabs.forEach(function(x){x.setAttribute('aria-selected','false');var p=panelOf(x);if(p)p.classList.remove('is-open');});t.setAttribute('aria-selected','true');var p=panelOf(t);if(p)p.classList.add('is-open');}
    tabs.forEach(function(t){t.addEventListener('click',function(){select(t);});});
    place();if(mq.addEventListener)mq.addEventListener('change',place);
  });

  /* ---------- FAQ (design module 09) ---------- */
  $all('.troc-faq__item').forEach(function(it){
    var b=it.querySelector('.troc-faq__q button'),a=it.querySelector('.troc-faq__a');if(!b||!a)return;
    b.addEventListener('click',function(){var open=!it.classList.contains('is-open');it.classList.toggle('is-open',open);b.setAttribute('aria-expanded',open?'true':'false');if(open)a.removeAttribute('hidden');else a.setAttribute('hidden','');});
  });

  /* ---------- timeline steps ---------- */
  $all('.lp-tl__step').forEach(function(s){
    s.addEventListener('click',function(){var on=s.getAttribute('aria-expanded')!=='true';$all('.lp-tl__step',s.parentNode).forEach(function(x){x.setAttribute('aria-expanded','false');});s.setAttribute('aria-expanded',on?'true':'false');});
  });

  /* ---------- session rhythm / fee tool ---------- */
  $all('.lp-fee').forEach(function(box){
    var out=box.querySelector('.lp-fee__out');
    $all('button',box).forEach(function(b){b.addEventListener('click',function(){
      $all('button',box).forEach(function(x){x.setAttribute('aria-pressed','false');});b.setAttribute('aria-pressed','true');out.textContent=b.dataset.out;});});
  });

  /* ---------- state check (PSYPACT list from the design) ---------- */
  function stateAnswer(sel){
    var wrap=sel.closest('.lp-step')||sel.parentNode.parentNode,ans=wrap.querySelector('.lp-answer');if(!ans)return;
    var v=sel.value;picks.state=v;
    ans.className='lp-answer';
    if(!v){ans.textContent='';return;}
    if(v==='other'){ans.classList.add('is-no');ans.textContent='PSYPACT keeps growing. Reach out anyway, and Dr. Johanna will help you find the right next step.';}
    else{ans.classList.add('is-yes');ans.textContent='Yes. You can meet with Dr. Johanna online while you are located in '+v+'.';}
  }
  $all('select[data-state-check]').forEach(function(sel){sel.addEventListener('change',function(){stateAnswer(sel);refresh();});});

  /* ---------- stepped form (idea C) ---------- */
  $all('.lp-steps').forEach(function(f){
    var steps=$all('.lp-step',f),bar=f.querySelector('.lp-steps__bar i'),count=f.querySelector('.lp-steps__count'),i=0;
    function show(n){i=n;steps.forEach(function(s,k){s.classList.toggle('is-on',k===n);});bar.style.width=((n+1)/steps.length*100)+'%';count.textContent='Step '+(n+1)+' of '+steps.length;}
    $all('.lp-next',f).forEach(function(b){b.addEventListener('click',function(){if(i<steps.length-1)show(i+1);var q=steps[i].querySelector('button,select,input');if(q)q.focus();});});
    $all('.lp-back',f).forEach(function(b){b.addEventListener('click',function(){if(i>0)show(i-1);});});
    $all('.lp-opt',f).forEach(function(o){o.addEventListener('click',function(){
      var grp=o.parentNode;$all('.lp-opt',grp).forEach(function(x){x.setAttribute('aria-pressed','false');});o.setAttribute('aria-pressed','true');
      if(grp.dataset.key==='focus')picks.focus=o.dataset.value;if(grp.dataset.key==='start')picks.start=o.dataset.value;
      refresh();setTimeout(function(){if(i<steps.length-1)show(i+1);},220);});});
    show(0);
  });

  /* ---------- submit: demo only, nothing is sent ---------- */
  $all('form.lp-form').forEach(function(f){
    f.addEventListener('submit',function(e){
      e.preventDefault();var ok=true;
      $all('[data-req]',f).forEach(function(inp){var fld=inp.closest('.lp-field');var bad=!inp.value.trim()||(inp.type==='email'&&!/^\S+@\S+\.\S+$/.test(inp.value));if(fld)fld.classList.toggle('is-bad',bad);if(bad&&ok){ok=false;inp.focus();}});
      if(!ok){var st=f.closest('.lp-steps');return;}
      window.location.href=f.getAttribute('data-thanks');
    });
  });

  /* ---------- gentle fade-in for sections below the hero ---------- */
  var rs=$all('.lp-reveal');
  if('IntersectionObserver' in window&&!window.matchMedia('(prefers-reduced-motion:reduce)').matches){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('is-in');io.unobserve(e.target);}});},{rootMargin:'0px 0px -8% 0px'});
    rs.forEach(function(r){io.observe(r);});
  }else{rs.forEach(function(r){r.classList.add('is-in');});}
  /* hide the pinned phone bar while a form is on screen, so nothing floats over it */
  var pin=d.querySelector('.lp-pin');
  if(pin&&'IntersectionObserver' in window){
    var seen=new Set();
    var po=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting)seen.add(e.target);else seen.delete(e.target);});pin.classList.toggle('is-hidden',seen.size>0);});
    $all('.lp-form').forEach(function(f){po.observe(f);});
  }
  refresh();
})();
