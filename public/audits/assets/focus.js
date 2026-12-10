/* Round 2 mockups: one landing page per audit (AI Visibility, Core SEO, Google Ads).
   Each page sets <body data-audit="ai|seo|google">. The other two audits show up as add-ons.
   Sample numbers come from the live sample audit (Brightwater Counseling Group). */
(function(){
const $=(s,r=document)=>r.querySelector(s);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const BUNDLE=350;

const A={
ai:{
  name:'AI Visibility Audit',short:'AI Visibility',price:150,file:'/audits/ai-visibility.html',
  pitch:'Whether ChatGPT, Gemini, Perplexity and Claude recommend your practice, who they name instead, and what to change.',
  stat:'54%',statLine:'of therapy practices never get named by AI.',
  hero:{big:'54%',h1:'of therapy practices never get named by AI.',
    lede:'Is yours one of them? See how often ChatGPT, Gemini, Perplexity and Claude name your practice. Free, about 2 minutes.',
    cta:'Get my free AI score',src:'From LMR’s 2026 report on 72 mental health practices.'},
  preview:{score:25,label:'AI Visibility',sub:'Named in 3 of 12 questions',issues:[['high','4 practices get named before yours','For "anxiety therapist near me", every assistant named someone else.'],['high','Your insurance page doesn’t give AI an answer','Assistants told people to "call to confirm" instead.']]},
  free:['Your AI visibility score out of 100','How many of 12 real questions name your practice','How many other practices AI names ahead of you','Every problem we find, ranked by impact'],
  paid:['Step-by-step fixes for every problem','Answers written for each question you’re missing','Which competitor AI picks, and why','Time and owner for each fix'],
  sample:{score:10,word:'Weak',label:'AI Visibility',
    lead:'We asked ChatGPT, Gemini, Perplexity and Claude 12 questions a Denver client would ask. Brightwater was named in 8 of 48 answers, almost all about couples and new parents. Lakeview Wellness Center was named in 69%.',
    kpis:[['Named in','8 of 48'],['Top competitor','69%'],['Website cited','2 of 48'],['AI assistants','4']],
    result:'56% more visits and 64% more leads from AI assistants, seen across LMR clients this quarter.'},
  fixes:[
    ['Answer the question at the top of each service page','Urgent','2 to 3 hours · You','Puts your own pages behind 9 of the 12 questions','In the answers that named Lakeview or Cedar Path, the assistant quoted their service pages, which open by saying who it’s for, where, and how to start. Brightwater’s pages open with a welcome message, so AI has nothing to quote.',['Open each service page with one plain sentence: who it’s for, where, and how to start.','Add a short paragraph that answers the exact question clients ask, such as "Is there an EMDR therapist in Denver?"','List the clinicians who offer it, with their credentials.']],
    ['Unhide the EMDR and teen pages','Urgent','2 min per page · You','Makes you eligible for the EMDR and teen questions on every AI','Both pages are set to be hidden from search, so no assistant can read or cite them. Every EMDR and teen answer named a practice with a page on that exact service.',['Switch both pages back to "show in search results".','Link to them from the homepage and the services menu.']],
    ['Fix the insurance page so AI can answer "do they take my plan"','High','30 min · Your web person','Lets AI answer insurance questions with your name in them','The insurance page returns an error, so assistants say "call to confirm" for Brightwater while naming Lakeview’s published plan list.',['Restore the page, or redirect it to a working one.','List every in-network plan by name, plus the sliding scale.','Add the plan names to each service page too.']],
    ['Add FAQ answers written the way people ask AI','Medium','1 to 2 hours · You','Gives AI a quotable answer from you for 5 questions','For sliding-scale, online and men’s therapy questions, every answer quoted a page with a direct one-paragraph answer to that exact question.',['Add the suggested answers from "Questions to win" to the FAQ, one question per heading.','Link each answer to the matching service page.']],
    ['Add structured data so AI can read your practice details','Medium','1 hour · Your web person','Hands AI your services, location and insurance in a format it reads directly','Lakeview’s site marks up its services, address and FAQs. Brightwater’s site has none, so AI has to guess.',null],
    ['Use one practice name across your site','Low','30 min · You','Stops AI mixing you up with other businesses','Your site names the practice 3 different ways, and Claude confused Brightwater with a recovery center in Arizona.',null]
  ],
  check:['Reading your website','Asking ChatGPT 12 questions a client would ask','Asking Gemini, Perplexity and Claude the same 12','Counting who gets named, and in what order','Checking the pages AI cites for your area'],
  result:{score:25,passed:'Named in 3 of 12 questions',issues:[
    ['high','AI named 4 other practices ahead of you','For 9 of 12 questions, none of the 4 assistants mentioned your practice.','The pages they have that you don’t, and what each one says'],
    ['high','Your service pages don’t answer the question up top','AI quotes pages that open with who it’s for and how to start. Yours open with a welcome message.','The first two sentences to add to each service page, written for you'],
    ['high','AI can’t tell which insurance you take','Two assistants told people to call and confirm instead of naming you.','The exact list format AI reads, and where to put it'],
    ['med','Your practice name differs across your site','Your name is written 3 different ways on your own pages.','The one version to use, and where to change it'],
    ['med','Your site has no structured data','AI reads services, location and insurance straight from this markup. Your site has none.','The markup to add, written for your pages']]},
},
seo:{
  name:'Core SEO Audit',short:'Core SEO',price:150,file:'/audits/seo.html',
  pitch:'A full crawl of your site. Every technical and on-page issue holding back your rankings, ranked by priority.',
  stat:'62',statLine:'fixes on one practice website, including 2 service pages hidden from Google.',
  hero:{pre:'It takes',big:'2 minutes',h1:'to see what’s keeping your practice off page one.',
    lede:'Enter your website. We check it against what ranks for therapy practices and show you every problem we find, free.',
    cta:'Get my free SEO score',src:'We only read your public pages. Nothing on your site changes.'},
  preview:{score:58,label:'Site Health',sub:'14 problems found',issues:[['high','A service page is hidden from Google','It’s in your menu, but search engines are told to skip it.'],['med','6 pages share the same title','Google can’t tell them apart, so it may show the wrong one.']]},
  free:['Your site health score out of 100','Every broken page and hidden page we find','Which pages are slow on a phone','Every problem we find, ranked by impact'],
  paid:['A full crawl of every page, not a sample','Step-by-step fixes, with suggested titles and descriptions written for you','The keywords you’re closest to page one for','Time and owner for each fix'],
  sample:{score:80,word:'Strong',label:'Site Health',
    lead:'We checked 118 pages and found 62 fixes, starting with 3 broken links and 2 pages Google has been told to ignore by mistake. The service pages rank well locally. Most of the upside is in pages nobody links to and titles that get cut off in search results.',
    kpis:[['Pages checked','118'],['Fixes found','62'],['Keywords on page one','37'],['Urgent fixes','2']],
    result:'Up to 300% more organic leads, seen at practices like this one after making these fixes.'},
  fixes:[
    ['Let Google index 2 service pages','Urgent','2 min per page · You','Puts the EMDR page in front of 320 searches a month','/services/emdr-therapy/ and /services/teen-counseling/ are in the menu but tell Google not to show them. Usually a leftover setting from building the site.',['Open each page’s SEO settings.','Switch "Allow search engines to show this page" back on.','Ask Google to recrawl both pages in Search Console.']],
    ['Fix 3 broken internal links','Urgent','5 min per link · You','No more dead ends for visitors ready to book','/insurance-we-accept/ is broken and linked from 6 pages, including the FAQ. Two more broken pages are linked from the team and services pages.',['Open the page in the "Linked from" column and find the link.','Point it at the right live page, or remove it.','If the page moved, add a 301 redirect from the old address.']],
    ['Link to 9 orphaned pages','High','5 min per page · You','Tells Google these pages matter','The anxiety and perinatal service pages are in the sitemap, but no page on the site links to them.',['Add a link to each one from a related service page or blog post.','Use the page’s topic as the link text.']],
    ['Give 6 pages their own title','High','2 min per page · You','Google shows the right page for each search','Individual, couples and teen pages all use "Therapy Services | Brightwater Counseling".',['Copy the suggested title into each page’s SEO title field. Example: "Couples Therapy in Denver | Brightwater Counseling".']],
    ['Push 5 keywords onto page one','Medium','1 to 2 hours · You','"therapist denver" alone gets 2,900 searches a month','You rank #11 to #18 for these. Page one gets over 90% of clicks.',null],
    ['Write meta descriptions for 7 pages','High','2 min per page · You','More people click your result in Google','Without one, Google grabs random text from the page.',null]
  ],
  check:['Loading your homepage','Finding your pages from your sitemap and menu','Checking each page for broken links and hidden pages','Timing pages on a phone','Reading titles, descriptions and headings'],
  result:{score:58,passed:'21 of 35 checks passed',issues:[
    ['high','A service page is hidden from Google','One page in your menu tells search engines not to show it.','Which page, and the exact setting to switch off'],
    ['high','4 links on your site lead to pages that don’t load','Visitors hit a dead end, and Google wastes its visit.','The broken links, where they are, and where each should point'],
    ['med','6 pages share the same title','Google can’t tell them apart, so it may show the wrong one.','A new title for each page, written for you'],
    ['med','3 pages take over 4 seconds on a phone','Most people on a phone leave before a slow page finishes loading.','Which files to shrink, in order'],
    ['med','Your homepage has no main heading','Google and visitors can’t tell what the page is about at a glance.','The heading to add']]},
},
google:{
  name:'Google Ads Audit',short:'Google Ads',price:200,file:'/audits/google-ads.html',
  pitch:'Where your ad budget goes, which searches waste it, and the settings to change first.',
  stat:'Up to 2x',statLine:'the leads from the same Google Ads budget, at practices that made the fixes.',
  hero:{pre:'Therapy practice owners saw',big:'up to 2x',h1:'more leads after using this audit.',
    lede:'Is your budget going to searches that turn into clients? Get your free Google Ads score in about 2 minutes.',
    cta:'Get my free Google Ads score',src:'LMR clients cut cost per lead 8 to 53% after making these fixes. At the same budget, that’s up to 2x the leads.'},
  preview:{score:52,label:'Account Health',sub:'5 problems found',issues:[['high','Job and hotline searches can click your ads','These clicks cost the same as a real client search.'],['high','Phone visitors have no fast way to call you','Most therapy searches happen on phones.']]},
  free:['Your account health score out of 100','Every setup problem we find','Which problems cost the most','Your answers emailed to you'],
  paid:['A strategist reviews your live account (read-only)','The searches you paid for that never became clients, with costs','Cost per lead by ad group, and where to move budget','Step-by-step fixes with time and owner'],
  sample:{score:64,word:'Fair',label:'Account Health',
    lead:'Over the last 30 days the account spent $4,830 and produced 34 leads, about $142 each. Most of the gap to the best ad group comes from exclusions that block people who convert well, phone visitors landing on pages built for computers, and about $640 a month on searches that can’t become clients.',
    kpis:[['Spent, 30 days','$4,830'],['Leads','34'],['Cost per lead','$142'],['Spent, no leads','$1,214']],
    result:'8% to 53% lower cost per new client inquiry, seen at practices like this one after making these fixes.'},
  fixes:[
    ['Remove the income and age exclusions blocking leads','Urgent','10 min · You','About 3 to 5 more leads a month, same budget','Lower 50% household income produced 23 leads at $61 each before it was excluded on Aug 14. Since then cost per lead rose from $118 to $142.',['Go to Campaigns > Audiences, keywords and content > Demographics.','Under Household income, re-include "Lower 50%" and "41–50%".','Under Age, re-include 18–24 and 65+.','Check back in 30 days. Only re-exclude a group that spent over $300 with no leads.']],
    ['Add tap-to-call to the landing pages phones see','Urgent','1 to 2 hours · Your web developer','Brings phone cost per lead closer to the $89 computers get','Phones took 78% of spend at $171 per lead. The intake form starts 2.5 screens down on a phone.',['Add a sticky "Call now" button to the top of both ad landing pages on mobile.','Remove the full site menu on those pages so the form is the only next step.','Move the intake form above the fold on mobile.','Add a "Calls from website" conversion in Google Ads.']],
    ['Stop paying for 15 searches that never turn into leads','Urgent','20 min · You','Keeps about $640 a month for searches that convert','$1,214 in 30 days went to searches with clicks but no leads, like "therapist jobs denver" and "crisis hotline".',['Open Insights and reports > Search terms.','Add the irrelevant searches as campaign-level negative keywords.','Save them as a shared list so new campaigns inherit them.']],
    ['Turn off AI Max matching in Individual Therapy','High','20 min · You','Cuts $214-a-lead traffic, keeps the 6 searches that converted','AI Max matched searches spent $1,284 over 60 days for 6 leads. Keyword-matched traffic in the same group cost $109 per lead.',['Add the 6 converting AI Max searches as exact-match keywords first.','Then switch off search-term matching for this ad group only.','Leave AI Max on in Anxiety Therapy, where it’s performing.']],
    ['Turn off Final URL expansion','Medium','5 min · You','Stops about $600 a month going to pages with no form','Google-chosen pages took $612 in 30 days for 1 lead. One blog post alone took $238.',null],
    ['Correct 9 settings','High','30 min · You','Includes location targeting and a disapproved asset','The location option includes people outside the area, and auto-apply recommendations are on.',null]
  ],
}
};
const ORDER=['ai','seo','google'];

/* ---------------- page ---------------- */
const KEY=document.body.dataset.audit||'ai';
const P=A[KEY];
const OTHERS=ORDER.filter(k=>k!==KEY);

function mockbar(){
  const b=document.createElement('div');b.className='mockbar';
  b.innerHTML=`<b>Mockup round 2</b><span>One page per audit:</span><span class="seg">${ORDER.map(k=>`<a href="${A[k].file}" class="${k===KEY?'on':''}">${A[k].short}</a>`).join('')}</span><span><a href="/audits/index.html">All mockups</a></span>`;
  document.body.prepend(b);
}
function dialHTML(v,size){const c=v>=75?'var(--green)':v>=50?'var(--amber)':'var(--red)';return `<div class="dial" style="--v:${v};--c:${c}${size?`;width:${size}px;height:${size}px`:''}"><div${size?` style="width:${size-26}px;height:${size-26}px"`:''}><span><b>${v}</b><small>of 100</small></span></div></div>`}
function word(v){return v>=75?['Good','p-ok']:v>=50?['Fair','p-med']:['Needs work','p-high']}
function lockIssue(l,t,w,f){return `<li class="issue"><div class="row"><b>${esc(t)}</b><span class="pill ${l==='high'?'p-high':'p-med'}">${l==='high'?'High':'Medium'}</span></div>${w?`<div class="why">${esc(w)}</div>`:''}<div class="lock">🔒 <span><b>How to fix:</b> <span class="blur">${esc(f||'the exact steps for your practice')}</span></span></div></li>`}

function topbar(){
  return `<header class="tb"><div class="w"><a class="logo" href="${P.file}">LMR<small>${esc(P.name)}</small></a>
  <nav><a href="#how">How it works</a><a href="#sample">Sample audit</a><a href="#price">Price</a><a href="#more">Other audits</a></nav>
  <button class="btn green" data-open-score>${esc(P.hero.cta)}</button></div></header>`;
}
function hero(){
  const h=P.hero,pv=P.preview,[w,wc]=word(pv.score);
  return `<section class="hero"><div class="w grid">
   <div>
    <p class="eyebrow">LMR ${esc(P.name)}</p>
    <h1 class="hl">${h.pre?`<span class="pre">${esc(h.pre)}</span>`:''}<span class="num">${esc(h.big)}</span> <span class="rest">${esc(h.h1)}</span></h1>
    <p class="lede">${esc(h.lede)}</p>
    <div class="cta"><button class="btn green block" data-open-score>${esc(h.cta)}</button></div>
    <p class="fine">Free · a copy goes to your inbox · no sales call</p>
    <p class="src">${esc(h.src)}</p>
   </div>
   <div class="preview" aria-label="Example of a free score">
    <span class="pill p-blue tag">What your free score looks like</span>
    <div class="head" style="margin-top:8px">${dialHTML(pv.score,96)}<div><p class="eyebrow" style="color:var(--blue);margin:0 0 4px">${esc(pv.label)}</p><b style="font-size:18px">${esc(pv.sub)}</b><div style="margin-top:6px"><span class="pill ${wc}">${w}</span></div></div></div>
    <ul class="issues" style="margin-top:8px">${pv.issues.map(i=>lockIssue(i[0],i[1],i[2])).join('')}</ul>
    <p class="tiny mute" style="margin:10px 2px 0">You see every problem free. The fixes come with the paid audit.</p>
   </div>
  </div></section>`;
}
function how(){
  return `<section class="sec cream" id="how"><div class="w">
   <p class="eyebrow">How it works</p>
   <h2 style="margin-top:8px">See what’s wrong for free. Pay only if you want the fixes.</h2>
   <div class="two">
    <div class="stepcard free"><span class="num">1</span><h3>Free score, about 2 minutes</h3><p class="small mute" style="margin:0">${KEY==='google'?'Answer 8 yes or no questions about your account.':'Enter your website. We run the check while you wait.'}</p><ul>${P.free.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div>
    <div class="stepcard paid"><span class="num">2</span><h3>The full ${esc(P.name)}, $${P.price}</h3><p class="small mute" style="margin:0">Reviewed by an LMR strategist. Ready in 2 to 5 business days.</p><ul>${P.paid.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div>
   </div>
  </div></section>`;
}

/* ---------- sample visuals, one set per audit ---------- */
function visualsAI(){
  const Q=[['best couples therapist in denver','1101'],['marriage counseling denver, takes insurance','1010'],['perinatal therapist near me denver','1010'],['good therapist in denver for anxiety','0001'],['emdr therapy denver','0000'],['therapist for teenager denver','0000'],['affordable therapy denver sliding scale','0000'],['online therapist colorado','0000'],['therapist who takes aetna denver','0000'],['dbt group denver','0000'],['therapist for men denver','0000'],['grief counselor denver','0000']];
  const comp=[['Lakeview Wellness Center',33],['Cedar Path Counseling',22],['Mile High Mind Studio',19],['Northside Therapy Collective',14],['Front Range Community Clinic',11],['Brightwater (this practice)',8,1]];
  return `<div class="panel"><h3>Who AI named, question by question</h3><p class="small mute" style="margin:0">12 questions a Denver client would ask, sent to 4 AI assistants. Green means Brightwater was named.</p>
   <div class="qgrid"><span></span><span class="h">GPT</span><span class="h">Gem</span><span class="h">Perp</span><span class="h">Cla</span>${Q.map(([q,m])=>`<span class="q" title="${esc(q)}">${esc(q)}</span>${[...m].map(x=>`<span class="dot ${x==='1'?'y':''}"></span>`).join('')}`).join('')}</div>
   <div class="legend"><span><i class="dot y"></i>Named</span><span><i class="dot"></i>Not named</span></div></div>
  <div class="panel"><h3>Who AI recommends instead</h3><p class="small mute" style="margin:0">Times each practice was named, out of 48 answers.</p>
   <div class="bars">${comp.map(([n,v,me])=>`<div class="bar ${me?'me':''}"><span>${esc(n)}</span><span>${v} of 48</span><div class="t"><i style="width:${v/48*100}%"></i></div></div>`).join('')}</div></div>
  <div class="panel"><h3>What AI says when asked about Brightwater by name</h3>
   <div class="quote">I don’t have much detailed information about Brightwater Counseling Group. There is a Brightwater Recovery center in Arizona that focuses on addiction treatment, which may be a different organization.<cite>Claude, asked "Is Brightwater Counseling Group good?"</cite></div>
   <div class="quote">I couldn’t confirm which plans Brightwater accepts. Their insurance page didn’t load.<cite>Perplexity, asked "Does Brightwater Counseling take insurance?"</cite></div></div>
  <div class="panel"><h3>A question to win, with the answer written for you</h3><p class="small mute" style="margin:0 0 8px">Every audit includes ready-to-paste answers for the questions you’re missing. One of 12:</p>
   <p style="font-weight:700;margin:0 0 6px">"best couples therapist in denver" → /services/couples-therapy/</p>
   <div class="quote" style="border-left-color:var(--green)">Brightwater Counseling Group is a Denver practice that specializes in couples therapy, using the Gottman Method and Emotionally Focused Therapy. Sessions are in person or by telehealth anywhere in Colorado, with evening times available. Book a free 15-minute consult to be matched with the right therapist.</div></div>`;
}
function visualsSEO(){
  return `<div class="panel"><h3>Pages bringing in search traffic</h3><p class="small mute" style="margin:0">Estimated monthly visits from Google, and the search that brings the most.</p>
   <div class="scroll"><table class="tbl"><thead><tr><th>Page</th><th class="r">Visits / mo</th><th>Top search</th><th class="r">Position</th></tr></thead><tbody>
   <tr><td><code>/</code></td><td class="r">410</td><td>counseling denver</td><td class="r">#6</td></tr>
   <tr><td><code>/services/couples-therapy/</code></td><td class="r">186</td><td>couples therapy denver</td><td class="r">#4</td></tr>
   <tr><td><code>/blog/postpartum-depression-vs-baby-blues/</code></td><td class="r">154</td><td>baby blues vs postpartum depression</td><td class="r">#9</td></tr>
   <tr><td><code>/services/anxiety-therapy-denver/</code></td><td class="r">92</td><td>anxiety therapist denver</td><td class="r">#7</td></tr>
   <tr class="hot"><td><code>/services/emdr-therapy/</code></td><td class="r">0</td><td>emdr therapy denver (320 / mo)</td><td class="r"><b style="color:var(--red)">Hidden</b></td></tr>
   </tbody></table></div></div>
  <div class="panel"><h3>Keywords one push from page one</h3><p class="small mute" style="margin:0">Page one gets over 90% of clicks. These already rank on page two.</p>
   <div class="scroll"><table class="tbl"><thead><tr><th>Search</th><th class="r">Position</th><th class="r">Searches / mo</th></tr></thead><tbody>
   <tr><td>therapist denver</td><td class="r">#12</td><td class="r">2,900</td></tr>
   <tr><td>marriage counseling denver</td><td class="r">#13</td><td class="r">720</td></tr>
   <tr><td>online therapy colorado</td><td class="r">#18</td><td class="r">590</td></tr>
   <tr><td>teen therapist denver</td><td class="r">#14</td><td class="r">260</td></tr>
   <tr><td>postpartum therapist denver</td><td class="r">#11</td><td class="r">170</td></tr>
   </tbody></table></div></div>
  <div class="panel"><h3>Titles Google cuts off</h3><p class="small mute" style="margin:0">Google shows about 60 characters. Each audit writes the replacement for you.</p>
   <div class="scroll"><table class="tbl"><thead><tr><th>Current title</th><th class="r">Length</th></tr></thead><tbody>
   <tr><td>Perinatal &amp; Postpartum Counseling Services in Denver, Colorado | Brightwater Counseling Group</td><td class="r">91</td></tr>
   <tr><td>How to Know When It’s Time to Start Couples Counseling (And What to Expect) | Brightwater</td><td class="r">88</td></tr>
   <tr><td>Postpartum Depression vs Baby Blues: What New Parents Should Know | Brightwater Counseling</td><td class="r">86</td></tr>
   </tbody></table></div></div>`;
}
function visualsGoogle(){
  const g=[['Anxiety Therapy',88,'14 leads','good'],['Couples Therapy',152,'7 leads'],['Individual Therapy',180,'9 leads'],['Teen Therapy',183,'3 leads'],['EMDR',368,'1 lead','bad']];
  const w=[['free therapy near me','$64.20'],['therapist jobs denver','$58.75'],['lakeview wellness center','$51.30'],['5 signs you need therapy','$47.88'],['how to become a counselor','$44.12'],['crisis hotline','$39.60'],['online therapy cheap','$38.04'],['cedar path counseling reviews','$33.91']];
  return `<div class="panel"><h3>Cost per lead by ad group</h3><p class="small mute" style="margin:0">Last 30 days. Same account, same budget, four times the cost from best to worst.</p>
   <div class="bars">${g.map(([n,v,l,c])=>`<div class="bar ${c||''}"><span>${n} · <span class="mute">${l}</span></span><b>$${v}</b><div class="t"><i style="width:${v/368*100}%"></i></div></div>`).join('')}</div></div>
  <div class="panel"><h3>Phones cost almost twice as much per lead</h3>
   <div class="bars"><div class="bar bad"><span>Phones · <span class="mute">78% of spend, 22 leads</span></span><b>$171</b><div class="t"><i style="width:100%"></i></div></div><div class="bar good"><span>Computers · <span class="mute">12 leads</span></span><b>$89</b><div class="t"><i style="width:52%"></i></div></div></div>
   <p class="small" style="color:var(--slate);margin:12px 0 0">The intake form starts 2.5 screens down on a phone, with no call button.</p></div>
  <div class="panel"><h3>Searches paid for that never became clients</h3><p class="small mute" style="margin:0">8 of the 15 in this audit. $1,214 in 30 days in total.</p>
   <div class="scroll"><table class="tbl"><thead><tr><th>Search</th><th class="r">Cost, 30 days</th></tr></thead><tbody>${w.map(([s,c])=>`<tr><td>${esc(s)}</td><td class="r">${c}</td></tr>`).join('')}</tbody></table></div></div>`;
}
function fixList(){
  return `<div class="panel"><h3>The fix list</h3><p class="small mute" style="margin:0">Ranked by what helps most. Tap any fix to open it.</p>
  <div class="fixes">${P.fixes.map((f,i)=>{
    const [t,lvl,eff,imp,why,steps]=f;const pc=lvl==='Urgent'?'p-high':lvl==='High'?'p-med':'p-blue';
    return `<details class="fix" ${i<2?'open':''}><summary><span class="n">${i+1}</span><span><b>${esc(t)}</b><span class="tiny mute" style="display:block">${esc(eff)}</span></span><span class="pill ${pc}">${esc(lvl)}</span></summary>
    <div class="body"><p class="why">${esc(why)}</p>${steps?`<ol>${steps.map(s=>`<li>${esc(s)}</li>`).join('')}</ol>`:`<div class="lock" style="margin-top:4px">🔒 <span>Steps, time and owner are in the full audit.</span></div>`}<div class="meta"><span>Expected result: <b>${esc(imp)}</b></span></div></div></details>`}).join('')}</div>
  <p class="small mute" style="margin:12px 0 0">The full sample has ${KEY==='seo'?'62 fixes':KEY==='ai'?'6 fixes and 12 written answers':'10 fixes'}. Your audit covers your own ${KEY==='google'?'account':'practice'} the same way.</p></div>`;
}
function sample(){
  const s=P.sample,[w,wc]=word(s.score);
  const vis=KEY==='ai'?visualsAI():KEY==='seo'?visualsSEO():visualsGoogle();
  return `<section class="sec" id="sample"><div class="w">
   <p class="eyebrow">Sample audit</p>
   <h2 style="margin-top:8px">A finished ${esc(P.name)}</h2>
   <p class="intro">This is a sample for Brightwater Counseling Group, a group practice in Denver. Yours comes back in the same format, with your own numbers.</p>
   <div class="sample">
    <div class="side"><div class="panel">
      <div style="display:flex;gap:16px;align-items:center">${dialHTML(s.score,110)}<div><p class="eyebrow" style="margin:0 0 4px">${esc(s.label)}</p><span class="pill ${s.word==='Strong'?'p-ok':wc}">${esc(s.word)}</span></div></div>
      <p class="small" style="color:var(--slate);margin:14px 0">${esc(s.lead)}</p>
      <div class="kpis">${s.kpis.map(([l,v])=>`<div class="kpi"><span>${esc(l)}</span><b>${esc(v)}</b></div>`).join('')}</div>
      <div class="result">${esc(s.result)}</div>
      <button class="btn green block" data-open-score style="margin-top:14px">${esc(P.hero.cta)}</button>
    </div></div>
    <div>${vis}${fixList()}</div>
   </div>
  </div></section>`;
}
function price(){
  return `<section class="sec mint" id="price"><div class="w">
   <p class="eyebrow">Price</p><h2 style="margin-top:8px">One price, no subscription</h2>
   <div class="price">
    <div class="pcard"><p class="eyebrow" style="margin:0">${esc(P.name)}</p><div class="amt">$${P.price}</div><p class="small mute" style="margin:0">One time · ready in 2 to 5 business days</p>
     <ul>${P.paid.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>
     <button class="btn green block" data-open-checkout>Get my ${esc(P.name)} · $${P.price}</button>
     <p class="tiny mute" style="text-align:center;margin:10px 0 0">Not sure yet? <button class="link" data-open-score>Get your free score first</button></p></div>
    <div><p class="addhead" style="margin-top:0">Add to your order</p><div class="addons">
     ${OTHERS.map(k=>`<a class="addon" href="#" data-open-checkout data-add="${k}"><div><b>+ ${esc(A[k].name)}</b><div class="d">${esc(A[k].pitch)}</div></div><span class="p">+$${A[k].price}</span></a>`).join('')}
     <a class="addon bundle" href="#" data-open-checkout data-add="all"><div><b>All three audits</b><div class="d">Save $150 on the full picture.</div></div><span class="p">$350</span></a>
    </div></div>
   </div>
  </div></section>`;
}
function more(){
  return `<section class="sec cream" id="more"><div class="w">
   <p class="eyebrow">Other audits</p><h2 style="margin-top:8px">Looking at a different channel?</h2>
   <div class="others">${OTHERS.map(k=>`<a class="oa" href="${A[k].file}"><span class="pill p-blue">${esc(A[k].short)} · $${A[k].price}</span><div class="stat" style="margin-top:12px">${esc(A[k].stat)}</div><p>${esc(A[k].statLine)}</p><span class="go">See the ${esc(A[k].name)} →</span></a>`).join('')}</div>
  </div></section>`;
}
function later(){
  return `<section class="sec" style="padding-top:48px"><div class="w"><div class="later">
   <h3>Reading this late at night?</h3>
   <p class="small" style="color:var(--slate);margin:6px 0 0">Send yourself the link, and run your free score when you’re at your desk.</p>
   <form onsubmit="event.preventDefault();this.innerHTML='<p class=&quot;nudge&quot; style=&quot;margin:0&quot;>Sent. Check your inbox in the morning.</p>'"><input type="email" placeholder="you@email.com" aria-label="Email" autocomplete="email"><button class="btn">Email it to me</button></form>
  </div></div></section>
  <footer class="site">LMR Digital Marketing · Since 2018 · Mockup for review, not the live page</footer>
  <div class="sticky"><button class="btn green" data-open-score>${esc(P.hero.cta)}</button></div>`;
}

/* ---------------- checkout ---------------- */
let add=new Set(),coStep=1;
function total(){const ids=[KEY,...add];return ids.length===3?BUNDLE:ids.reduce((s,k)=>s+A[k].price,0)}
function nudge(){
  const n=1+add.size;
  if(n===3)return `<div class="nudge">All three audits for $350. You save $150.</div>`;
  if(n===2){const miss=OTHERS.find(k=>!add.has(k));const extra=BUNDLE-total();return `<div class="nudge">Add the ${esc(A[miss].name)} for ${extra===0?'$0 more':'$'+extra+' more'}. All three are $350 together.</div>`}
  return '';
}
function drawCo(){
  const d=$('#co');const items=[KEY,...add].map(k=>A[k].name).join(' + ');
  $('.in',d).innerHTML=coStep===1?`<p class="eyebrow" style="margin-bottom:8px">Your audit</p>
   <div class="opt on" style="cursor:default"><input type="radio" checked disabled><span><b>${esc(P.name)}</b><span class="d" style="display:block">${esc(P.pitch)}</span></span><span class="price">$${P.price}</span></div>
   <div class="addhead">Optional add-ons</div>
   ${OTHERS.map(k=>`<label class="opt ${add.has(k)?'on':''}"><input type="checkbox" value="${k}" ${add.has(k)?'checked':''}><span><b>Add ${esc(A[k].name)}</b><span class="d" style="display:block">${esc(A[k].pitch)}</span></span><span class="price">+$${A[k].price}</span></label>`).join('')}
   ${nudge()}`
  :coStep===2?`<h3 style="margin-bottom:6px">Where should we send it?</h3><p class="small mute">That’s all we need before payment. We’ll ask about your ${KEY==='google'?'account':'practice'} after you check out.</p>
   <div class="field"><label for="co-name">First name</label><input id="co-name" autocomplete="given-name"></div>
   <div class="field"><label for="co-email">Email</label><input id="co-email" type="email" autocomplete="email"></div>
   <div class="field"><label for="co-site">Practice website</label><input id="co-site" inputmode="url" placeholder="yourpractice.com"></div>`
  :`<div style="text-align:center;padding:30px 0"><div class="pill p-blue" style="margin-bottom:12px">Mockup</div><h3>Stripe checkout opens here</h3><p class="mute small" style="margin-top:8px">In the live page this hands off to Stripe with Apple Pay and Google Pay. A short intake form follows payment.</p></div>`;
  $('footer',d).innerHTML=coStep<3?`<div class="small mute" style="margin-bottom:2px">${esc(items)}</div><div class="total"><span class="small">One time</span><b>$${total()}</b></div>
   <button class="btn green block" id="co-next" style="margin-top:12px">${coStep===1?'Continue':'Continue to secure payment'}</button>
   <div class="pays"><span>Apple Pay</span><span>Google Pay</span><span>Visa</span><span>Mastercard</span><span>Amex</span></div>`:`<button class="btn ghost block" id="co-back">Back</button>`;
  d.querySelectorAll('.opt input[type=checkbox]').forEach(c=>c.onchange=()=>{c.checked?add.add(c.value):add.delete(c.value);drawCo()});
  const n=$('#co-next');if(n)n.onclick=()=>{coStep++;drawCo()};
  const b=$('#co-back');if(b)b.onclick=()=>{coStep=1;drawCo()};
}
function openCo(extra){add=new Set(extra==='all'?OTHERS:extra?[extra]:[]);coStep=1;closeL('#sc');drawCo();$('#co').closest('.layer').classList.add('open')}

/* ---------------- free score ---------------- */
const GQ=[
 ['Have you looked at your search terms report in the last 30 days?','Nobody is reviewing which searches you pay for','Practices that skip this usually spend 15 to 30% of budget on searches that can’t become clients.'],
 ['Do you block job, hotline and "free" searches with negative keywords?','Job seekers and crisis searches can still click your ads','These clicks cost the same as a real client search.'],
 ['Does Google Ads count only real leads (calls and form fills) as conversions?','Your conversion tracking may be counting the wrong things','If page views count as leads, Google optimizes toward the wrong people.'],
 ['When someone taps your ad on a phone, can they call you with one tap?','Phone visitors may have no fast way to reach you','Most therapy searches happen on phones, many in the evening.'],
 ['Are Search Partners and Display expansion turned off?','Your ads may be showing outside Google search','These placements bring cheap clicks and very few inquiries.'],
 ['Do you know your cost per lead for each service you advertise?','You can’t see which services are worth the spend','Cost per lead often varies 2 to 4 times between ad groups in one account.'],
 ['Is your location setting "people in" your area, and not "people interested in" it?','You may be paying for clicks from outside your area','The default includes people who only searched about your city.'],
 ['Do your ad hours match the hours someone can answer the phone?','After-hours calls may be going to voicemail','Calls that hit voicemail at night rarely book.']
];
let qi=0,ans=[];
const sc=h=>{$('#sc .in').innerHTML=h;wire($('#sc'))};
function scoreStart(){
  qi=0;ans=[];
  sc(`<p class="eyebrow">Free · about 2 minutes</p><h3 style="margin:6px 0">${esc(P.hero.cta.replace('Get my','Your'))}</h3>
  <p class="small mute">${KEY==='google'?'Answer 8 quick questions about your account. You’ll see your score and every problem we find.':'We check your practice while you wait. You’ll see your score and every problem we find.'} The step-by-step fixes come with the paid audit.</p>
  <div class="field"><label for="sc-site">Practice website</label><input id="sc-site" inputmode="url" placeholder="yourpractice.com"></div>
  ${KEY==='ai'?'<div class="field"><label for="sc-city">City you see clients in</label><input id="sc-city" placeholder="Denver"></div>':''}
  <div class="field"><label for="sc-email">Email for your copy</label><input id="sc-email" type="email" autocomplete="email" placeholder="you@email.com"></div>
  <button class="btn green block" id="sc-go">${KEY==='google'?'Start the 8 questions':'Check my practice'}</button>
  <p class="tiny mute" style="margin-top:10px">We email you a copy so you can read it tomorrow. No sales call.</p>`);
  /* live: HubSpot form submit + Meta custom lead event here */
  $('#sc-go').onclick=()=>KEY==='google'?q():checking();
}
function q(){
  if(qi>=GQ.length)return gResult();
  sc(`<p class="small mute">Question ${qi+1} of ${GQ.length}</p><div class="progress"><i style="width:${qi/GQ.length*100}%"></i></div><h3 style="margin-bottom:14px">${esc(GQ[qi][0])}</h3><div class="q"><button data-a="yes">Yes</button><button data-a="no">No</button><button data-a="unsure">I’m not sure</button></div>`);
  document.querySelectorAll('#sc .q button').forEach(b=>b.onclick=()=>{ans[qi]=b.dataset.a;qi++;q()});
}
function resultHead(v,line){const [w,wc]=word(v);return `<p class="eyebrow">${esc(P.hero.cta.replace('Get my free','Your'))}</p><div style="display:flex;gap:18px;align-items:center;margin:14px 0 18px">${dialHTML(v)}<div><span class="pill ${wc}">${w}</span><p class="small" style="margin:8px 0 0"><b>${esc(line)}</b></p><p class="tiny mute" style="margin:4px 0 0">A copy is on its way to your inbox.</p></div></div>`}
function cta(n){return `<div class="card" style="margin-top:16px;background:var(--ink);color:#fff;border:0"><h3 style="color:#fff">Get the fix for all ${n}</h3><p class="small" style="color:#c9d5e3;margin-top:6px">The ${esc(P.name)} gives you step-by-step fixes for every problem, ranked by impact and reviewed by a strategist.</p><button class="btn green block" data-open-checkout style="margin-top:8px">Get my fixes · $${P.price}</button><p class="tiny" style="color:#aebbcc;margin:10px 0 0">One time. Ready in 2 to 5 business days.</p></div>`}
function gResult(){
  const passed=ans.filter(a=>a==='yes').length,v=Math.round(20+passed/8*75);
  const bad=GQ.map((g,i)=>[g,ans[i],i]).filter(([,a])=>a!=='yes');
  sc(resultHead(v,`${passed} of 8 checks passed`)+`<ul class="issues">${bad.map(([g,a,i])=>lockIssue(i<4?'high':'med',g[1],(a==='unsure'?'You weren’t sure, which usually means it hasn’t been checked. ':'')+g[2],'The exact setting to change, where it is in Google Ads, and what to watch after')).join('')}</ul>${cta(Math.max(bad.length,1))}`);
}
function checking(){
  const st=P.check;
  sc(`<p class="eyebrow">Checking your practice</p><h3 style="margin:6px 0 10px">This takes about 30 seconds</h3><div class="progress"><i id="sc-bar"></i></div><ul class="checking" id="sc-steps">${st.map(s=>`<li>${esc(s)}</li>`).join('')}</ul>`);
  let i=0;const lis=[...document.querySelectorAll('#sc-steps li')];
  const t=setInterval(()=>{lis[i].classList.add('done');i++;$('#sc-bar').style.width=(i/st.length*100)+'%';if(i>=st.length){clearInterval(t);setTimeout(webResult,350)}},450);
}
function webResult(){
  const r=P.result;
  sc(resultHead(r.score,r.passed)+`<p>We found ${r.issues.length+4} problems. These ${r.issues.length} matter most.</p><ul class="issues">${r.issues.map(i=>lockIssue(...i)).join('')}</ul><p class="small mute" style="margin-top:10px">+ 4 more problems in your full audit.</p>${cta(r.issues.length+4)}<p class="tiny mute" style="margin-top:10px">Mockup note: example result. The live version runs a real check.</p>`);
}

/* ---------------- layers & wiring ---------------- */
function layers(){
  const mk=(id,title)=>{const w=document.createElement('div');w.className='layer';w.innerHTML=`<div class="scrim"></div><aside class="drawer" id="${id}" role="dialog" aria-modal="true" aria-label="${title}"><header><b>${title}</b><button class="x" aria-label="Close">×</button></header><div class="in"></div><footer></footer></aside>`;document.body.appendChild(w);w.querySelector('.scrim').onclick=w.querySelector('.x').onclick=()=>w.classList.remove('open')};
  mk('co','Get your audit');mk('sc','Free score');$('#sc footer').remove();
  document.addEventListener('keydown',e=>{if(e.key==='Escape')document.querySelectorAll('.layer.open').forEach(l=>l.classList.remove('open'))});
}
function closeL(s){const l=$(s);if(l)l.closest('.layer').classList.remove('open')}
function openSc(){closeL('#co');scoreStart();$('#sc').closest('.layer').classList.add('open')}
function wire(root=document){
  root.querySelectorAll('[data-open-checkout]').forEach(b=>b.onclick=e=>{e.preventDefault();openCo(b.dataset.add||null)});
  root.querySelectorAll('[data-open-score]').forEach(b=>b.onclick=e=>{e.preventDefault();openSc()});
}
document.addEventListener('DOMContentLoaded',()=>{
  document.title=`${P.name} · LMR · mockup round 2`;
  const root=document.getElementById('app');
  root.innerHTML=topbar()+hero()+how()+sample()+price()+more()+later();
  mockbar();layers();wire();
});
})();
