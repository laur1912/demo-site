/* Matrescence LP concepts: small helpers. Nothing on these pages sends data anywhere. */
(function(){
  // Preview forms never submit
  document.querySelectorAll('form[data-preview]').forEach(function(f){
    f.addEventListener('submit',function(e){
      e.preventDefault();
      if(!f.reportValidity()) return;
      f.classList.add('is-sent');
    });
  });

  // Sticky mobile bar once the hero leaves the screen
  var bar=document.querySelector('.mbar'), hero=document.querySelector('[data-hero]');
  if(bar&&hero&&'IntersectionObserver' in window){
    new IntersectionObserver(function(es){bar.classList.toggle('is-on',!es[0].isIntersecting)}).observe(hero);
  }

  // Concern lists per stage (text from the client's own pages)
  var CONCERNS={
    trying:['Waiting and uncertainty','Fertility treatment stress','Infertility grief','Pregnancy loss','Strain with my partner'],
    expecting:['Anxiety during pregnancy','High-risk pregnancy','Fear about birth','Low mood','Preparing for the change'],
    postpartum:['Postpartum depression','Postpartum anxiety','Intrusive thoughts','Rage or irritability','Birth trauma','Feeling disconnected from baby','Sleepless nights'],
    raising:['Burnout and overwhelm','Mom guilt','Losing myself','Loneliness','Partner resentment','Going from 1 to 2 kids','Back to work'],
    midlife:['Perimenopause mood changes','Menopause and relationships','Mid-life transitions','Hormones and emotions'],
    me:['Anxiety, panic or constant worry','Sadness or low motivation','Stress from work or life changes','Trouble setting boundaries','Past experiences or trauma','Low self-esteem','Feeling stuck']
  };
  function esc(s){return s.replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}

  // Multi-step funnel (stage -> concerns -> contact)
  document.querySelectorAll('[data-funnel]').forEach(function(f){
    var steps=f.querySelectorAll('.funnel__step'), bars=f.querySelectorAll('.funnel__bar i'), i=0;
    var box=f.querySelector('[data-concerns]'), sum=f.querySelector('[data-summary]'), hidden=f.querySelector('[name=picks]');
    function show(n){
      i=n; steps.forEach(function(s,k){s.hidden=k!==n});
      bars.forEach(function(b,k){b.classList.toggle('on',k<=n)});
    }
    function stage(){var r=f.querySelector('[name=stage]:checked');return r?r.value:null}
    function fill(){
      var st=stage()||'me', list=CONCERNS[st]||CONCERNS.me;
      box.innerHTML=list.map(function(c){return '<label class="chip"><input type="checkbox" name="c" value="'+esc(c)+'"><span>'+esc(c)+'</span></label>'}).join('');
      // light up the matching stage card further down the page
      document.querySelectorAll('[data-stage-card]').forEach(function(c){
        var on=c.getAttribute('data-stage-card')===st;
        c.classList.toggle('is-on',on); c.classList.toggle('is-dim',!on && st!=='me');
      });
      document.querySelectorAll('[data-stage-label]').forEach(function(el){
        var r=f.querySelector('[name=stage]:checked'); el.textContent=r?r.getAttribute('data-label'):'';
      });
    }
    function summarize(){
      var r=f.querySelector('[name=stage]:checked');
      var cs=[].map.call(f.querySelectorAll('[name=c]:checked'),function(x){return x.value});
      var t=(r?r.getAttribute('data-label'):'')+(cs.length?': '+cs.join(', '):'');
      if(sum) sum.textContent=t||'Nothing picked yet, and that is fine.';
      if(hidden) hidden.value=t;
    }
    f.querySelectorAll('[name=stage]').forEach(function(r){r.addEventListener('change',function(){fill(); setTimeout(function(){show(1)},180)})});
    f.querySelectorAll('[data-next]').forEach(function(b){b.addEventListener('click',function(){
      if(i===0 && !stage()){f.querySelector('[name=stage]').focus();return}
      if(i===0) fill();
      if(i===1) summarize();
      show(Math.min(i+1,steps.length-1));
    })});
    f.querySelectorAll('[data-back]').forEach(function(b){b.addEventListener('click',function(){show(Math.max(i-1,0))})});
    show(0);
  });

  // Coverage check (answers come from the client's published insurance list)
  document.querySelectorAll('[data-cover]').forEach(function(c){
    var st=c.querySelector('[name=state]'), ins=c.querySelector('[name=ins]');
    var form=document.querySelector(c.getAttribute('data-cover'));
    function upd(){
      c.querySelectorAll('.answer').forEach(function(a){a.classList.remove('is-on')});
      if(!st.value) return;
      var key;
      if(st.value==='other') key='away';
      else if(!ins.value) return;
      else {
        var opt=ins.options[ins.selectedIndex];
        var net=(opt.getAttribute('data-net')||'').split(',');
        key = net.indexOf(st.value)>-1 ? 'yes' : (ins.value==='self' ? 'self' : (net.indexOf('confirm-'+st.value)>-1 ? 'check' : 'oon'));
      }
      var a=c.querySelector('[data-ans='+key+']'); if(a) a.classList.add('is-on');
      if(form){
        form.hidden = key==='away';
        var h=form.querySelector('[name=coverage]'); if(h) h.value=st.value+' / '+(ins.value||'-')+' / '+key;
        var s=form.querySelector('[data-cover-sum]'); if(s) s.textContent = key==='away' ? '' : (st.options[st.selectedIndex].text+(ins.value?', '+ins.options[ins.selectedIndex].text:''));
      }
    }
    st.addEventListener('change',upd); ins.addEventListener('change',upd); upd();
  });
})();
