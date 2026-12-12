/* Preview behavior only. Forms send nothing. */
(function(){
  document.querySelectorAll('form.form').forEach(function(f){
    f.addEventListener('submit',function(e){e.preventDefault();f.classList.add('sent');var ok=f.querySelector('.form__ok');if(ok)ok.scrollIntoView({block:'nearest',behavior:'smooth'});});
  });
  // insurance select notes
  document.querySelectorAll('select[data-plan]').forEach(function(s){
    var note=document.getElementById(s.getAttribute('data-plan'));
    s.addEventListener('change',function(){var o=s.options[s.selectedIndex];var t=o.getAttribute('data-note');if(note){note.textContent=t||'';note.classList.toggle('on',!!t);}});
  });
  // self check: count ticks, show result, carry picks into the form
  var chk=document.querySelector('[data-check]');
  if(chk){
    var res=document.getElementById('check-result'),cnt=document.getElementById('check-count'),msg=document.querySelector('[data-carry]');
    chk.addEventListener('change',function(){
      var picked=[].slice.call(chk.querySelectorAll('input:checked')).map(function(i){return i.value;});
      if(cnt)cnt.textContent=picked.length;
      if(res)res.classList.toggle('on',picked.length>0);
      if(msg)msg.value=picked.length?('From the self-check: '+picked.join('; ')):'';
    });
  }
  // therapist matcher
  var chips=document.querySelectorAll('[data-filter]');
  if(chips.length){
    var cards=document.querySelectorAll('.tcard[data-tags]'),count=document.getElementById('match-count');
    chips.forEach(function(c){c.addEventListener('click',function(){
      c.setAttribute('aria-pressed',c.getAttribute('aria-pressed')==='true'?'false':'true');
      var on=[].slice.call(chips).filter(function(x){return x.getAttribute('aria-pressed')==='true';}).map(function(x){return x.getAttribute('data-filter');});
      var n=0;cards.forEach(function(card){var tags=card.getAttribute('data-tags').split(' ');var show=!on.length||on.some(function(t){return tags.indexOf(t)>-1;});card.classList.toggle('hide',!show);if(show)n++;});
      if(count)count.textContent=on.length?(n+' therapist'+(n===1?'':'s')+' match what you picked'):'Showing everyone';
      var cf=document.getElementById('concerns');if(cf)cf.value=[].slice.call(chips).filter(function(x){return x.getAttribute('aria-pressed')==='true';}).map(function(x){return x.textContent.trim();}).join(', ');
    });});
  }
  document.querySelectorAll('[data-pick]').forEach(function(b){b.addEventListener('click',function(){var w=document.getElementById('who');if(w)w.value=b.getAttribute('data-pick');});});
})();
