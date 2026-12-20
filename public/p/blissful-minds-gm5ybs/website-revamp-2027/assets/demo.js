/* Demo only: forms send nothing, links to live systems show where they go. Removed at handoff. */
(function(){
var t;function toast(m){if(!t){t=document.createElement('div');t.className='lmr-toast';t.setAttribute('role','status');document.body.appendChild(t);}t.textContent=m;t.classList.add('is-on');clearTimeout(t._h);t._h=setTimeout(function(){t.classList.remove('is-on');},3400);}
document.querySelectorAll('form[data-demo-form]').forEach(function(f){f.addEventListener('submit',function(e){e.preventDefault();var d=f.querySelector('.done');if(d){d.hidden=false;d.focus&&d.focus();}toast('Preview form: nothing was sent. The live site uses your HubSpot form here.');});});
document.addEventListener('click',function(e){var a=e.target.closest('a[href]');if(!a)return;var h=a.getAttribute('href');
if(/^https?:\/\/(www\.)?(blissfulnm\.com|patientportal\.advancedmd\.com|facebook\.com|instagram\.com|healthlmr\.com|marketinglmr\.com)/.test(h)){e.preventDefault();
var lbl=/advancedmd/.test(h)?'the secure patient portal (AdvancedMD)':h.replace(/^https?:\/\/(www\.)?/,'');toast('On the live site this opens '+lbl+'.');}});
})();
