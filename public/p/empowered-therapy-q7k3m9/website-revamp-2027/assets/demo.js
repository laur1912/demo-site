(function(){
var t;function toast(m){if(!t){t=document.createElement('div');t.className='lmr-toast';t.setAttribute('role','status');document.body.appendChild(t);}t.textContent=m;t.classList.add('is-on');clearTimeout(t._h);t._h=setTimeout(function(){t.classList.remove('is-on');},3200);}
document.querySelectorAll('form.etd-demoform').forEach(function(f){f.addEventListener('submit',function(e){e.preventDefault();var d=f.querySelector('.etd-demoform__done');if(d)d.hidden=false;});});
document.addEventListener('click',function(e){var a=e.target.closest('a[href]');if(!a||a.target==='_blank')return;var h=a.getAttribute('href');
if(/^https?:\/\/(www\.)?empoweredtherapy\.org|^https?:\/\/empoweredthera\.wpenginepowered\.com|^https?:\/\/www\.therapyportal\.com|^https?:\/\/store\.bookbaby|^https?:\/\/(www\.)?(facebook|instagram)\.com|^https?:\/\/marketinglmr\.com/.test(h)){e.preventDefault();toast('In the live site this goes to: '+h.replace(/^https?:\/\//,''));}
});
})();
