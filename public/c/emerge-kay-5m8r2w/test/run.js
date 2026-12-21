/* Test helper: loads one Emerge Divi file's modules into a live emergetherapies.health page (no save, no form sent) and taps everything.
   Use a page that has no HubSpot form of its own (for example /faq/), so the embed script loads fresh and builds the two new forms. */
window.emkErrs=[];window.addEventListener('error',function(e){emkErrs.push(String(e.message))});
window.emkTest=async function(key,opts){
  opts=opts||{};var B='https://demo-site-git-ns-dec21-emerge-kay-laurenrabin2-5486s-projects.vercel.app/c/emerge-kay-5m8r2w/test/';
  var sleep=function(ms){return new Promise(function(r){setTimeout(r,ms)})};
  if(document.querySelector('script[src*="hsforms.net/forms/embed"]'))return {error:'This page already loads the HubSpot embed. Open /faq/ or another page without a form and run again.'};
  window.EMK_HTML=null;
  await new Promise(function(ok,bad){var s=document.createElement('script');s.src=B+key+'.js?'+Date.now();s.onload=ok;s.onerror=bad;document.head.appendChild(s)});
  document.body.classList.add('page-template-page-template-blank');
  ['#main-header','#main-footer','#top-header','.et-l--header','.et-l--footer'].forEach(function(q){var e=document.querySelector(q);if(e)e.style.display='none'});
  var pc=document.querySelector('#page-container');if(pc)pc.style.setProperty('padding-top','0','important');
  var tgt=document.querySelector('.et_builder_inner_content')||document.querySelector('#main-content');tgt.innerHTML=window.EMK_HTML;
  tgt.querySelectorAll('script').forEach(function(old){var s=document.createElement('script');if(old.type)s.type=old.type;s.textContent=old.textContent;old.replaceWith(s)});
  window.scrollTo(0,0);await sleep(7000);
  var q=function(s){return Array.prototype.slice.call(tgt.querySelectorAll(s))};
  var r={key:key,ready:!!window.emkReady,frames:q('.hs-form-frame').length,iframes:q('.hs-form-frame iframe').length,loadingLeft:q('.emk-hs__loading').length};
  if(opts.noTap)return r;
  var first=q('.hero [data-group] button')[0];if(first)first.click();
  q('[data-group]').forEach(function(g){var b=g.querySelector('button');if(b&&b.getAttribute('aria-pressed')!=='true')b.click()});
  var plan=q('[data-plan]')[0];if(plan)plan.click();
  q('.card__b').slice(0,1).forEach(function(b){b.click()});
  q('[data-check] .q').forEach(function(x){var y=x.querySelector('.yn');if(y)y.click()});
  q('[role=tab]').forEach(function(t){t.click()});q('details summary').forEach(function(s){s.click()});
  await sleep(2500);
  r.carry=(tgt.querySelector('.emk-carry .emk-carry__t')||{}).textContent||'';
  r.note='Open the hero form and check that "How can we help you?" holds the carry text above. The form is a HubSpot frame, so this script cannot read it.';
  r.sideScroll=document.documentElement.scrollWidth>window.innerWidth+1;
  r.clipped=q('h1,h2,h3,p,li,button,a').filter(function(e){return e.offsetParent&&e.scrollWidth>e.clientWidth+2&&getComputedStyle(e).overflowX!=='visible'}).length;
  r.brokenImgs=q('img').filter(function(i){return i.complete&&!i.naturalWidth}).map(function(i){return i.src.slice(-50)});
  r.heroBg=getComputedStyle(tgt.querySelector('.hero__bg')).backgroundImage.slice(0,90);
  r.errs=emkErrs.slice(0,5);r.h=document.body.scrollHeight;
  return r;
};
