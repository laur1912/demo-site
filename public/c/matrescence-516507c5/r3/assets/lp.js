/* Matrescence mid-life pages, round 3. Preview build: forms send nothing. */
(function(){
'use strict';
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return [].slice.call((r||document).querySelectorAll(s))};
var esc=function(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})};
var press=function(group,btn){$$('button',group).forEach(function(b){b.setAttribute('aria-pressed',b===btn)})};

/* What she taps travels into every form on the page */
var notes={};
function note(key,text){if(text)notes[key]=text;else delete notes[key];drawNotes()}
function drawNotes(){var ks=Object.keys(notes);$$('.notes').forEach(function(n){n.hidden=!ks.length;$('ul',n).innerHTML=ks.map(function(k){return '<li><span>'+esc(notes[k])+'</span><button type="button" data-k="'+esc(k)+'" aria-label="Remove: '+esc(notes[k])+'">Remove</button></li>'}).join('')})}
document.addEventListener('click',function(e){var b=e.target.closest('.notes button');if(b){var k=b.dataset.k,box=b.closest('.form');note(k);$$('[data-note="'+k+'"]').forEach(function(x){x.setAttribute('aria-pressed','false')});document.dispatchEvent(new CustomEvent('noteoff',{detail:k}));var h=$('h2,h3',box);h.tabIndex=-1;h.focus({preventScroll:true})}});

/* Forms: short steps, a progress bar, then the thank-you page. Nothing is sent. */
$$('form.form').forEach(function(f){
  var st=$$('.step',f),i=0;
  function show(n,focus){i=n;st.forEach(function(s,k){s.classList.toggle('on',k===n)});var p=$('.prog i',f);if(p){p.style.width=(100*(n+1)/st.length)+'%';$('.stepn',f).textContent='Step '+(n+1)+' of '+st.length}if(focus){var el=$('input,select,textarea,button',st[n]);if(el)el.focus()}}
  function ok(s){var bad=null;$$('[data-req]',s).forEach(function(x){var v=x.value.trim(),t=x.dataset.req,g=t==='email'?/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v):t==='phone'?v.replace(/\D/g,'').length>=10:!!v,er=$('#'+x.id+'-e');x.setAttribute('aria-invalid',!g);er.hidden=g;if(!g&&!bad)bad=x});if(bad)bad.focus();return !bad}
  if(st.length)show(0);
  f.addEventListener('click',function(e){if(e.target.closest('[data-next]')){if(ok(st[i]))show(i+1,1)}else if(e.target.closest('[data-back]'))show(i-1,1);var c=e.target.closest('.when .chip');if(c)c.setAttribute('aria-pressed',c.getAttribute('aria-pressed')!=='true')});
  f.addEventListener('submit',function(e){e.preventDefault();if(i<st.length-1){if(ok(st[i]))show(i+1,1);return}if(ok(st[i]||f))location.href=f.getAttribute('action')});
});

/* Chips that add a note */
$$('[data-note]').forEach(function(b){b.addEventListener('click',function(){var on=b.getAttribute('aria-pressed')!=='true';b.setAttribute('aria-pressed',on);note(b.dataset.note,on?b.dataset.say||b.textContent.trim():null);var o=b.closest('[data-chips]');o=o&&$('[aria-live]',o);if(o){var n=$$('[data-note][aria-pressed=true]',b.closest('[data-chips]')).length;o.textContent=n?n+(n===1?' thing':' things')+' added to your request.':''}})});

/* Insurance check */
$$('.plan[data-check]').forEach(function(p){var s=$('select',p),o=$('.planout',p);s.addEventListener('change',function(){var v=s.value,t=s.options[s.selectedIndex].text;
 var m=!v?'':v==='in'?'<p><b>Yes, we are in network with '+esc(t)+' in Illinois.</b></p><p>Your copay depends on your plan. We tell you what your first session will cost before you book.</p>':v==='none'?'<p><b>You can still start.</b></p><p>We have self-pay options and a sliding scale. Ask about both when intake calls.</p>':'<p><b>We may be out of network with that plan.</b></p><p>We can give you a superbill, a detailed receipt you send to your insurer. Call and we will talk it through.</p>';
 o.innerHTML=m;note('plan',v&&v!=='none'?'My plan: '+t:null)});document.addEventListener('noteoff',function(e){if(e.detail==='plan'){s.value='';o.innerHTML=''}})});

