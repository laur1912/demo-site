(function(){
var w=document.querySelector('[data-breathe]');if(!w)return;
var b=w.querySelector('button'),t=w.querySelector('.anx-b__txt'),c=w.querySelector('.anx-b__disc'),on=false,tm,n;
function stop(m){on=false;clearTimeout(tm);c.className='anx-b__disc';t.textContent=m;b.textContent='Start again';}
function step(i){if(!on)return;if(i&&n>=6)return stop('Well done');c.className='anx-b__disc '+(i?'is-in':'is-out');t.textContent=i?'Breathe in':'Breathe out slowly';if(i)n++;tm=setTimeout(function(){step(!i);},i?4000:6000);}
b.hidden=false;b.addEventListener('click',function(){if(on)return stop('Ready when you are');on=true;n=0;b.textContent='Stop';step(true);});
})();
