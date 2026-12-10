const DUR=30;
const clamp=x=>Math.min(1,Math.max(0,x));
const ease=x=>{x=clamp(x);return 1-Math.pow(1-x,3)};
function layout(){
  const W=innerWidth,H=innerHeight,land=W/H>1.2;
  document.body.classList.toggle('land',land);
  document.documentElement.style.fontSize=(land?Math.min(W/1.6,H)/23:Math.min(W,H*0.9)/19.5)+'px';
}
function fmt(v,el){const d=+(el.dataset.dec||0);return (el.dataset.pre||'')+v.toLocaleString('en-US',{minimumFractionDigits:d,maximumFractionDigits:d})+(el.dataset.suf||'')}
function seek(t){
  document.getElementById('prog').style.width=(t/DUR*100)+'%';
  const b1=document.querySelector('.b1'),b2=document.querySelector('.b2');
  b1.style.transform=`translate(${60+Math.sin(t/5)*4}vw,${-8+Math.cos(t/6)*3}vh)`;
  b2.style.transform=`translate(${-12+Math.cos(t/7)*4}vw,${62+Math.sin(t/5)*3}vh)`;
  document.querySelectorAll('.scene').forEach(s=>{
    const a=+s.dataset.s,b=+s.dataset.e;
    const fin=a===0?1:ease((t-a)/0.45), fout=b>=DUR?0:ease((t-(b-0.35))/0.35);
    const o=t<a||t>b?0:Math.min(fin,1-fout);
    s.style.opacity=o;s.style.visibility=o>0.001?'visible':'hidden';
    s.style.transform=`translateY(${(1-fin)*0.6-fout*0.4}rem)`;
  });
  document.querySelectorAll('[data-in]').forEach(el=>{
    let p=ease((t-(+el.dataset.in))/0.55);const fx=el.dataset.fx||'up';
    if(el.dataset.out)p=Math.min(p,1-ease((t-(+el.dataset.out))/0.35));
    el.style.opacity=p;
    el.style.transform=fx==='pop'?`scale(${0.85+0.15*p})`:fx==='left'?`translateX(${(1-p)*1.2}rem)`:fx==='none'?'':`translateY(${(1-p)*0.8}rem)`;
  });
  document.querySelectorAll('[data-count]').forEach(el=>{
    const t0=+(el.dataset.t0||el.dataset.in||0),d=+(el.dataset.d||1.3),from=+(el.dataset.from||0),to=+el.dataset.count;
    el.textContent=fmt(from+(to-from)*ease((t-t0)/d),el);
  });
  document.querySelectorAll('[data-type]').forEach(el=>{
    const full=el.dataset.type,t0=+el.dataset.t0,d=+(el.dataset.d||1.2);
    const n=Math.round(full.length*clamp((t-t0)/d));
    const blink=(t<t0+d+0.6)&&(Math.floor(t*2.5)%2===0||t<t0+d);
    el.innerHTML=full.slice(0,n).replace(/&/g,'&amp;')+(blink&&t>=t0-0.4?'<span class="caret"></span>':'');
  });
  document.querySelectorAll('[data-w]').forEach(el=>{
    const t0=+(el.dataset.t0||0);el.style.width=(+el.dataset.w*ease((t-t0)/0.9))+'%';
  });
}
window.addEventListener('resize',layout);
layout();
const q=new URLSearchParams(location.search);
seek(q.has('t')?+q.get('t'):0);
if(q.has('play')&&matchMedia('(prefers-reduced-motion:reduce)').matches){seek(+(q.get('still')||8))}
else if(q.has('play')){const st=performance.now();(function f(){seek(((performance.now()-st)/1000)%DUR);requestAnimationFrame(f)})()}
window.seek=seek;
