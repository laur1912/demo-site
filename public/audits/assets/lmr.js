/* LMR audit landing mockups: shared behaviour.
   Mode: ?audit=google-ads switches the page to the Google Ads path (ad traffic for the Google Ads audit).
   Everything else gets the $150-first pricing with add-ons. */
(function(){
const qs=new URLSearchParams(location.search);
const MODE=(qs.get('audit')||'').toLowerCase().includes('google')?'google':'general';
const $=(s,r=document)=>r.querySelector(s);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

const AUDITS={
  seo:{name:'Core SEO Audit',price:150,d:'A full crawl of your site. Every technical and on-page issue holding back your rankings, ranked by priority.'},
  ai:{name:'AI Visibility Audit',price:150,d:'Whether ChatGPT, Gemini and other AI assistants recommend your practice, who they name instead, and what to change.'},
  google:{name:'Google Ads Audit',price:200,d:'Where your ad budget goes, which searches waste it, and the settings to change first.'}
};
const BUNDLE=350;

/* ---------- mockup bar ---------- */
function mockbar(){
  const page=document.body.dataset.option||'';
  const here=location.pathname;
  const u=m=>{const p=new URLSearchParams(location.search);if(m)p.set('audit','google-ads');else p.delete('audit');const s=p.toString();return here+(s?'?'+s:'')};
  const bar=document.createElement('div');bar.className='mockbar';
  bar.innerHTML=`<b>Mockup ${esc(page)}</b>
  <span>Visitor came from:</span>
  <span class="seg"><a href="${u(false)}" class="${MODE==='general'?'on':''}">Any audit ad</a><a href="${u(true)}" class="${MODE==='google'?'on':''}">Google Ads audit ad</a></span>
  <span><a href="/audits/index.html">All options</a> · <a href="/audits/option-a.html${location.search}">A</a> · <a href="/audits/option-b.html${location.search}">B</a> · <a href="/audits/option-c.html${location.search}">C</a> · <a href="/audits/recommendations.html">Recommendations</a></span>`;
  document.body.prepend(bar);
}

/* ---------- swap copy by mode ---------- */
function applyMode(){
  document.documentElement.dataset.mode=MODE;
  document.querySelectorAll('[data-general],[data-google]').forEach(el=>{
    const v=el.dataset[MODE];if(v!=null)el.innerHTML=v;
  });
  document.querySelectorAll('[data-only]').forEach(el=>{el.hidden=el.dataset.only!==MODE});
}

/* ---------- checkout drawer ---------- */
let sel={base:MODE==='google'?'google':'seo',add:new Set()};
function total(){
  const ids=[sel.base,...sel.add];
  if(ids.length===3)return BUNDLE;
  return ids.reduce((s,i)=>s+AUDITS[i].price,0);
}
function nudge(){
  const ids=new Set([sel.base,...sel.add]);
  const missing=['seo','ai','google'].filter(i=>!ids.has(i));
  if(ids.size===2&&missing.length===1){
    const extra=BUNDLE-total();
    return `<div class="nudge">Add the ${esc(AUDITS[missing[0]].name)} for ${extra===0?'$0 more':'$'+extra+' more'}. All three audits are $350 together.</div>`;
  }
  if(ids.size===3)return `<div class="nudge">All three audits for $350. You save $150.</div>`;
  return '';
}
function renderChoose(){
  const baseIds=MODE==='google'?['google']:['seo','ai'];
  const addIds=['seo','ai','google'].filter(i=>i!==sel.base);
  const base=baseIds.map(i=>`<label class="opt ${sel.base===i?'on':''}"><input type="radio" name="base" value="${i}" ${sel.base===i?'checked':''}><span><b>${AUDITS[i].name}</b><span class="d" style="display:block">${AUDITS[i].d}</span></span><span class="price">$${AUDITS[i].price}</span></label>`).join('');
  const adds=addIds.map(i=>`<label class="opt ${sel.add.has(i)?'on':''}"><input type="checkbox" name="add" value="${i}" ${sel.add.has(i)?'checked':''}><span><b>Add ${AUDITS[i].name}</b><span class="d" style="display:block">${AUDITS[i].d}</span></span><span class="price">+$${AUDITS[i].price}</span></label>`).join('');
  return `<p class="eyebrow" style="margin-bottom:8px">${MODE==='google'?'Your audit':'Audits start at $150'}</p>
  <h3 style="margin-bottom:6px">${MODE==='google'?'Google Ads Audit':'Pick your first audit'}</h3>
  <p class="small mute">${MODE==='google'?'Reviewed by an LMR strategist. Ready in 2 to 5 business days.':'One-time price. Reviewed by an LMR strategist and ready in 2 to 5 business days.'}</p>
  ${base}
  <div class="addhead">Optional add-ons</div>
  ${adds}
  ${nudge()}`;
}
function renderDetails(){
  return `<h3 style="margin-bottom:6px">Where should we send it?</h3>
  <p class="small mute">That's all we need before payment. We'll ask about your account after you check out, so you can pay in under a minute.</p>
  <div class="field"><label for="co-name">First name</label><input id="co-name" autocomplete="given-name"></div>
  <div class="field"><label for="co-email">Email</label><input id="co-email" type="email" autocomplete="email"></div>
  <div class="field"><label for="co-site">Practice website</label><input id="co-site" inputmode="url" placeholder="yourpractice.com"></div>`;
}
let coStep=1;
function drawCheckout(){
  const d=$('#co');
  const items=[sel.base,...sel.add].map(i=>AUDITS[i].name).join(' + ');
  $('.in',d).innerHTML=coStep===1?renderChoose():coStep===2?renderDetails():`<div style="text-align:center;padding:30px 0"><div class="pill p-blue" style="margin-bottom:12px">Mockup</div><h3>Stripe checkout opens here</h3><p class="mute small" style="margin-top:8px">In the live page this step hands off to Stripe with Apple Pay and Google Pay. After payment, a short intake form asks for account access and goals.</p></div>`;
  $('footer',d).innerHTML=coStep<3?`<div class="small mute" style="margin-bottom:2px">${esc(items)}</div>
  <div class="total"><span class="small">One-time</span><b>$${total()}</b></div>
  <button class="btn green block" id="co-next" style="margin-top:12px">${coStep===1?'Continue':'Continue to secure payment'}</button>
  <div class="pays"><span>Apple Pay</span><span>Google Pay</span><span>Visa</span><span>Mastercard</span><span>Amex</span></div>
  <p class="tiny mute" style="margin:10px 0 0">Not ready to buy? <button class="link" data-open-score>Get your free score first</button></p>`:`<button class="btn ghost block" id="co-back">Back</button>`;
  d.querySelectorAll('input[name=base]').forEach(r=>r.onchange=()=>{sel.base=r.value;sel.add.delete(r.value);drawCheckout()});
  d.querySelectorAll('input[name=add]').forEach(c=>c.onchange=()=>{c.checked?sel.add.add(c.value):sel.add.delete(c.value);drawCheckout()});
  const n=$('#co-next');if(n)n.onclick=()=>{coStep++;drawCheckout()};
  const b=$('#co-back');if(b)b.onclick=()=>{coStep=1;drawCheckout()};
  wireOpeners(d);
}
function openCheckout(base){
  if(base&&AUDITS[base]){ if(MODE==='general'&&base==='google'){sel.base='seo';sel.add=new Set(['google'])} else {sel.base=base;sel.add.delete(base)} }
  coStep=1;close('#sc');drawCheckout();$('#co').closest('.layer').classList.add('open');
}

/* ---------- free score ---------- */
const GQ=[
 ['Have you looked at your search terms report in the last 30 days?','Nobody is reviewing which searches you pay for','Practices that skip this usually spend 15 to 30% of budget on searches that can\'t become clients.'],
 ['Do you block job, hotline and "free" searches with negative keywords?','Job seekers and crisis searches can still click your ads','These clicks cost the same as a real client search.'],
 ['Does Google Ads count only real leads (calls and form fills) as conversions?','Your conversion tracking may be counting the wrong things','If page views or clicks count as leads, Google optimizes toward the wrong people.'],
 ['When someone taps your ad on a phone, can they call you with one tap?','Phone visitors may have no fast way to reach you','Most therapy searches happen on phones, many in the evening.'],
 ['Are Search Partners and Display expansion turned off?','Your ads may be showing outside Google search','These placements often bring cheap clicks and very few inquiries.'],
 ['Do you know your cost per lead for each service you advertise?','You can\'t see which services are worth the spend','Cost per lead often varies 2 to 4 times between ad groups in the same account.'],
 ['Is your location setting "people in" your area, and not "people interested in" it?','You may be paying for clicks from outside your area','The default setting includes people who only searched about your city.'],
 ['Do your ad hours match the hours someone can answer the phone?','After-hours calls may be going to voicemail','Calls that hit voicemail at night rarely book.']
];
const WEB_ISSUES=[
 ['high','AI assistants didn\'t name your practice','We asked 3 AI assistants for a therapist like you in your area. Your practice came up in 1 of 3 answers.','The page format AI tools quote, and which of your pages to rebuild first'],
 ['high','Your service pages are missing details AI tools look for','2 of your main service pages leave out who you help, fees or insurance, and how to book.','The 6 parts to add to each service page, written for your specialties'],
 ['med','3 pages load slowly on phones','Your homepage and two service pages take more than 4 seconds to show on a phone.','Which images and scripts to change, in order'],
 ['med','Your Google Business Profile and site don\'t match','Hours or phone number differ between the two, which costs trust with Google and with people.','The exact fields to correct'],
 ['med','No page targets your highest-value searches','Nothing on the site matches searches like "anxiety therapist near me" in your city.','The pages to add and the searches each one should target']
];
let qi=0,answers=[];
function scoreShell(inner){$('#sc .in').innerHTML=inner}
function drawScoreStart(){
  qi=0;answers=[];
  scoreShell(`<p class="eyebrow">Free · about 2 minutes</p>
  <h3 style="margin:6px 0">${MODE==='google'?'Get your free Google Ads score':'Get your free practice score'}</h3>
  <p class="small mute">${MODE==='google'?'Answer 8 quick questions about your account. You\'ll see your score out of 100 and every problem we find. The step-by-step fixes come with the paid audit.':'We check your site, your Google profile and what AI assistants say about you. You\'ll see your score out of 100 and every problem we find. The step-by-step fixes come with the paid audit.'}</p>
  <div class="field"><label for="sc-site">Practice website</label><input id="sc-site" inputmode="url" placeholder="yourpractice.com"></div>
  <div class="field"><label for="sc-email">Email for your copy</label><input id="sc-email" type="email" autocomplete="email" placeholder="you@email.com"></div>
  <button class="btn green block" id="sc-go">${MODE==='google'?'Start the 8 questions':'Check my practice'}</button>
  <p class="tiny mute" style="margin-top:10px">We email you a copy so you can read it tomorrow. No sales call, and you can unsubscribe anytime.</p>`);
  /* live: fire HubSpot form submit + Meta "Lead" (pixel + Conversions API) here */
  $('#sc-go').onclick=()=>{MODE==='google'?drawQ():drawChecking()};
}
function drawQ(){
  if(qi>=GQ.length)return drawGoogleResult();
  scoreShell(`<p class="small mute">Question ${qi+1} of ${GQ.length}</p><div class="progress"><i style="width:${qi/GQ.length*100}%"></i></div>
  <h3 style="margin-bottom:14px">${esc(GQ[qi][0])}</h3>
  <div class="q"><button data-a="yes">Yes</button><button data-a="no">No</button><button data-a="unsure">I'm not sure</button></div>`);
  document.querySelectorAll('#sc .q button').forEach(b=>b.onclick=()=>{answers[qi]=b.dataset.a;qi++;drawQ()});
}
function dial(v){const c=v>=75?'var(--green)':v>=50?'var(--amber)':'var(--red)';const word=v>=75?'Good':v>=50?'Fair':'Needs work';return `<div style="display:flex;gap:18px;align-items:center;margin:14px 0 18px"><div class="dial" style="--v:${v};--c:${c}"><div><span><b>${v}</b><small>of 100</small></span></div></div><div><div class="pill ${v>=75?'p-ok':v>=50?'p-med':'p-high'}">${word}</div><p class="small mute" style="margin-top:8px">Sent to your inbox too, so you can come back to it.</p></div></div>`}
function lockedIssue(level,title,why,fix){return `<li class="issue"><div class="row"><b>${esc(title)}</b><span class="pill ${level==='high'?'p-high':'p-med'}">${level==='high'?'High':'Medium'}</span></div><div class="why">${esc(why)}</div><div class="lock">🔒 <span><b>How to fix:</b> <span class="blur">${esc(fix)}</span></span></div></li>`}
function resultCTA(base,count){
  const a=AUDITS[base];
  return `<div class="card" style="margin-top:16px;background:var(--ink);color:#fff;border:0">
  <h3 style="color:#fff">Get the fix for all ${count}</h3>
  <p class="small" style="color:#c9d5e3;margin-top:6px">${MODE==='google'?'The Google Ads Audit gives you the full fix list for your own account, step by step, ranked by what saves the most. A strategist reviews it before it reaches you.':'Your audit gives you step-by-step fixes for every issue above, ranked by impact. A strategist reviews it before it reaches you.'}</p>
  <button class="btn green block" data-open-checkout="${base}" style="margin-top:8px">Get my fixes · ${MODE==='google'?'$200':'from $150'}</button>
  <p class="tiny" style="color:#aebbcc;margin:10px 0 0">One-time price. Ready in 2 to 5 business days.</p></div>`;
}
function drawGoogleResult(){
  const passed=answers.filter(a=>a==='yes').length;
  const v=Math.round(20+passed/GQ.length*75);
  const bad=GQ.map((q,i)=>[q,answers[i]]).filter(([,a])=>a!=='yes');
  scoreShell(`<p class="eyebrow">Your Google Ads score</p>${dial(v)}
  <p><b>${passed} of 8 checks passed.</b> ${bad.length?`We found ${bad.length} problem${bad.length>1?'s':''} in how your account is set up.`:'Your setup basics look solid. The audit goes deeper into your search terms and spend.'}</p>
  <ul class="issues">${bad.map(([q,a])=>lockedIssue(['0','1','2','3'].includes(String(GQ.indexOf(q)))?'high':'med',q[1],(a==='unsure'?'You weren\'t sure, which usually means it hasn\'t been checked. ':'')+q[2],'The exact setting to change, where it lives in Google Ads, and what to watch after')).join('')}</ul>
  ${resultCTA('google',Math.max(bad.length,1))}`);
  wireOpeners($('#sc'));
}
function drawChecking(){
  const steps=['Loading your website','Checking page speed on a phone','Reading your service pages','Comparing your Google Business Profile','Asking 3 AI assistants for a therapist near you','Scoring 21 checks'];
  scoreShell(`<p class="eyebrow">Checking your practice</p><h3 style="margin:6px 0 10px">This takes about 30 seconds</h3><div class="progress"><i id="sc-bar"></i></div><ul class="checking" id="sc-steps">${steps.map(s=>`<li>${s}</li>`).join('')}</ul>`);
  let i=0;const lis=[...document.querySelectorAll('#sc-steps li')];
  const t=setInterval(()=>{lis[i].classList.add('done');i++;$('#sc-bar').style.width=(i/steps.length*100)+'%';if(i>=steps.length){clearInterval(t);setTimeout(drawWebResult,350)}},420);
}
function drawWebResult(){
  scoreShell(`<p class="eyebrow">Your practice score · example result</p>${dial(58)}
  <p><b>12 of 21 checks passed.</b> We found 9 problems. These 5 matter most.</p>
  <ul class="issues">${WEB_ISSUES.map(w=>lockedIssue(...w)).join('')}</ul>
  <p class="small mute" style="margin-top:10px">+ 4 more problems in your full audit.</p>
  ${resultCTA('ai',9)}
  <p class="tiny mute" style="margin-top:10px">Mockup note: this result is a placeholder. The live version needs a scoring service behind it.</p>`);
  wireOpeners($('#sc'));
}
function openScore(){close('#co');drawScoreStart();$('#sc').closest('.layer').classList.add('open')}
function close(sel){const l=$(sel);if(l)l.closest('.layer').classList.remove('open')}

function layers(){
  const mk=(id,title)=>{const w=document.createElement('div');w.className='layer';w.innerHTML=`<div class="scrim"></div><aside class="drawer" id="${id}" role="dialog" aria-modal="true" aria-label="${title}"><header><b>${title}</b><button class="x" aria-label="Close">×</button></header><div class="in"></div><footer></footer></aside>`;document.body.appendChild(w);
    w.querySelector('.scrim').onclick=w.querySelector('.x').onclick=()=>w.classList.remove('open');};
  mk('co','Get your audit');mk('sc','Free score');
  $('#sc footer').remove();
  document.addEventListener('keydown',e=>{if(e.key==='Escape')document.querySelectorAll('.layer.open').forEach(l=>l.classList.remove('open'))});
}
function wireOpeners(root=document){
  root.querySelectorAll('[data-open-checkout]').forEach(b=>b.onclick=e=>{e.preventDefault();openCheckout(b.dataset.openCheckout||null)});
  root.querySelectorAll('[data-open-score]').forEach(b=>b.onclick=e=>{e.preventDefault();openScore()});
}
/* pricing block rendered inline on the page */
function inlinePricing(){
  document.querySelectorAll('[data-pricing]').forEach(el=>{
    const base=MODE==='google'?AUDITS.google:{name:'Core SEO or AI Visibility',price:150};
    el.innerHTML=`<div class="card" style="max-width:560px;margin:0 auto;text-align:left">
      <p class="eyebrow">${MODE==='google'?'Google Ads Audit':'Audits start at'}</p>
      <div style="display:flex;align-items:baseline;gap:10px;margin:6px 0 4px"><b style="font:400 56px/1 'DM Serif Display',serif">$${base.price}</b><span class="mute">one time</span></div>
      <p class="small" style="color:var(--slate)">${MODE==='google'?esc(AUDITS.google.d):'Choose a Core SEO Audit or an AI Visibility Audit. Each one comes with every fix, step by step, reviewed by a strategist.'}</p>
      <ul class="small" style="padding-left:18px;color:var(--slate)"><li>Your score out of 100 and every problem found</li><li>Step-by-step fixes ranked by impact, with time and who does it</li><li>A shareable checklist your team can tick off</li></ul>
      <div class="addhead">Add-ons</div>
      <div class="small" style="display:grid;gap:6px;color:var(--slate)">${(MODE==='google'?['seo','ai']:['ai','google']).map(i=>`<div style="display:flex;justify-content:space-between;gap:10px"><span>+ ${AUDITS[i].name}</span><b>$${AUDITS[i].price}</b></div>`).join('')}<div style="display:flex;justify-content:space-between;gap:10px"><span>All three together</span><b>$350</b></div></div>
      <button class="btn green block" data-open-checkout style="margin-top:16px">${MODE==='google'?'Get my Google Ads audit · $200':'Choose my audit · from $150'}</button>
      <p class="tiny mute" style="text-align:center;margin:10px 0 0">Not sure yet? <button class="link" data-open-score>Get your free score first</button></p>
    </div>`;
  });
}
window.LMR={MODE,openCheckout,openScore};
document.addEventListener('DOMContentLoaded',()=>{mockbar();applyMode();inlinePricing();layers();wireOpeners()});
})();
