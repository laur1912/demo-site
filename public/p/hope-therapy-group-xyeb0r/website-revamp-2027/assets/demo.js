/* Demo only: forms send nothing, links to live systems show where they go. Removed at handoff. */
(function(){
var t;function toast(m){if(!t){t=document.createElement('div');t.className='lmr-toast';t.setAttribute('role','status');document.body.appendChild(t);}t.textContent=m;t.classList.add('is-on');clearTimeout(t._h);t._h=setTimeout(function(){t.classList.remove('is-on');},3600);}
document.querySelectorAll('form[data-demo-form]').forEach(function(f){f.addEventListener('submit',function(e){e.preventDefault();var d=f.querySelector('.done');if(d){d.hidden=false;d.focus&&d.focus();}toast('Preview form: nothing was sent. The live site uses your HubSpot form here.');});});
document.addEventListener('click',function(e){var a=e.target.closest('a[href]');if(!a)return;var h=a.getAttribute('href');
if(a.hasAttribute('data-live')){e.preventDefault();toast('This page stays as it is today at '+a.getAttribute('data-live').replace(/^https?:\/\//,'').slice(0,80)+'. It is not part of this preview.');return;}
if(/^https?:\/\//.test(h)&&!a.hasAttribute('data-open')){e.preventDefault();toast('On the live site this opens '+h.replace(/^https?:\/\/(www\.)?/,'').replace(/\/$/,'').slice(0,70)+'.');}});
})();