/* A. Hero check-in */
var ci=$('#checkin');if(ci)ci.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;press(ci,b);$('#checkout').innerHTML=esc(b.dataset.out)+' <a href="#month">Look at your month</a>';note('checkin','My question: '+b.textContent.trim())});

/* A. A month of moons */
var days=$('#days');if(days){var on={},last='';
 var draw=function(){var n=0,run=0,max=0,i;for(i=0;i<28;i++){if(on[i]){n++;run++;if(run>max)max=run}else run=0}
  var o=$('#dres');last=n?n+' heavy '+(n===1?'day':'days')+' in the last 28'+(max>1?', up to '+max+' in a row':''):'';
  o.innerHTML=!n?'<p><strong>Tap a day to begin.</strong></p><p>A rough guess is fine.</p>':'<p><strong>'+last+'.</strong></p><p>'+(n>13?'That is half the month or more. Please talk with someone soon, and tell your doctor too. If you ever feel unsafe, call or text <a href="tel:988">988</a>, any time of day.':max>2?'Your heavy days come in a run. When they come, and how long they last, is useful for a therapist and for your doctor.':'Your heavy days are spread out. They still count, and you can talk with someone about them.')+'</p>';
  $('#dadd').hidden=!n;$('#dadd').textContent=notes.month?'Update my request':'Add this to my request'};
 days.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;var i=+b.dataset.i;on[i]=!on[i];b.setAttribute('aria-pressed',!!on[i]);draw()});
 $('#dclear').addEventListener('click',function(){on={};$$('button',days).forEach(function(b){b.setAttribute('aria-pressed','false')});note('month');draw()});
 $('#dadd').addEventListener('click',function(){note('month',last);draw();$('#dsaid').textContent='Added. It is in the request form.'});
 document.addEventListener('noteoff',function(e){if(e.detail==='month')draw()});draw()}

/* A. Who helps with what */
var who=$('#who');if(who)who.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;press(who,b);var w=b.dataset.w;$('#w-t').classList.toggle('on',w!=='d');$('#w-d').classList.toggle('on',w!=='t');$('#w-out').textContent=b.dataset.out});

/* B. Both at once */
var pr=$('#pairs');if(pr){var L=null,Rr=null,A={};
 var say=function(){var o=$('#said');if(!L&&!Rr)return;var s='I am dealing with '+(L?'<mark>'+esc(L.dataset.s)+'</mark>':'...')+(Rr?' and <mark>'+esc(Rr.dataset.s)+'</mark>':' and ...');
  if(!(L&&Rr)){o.innerHTML='<p class="big">'+s+'</p><p>Now pick one from the other side.</p>';$('#saidadd').hidden=true;return}
  o.innerHTML='<p class="big">'+s+', both at once.</p><p>'+esc(Rr.dataset.out)+'</p><p><b>'+esc(L.dataset.who)+'</b> '+esc(L.dataset.why)+'</p>';A={s:'I am dealing with '+L.dataset.s+' and '+Rr.dataset.s,w:L.dataset.who};$('#saidadd').hidden=false;$('#saidmsg').textContent=''};
 $('#left').addEventListener('click',function(e){var b=e.target.closest('button');if(b){L=b;press(this,b);say()}});
 $('#right').addEventListener('click',function(e){var b=e.target.closest('button');if(b){Rr=b;press(this,b);say()}});
 $('#saidadd').addEventListener('click',function(){note('both',A.s);ask(A.w);$('#saidmsg').textContent='Added. It is in the request form below.'})}
