/* Demo only: forms send nothing, links to live systems show where they go. Removed at handoff. */
(function(){
var t;function toast(m){if(!t){t=document.createElement('div');t.className='lmr-toast';t.setAttribute('role','status');document.body.appendChild(t);}t.textContent=m;t.classList.add('is-on');clearTimeout(t._h);t._h=setTimeout(function(){t.classList.remove('is-on');},3400);}
document.querySelectorAll('form[data-demo-form]').forEach(function(f){f.addEventListener('submit',function(e){e.preventDefault();var d=f.querySelector('.done');if(d){d.hidden=false;d.focus&&d.focus();}toast('Preview form: nothing was sent. The live site uses your HubSpot form here.');});});
document.addEventListener('click',function(e){var a=e.target.closest('a[href]');if(!a)return;var h=a.getAttribute('href');
if(/^https?:\/\/(www\.)?(blissfulnm\.com|patientportal\.advancedmd\.com|facebook\.com|instagram\.com|healthlmr\.com|marketinglmr\.com)/.test(h)){e.preventDefault();
var lbl=/advancedmd/.test(h)?'the secure patient portal (AdvancedMD)':h.replace(/^https?:\/\/(www\.)?/,'');toast('On the live site this opens '+lbl+'.');}});
})();
/* Approval page: save choices in this browser, copy feedback */
(function(){var cards=document.querySelectorAll('.ap-card');if(!cards.length)return;var K='bm-review-v1',st={};try{st=JSON.parse(localStorage.getItem(K)||'{}');}catch(e){}
var all=document.querySelectorAll('.ap-card input,.ap-card textarea,textarea[name=n-general]');
function save(){var o={};all.forEach(function(el){if(el.type==='radio'){if(el.checked)o[el.name]=el.value;}else if(el.value)o[el.name]=el.value;});try{localStorage.setItem(K,JSON.stringify(o));}catch(e){}paint();}
function paint(){var done=0;cards.forEach(function(c){var r=c.querySelector('input:checked');c.classList.toggle('ok',!!r&&(r.value==='approved'||r.value==='use'||r.value==='keep'));c.classList.toggle('chg',!!r&&r.value==='changes');if(r)done++;});var el=document.getElementById('ap-count');if(el)el.textContent=done+' of '+cards.length+' pages reviewed';}
all.forEach(function(el){if(el.type==='radio'){if(st[el.name]===el.value)el.checked=true;}else if(st[el.name])el.value=st[el.name];el.addEventListener('change',save);el.addEventListener('input',save);});paint();
var lab={approved:'Approved',changes:'Needs changes',use:'Use the new design',keep:'Keep the current ad page'};
document.getElementById('ap-copy').addEventListener('click',function(){var out=['Blissful Minds website review',''];cards.forEach(function(c){var s=c.getAttribute('data-slug'),t=c.querySelector('h3').textContent,r=c.querySelector('input:checked'),n=c.querySelector('textarea').value.trim();if(r||n)out.push('- '+t+': '+(r?lab[r.value]:'No decision')+(n?' | '+n:''));});var g=document.querySelector('textarea[name=n-general]');if(g&&g.value.trim()){out.push('','Answers and other notes:',g.value.trim());}
var txt=out.join('\n');var ok=function(){var t=document.querySelector('.lmr-toast');};if(navigator.clipboard){navigator.clipboard.writeText(txt).then(function(){alertless('Feedback copied. Paste it into an email to your account team.');},function(){fallback(txt);});}else fallback(txt);});
function fallback(txt){var ta=document.createElement('textarea');ta.value=txt;document.body.appendChild(ta);ta.select();try{document.execCommand('copy');alertless('Feedback copied. Paste it into an email to your account team.');}catch(e){}ta.remove();}
function alertless(m){var t=document.querySelector('.lmr-toast');if(!t){t=document.createElement('div');t.className='lmr-toast';t.setAttribute('role','status');document.body.appendChild(t);}t.textContent=m;t.classList.add('is-on');setTimeout(function(){t.classList.remove('is-on');},3400);}
document.getElementById('ap-clear').addEventListener('click',function(){all.forEach(function(el){if(el.type==='radio')el.checked=false;else el.value='';});save();});})();
