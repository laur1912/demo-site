(function(){
  var root=document.getElementById('yv-ot');
  if(!root)return;
  /* ---------- gallery arrows ---------- */
  var strip=root.querySelector('.yv-strip');
  if(strip)root.querySelectorAll('[data-scroll]').forEach(function(b){
    b.addEventListener('click',function(){strip.scrollBy({left:+b.getAttribute('data-scroll')*Math.min(560,strip.clientWidth*.8),behavior:'smooth'});});
  });
  /* ---------- demo form: sends nothing, stores nothing ---------- */
  var form=root.querySelector('[data-demo-form]');
  if(form){
    form.setAttribute('novalidate','');
    var fields=function(){return [].slice.call(form.querySelectorAll('.hs-form-field'));};
    var check=function(f){
      var els=[].slice.call(f.querySelectorAll('input,select,textarea')),first=els[0];if(!first)return true;
      var bad='';
      if(f.hasAttribute('data-req')){var ok=els.some(function(e){return(e.type==='checkbox'||e.type==='radio')?e.checked:e.value.trim();});if(!ok)bad='Please complete this required field.';}
      if(!bad&&first.type==='email'&&first.value&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(first.value.trim()))bad='Please enter a valid email address.';
      var m=f.querySelector('.hs-error-msgs');m.hidden=!bad;m.querySelector('.hs-error-msg').textContent=bad;
      els.forEach(function(e){if(bad)e.setAttribute('aria-invalid','true');else e.removeAttribute('aria-invalid');if(e.type!=='checkbox'&&e.type!=='radio')e.classList.toggle('error',!!bad),e.classList.toggle('invalid',!!bad);});
      return !bad;
    };
    form.addEventListener('submit',function(e){
      e.preventDefault();
      var bad=fields().filter(function(f){return !check(f);});
      if(bad.length){bad[0].querySelector('input,select,textarea').focus();return;}
      location.href=form.getAttribute('data-thanks');
    });
    form.addEventListener('input',function(e){var f=e.target.closest('.hs-form-field');if(f&&f.querySelector('.hs-error-msgs:not([hidden])'))check(f);});
  }
  /* ---------- availability buttons fill in the matching form answer ---------- */
  root.querySelectorAll('[data-service],[data-time]').forEach(function(b){
    b.addEventListener('click',function(){
      var sv=b.getAttribute('data-service'),t=b.getAttribute('data-time'),said=[];
      if(sv)root.querySelectorAll('input[name="service_interest"]').forEach(function(r){if(r.value===sv){r.checked=true;r.dispatchEvent(new Event('input',{bubbles:true}));said.push(sv);}});
      if(t){var f=root.querySelector('[name="preferred_time"]');if(f){f.value=t;f.dispatchEvent(new Event('input',{bubbles:true}));said.push(t);}}
      var n=root.querySelector('[data-added]');if(n&&said.length){n.querySelector('span').textContent='Added to your form: '+said.join(', ')+'. You can change it below.';n.hidden=false;}
    });
  });
  /* ---------- check-in ---------- */
  var data=document.getElementById('yv-data');if(!data)return;
  var D=JSON.parse(data.textContent),picks=[],mood=null;
  var steps=root.querySelectorAll('[data-step]'),dots=root.querySelectorAll('[data-dot]');
  var next2=root.querySelector('[data-next="2"]'),next3=root.querySelector('[data-next="3"]');
  var smooth=matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth';
  function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
  function go(n){
    steps.forEach(function(s){s.hidden=s.getAttribute('data-step')!==String(n);});
    dots.forEach(function(d){d.classList.toggle('is-on',+d.getAttribute('data-dot')<=n);});
    var t=root.querySelector('[data-step="'+n+'"] .yv-q-title, [data-step="'+n+'"] h3');if(t){t.setAttribute('tabindex','-1');t.focus({preventScroll:true});}
    var card=root.querySelector('.yv-card');if(card.getBoundingClientRect().top<0)card.scrollIntoView({behavior:smooth,block:'start'});
  }
  root.querySelectorAll('[data-key]').forEach(function(b){
    b.addEventListener('click',function(){
      var k=b.getAttribute('data-key'),on=b.getAttribute('aria-pressed')!=='true';
      b.setAttribute('aria-pressed',on);
      picks=picks.filter(function(p){return p!==k;});if(on)picks.push(k);
      next2.disabled=!picks.length;
    });
  });
  root.querySelectorAll('[data-mood]').forEach(function(b){
    b.addEventListener('click',function(){
      root.querySelectorAll('[data-mood]').forEach(function(o){o.setAttribute('aria-pressed','false');o.setAttribute('aria-checked','false');});
      b.setAttribute('aria-pressed','true');b.setAttribute('aria-checked','true');mood=b.getAttribute('data-mood');next3.disabled=false;
    });
  });
  next2.addEventListener('click',function(){go(2);});
  next3.addEventListener('click',function(){render();go(3);});
  root.querySelector('[data-back="1"]').addEventListener('click',function(){go(1);});
  root.querySelector('[data-restart]').addEventListener('click',function(){
    picks=[];mood=null;
    root.querySelectorAll('[data-key],[data-mood]').forEach(function(b){b.setAttribute('aria-pressed','false');if(b.hasAttribute('aria-checked'))b.setAttribute('aria-checked','false');});
    next2.disabled=true;next3.disabled=true;go(1);
  });
  function summary(){
    return ['Hi Your Village team! I took the check-in on your '+D.page+' page.','',
      D.seen+': '+picks.map(function(k){return D.help[k][0];}).join(', ')+'.',
      D.how+': '+D.mood[mood]+'.','',"I'd love to talk about next steps."].join('\n');
  }
  function render(){
    root.querySelector('[data-out="title"]').textContent=(mood==='tired'||mood==='empty')?"Thank you for being honest. You're not alone in this, and you don't have to carry it by yourself.":"Thank you for sharing that. You're not alone in this.";
    var h=picks.slice(0,3).map(function(k){return '<p><strong>'+esc(D.help[k][0])+'.</strong> '+esc(D.help[k][1])+'</p>';}).join('');
    if(picks.length>3)h+="<p>We'll talk through the rest together, too.</p>";
    root.querySelector('[data-out="help"]').innerHTML=h;
    var who=D.people;
    if(who.length>1){
      who=who.map(function(p,i){return{p:p,i:i,s:picks.reduce(function(a,k){return a+(p.match[k]||0);},0)};}).filter(function(o){return o.s>0;}).sort(function(a,b){return b.s-a.s||a.i-b.i;}).slice(0,picks.length>=3?D.max:2).map(function(o){return o.p;});
    }
    root.querySelector('[data-out="match"]').innerHTML=who.map(function(t){
      return '<div class="yv-match"><img src="'+esc(t.img)+'" alt="" width="56" height="56"><div><strong>'+esc(t.name)+'</strong><span>Loves working on '+esc(t.why)+'.</span></div></div>';}).join('');
    root.querySelector('[data-out="you"]').innerHTML=(D.you[mood]||[]).map(function(p){return '<p>'+esc(p)+'</p>';}).join('');
  }
  /* ---------- check-in answers go into the form's message box ---------- */
  var last='';
  root.querySelector('[data-copy]').addEventListener('click',function(){
    var ta=root.querySelector('#yv-hs-form textarea');if(!ta)return;
    var t=summary(),v=ta.value;
    if(last&&v.indexOf(last)>-1)v=v.replace(last,function(){return t;});
    else if(v.indexOf(t)===-1)v=v?v.replace(/\s+$/,'')+'\n\n'+t:t;
    ta.value=v;last=t;
    root.querySelector('[data-added]').hidden=false;
  });
})();
