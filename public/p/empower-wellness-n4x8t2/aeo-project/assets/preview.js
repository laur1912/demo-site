(function(){
var t;
function toast(m){var d=document.querySelector('.lmr-toast')||document.createElement('div');d.className='lmr-toast';d.setAttribute('role','status');d.textContent=m;document.body.appendChild(d);clearTimeout(t);t=setTimeout(function(){d.remove();},4200);}
document.addEventListener('click',function(e){
var a=e.target.closest('a[href]');if(!a)return;var h=a.getAttribute('href');
if(/empowerwellnessts\.com\/get-started\//.test(h)){e.preventDefault();var f=document.getElementById('ewt-form');if(f){f.scrollIntoView();}else{toast('Preview only. On the live site this opens the Get Started page.');}return;}
if(/empowerwellnessts\.com\/(relational-therapy|fees-superbills|online-therapy-columbus-ohio)\//.test(h)){e.preventDefault();toast('This link goes to a page that is planned but not published yet: /'+h.split('/')[3]+'/');}
});
document.querySelectorAll('.demo-form').forEach(function(f){f.addEventListener('submit',function(e){e.preventDefault();f.querySelector('.demo-msg').hidden=false;});});
})();
