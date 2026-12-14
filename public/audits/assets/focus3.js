/* Round 3 layer: adds the video slot, offer row, stat cards, 3-step how it works,
   before/after, FAQ and the closing steps on top of the round 2 pages (focus.js). */
(function(){
const KEY=document.body.dataset.audit||'ai';
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const PRICE={ai:150,seo:150,google:200}[KEY];
const VID=KEY;
const NAME={ai:'AI Visibility Audit',seo:'Core SEO Audit',google:'Google Ads Audit'}[KEY];

/* ---------- hero visual: what the problem looks like ---------- */
const HERO={
ai:`<div class="mock chat"><div class="mhead"><span class="dotc"></span><span class="dotc"></span><span class="dotc"></span><b>AI assistant</b></div>
  <div class="ask">Who’s a good anxiety therapist in Denver?</div>
  <div class="say"><p>Here are a few well-reviewed options:</p><ol><li><b>Lakeview Wellness Center</b>, a large group practice with evening hours</li><li><b>Cedar Path Counseling</b>, highly rated for anxiety and trauma</li><li><b>Mile High Mind Studio</b>, flexible scheduling and online booking</li></ol></div>
  <div class="flag">Your practice: not mentioned</div></div>`,
seo:`<div class="mock serp"><div class="mhead"><b>Google</b><span class="q">emdr therapy denver</span></div>
  <div class="res"><small>cedarpath.example › emdr</small><a>EMDR Therapy in Denver | Cedar Path Counseling</a><p>Certified EMDR clinicians in Denver. Evening and telehealth times. Book a free consult.</p></div>
  <div class="res"><small>yourpractice.com › services › perinatal</small><a>Perinatal &amp; Postpartum Counseling Services in Denver, Colorado | Brightwat…</a><p>Title cut off at 60 characters.</p></div>
  <div class="flag">Your EMDR page: hidden from Google</div></div>`,
google:`<div class="mock receipt"><div class="mhead"><b>Searches you paid for</b><span class="q">last 30 days</span></div>
  <div class="row"><span>free therapy near me</span><b>$64.20</b></div>
  <div class="row"><span>therapist jobs denver</span><b>$58.75</b></div>
  <div class="row"><span>how to become a counselor</span><b>$44.12</b></div>
  <div class="row"><span>crisis hotline</span><b>$39.60</b></div>
  <div class="row"><span>+ 11 more</span><b>$1,007.33</b></div>
  <div class="row tot"><span>Leads from these searches</span><b>0</b></div>
  <div class="flag">$1,214 with nothing to show for it</div></div>`
}[KEY];

const OFFERS={
ai:['Free AI score in about 2 minutes','Every fix for $150','Add SEO or Google Ads anytime'],
seo:['Free SEO score in about 2 minutes','Every fix for $150','Add AI Visibility or Google Ads anytime'],
google:['Free Google Ads score in about 2 minutes','Every fix for $200','Add SEO or AI Visibility anytime']
}[KEY];

/* ---------- stats (sourced) ---------- */
const STATS={
ai:[['54%','of practices were never named','when people asked AI for a therapist.','LMR 2026 report, 72 practices'],
    ['47%','of US adults used AI to find a local business','this spring, and 29% tried one because AI recommended it.','Yext, 2026'],
    ['68%','of Google searches end without a click','in the US in early 2026. AI’s answer has to include your name.','SparkToro, 2026']],
seo:[['62','fixes on one practice website','including 2 service pages hidden from Google.','LMR sample audit'],
     ['68%','of Google searches end without a click','in the US in early 2026. Your page has to be the one Google and AI quote.','SparkToro, 2026'],
     ['300%','more organic leads','at practices like the sample after making these fixes.','LMR client results']],
google:[['85%','of US searches happen on Google','That’s where your ad shows up when someone looks for a therapist nearby.','StatCounter, Nov 2026'],
        ['22%','of local searches on phones now show ads in the map results','Up from 1% a year earlier. Free listings keep getting pushed down.','Places Scout data, Jan 2026'],
        ['68%','of Google searches end without a click to a website','People choose from what’s on the results page, and ads sit at the top of it.','SparkToro, 2026']]
}[KEY];

/* ---------- how it works visuals ---------- */
const SCORE={
ai:{n:25,t:'Your AI visibility score',bars:[['Named by AI','3 of 12 questions',25,'r'],['Pages AI can quote','4 of 14 pages',30,'a'],['Insurance AI can read','Not found',8,'r']],top:'For “anxiety therapist near me,” all 4 assistants named someone else. Your anxiety page opens with a welcome message, so there was nothing to quote.'},
seo:{n:58,t:'Your site health score',bars:[['Pages Google can find','116 of 118',92,'g'],['Titles that fit in results','31 of 118',26,'r'],['Pages linked from your site','109 of 118',70,'a']],top:'Your EMDR page is in your menu, but it’s set to be hidden from Google. Switching it back takes 2 minutes.'},
google:{n:52,t:'Your Google Ads score',bars:[['Blocking wasted searches','2 of 8 checks',25,'r'],['Phone-ready landing page','Form 2.5 screens down',40,'a'],['Calls tracked as leads','Yes',90,'g']],top:'Job and hotline searches can click your ads. In accounts like yours that’s usually 15 to 30% of the budget.'}
}[KEY];
const STEP1=`<div class="mini scorecard"><div class="sc-head"><div class="ring" style="--p:${SCORE.n}"><b>${SCORE.n}</b><small>out of 100</small></div><div class="sc-bars"><p class="sc-t">${esc(SCORE.t)}</p>${SCORE.bars.map(([l,v,p,c])=>`<div class="sc-b"><div class="sc-l"><span>${esc(l)}</span><small>${esc(v)}</small></div><div class="sc-track"><i class="${c}" style="width:${p}%"></i></div></div>`).join('')}</div></div>
  <div class="sc-top"><span class="pill p-high">Top problem</span><p>${esc(SCORE.top)}</p></div></div>`;
const STEP2=`<div class="mini fixmini"><p class="eyebrow" style="margin:0 0 8px">Your fix list</p>
  <div class="fr"><span class="n">1</span><span><b>${KEY==='google'?'Remove the exclusions blocking leads':KEY==='seo'?'Let Google index 2 service pages':'Answer the question at the top of each service page'}</b><small>${KEY==='google'?'10 min · You':KEY==='seo'?'2 min per page · You':'2 to 3 hours · You'}</small></span><span class="pill p-high">Urgent</span></div>
  <ol class="st"><li>${KEY==='google'?'Open Audiences, keywords and content':KEY==='seo'?'Open each page’s SEO settings':'Open each page with who it’s for and where'}</li><li>${KEY==='google'?'Re-include the income groups listed':KEY==='seo'?'Switch indexing back on':'Answer the exact question clients ask'}</li></ol>
  <div class="fr"><span class="n">2</span><span><b>${KEY==='google'?'Add tap-to-call for phones':KEY==='seo'?'Fix 3 broken internal links':'Unhide the EMDR and teen pages'}</b><small>Steps in your audit</small></span><span class="pill p-high">Urgent</span></div>
  <div class="fr"><span class="n">3</span><span><b>${KEY==='google'?'Block 15 searches that never convert':KEY==='seo'?'Link to 9 orphaned pages':'Fix the insurance page'}</b><small>Steps in your audit</small></span><span class="pill p-med">High</span></div></div>`;
const STEP3=`<div class="mini own"><p class="eyebrow" style="margin:0 0 8px">Who does what</p>
  <div class="ow"><span>${KEY==='google'?'Turn off Final URL expansion':KEY==='seo'?'Write 7 meta descriptions':'Name every insurance plan on your site'}</span><span class="tag you">You · ${KEY==='google'?'5 min':KEY==='seo'?'15 min':'20 min'}</span></div>
  <div class="ow"><span>${KEY==='google'?'Move the form above the fold':KEY==='seo'?'Speed up 4 slow pages':'Add FAQ answers to your site'}</span><span class="tag web">Your web person</span></div>
  <div class="ow"><span>${KEY==='google'?'Rebuild the ad groups':KEY==='seo'?'Rewrite thin service pages':'Rewrite service pages for AI'}</span><span class="tag lmr">Or hand it to LMR</span></div></div>`;
const STEPS=[
 ['Get your free score',KEY==='google'?'Answer 8 yes or no questions. You see your score, every problem and what it’s costing you, right away. A copy lands in your inbox.':'Enter your website. You see your score, every problem and what it means for you, right away. A copy lands in your inbox.',STEP1],
 [`Get the full audit, $${PRICE}`,'A strategist reviews it, then you get every fix with steps, ranked by impact. Ready in 2 to 5 business days.',STEP2],
 ['Make the fixes, or hand them off','Each fix says how long it takes and who usually does it. Most are quick. If you’d rather not, LMR can do them for you.',STEP3]
];

/* ---------- before / after ---------- */
const DEMO='https://demos.marketinglmr.com';
const BA_SITE=`<div class="viewer">
  <div class="vtop">
   <p class="vhint">Tap through all 3. Step 3 adds the AEO fixes this audit recommends.</p>
   <div class="vtabs" role="tablist" aria-label="Version">
    <button role="tab" aria-selected="true" data-v="before" class="seen"><span class="vn">1</span><b>Before</b><small>The old page</small></button>
    <button role="tab" aria-selected="false" data-v="new-look"><span class="vn">2</span><b>Redesign only</b><small>New look, same words</small><em class="vtap">Tap to see</em></button>
    <button role="tab" aria-selected="false" data-v="aeo"><span class="vbadge">Audit fixes</span><span class="vn">3</span><b>Redesign + AEO fixes</b><small>What this audit recommends</small><em class="vtap">Tap to see</em></button>
   </div>
   <div class="vseg" role="group" aria-label="Screen size"><button aria-pressed="false" data-s="desk">Desktop</button><button aria-pressed="true" data-s="phone">Phone</button></div>
  </div>
  <p class="vline" data-line>A 2019 theme page. Keyword-stuffed headings, insurance buried in one FAQ line.</p>
  <div class="vstage phone" data-stage>
   <div class="vbrowser"><div class="vchrome"><span class="vdots"><i></i><i></i><i></i></span><span class="vurl">🔒 twolarkscounselinggroup.com/services/couples-therapy</span><a class="vopen" data-open href="${DEMO}/compare/service/before" target="_blank" rel="noopener">Open ↗</a></div>
   <iframe data-frame src="${DEMO}/compare/service/before" title="Couples therapy page, before" loading="lazy"></iframe></div>
  </div>
 </div>
 <div class="vscore"><table><thead><tr><th></th><th>Before</th><th>Redesign only</th><th class="win">+ AEO fixes</th></tr></thead><tbody>
  <tr><th>Pages chasing “couples counseling Columbus”</th><td>3</td><td>3</td><td class="win">1</td></tr>
  <tr><th>Question headings with a direct answer</th><td>0</td><td>0</td><td class="win">9</td></tr>
  <tr><th>FAQs with FAQ markup</th><td>0 of 3</td><td>0 of 4</td><td class="win">9 of 9</td></tr>
  <tr><th>Insurance plans named as text</th><td>0</td><td>10 in a ticker</td><td class="win">24</td></tr>
  <tr><th>Structured data types</th><td>0</td><td>0</td><td class="win">8</td></tr>
 </tbody></table></div>
 <div class="vquote"><div class="vq-ba"><div class="b"><span>Before</span><p>Every relationship goes through ups and downs. At Two Larks Counseling Group our couples counselors in Columbus Ohio are here to help you and your partner.</p></div><div class="a"><span>Redesign + AEO fixes</span><p>Couples therapy, also called marriage counseling, helps two partners see the pattern behind the fights that keep repeating. Two Larks sees couples at our Columbus office and by secure video anywhere in Ohio. We’re in network with 24 insurance plans, including Medicaid and Medicare, and the first step is a free 15-minute call.</p></div></div>
  <figure class="vai"><figcaption>How an AI answer can quote the new page</figcaption><p class="q">Is there a couples therapist in Columbus that takes Medicaid?</p><div class="ans"><p>Yes. Two Larks sees couples at its Columbus office and by secure video anywhere in Ohio. It’s in network with 24 insurance plans, including Medicaid and Medicare, and the first step is a free 15-minute call.</p><span class="cite">twolarks · Couples therapy</span></div></figure></div>
 <p class="vmore">More examples: <a href="${DEMO}/compare/home" target="_blank" rel="noopener">Homepage before and after</a> · <a href="${DEMO}/compare/blog" target="_blank" rel="noopener">Blog before and after</a> · <a href="${DEMO}/" target="_blank" rel="noopener">All examples</a>. Two Larks is a sample practice.</p>`;
const LINES={before:'A 2019 theme page. Keyword-stuffed headings, insurance buried in one FAQ line.','new-look':'The rebrand on its own. Looks current, says about as much as before.',aeo:'Same brand, built so Google and AI tools can find and quote each answer.'};
function viewerWire(){
  const v=document.querySelector('.viewer');if(!v)return;
  const fr=v.querySelector('[data-frame]'),op=v.querySelector('[data-open]'),ln=v.querySelector('[data-line]'),st=v.querySelector('[data-stage]');
  if(window.matchMedia('(min-width:900px)').matches){st.classList.remove('phone');v.querySelectorAll('[data-s]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.s==='desk'))}
  v.querySelectorAll('[data-v]').forEach(b=>b.onclick=()=>{const k=b.dataset.v;b.classList.add('seen');v.querySelectorAll('[data-v]').forEach(x=>x.setAttribute('aria-selected',x===b));fr.src=`${DEMO}/compare/service/${k}`;op.href=fr.src;ln.textContent=LINES[k]});
  v.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>{v.querySelectorAll('[data-s]').forEach(x=>x.setAttribute('aria-pressed',x===b));st.classList.toggle('phone',b.dataset.s==='phone')});
}
const BA_LP=`<div class="lp" data-lp data-state="before">
 <div class="lp-side">
  <div class="lp-toggle" role="tablist" aria-label="Landing page version"><button role="tab" aria-selected="true" data-st="before">Before</button><button role="tab" aria-selected="false" data-st="after">After the audit fixes</button><span class="lp-knob" aria-hidden="true"></span></div>
  <div class="lp-ad"><p class="lp-sp">Sponsored</p><div class="lp-adh"><span class="lp-fav">B</span><span><b>Brightwater Counseling Group</b><small>brightwatercounseling.com</small></span></div><p class="lp-adt">Anxiety Therapy in Denver | Openings This Week</p><p class="lp-add">Licensed therapists for anxiety and panic. Evening and telehealth times. Book a free consult.</p><p class="lp-tap">Someone taps the ad on their phone ↓</p></div>
  <ol class="lp-notes" data-notes></ol>
  <div class="lp-res"><div><span>Cost per lead on phones</span><b data-res>$171</b></div><p data-resline>Phones got 78% of the budget in the sample account.</p></div>
 </div>
 <div class="lp-stage"><div class="lp-phone"><div class="lp-notch"></div><div class="lp-screen">
  <div class="lp-page before" aria-hidden="false">
   <span class="mk" style="top:62px;right:46px" data-n="2">2</span><div class="pb-top"><span class="pb-logo">Brightwater<br><small>Counseling Group</small></span><span class="pb-menu">☰</span></div>
   <div class="pb-hero"><span>Welcome</span></div>
   <span class="mk" style="top:252px" data-n="1">1</span>
   <h3 class="pb-h">Welcome to Brightwater Counseling Group</h3>
   <p class="pb-p">At Brightwater, we believe every person deserves a safe space to explore their thoughts and feelings. Our compassionate team of licensed clinicians is dedicated to walking alongside you on your journey toward healing and growth.</p>
   <p class="pb-p">Founded in 2011, our practice offers a warm, welcoming environment where clients of all backgrounds can feel heard. We take an integrative, client-centered approach that honors your unique story.</p>
   <h4 class="pb-h4">Our Services</h4>
   <ul class="pb-ul"><li>Individual Therapy</li><li>Couples Counseling</li><li>Teen &amp; Adolescent Therapy</li><li>Perinatal Support</li><li>EMDR</li><li>Group Therapy</li></ul>
   <h4 class="pb-h4">Our Philosophy</h4>
   <p class="pb-p">We believe healing happens in relationship. Whether you are navigating a life transition, struggling with relationships, or simply feeling stuck, we are here for you.</p>
   <span class="mk" style="top:860px" data-n="3">3</span>
   <h4 class="pb-h4">Contact Us</h4>
   <div class="pb-form"><i></i><i></i><i></i><i></i><i></i><i class="tall"></i><b>Submit</b></div>
   <p class="pb-foot">Insurance questions? Please call our office.</p>
   <span class="mk" style="top:1150px" data-n="4">4</span>
  </div>
  <div class="lp-page after" aria-hidden="true">
   <div class="pa-call">📞 Call now · free 15-minute consult</div>
   <span class="mk ok" style="top:50px" data-n="1">1</span>
   <div class="pa-top"><span class="pa-logo">Brightwater</span><span class="pa-chip">Openings this week</span></div>
   <h3 class="pa-h">Anxiety therapy in Denver</h3>
   <span class="mk ok" style="top:150px" data-n="2">2</span>
   <p class="pa-p">Evening and telehealth appointments. In network with Aetna, Cigna and Blue Cross Blue Shield.</p>
   <span class="mk ok" style="top:210px" data-n="4">4</span>
   <div class="pa-form"><p>Request a time</p><label>First name<i></i></label><label>Phone<i></i></label><label>Best time to call<i class="sel">Weekday evening ▾</i></label><b>Request a time</b><small>We reply within one business day.</small></div>
   <span class="mk ok" style="top:284px" data-n="3">3</span>
   <h4 class="pa-h4">Who you’ll see</h4>
   <div class="pa-team"><div><span>MR</span><p><b>Maya R., LPC</b><small>Anxiety, panic, CBT</small></p></div><div><span>JT</span><p><b>Jordan T., LCSW</b><small>Anxiety, life transitions</small></p></div></div>
   <h4 class="pa-h4">What the first call looks like</h4>
   <p class="pa-p">A 15-minute call with our intake coordinator. We match you with a therapist and find a time, often the same week.</p>
  </div>
 </div></div><p class="lp-cap">Brightwater is a sample practice. Pages are recreated for illustration.</p></div>
</div>`;
const LP_NOTES={
before:[['1','The page never says anxiety or Denver','The ad promised anxiety therapy in Denver. The page opens with a welcome message.'],['2','No way to call from the top','Phone visitors had to scroll to the footer to find a number.'],['3','The form is 2.5 screens down','Most phone visitors never scrolled that far.'],['4','Insurance is a dead end','The only mention says to call the office.']],
after:[['1','Tap-to-call stays on screen','One tap starts a call, and calls are tracked as leads.'],['2','The headline matches the ad','Anxiety therapy in Denver, the same words the person searched.'],['3','A short form above the fold','Three fields, visible without scrolling.'],['4','Insurance in the first lines','The plans people ask about, named up front.']]};
function lpWire(){
  const r=document.querySelector('[data-lp]');if(!r)return;
  const notes=r.querySelector('[data-notes]'),res=r.querySelector('[data-res]'),rl=r.querySelector('[data-resline]');
  let auto=true,t;
  const set=st=>{r.dataset.state=st;r.querySelectorAll('[data-st]').forEach(b=>b.setAttribute('aria-selected',b.dataset.st===st));
    r.querySelectorAll('.lp-page').forEach(p=>p.setAttribute('aria-hidden',!p.classList.contains(st)));
    notes.innerHTML=LP_NOTES[st].map(([n,h,d])=>`<li class="${st}"><span class="n">${n}</span><div><b>${esc(h)}</b><p>${esc(d)}</p></div></li>`).join('');
    res.textContent=st==='before'?'$171':'Goal: $89';rl.textContent=st==='before'?'Phones got 78% of the budget in the sample account.':'Computers already got leads for $89 in the same account. The fixes aim to close that gap.';
    r.querySelector('.lp-screen').scrollTop=0;};
  r.querySelectorAll('[data-st]').forEach(b=>b.onclick=()=>{auto=false;clearInterval(t);set(b.dataset.st)});
  r.querySelector('.lp-screen').addEventListener('pointerdown',()=>{auto=false;clearInterval(t)});
  set('before');
  if(!window.matchMedia('(prefers-reduced-motion:reduce)').matches){
    const io=new IntersectionObserver(es=>{if(es[0].isIntersecting&&auto&&!t){t=setInterval(()=>{if(auto)set(r.dataset.state==='before'?'after':'before')},6000)}},{threshold:.4});io.observe(r);}
}

const BA_PHONE=`<div class="ba phones">
  <div class="side before"><span class="pill p-high">Before</span><p class="kick">What a phone saw after tapping the ad</p>
    <div class="phone"><div class="pbar">☰ Menu</div><div class="pimg"></div><div class="pline w90"></div><div class="pline w70"></div><div class="pline w80"></div><div class="pline w60"></div><div class="pline w90"></div><div class="pline w50"></div><div class="pnote">Intake form starts 2.5 screens down. No call button.</div></div>
    <p class="res bad">$171 per lead on phones</p></div>
  <div class="side after"><span class="pill p-ok">After</span><p class="kick">Same page with the audit’s fixes</p>
    <div class="phone"><div class="pcall">📞 Call now · free 15-min consult</div><div class="ph">Anxiety therapy in Denver</div><div class="pline w80"></div><div class="pform"><span></span><span></span><span></span><b>Request a time</b></div><div class="pnote ok">Form above the fold. Calls tracked as leads.</div></div>
    <p class="res good">Goal: closer to the $89 computers get</p></div>
  </div>`;
const BA={
ai:{eyebrow:'Before and after',h:'One page, three ways',intro:'Two Larks is a sample Columbus practice that takes 24 insurance plans. Flip between the original page, a new look on its own, and the new look built so AI can quote it.',body:BA_SITE,link:['See the full interactive demo','https://demos.marketinglmr.com/compare/service']},
seo:{eyebrow:'Before and after',h:'One page, three ways',intro:'Two Larks is a sample Columbus practice with three pages chasing the same search. Flip between the original, a new look on its own, and the version built so Google and AI can tell what it is about.',body:BA_SITE,link:['See the full interactive demo','https://demos.marketinglmr.com/compare/service']},
google:{eyebrow:'Before and after',h:'Same ad, two landing pages',intro:'Most of a therapy practice’s ad budget goes to phones. Here’s what a phone visitor saw after tapping the sample practice’s ad, and the page the audit asked for.',body:BA_LP,link:null}
}[KEY];

/* ---------- FAQ ---------- */
const COMMON=[
 ['Is the free score free?','Yes. No card and no sales call. You see your score on the page, and we email you a copy.'],
 ['How long does the full audit take?','2 to 5 business days. An LMR strategist reviews it before it reaches you.'],
 ['Is this a subscription?',`No. The ${NAME} is a one-time $${PRICE}. You can add the other audits now or later.`],
 ['Who makes the fixes?','You decide. Each fix lists how long it takes and who usually does it, so you can do it yourself, give it to your web person, or ask LMR to handle it.']
];
const FAQ={
ai:[['Which AI assistants do you check?','ChatGPT, Gemini, Perplexity and Claude. We ask each one the questions a client in your area would ask, then count who gets named.'],...COMMON],
seo:[['Will you change anything on my site?','No. We only read your public pages, the same way Google does. Nothing on your site changes.'],...COMMON],
google:[['Do you need access to my Google Ads account?','Not for the free score. It’s 8 questions. For the full audit we ask for read-only access, so nothing in your account can change.'],...COMMON]
}[KEY];

/* ---------- render ---------- */
function vidWire(){
  const v=document.querySelector('.vbox video');if(!v)return;
  const box=v.parentNode;
  const pick=()=>{const k=window.matchMedia('(min-width:900px)').matches?'desktop':'vertical';if(v.dataset.k===k)return;v.dataset.k=k;
    v.poster=`/audits/videos/lmr-${VID}-audit-${k}-poster.jpg?v=3`;v.src=`/audits/videos/lmr-${VID}-audit-${k}.mp4?v=3`;
    if(!window.matchMedia('(prefers-reduced-motion:reduce)').matches)v.play().catch(()=>{v.controls=true})};
  v.addEventListener('error',()=>{box.classList.remove('has-video');box.innerHTML='<button class="play" aria-label="Play">▶</button><span class="vlabel">Watch · 30 seconds</span><span class="vnote">Video coming soon</span>'});
  if(window.matchMedia('(prefers-reduced-motion:reduce)').matches){v.removeAttribute('autoplay');v.controls=true}
  pick();window.matchMedia('(min-width:900px)').addEventListener('change',pick);
}
function stats(){return `<section class="sec stats"><div class="w"><div class="scards">${STATS.map(([n,l,d,s])=>`<div class="scard"><div class="sn">${esc(n)}</div><b>${esc(l)}</b><p>${esc(d)}</p><small>${esc(s)}</small></div>`).join('')}</div></div></section>`}
function video(){return `<section class="vid"><div class="w"><div class="vgrid">
  <div class="vbox has-video"><iframe class="motion" src="/audits/motion/${VID}.html?v=7&${window.matchMedia('(prefers-reduced-motion:reduce)').matches?'t=6':'play'}" title="30-second overview of the ${esc(NAME)}" loading="lazy" scrolling="no" tabindex="-1"></iframe></div>
  <div><p class="eyebrow">In 30 seconds</p><h2 style="margin:8px 0 10px">${KEY==='google'?'What we look for in a therapy Google Ads account':KEY==='seo'?'What we check on a therapy practice website':'How AI decides which therapist to name'}</h2><p class="intro" style="margin:0">${KEY==='google'?'The first thing we open, and the three settings that cost practices the most.':KEY==='seo'?'The settings that hide pages from Google, and the fixes that move a page onto page one.':'Where AI gets its answers, and what your pages need so it can quote you.'}</p></div>
 </div></div></section>`}
function how(){return `<section class="sec cream" id="how"><div class="w">
  <p class="eyebrow">How it works</p><h2 style="margin-top:8px">Free to see the problems. $${PRICE} for every fix.</h2>
  <div class="steps3">${STEPS.map(([h,p,v],i)=>`<div class="s3"><div class="vis" ${v==='score'?'data-score-slot':''}>${v==='score'?'':v}</div><div class="txt"><span class="num">${i+1}</span><h3>${esc(h)}</h3><p>${esc(p)}</p></div></div>`).join('')}</div>
 </div></section>`}
function ba(){return `<section class="sec sky" id="before-after"><div class="w">
  <p class="eyebrow">${esc(BA.eyebrow)}</p><h2 style="margin-top:8px">${esc(BA.h)}</h2><p class="intro">${esc(BA.intro)}</p>
  ${BA.body}
  ${BA.link?`<p style="margin-top:18px"><a class="btn ghost" href="${BA.link[1]}" target="_blank" rel="noopener">${esc(BA.link[0])} ↗</a></p>`:''}
 </div></section>`}
function faq(){return `<section class="sec" id="faq"><div class="w narrow"><p class="eyebrow">Questions</p><h2 style="margin-top:8px">Before you start</h2>
  <div class="faq" style="margin-top:14px">${FAQ.map(([q,a],i)=>`<details ${i===0?'open':''}><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}</div></div></section>`}
function next(){return `<section class="sec close"><div class="w">
  <h2 style="color:#fff;max-width:none;text-align:center">See your score tonight. Decide tomorrow.</h2>
  <div class="next3">${[['1','Get your free score','About 2 minutes, on your phone.'],['2','Read it when you’re ready','A copy waits in your inbox.'],['3','Get the fixes if you want them',`$${PRICE}, one time.`]].map(([n,h,p])=>`<div><span class="num">${n}</span><b>${esc(h)}</b><p>${esc(p)}</p></div>`).join('')}</div>
  <div style="text-align:center;margin-top:26px"><button class="btn green" data-r3-score style="min-width:min(100%,360px)">Get my free score</button></div>
 </div></section>`}

document.addEventListener('DOMContentLoaded',()=>{
  const hero=document.querySelector('.hero');if(!hero)return;
  /* hero: problem visual replaces the score preview; preview moves to step 1 */
  const preview=hero.querySelector('.preview');
  const wrap=document.createElement('div');wrap.className='hvis';wrap.innerHTML=HERO;
  preview.replaceWith(wrap);
  const cta=hero.querySelector('.cta');
  const offers=document.createElement('ul');offers.className='offers';offers.innerHTML=OFFERS.map(o=>`<li>${esc(o)}</li>`).join('');
  cta.after(offers);
  hero.insertAdjacentHTML('afterend',video()+stats());
  /* swap how it works */
  const oldHow=document.getElementById('how');oldHow.insertAdjacentHTML('afterend',how());oldHow.remove();
  
  /* before/after after the sample, FAQ + close before the email box */
  document.getElementById('sample').insertAdjacentHTML('afterend',ba());viewerWire();lpWire();
  document.getElementById('more').insertAdjacentHTML('afterend',faq()+next());
  /* nav */
  const nav=document.querySelector('.tb nav');if(nav)nav.innerHTML='<a href="#how">How it works</a><a href="#sample">Sample audit</a><a href="#before-after">Before and after</a><a href="#price">Price</a><a href="#faq">FAQ</a>';
  /* sticky bar only when no other score button is on screen */
  const sticky=document.querySelector('.sticky');
  if(sticky){const tg=[...document.querySelectorAll('.hero .cta, .sec.close, #price')];
    const upd=()=>{const H=innerHeight;const any=tg.some(el=>{const r=el.getBoundingClientRect();return r.bottom>0&&r.top<H-70});sticky.classList.toggle('show',!any&&scrollY>200)};
    addEventListener('scroll',upd,{passive:true});addEventListener('resize',upd);upd();}
  /* new buttons reuse the existing free score drawer */
  const opener=hero.querySelector('[data-open-score]');
  document.querySelectorAll('[data-r3-score]').forEach(b=>b.onclick=e=>{e.preventDefault();opener.click()});
});
})();
