/* Test helper: loads one LOA Divi file's modules into a live start.lightonanxiety.com page (no save, no submit) and taps everything. */
window.loalErrs=[];window.addEventListener('error',function(e){loalErrs.push(String(e.message))});
window.loalTest=async function(key,opts){
  opts=opts||{};var B='https://demo-site-git-ns-dec21-loa-kay-laurenrabin2-5486s-projects.vercel.app/c/loa-kay-7d2e91/test/';
  var sleep=function(ms){return new Promise(function(r){setTimeout(r,ms)})};
  window.LOAL_HTML=null;
  await new Promise(function(ok,bad){var s=document.createElement('script');s.src=B+key+'.js?'+Date.now();s.onload=ok;s.onerror=bad;document.head.appendChild(s)});
  document.body.classList.add('page-template-page-template-blank');
  document.querySelectorAll('link[href*="et-core-unified"]').forEach(function(l){l.remove()});
  ['#main-header','#main-footer','#top-header'].forEach(function(q){var e=document.querySelector(q);if(e)e.style.display='none'});
  document.querySelector('#page-container').style.setProperty('padding-top','0','important');
  var tgt=document.querySelector('.et_builder_inner_content');tgt.innerHTML=window.LOAL_HTML;
  tgt.querySelectorAll('script').forEach(function(old){var s=document.createElement('script');if(old.type)s.type=old.type;s.textContent=old.textContent;old.replaceWith(s)});
  window.scrollTo(0,0);await sleep(5000);
  var r={key:key,forms:document.querySelectorAll('.loal-hs iframe.hs-form-iframe').length,ready:!!window.loalReady};
  if(opts.noTap)return r;
  var q=function(s){return Array.prototype.slice.call(tgt.querySelectorAll(s))};
  var c=q('.checkin')[0];if(c){for(var k=0;k<4;k++){var b=c.querySelector('.step.on button[data-val]');if(!b)break;b.click();await sleep(150)}}
  q('[data-pick] button[data-val]').forEach(function(b){b.click()});
  q('button[data-plan]').slice(0,1).forEach(function(b){b.click()});
  q('.loc').slice(0,1).forEach(function(b){b.click()});
  q('.rung').slice(-1).forEach(function(b){b.click()});
  q('.btab').forEach(function(b){b.click()});
  q('.seg[data-aud] button').forEach(function(b){b.click()});
  for(var n=0;n<4;n++){var ch=q('.chatbox .chat-opts button.chip')[0];if(!ch)break;ch.click();await sleep(100)}
  q('.acc-btn').forEach(function(b){b.click()});
  q('[role=tab]').forEach(function(b){b.click()});
  q('.flip, .flip button').slice(0,2).forEach(function(b){b.click&&b.click()});
  var rng=tgt.querySelector('input[type=range]');if(rng){rng.value=6;rng.dispatchEvent(new Event('input',{bubbles:true}))}
  await sleep(1500);
  var f=document.querySelector('.loal-hs iframe.hs-form-iframe'),d=f&&f.contentDocument;
  r.carry=(tgt.querySelector('.loal-carry .carry')||{}).textContent||'';
  r.msgFilled=!!(d&&d.querySelector('textarea[name="message"]')&&d.querySelector('textarea[name="message"]').value.length>5);
  r.insurance=d&&d.querySelector('select[name="insurance_sd"]')?d.querySelector('select[name="insurance_sd"]').selectedOptions[0].text:'';
  r.sideScroll=document.documentElement.scrollWidth>window.innerWidth+1;
  r.confirm=tgt.innerHTML.indexOf('[CONFIRM')>=0||/\[confirm/i.test(tgt.innerText);
  r.preview=/preview/i.test(tgt.innerText);
  r.clipped=q('h1,h2,h3,p,li,button,a').filter(function(e){return e.offsetParent&&e.scrollWidth>e.clientWidth+2&&getComputedStyle(e).overflowX!=='visible'}).length;
  r.brokenImgs=q('img').filter(function(i){return i.complete&&!i.naturalWidth}).map(function(i){return i.src.slice(-50)});
  r.errs=loalErrs.slice(0,5);r.h=document.body.scrollHeight;
  return r;
};
