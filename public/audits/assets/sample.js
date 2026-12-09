/* Sample audit preview, built from the live sample on audits.marketinglmr.com (Brightwater Counseling Group).
   Render into any element with data-sample. Fixes are open here: the sample shows what a paid audit includes. */
(function(){
const S={
 google:{tab:'Google Ads Audit',price:'$200',score:64,scoreLabel:'Account Health',word:'Fair',
  lead:'Over the last 30 days the account spent $4,830 and produced 34 leads, about $142 each. Most of the gap to the best ad groups comes from exclusions that block people who convert well, phone visitors landing on pages built for computers, and about $640 a month on searches that can\'t become clients.',
  kpis:[['Spent, last 30 days','$4,830'],['Leads','34'],['Cost per lead','$142'],['Spent with no leads','$1,214']],
  result:'8% to 53% lower cost per new client inquiry, seen at practices like this one after making these fixes.',
  fixes:[
   ['Remove the income and age exclusions blocking leads','Urgent','10 min · You',['Open the campaign\'s Audiences, keywords and content settings.','Remove the household income and age exclusions.','Check the ad groups for the same exclusions and remove those too.','Note the date so you can compare cost per lead in two weeks.']],
   ['Add tap-to-call to the landing pages phones see','Urgent','1 to 2 hours · Your web developer',['Add a click-to-call button to the top of each ad landing page.','Keep it visible as the visitor scrolls on a phone.','Set it up as a conversion so Google counts the calls.','Test it from a phone before turning ads back up.']],
   ['Stop paying for 15 searches that never turn into leads','Urgent','20 min · You',['Open the search terms report for the last 30 days.','Add the 15 listed searches (job, hotline and other-practice searches) as negative keywords.','Save them as a shared list so new campaigns inherit them.']],
   ['Keep couples searches in the Couples ad group','High','15 min · You',null],
   ['Block searches for other practices and job seekers','High','20 min · You',null],
   ['Correct 9 settings','High','30 min · You',null]
  ]},
 seo:{tab:'Core SEO Audit',price:'$150',score:80,scoreLabel:'Site Health',word:'Strong',
  lead:'We checked 118 pages and found 62 fixes, starting with 3 broken links and 2 pages Google has been told to ignore by mistake. The service pages rank well locally. Most of the upside is in pages nobody links to and titles that get cut off in search results.',
  kpis:[['Pages checked','118'],['Fixes found','62'],['Keywords on page one','37'],['Urgent tasks','2']],
  result:'Up to 300% more organic leads, seen at practices like this one after making these fixes.',
  fixes:[
   ['Fix 3 broken internal links','Urgent','5 min per link · You',['Open each page listed in your report.','Point the broken link at the page that replaced it, or remove it.','Re-check each page to confirm it loads.']],
   ['Let Google index 2 service pages','Urgent','2 min per page · You',['Find the "noindex" setting on the 2 pages listed.','Switch it off and save.','Ask Google to recrawl each page in Search Console.']],
   ['Link to 9 orphaned pages','High','5 min per page · You',['Add a link to each listed page from a related service page.','Use the page\'s topic as the link text.']],
   ['Give 6 pages their own title','High','2 min per page · You',null],
   ['Write meta descriptions for 7 pages','High','2 min per page · You',null],
   ['Speed up 4 slow pages','When you can','1 to 2 hours · Your web person',null]
  ]},
 ai:{tab:'AI Visibility Audit',price:'$150',score:10,scoreLabel:'AI Visibility',word:'Weak',
  lead:'Brightwater was named in 8 of 48 answers when people asked 4 AI assistants for a therapist in Denver. Lakeview Wellness Center was named in 69%. The fastest gains are on the directories AI reads and on service pages that answer the exact questions people ask.',
  kpis:[['Named in','8 of 48'],['Average position','#2.1'],['Website cited','2 of 48'],['AI platforms checked','4']],
  result:'56% more visits and 64% more leads from AI assistants, seen across LMR clients this quarter.',
  fixes:[
   ['Get every clinician onto the directories AI reads','Urgent','3 to 4 hours · You or your office manager',['Claim or create a profile for each clinician on the listed directories.','Use the same practice name, address and phone on every one.','Link each profile back to the clinician\'s page on your site.']],
   ['Unhide your EMDR and teen pages and answer the question up top','High','1 hour · You',['Add both pages to your main menu.','Open each page with a two-sentence answer to "who is this for and how do I start".','Add fees, insurance and how to book near the top.']],
   ['Fix the insurance page so AI can answer "do they take my plan"','High','30 min · Your web person',['List every plan you accept as text, not an image.','Add a short FAQ about out-of-network benefits.']],
   ['Get into the answer for 12 more questions','High','20 min per question · You or your web person',null],
   ['Add FAQ answers written the way people ask AI','Medium','1 to 2 hours · You',null],
   ['Use one name, address and phone everywhere','Medium','1 hour · Your web person',null]
  ]}
};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const lvl=l=>l==='Urgent'?'p-high':l==='High'?'p-med':'p-blue';
function render(el,key){
  const s=S[key];const c=s.score>=75?'var(--green)':s.score>=50?'var(--amber)':'var(--red)';
  el.querySelector('.sbody').innerHTML=`
  <div style="display:flex;flex-wrap:wrap;gap:18px;align-items:center;margin-bottom:16px">
    <div class="dial" style="--v:${s.score};--c:${c}"><div><span><b>${s.score}</b><small>of 100</small></span></div></div>
    <div style="flex:1;min-width:220px"><p class="eyebrow" style="margin-bottom:4px">${esc(s.tab)} · Brightwater Counseling Group</p><h3>${esc(s.scoreLabel)}: ${esc(s.word)}</h3><p class="small" style="color:var(--slate);margin-top:8px">${esc(s.lead)}</p></div>
  </div>
  <div class="kpis" style="margin-bottom:18px">${s.kpis.map(([l,v])=>`<div class="kpi"><span>${esc(l)}</span><b>${esc(v)}</b></div>`).join('')}</div>
  <div class="nudge" style="margin-bottom:16px">${esc(s.result)}</div>
  <h3 style="margin-bottom:4px">The fix list</h3><p class="small mute">Every audit ranks the fixes and shows the steps. Tap one to open it.</p>
  <div style="display:grid;gap:8px">${s.fixes.map((f,i)=>`<details class="fix" ${i===0?'open':''}><summary><span class="n">${i+1}</span><span><b>${esc(f[0])}</b><span class="tiny mute" style="display:block">${esc(f[2])}</span></span><span class="pill ${lvl(f[1])}">${esc(f[1])}</span></summary><div class="body">${f[3]?`<ol>${f[3].map(x=>`<li>${esc(x)}</li>`).join('')}</ol>`:'<p style="margin:0">Steps, time and owner are in the full audit.</p>'}</div></details>`).join('')}</div>`;
  el.querySelectorAll('.stab').forEach(b=>{const on=b.dataset.k===key;b.classList.toggle('on',on);b.setAttribute('aria-selected',on)});
}
document.addEventListener('DOMContentLoaded',()=>{
  document.querySelectorAll('[data-sample]').forEach(el=>{
    const first=(window.LMR&&LMR.MODE==='google')?'google':(el.dataset.sample||'google');
    const order=first==='google'?['google','seo','ai']:['seo','ai','google'];
    el.innerHTML=`<style>.stabs{display:flex;gap:8px;overflow-x:auto;margin-bottom:16px;padding-bottom:4px}.stab{flex:none;border:1.5px solid var(--line);background:#fff;border-radius:12px;padding:10px 14px;font:600 14px "DM Sans",sans-serif;cursor:pointer;color:var(--ink);text-align:left}.stab small{display:block;font-weight:500;color:var(--mute)}.stab.on{background:var(--ink);color:#fff;border-color:var(--ink)}.stab.on small{color:#c9d5e3}</style>
    <div class="stabs" role="tablist">${order.map(k=>`<button class="stab" role="tab" data-k="${k}">${S[k].tab}<small>Sample · ${S[k].price}</small></button>`).join('')}</div><div class="sbody"></div>`;
    el.querySelectorAll('.stab').forEach(b=>b.onclick=()=>render(el,b.dataset.k));
    render(el,first);
  });
});
})();