/* B. Phase path */
var path=$('#path');if(path)path.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;press(path,b);var o=$('#pout');o.style.background=b.style.background;o.style.color=b.style.color;o.innerHTML='<h3>'+esc(b.dataset.h)+'</h3><p>'+esc(b.dataset.p)+'</p>';note('phase','My phase: '+b.dataset.n)});

/* Ask for a therapist by name */
function ask(n){note('ther',n?'Ask for '+n:null);$$('[data-ask]').forEach(function(b){var y=b.dataset.ask===n;b.setAttribute('aria-pressed',y);if(b.classList.contains('face'))$('em',b).textContent=y?'Added to your request':'Ask for '+b.dataset.ask.split(' ')[0]});$$('.askmsg').forEach(function(m){m.textContent=n?n.split(' ')[0]+' is on your request.':''})}
$$('[data-ask]').forEach(function(b){b.addEventListener('click',function(){ask(b.getAttribute('aria-pressed')==='true'?null:b.dataset.ask)})});
document.addEventListener('noteoff',function(e){if(e.detail==='ther')ask(null)});

/* C. Match */
var fl=$('#filt');if(fl){var run=function(){var want=$$('.chip[aria-pressed=true]',fl).map(function(b){return b.dataset.f}),pl=$('#fplan').value,cards=$$('#match .t'),best=0;
 cards.forEach(function(c){var h=0;$$('.tags li',c).forEach(function(l){var y=want.indexOf(l.dataset.f)>-1;l.classList.toggle('hit',y);if(y)h++});c._h=h;c._p=!pl||c.dataset.plans.split(' ').indexOf(pl)>-1;if(c._p&&h>best)best=h});
 var act=want.length||pl,names=[];cards.forEach(function(c){var y=act&&c._p&&(want.length?c._h===best&&best>0:true);c.classList.toggle('best',!!y);c.classList.toggle('dim',!!(act&&!y));if(y)names.push(c.dataset.n)});
 $('#fout').textContent=!act?'All four list perimenopause as a focus. Tap what else matters to you.':names.length?(names.length===1?names[0]+' looks like the closest fit.':names.join(', ').replace(/, ([^,]*)$/,' and $1')+' look like the closest fit.')+' Intake will confirm openings.':'No one here lists all of that with your plan. Intake can look across the whole team for you.';
 note('fit',want.length?'I want help with: '+$$('.chip[aria-pressed=true]',fl).map(function(b){return b.textContent.trim().toLowerCase()}).join(', '):null)};
 fl.addEventListener('click',function(e){var b=e.target.closest('.chip');if(b){b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!=='true');run()}});$('#fplan').addEventListener('change',run);
 document.addEventListener('noteoff',function(e){if(e.detail==='fit'){$$('.chip',fl).forEach(function(b){b.setAttribute('aria-pressed','false')});run()}});run()}
/* C. First call script */
var sc=$('#script');if(sc){var S={};sc.addEventListener('click',function(e){var b=e.target.closest('.chip');if(!b)return;var g=b.closest('.chips');press(g,b);S[g.dataset.g]=b.dataset.s;var n=(notes.ther||'').replace('Ask for ','');$('#line').textContent='Hi. '+(S.a||'I have been feeling low')+(S.b?', '+S.b:'')+'. '+(n?'I would like to ask for '+n+'.':'Could you help me find a therapist?')})}

/* Fade in, and keep the phone bar off the forms */
if('IntersectionObserver'in window){var io=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}})},{rootMargin:'0px 0px -6% 0px'});$$('.rv').forEach(function(x){io.observe(x)});
 var mb=$('.mbar'),seen=new Set();if(mb){var fo=new IntersectionObserver(function(es){es.forEach(function(x){x.isIntersecting?seen.add(x.target):seen.delete(x.target)});mb.classList.toggle('off',seen.size>0)});$$('form.form').forEach(function(f){fo.observe(f)})}}
else $$('.rv').forEach(function(x){x.classList.add('in')});
})();
