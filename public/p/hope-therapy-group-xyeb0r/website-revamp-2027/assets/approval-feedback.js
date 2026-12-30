/* Client approval page: shared answers.
   Every radio, checkbox and text box with a name inside .ap-card or [data-ap-shared] is saved to
   LMR's shared Supabase store, so everyone who opens this page sees the same answers on any device.
   Config lives on the element with [data-ap-page]:
     data-ap-page  "<client folder>/<project slug>"
     data-ap-api   Supabase project URL
     data-ap-key   Supabase publishable key (public by design; table access goes through two functions only)
     data-ap-title Heading used when feedback is copied
   If the store cannot be reached, answers are kept in this browser and sent when it is back. */
(function(){
  var cfg=document.querySelector('[data-ap-page]');if(!cfg)return;
  var PAGE=cfg.getAttribute('data-ap-page'),API=cfg.getAttribute('data-ap-api'),KEY=cfg.getAttribute('data-ap-key'),TITLE=cfg.getAttribute('data-ap-title')||document.title;
  var LS='lmr-ap:'+PAGE,NAME='lmr-ap-name';
  var cards=[].slice.call(document.querySelectorAll('.ap-card'));
  var fields=[].slice.call(document.querySelectorAll('.ap-card [name],[data-ap-shared] [name]')).filter(function(el){return /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName)&&el.name!=='ap-name';});
  var statusEl=document.getElementById('ap-status'),countEl=document.getElementById('ap-count'),nameEl=document.getElementById('ap-name');
  var vals={},meta={},pending={},timers={},online=true;
  function k(n){return String(n).toLowerCase().replace(/[^a-z0-9:_-]/g,'-').slice(0,120);}
  try{vals=JSON.parse(localStorage.getItem(LS)||'{}');}catch(e){}
  try{pending=JSON.parse(localStorage.getItem(LS+':q')||'{}');}catch(e){}
  if(nameEl){try{nameEl.value=localStorage.getItem(NAME)||'';}catch(e){}nameEl.addEventListener('input',function(){try{localStorage.setItem(NAME,nameEl.value.trim());}catch(e){}});}
  function who(){return nameEl?nameEl.value.trim().slice(0,80):'';}
  function keep(){try{localStorage.setItem(LS,JSON.stringify(vals));localStorage.setItem(LS+':q',JSON.stringify(pending));}catch(e){}}
  function rpc(fn,body){return fetch(API+'/rest/v1/rpc/'+fn,{method:'POST',headers:{'apikey':KEY,'Authorization':'Bearer '+KEY,'Content-Type':'application/json'},body:JSON.stringify(body)}).then(function(r){if(!r.ok)throw new Error(r.status);return r.json();});}
  function time(t){try{return new Date(t).toLocaleString([], {month:'short',day:'numeric',hour:'numeric',minute:'2-digit'});}catch(e){return '';}}
  function say(m,bad){if(!statusEl)return;statusEl.textContent=m;statusEl.classList.toggle('is-bad',!!bad);}
  function fill(){
    fields.forEach(function(el){var key=k(el.name);if(document.activeElement===el||timers[key])return;var v=vals[key];
      if(el.type==='radio')el.checked=(v===el.value);else if(el.type==='checkbox')el.checked=(v==='on'||v==='true');else if(v!==undefined&&el.value!==v)el.value=v;});
    paint();
  }
  function paint(){
    var done=0;
    cards.forEach(function(c){var r=c.querySelector('input[type=radio]:checked');
      c.classList.toggle('ok',!!r&&/^(approved|use|keep)$/.test(r.value));c.classList.toggle('chg',!!r&&r.value==='changes');if(r)done++;
      var latest=null;[].forEach.call(c.querySelectorAll('[name]'),function(el){var m=meta[k(el.name)];if(m&&(!latest||m.at>latest.at))latest=m;});
      var w=c.querySelector('.ap-who');if(latest){if(!w){w=document.createElement('p');w.className='ap-who';c.appendChild(w);}w.textContent='Last change'+(latest.by?' by '+latest.by:'')+', '+time(latest.at);}else if(w)w.remove();
    });
    if(countEl)countEl.textContent=done+' of '+cards.length+' pages reviewed';
  }
  function load(){
    return rpc('demo_feedback_get',{p_page:PAGE}).then(function(rows){
      online=true;var server={};meta={};
      rows.forEach(function(r){server[r.item_key]=r.value;meta[r.item_key]={by:r.updated_by,at:r.updated_at};});
      Object.keys(pending).forEach(function(key){server[key]=pending[key];});
      vals=server;keep();fill();flush();
      if(!Object.keys(pending).length)say('Answers save for everyone who opens this page.');
    }).catch(function(){online=false;fill();say('Could not reach the saved answers. Your changes are kept in this browser for now.',true);});
  }
  function flush(){
    var keys=Object.keys(pending);if(!keys.length)return;
    say('Saving...');
    keys.reduce(function(p,key){return p.then(function(){var v=pending[key];return rpc('demo_feedback_set',{p_page:PAGE,p_key:key,p_value:v,p_by:who()}).then(function(at){if(pending[key]===v)delete pending[key];meta[key]={by:who(),at:at};});});},Promise.resolve())
      .then(function(){online=true;keep();paint();say('Saved for everyone at '+time(new Date())+'.');})
      .catch(function(){online=false;keep();say('Not saved to the shared copy yet. Kept in this browser and will retry.',true);});
  }
  function change(el,wait){
    var key=k(el.name),v=el.type==='radio'?(el.checked?el.value:null):el.type==='checkbox'?(el.checked?'on':''):el.value;if(v===null)return;
    vals[key]=v;pending[key]=v;keep();paint();
    clearTimeout(timers[key]);timers[key]=setTimeout(function(){delete timers[key];flush();},wait);
  }
  fields.forEach(function(el){
    if(el.type==='radio'||el.type==='checkbox'||el.tagName==='SELECT')el.addEventListener('change',function(){change(el,0);});
    else{el.addEventListener('input',function(){change(el,900);});el.addEventListener('blur',function(){var key=k(el.name);if(timers[key]){clearTimeout(timers[key]);delete timers[key];flush();}});}
  });
  fill();load();
  setInterval(function(){if(!document.hidden&&!Object.keys(timers).length)load();},20000);
  document.addEventListener('visibilitychange',function(){if(!document.hidden)load();});
  window.addEventListener('online',flush);

  var lab={approved:'Approved',changes:'Needs changes',use:'Use the new design',keep:'Keep the current ad page'};
  function toast(m){var t=document.querySelector('.lmr-toast');if(!t){t=document.createElement('div');t.className='lmr-toast';t.setAttribute('role','status');document.body.appendChild(t);}t.textContent=m;t.classList.add('is-on');setTimeout(function(){t.classList.remove('is-on');},3400);}
  var copyBtn=document.getElementById('ap-copy');
  if(copyBtn)copyBtn.addEventListener('click',function(){
    var out=[TITLE,''];
    cards.forEach(function(c){var t=(c.querySelector('h3')||{}).textContent||'',r=c.querySelector('input[type=radio]:checked'),ta=c.querySelector('textarea'),n=ta?ta.value.trim():'';if(r||n)out.push('- '+t.trim()+': '+(r?(lab[r.value]||r.value):'No decision')+(n?' | '+n:''));});
    [].forEach.call(document.querySelectorAll('[data-ap-shared] textarea'),function(g){if(g.value.trim())out.push('',(g.getAttribute('data-ap-label')||'Answers and other notes')+':',g.value.trim());});
    var txt=out.join('\n');
    function fb(){var ta=document.createElement('textarea');ta.value=txt;document.body.appendChild(ta);ta.select();try{document.execCommand('copy');toast('Feedback copied.');}catch(e){}ta.remove();}
    if(navigator.clipboard)navigator.clipboard.writeText(txt).then(function(){toast('Feedback copied.');},fb);else fb();
  });
})();
