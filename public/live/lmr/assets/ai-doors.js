/* People and AI: cards slide apart, the photo grows behind them, the message rises. Runs on scroll, both ways. */
(function(){
  var sec=document.querySelector('.dor');if(!sec||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
  var $=function(s){return sec.querySelector(s)},top=$('.dor-top'),hd=$('.dor-hd'),grid=$('.ai-grid'),bg=$('.dor-bg'),msg=$('.dor-msg'),cols=sec.querySelectorAll('.ai-col'),big=$('.dor-big');
  function clamp(x){return Math.max(0,Math.min(1,x))}function ease(x){x=clamp(x);return x*x*(3-2*x)}function part(p,a,b){return clamp((p-a)/(b-a))}
  function set(e,k,v){e.style.setProperty(k,v)}
  function split(el){[].slice.call(el.childNodes).forEach(function(c){
    if(c.nodeType!==3)return split(c);
    var f=document.createDocumentFragment();c.textContent.split(/(\s+)/).forEach(function(t){if(!t)return;if(/^\s+$/.test(t)){f.append(t);return}
      var s=document.createElement('span');s.className='wup';s.textContent=t;f.append(s)});c.replaceWith(f)})}
  split(big);
  var ups=[].slice.call(big.querySelectorAll('.wup')).concat([msg.querySelector('.btn')]);ups[ups.length-1].classList.add('wup');
  function words(q){var n=ups.length;ups.forEach(function(u,i){set(u,'--u',ease(q*(1+8/n)*n/8-i/8))});msg.style.visibility=q>0?'':'hidden'}
  var D=parseFloat(getComputedStyle(sec).getPropertyValue('--dark'))||.62;
  function held(){return sec.classList.contains('is-held')}
  function frame(){
    var vh=innerHeight,W=document.documentElement.clientWidth;
    if(!held()){var r=bg.getBoundingClientRect(),e=ease((vh-r.top)/(vh*.75));
      bg.style.clipPath='inset(0 '+(1-e)*22+'px round '+(1-e)*24+'px)';var q=part((vh-r.top)/r.height,.35,.85);set(bg,'--dk',.12+(D-.12)*ease(q*1.6));words(q);return}
    var p=clamp(-sec.getBoundingClientRect().top/(sec.offsetHeight-vh)),o=ease(part(p,.1,.62)),h=ease(part(p,.1,.27));
    var t=top.offsetTop+grid.offsetTop,b=vh-t-grid.offsetHeight,k=1-o;
    hd.style.opacity=1-h;hd.style.transform='translateY('+(-64*h)+'px)';
    cols[0].style.transform='translateX('+(-o*W*.52)+'px)';cols[1].style.transform='translateX('+(o*W*.52)+'px)';
    bg.style.clipPath='inset('+k*(t+24)+'px '+k*W/2+'px '+k*(b+24)+'px round '+k*24+'px)';
    var v=part(o,.06,.16);bg.style.opacity=v;bg.style.visibility=v?'':'hidden'; // no photo until the cards are well apart, or a thin strip of it shows between them
    set(bg,'--z',1.3-.3*o);set(bg,'--dk',.12+(D-.12)*ease(part(p,.4,.62)));words(part(p,.5,.84))}
  function size(){
    sec.classList.remove('is-held');[hd,cols[0],cols[1]].forEach(function(c){c.style.transform=''});hd.style.opacity=bg.style.opacity=bg.style.visibility='';
    var bar=document.querySelector('header.top,.top'),bh=bar&&/sticky|fixed/.test(getComputedStyle(bar).position)?bar.offsetHeight:0;
    set(sec,'--bar',bh+'px');
    if(innerWidth>860&&innerHeight-bh>=top.offsetHeight-80)sec.classList.add('is-held');frame()}
  var q=0;addEventListener('scroll',function(){if(!q)q=requestAnimationFrame(function(){q=0;frame()})},{passive:true});
  var lw=0;addEventListener('resize',function(){if(innerWidth!==lw||innerWidth>860){lw=innerWidth;size()}});
  size();addEventListener('load',size);if(document.fonts)document.fonts.ready.then(size);
})();
