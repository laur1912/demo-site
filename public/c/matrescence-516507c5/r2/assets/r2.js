/* Matrescence landing page previews.
   Nothing here sends data anywhere: no fetch, no tracking, forms show a preview message.
   Therapist names, credentials, focus tags, plans and states are copied from matrescence-therapy.com/find-a-therapist/ (Dec 12, 2026). */
(function(){
  'use strict';
  var RM = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function slug(n){ return n.toLowerCase().replace(/[^a-z]+/g,'-').replace(/^-|-$/g,''); }
  function pic(t){ return '/c/matrescence-516507c5/r2/assets/img/team/' + slug(t.n || t) + '.webp'; }
  function $(s, r){ return (r || document).querySelector(s); }
  function $$(s, r){ return [].slice.call((r || document).querySelectorAll(s)); }
  function esc(s){ return String(s).replace(/[&<>"]/g, function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]; }); }

  var A='Aetna', B='BCBS', C='Cigna', U='UHC';
  var T = [
    {n:'Franca Corrado', c:'LCSW', p:'2026/11/Franca-Corrado-LCSW-.png', t:['Burnout','Chronic Pain','Fertility Challenges','Miscarriage/Loss','Parenting Children with Special Needs','Postpartum Anxiety & Depression','Postpartum OCD','Sandwich Generation'], i:[A,B,C,U], s:['IL']},
    {n:'Maddie Wallace', c:'LPC', p:'2026/10/Maddie-Wallace-LPC.png', t:['Anxiety','Couples Therapy','Mom Guilt','Mom Rage','Partner Resentment','Sex and Intimacy'], i:[A,B,C], s:['IL']},
    {n:'Annie Huston', c:'LPC, NCC, AMFT', p:'2026/10/Annie-Huston.png', t:['Adjustment to Parenthood','Breastfeeding','Partner Resentment','Postpartum Anxiety & Depression','Pregnancy','Trauma'], i:[A,B,C], s:['IL']},
    {n:'Stacey Conner', c:'LPC-S, PMH-C', p:'2026/07/Stacey-Conner.jpg', t:['Betrayal','Couples Therapy','Divorce','Eating Disorders','Grief and Loss','Perimenopause/Menopause','Perinatal Mental Health'], i:[A,B,C,U], s:['TX']},
    {n:'Kate Blanco', c:'LCSW', p:'2026/06/Kate-Blanco.jpg', t:['Adjustment to Parenthood','Anxiety','Depression','Grief and Loss','Miscarriage/Loss','Parenting Children with Special Needs','Parenting Pre-Teens and Teens','Parents of Children with Medical Complexities','Perimenopause/Menopause','Single Parenthood'], i:[A,B,C,U], s:['IL']},
    {n:'Kelly Scott', c:'LCSW', p:'2026/06/Kelly-Scott-LCSW-1-1.jpg', t:['Abuse recovery','Adjustment to Parenthood','Burnout','Child Behavioral Challenges','Chronic Pain','Divorce','Identity Loss','Neurodivergence','Parental Grief & Trauma','Parenting Children with Special Needs','Relationship Issues','Returning to Work'], i:[B,U], s:['IL']},
    {n:'Ann Brown', c:'LCSW, PMH-C, trained in Gottman Method', p:'2026/06/Ann-Brown.jpg', t:['Adjustment to Parenthood','Couples Therapy','Fertility Challenges','Mom Rage','Parent Coaching','Perinatal Mental Health'], i:[B,U], s:['IL']},
    {n:'Jill Zakon', c:'LCSW, CCTP', p:'2026/05/Jill_sharpened-image-2026.png', t:['Adjustment to Parenthood','Divorce','Empty Nesting','Perimenopause/Menopause','Polyvagal Nerve & Body Release','Trauma'], i:[A,B,C], s:['IL']},
    {n:'KrystiAna Disbrow', c:'LCSW, PMH-C', p:'2026/01/kristiana.webp', t:['Adjustment to Parenthood','Anxiety','Emotional Regulation & Mindfulness','Identity Loss','Mom Guilt','Mom Rage','Postpartum Anxiety & Depression','Toddler Years'], i:[B,U], s:['IL']},
    {n:'Brittany Parenti', c:'LCSW', p:'2026/01/Brittany-Parenti.jpg', t:['ADHD & Neurodivergent Parenting','Adjusting to Multiple Children','Emotional Regulation & Mindfulness','Perimenopause/Menopause','Postpartum Anxiety & Depression','Returning to Work','Sandwich Generation','Toddler Years'], i:[A,B,U], s:['IL']},
    {n:'Hilary Hoye', c:'LCSW', p:'2025/02/hilaryhoye-matrescence.webp', t:['Anxiety','Depression','Fertility Challenges','Miscarriage/Loss','Obsessive Compulsive Disorder'], i:[A,B,C,U], s:['IL']},
    {n:'Alyssa Jesberger', c:'LCSW', p:'2025/04/Matrescence-Headshots-9.jpg', t:['High Risk Pregnancy','Miscarriage/Loss','Parenthood After Loss','Trauma'], i:[A,B,C,U], s:['IL']},
    {n:'Erica Cummings', c:'LPC', p:'2026/01/Erica-1.webp', t:['Birth trauma','Burnout','Couples Therapy','Returning to Work','Toddler Years'], i:[A,B,C], s:['IL']},
    {n:'Paula Flynn', c:'LCPC', p:'2026/01/Matrescence-Therapy-Therapist-Photo-2-1.webp', t:['Family Dynamics','Fertility Challenges','Perinatal Mental Health','Relationship Issues'], i:[A,B,C,U], s:['IL']},
    {n:'Mindy McGlynn', c:'LCSW, PMH-C', p:'2026/01/IMG_2879-1.webp', t:['ADHD & Neurodivergent Parenting','Dads/Fatherhood','Parents of School Aged Children','Perimenopause/Menopause','Postpartum Anxiety & Depression'], i:[A,B,C,U], s:['IL']},
    {n:'Ashlee Casado', c:'LMFT', p:'2026/05/Ashlee-Casado.png', t:['Couples Therapy','Dads/Fatherhood','Partner Resentment','Sex and Intimacy'], i:[A,B,C], s:['IL']},
    {n:'Elizabeth Stasik', c:'LCSW, PMH-C', p:'2026/01/Elizabeth.webp', t:['Fertility Challenges','Identity Loss','Mom Guilt','Mom Rage','Toddler Years'], i:[A,B,U], s:['IL']},
    {n:'Sujai Chang', c:'LPC', p:'2026/01/Matrescence-Therapy-Therapist-Photo-2-2.webp', t:['Couples Therapy','EMDR','Fertility Challenges','Miscarriage/Loss'], i:[A,B,C], s:['IL']},
    {n:'Erin Chikaraishi', c:'LCSW', p:'2025/02/Matrescence-Headshots-6.jpg', t:['Dads/Fatherhood','Fertility Challenges','Parenting Pre-Teens and Teens','Parents of Children with Medical Complexities','Postpartum Anxiety & Depression'], i:[A,B,C,U], s:['IL']},
    {n:'Dasha Rhodes', c:'PhD, LSW', p:'2025/12/Dasha-Rhodes.jpg', t:['Adjustment to Parenthood','Identity Loss','Postpartum Anxiety & Depression','Returning to Work'], i:[A,B,C], s:['IL']},
    {n:'Aubrey Glendinning', c:'LPC, CADC', p:'2026/01/Aubrey-Glendinning.jpg', t:['Addiction','Adjustment to Parenthood','Identity Loss','Toddler Years','Trauma'], i:[A,B,C], s:['IL']},
    {n:'Gabbie Adams', c:'LCSW, PMH-C', p:'2026/07/Gabbie-Adams.png', t:['Betrayal','Brainspotting','High Risk Pregnancy','Parent Coaching','Postpartum Anxiety & Depression','Relationship Issues','Trauma'], i:[A,B,C,U], s:['IL','TX']},
    {n:'Arushi Mehta Towne', c:'LCSW, Clinical Director', p:'2026/01/Arushi-Towne-1.webp', t:['Fertility Challenges','High Risk Pregnancy','Identity Loss','Parents of Children with Medical Complexities'], i:[A,B,C,U], s:['IL']},
    {n:'Heather Hales', c:'LCPC', p:'2023/07/13.jpg', t:['ADHD & Neurodivergent Parenting','Emotional Regulation & Mindfulness','LGBTQIA+ Parents','Partner Resentment'], i:[B,U], s:['IL']},
    {n:'Olivia Rosenbach', c:'LCSW, PMH-C', p:'2026/01/Matrescence-Therapy-Therapist-Photo-4.webp', t:['Adjustment to Parenthood','Birth trauma','High Risk Pregnancy','Identity Loss','Parents of NICU Babies','Perinatal Mental Health'], i:[], s:['IL']},
    {n:'Jenna Brieva Carver', c:'Advanced-level MSW intern', p:'2026/08/Jenna-Brieva-Carver.jpg', t:['Postpartum Anxiety & Depression','Pregnancy','Trauma',"Women's Mental Health"], i:[], s:['IL'], sliding:true}
  ];

  /* Focus areas a visitor can pick, mapped to the site's own specialty tags */
  var FOCUS = {
    'Postpartum depression or anxiety':['Postpartum Anxiety & Depression','Perinatal Mental Health'],
    'Scary or intrusive thoughts':['Postpartum OCD','Obsessive Compulsive Disorder'],
    'Rage, guilt or a short fuse':['Mom Rage','Mom Guilt','Emotional Regulation & Mindfulness'],
    'Fertility, miscarriage or loss':['Fertility Challenges','Miscarriage/Loss','Parenthood After Loss','Grief and Loss'],
    'Pregnancy, including high risk':['Pregnancy','High Risk Pregnancy','Perinatal Mental Health'],
    'Birth trauma or a NICU stay':['Birth trauma','Parents of NICU Babies','Trauma'],
    'Feeling like I lost myself':['Identity Loss','Adjustment to Parenthood'],
    'My partner and me':['Couples Therapy','Partner Resentment','Sex and Intimacy','Relationship Issues','Betrayal'],
    'Burnout or going back to work':['Burnout','Returning to Work','Sandwich Generation'],
    'Parenting toddlers to teens':['Toddler Years','Parents of School Aged Children','Parenting Pre-Teens and Teens','Child Behavioral Challenges','ADHD & Neurodivergent Parenting','Adjusting to Multiple Children'],
    'A child with medical or special needs':['Parents of Children with Medical Complexities','Parenting Children with Special Needs','Parents of NICU Babies'],
    'Perimenopause or mid-life':['Perimenopause/Menopause','Empty Nesting','Sandwich Generation'],
    'Anxiety or depression':['Anxiety','Depression','Obsessive Compulsive Disorder'],
    'Trauma or the past':['Trauma','Abuse recovery','EMDR','Brainspotting','Parental Grief & Trauma'],
    'Divorce or co-parenting':['Divorce','Single Parenthood','Family Dynamics'],
    'Dads and LGBTQIA+ parents':['Dads/Fatherhood','LGBTQIA+ Parents'],
    'Breastfeeding and feeding stress':['Breastfeeding'],
    'Eating and body image':['Eating Disorders'],
    'Grief and loss':['Grief and Loss','Miscarriage/Loss','Parental Grief & Trauma']
  };
  var PLAN = {
    'bcbs':{label:'Blue Cross Blue Shield', tag:B},
    'bcbs-ppo':{label:'Blue Cross Blue Shield PPO', tag:B},
    'bcbs-choice':{label:'BCBS Blue Choice', tag:B},
    'cigna':{label:'Cigna / Evernorth', tag:C},
    'aetna':{label:'Aetna', tag:A},
    'uhc':{label:'UnitedHealthcare', tag:U},
    'bcbs-hmo':{label:'BCBS HMO', tag:null},
    'medicaid':{label:'Medicaid or Medicare', tag:null},
    'other':{label:'Another plan', tag:null},
    'none':{label:'No insurance', tag:null},
    'skip':{label:'Not sure yet', tag:null}
  };

  var ctx = { focus:[], stage:'', therapist:'', state:'', ins:'', cover:'', extra:[] };
  var MX = window.MX = window.MX || {};
  MX.T = T; MX.FOCUS = FOCUS; MX.ctx = ctx; MX.pic = pic;

  /* ---------- moon-phase marks (their logo idea: one phase at a time) ---------- */
  function moonD(f){
    f = Math.max(0, Math.min(1, f));
    if (f <= 0.001) return '';
    if (f >= 0.999) return 'M50 10A40 40 0 1 1 49.99 10Z';
    var rx = (40 * Math.abs(1 - 2 * f)).toFixed(2);
    return 'M50 10A40 40 0 0 1 50 90A' + rx + ' 40 0 0 ' + (f < 0.5 ? 0 : 1) + ' 50 10Z';
  }
  MX.moonD = moonD;
  function moonSVG(f){ return '<svg class="moon" viewBox="0 0 100 100" aria-hidden="true" focusable="false"><circle class="ring" cx="50" cy="50" r="44"/><path d="' + moonD(f) + '"/></svg>'; }
  $$('[data-moon]').forEach(function(el){ el.outerHTML = moonSVG(parseFloat(el.getAttribute('data-moon'))); });

  /* scroll-linked moon: fills as you move through a section */
  var smoons = $$('[data-scrollmoon]');
  if (smoons.length){
    var tick = false;
    var upd = function(){
      tick = false;
      smoons.forEach(function(el){
        var sec = el.closest('section') || el, r = sec.getBoundingClientRect(), vh = window.innerHeight;
        var p = RM ? 0.5 : (vh - r.top) / (vh + r.height);
        var path = el.querySelector('path'); if (path) path.setAttribute('d', moonD(0.08 + 0.9 * Math.max(0, Math.min(1, p))));
      });
    };
    window.addEventListener('scroll', function(){ if (!tick){ tick = true; requestAnimationFrame(upd); } }, {passive:true});
    upd();
  }

  /* ---------- shared request context (every interaction lands in the form) ---------- */
  var toastEl;
  function toast(msg){
    if (!toastEl){
      toastEl = document.createElement('div'); toastEl.className = 'toast'; toastEl.setAttribute('role','status');
      document.body.appendChild(toastEl);
    }
    if (msg.length > 56) msg = 'Added to your request';
    toastEl.innerHTML = '<span>' + esc(msg) + '</span><a href="#start" data-go>Finish request</a>';
    toastEl.classList.add('on');
    clearTimeout(toastEl._t); toastEl._t = setTimeout(function(){ toastEl.classList.remove('on'); }, 3600);
  }
  MX.toast = toast;

  function syncChecks(){
    $$('input[data-focus]').forEach(function(cb){ cb.checked = ctx.focus.indexOf(cb.value) > -1; });
  }
  function renderCarry(){
    $$('[data-carry]').forEach(function(box){
      var items = [];
      if (ctx.stage) items.push({k:'stage', v:ctx.stage, label:'Phase: ' + ctx.stage});
      ctx.focus.forEach(function(f){ items.push({k:'focus', v:f, label:f}); });
      ctx.extra.forEach(function(f){ items.push({k:'extra', v:f, label:f}); });
      if (ctx.therapist) items.push({k:'therapist', v:ctx.therapist, label:'Asked for ' + ctx.therapist});
      if (ctx.cover) items.push({k:'cover', v:ctx.cover, label:ctx.cover});
      var list = box.querySelector('.carry__list');
      list.innerHTML = items.length ? items.map(function(it){
        return '<button type="button" data-k="' + it.k + '" data-v="' + esc(it.v) + '" aria-label="Remove ' + esc(it.label) + '">' + esc(it.label) + '</button>';
      }).join('') : '<span class="carry__empty">' + esc(box.getAttribute('data-empty') || 'Nothing yet. Anything you tap on this page shows up here.') + '</span>';
    });
    $$('[data-count]').forEach(function(el){
      var n = ctx.focus.length + ctx.extra.length + (ctx.therapist ? 1 : 0) + (ctx.stage ? 1 : 0);
      el.textContent = n ? n + ' added to your request' : '';
    });
  }
  document.addEventListener('click', function(e){
    var b = e.target.closest('.carry__list button'); if (!b) return;
    var k = b.getAttribute('data-k'), v = b.getAttribute('data-v');
    if (k === 'focus') MX.drop(v);
    else if (k === 'extra') ctx.extra = ctx.extra.filter(function(x){ return x !== v; });
    else if (k === 'therapist'){ ctx.therapist = ''; $$('.tcard.is-picked').forEach(function(c){ c.classList.remove('is-picked'); }); }
    else if (k === 'stage') ctx.stage = '';
    else if (k === 'cover') ctx.cover = '';
    syncChecks(); renderCarry(); syncCloud();
  });
  MX.add = function(f, quiet){
    if (FOCUS[f] || $('input[data-focus][value="' + f.replace(/"/g,'') + '"]')){ if (ctx.focus.indexOf(f) < 0) ctx.focus.push(f); }
    else if (ctx.extra.indexOf(f) < 0) ctx.extra.push(f);
    syncChecks(); renderCarry(); syncCloud();
    if (!quiet) toast('Added: ' + f);
  };
  MX.drop = function(f){ ctx.focus = ctx.focus.filter(function(x){ return x !== f; }); ctx.extra = ctx.extra.filter(function(x){ return x !== f; }); syncChecks(); renderCarry(); syncCloud(); };
  MX.setStage = function(s){ ctx.stage = s; renderCarry(); toast('Phase added: ' + s); };
  MX.pickTherapist = function(n){
    ctx.therapist = n; renderCarry();
    $$('.tcard').forEach(function(c){ c.classList.toggle('is-picked', c.getAttribute('data-name') === n); });
    toast('We will ask about ' + n.split(' ')[0] + ' first');
  };
  document.addEventListener('change', function(e){
    var cb = e.target;
    if (cb.matches && cb.matches('input[data-focus]')){
      if (cb.checked){ if (ctx.focus.indexOf(cb.value) < 0) ctx.focus.push(cb.value); }
      else ctx.focus = ctx.focus.filter(function(x){ return x !== cb.value; });
      syncChecks(); renderCarry(); syncCloud();
    }
  });

  /* go to the form and focus the first field of the current step */
  document.addEventListener('click', function(e){
    var a = e.target.closest('[data-go]'); if (!a) return;
    e.preventDefault();
    var f = $('#start'); if (!f) return;
    f.scrollIntoView({behavior: RM ? 'auto' : 'smooth', block:'start'});
    setTimeout(function(){
      var st = $$('.step', f).filter(function(s){ return !s.hidden; })[0] || f;
      var el = st.querySelector('input:not([type=hidden]),select,button'); if (el) el.focus({preventScroll:true});
    }, RM ? 0 : 450);
    if (toastEl) toastEl.classList.remove('on');
  });

  /* ---------- coverage answers (from the client's published plan list) ---------- */
  function countPlan(state, tag){
    return T.filter(function(t){ return t.s.indexOf(state) > -1 && t.i.indexOf(tag) > -1; }).length;
  }
  function cover(state, ins){
    if (!state) return null;
    if (state === 'other') return {cls:'no', title:'We can only see people who live in Illinois or Texas', body:'Therapists can only meet with clients in the states where they are licensed. <a href="https://www.postpartum.net/get-help/provider-directory/" target="_blank" rel="noopener">Postpartum Support International\'s directory</a> lists perinatal specialists in every state.', short:'Lives outside IL/TX'};
    if (!ins || ins === 'skip' || !PLAN[ins]) return null;
    var p = PLAN[ins];
    if (state === 'IL'){
      if (p.tag) return {cls:'ok', title:'Good news: we are in network with ' + p.label + ' in Illinois', body:countPlan('IL', p.tag) + ' of our Illinois therapists list ' + p.tag + ' on their profiles. Your copay or deductible depends on your plan, so send us your plan name and member ID and we will check your benefits before you book.', short:'In network: ' + p.label + ' (IL)'};
    } else {
      if (p.tag === B) return {cls:'ok', title:'Good news: we are in network with Blue Cross Blue Shield of Texas', body:'Your copay or deductible depends on your plan, so send us your plan name and member ID and we will check your benefits before you book.', short:'In network: BCBS of Texas'};
      if (p.tag) return {cls:'ok', title:'Good news: we are in network with ' + p.label + ' in Texas', body:'Your copay or deductible depends on your plan. Send us your plan name and member ID and we will check your benefits for you.', short:'In network: ' + p.label + ' (TX)'};
    }
    if (ins === 'none') return {cls:'maybe', title:'No insurance? Ask about our sliding scale', body:'We offer self-pay and sliding scale options for clients without insurance. Ask us and we will tell you what a session costs before you book.', short:'No insurance: sliding scale / self-pay'};
    if (ins === 'medicaid') return {cls:'maybe', title:'Medicaid and Medicare are not on our published list', body:'Call us and we will walk you through your options, including self-pay, a sliding scale and a monthly superbill.', short:'Medicaid/Medicare (ask)'};
    return {cls:'maybe', title:'We are likely out of network with that plan', body:'Many plans repay part of out-of-network therapy. We can give you a superbill (a detailed receipt) to send to your insurer, and we offer self-pay options. Ask us and we will tell you what a session costs before you book.', short:'Out of network: ' + p.label};
  }
  MX.cover = cover;
  function showCover(out, res){
    if (!out) return;
    if (!res){ out.className = out.className.replace(/\bans--\w+\b|\bon\b/g,'').trim(); out.innerHTML = ''; return; }
    out.className = 'ans ans--' + res.cls + ' on';
    out.innerHTML = '<b>' + esc(res.title) + '</b> ' + res.body;
  }

  $$('[data-coverage]').forEach(function(box){
    var out = box.querySelector('.cov__out');
    function run(){
      var st = (box.querySelector('[name=cstate]:checked') || box.querySelector('[name=cstate]') || {}).value;
      var ins = (box.querySelector('[name=cins]') || {}).value;
      if (box.querySelector('[name=cstate][type=radio]') && !box.querySelector('[name=cstate]:checked')) st = '';
      var res = cover(st, ins);
      var insWrap = box.querySelector('[data-ins-wrap]'); if (insWrap) insWrap.hidden = st === 'other';
      out.innerHTML = '';
      if (!res){ out.innerHTML = '<p class="carry__empty" style="margin:0">' + (box.querySelector('[name=cstate][type=radio]') ? 'Pick your state and plan' : 'Pick your plan') + ' to see an honest answer.</p>'; return; }
      var d = document.createElement('div'); out.appendChild(d); showCover(d, res);
      if (res.cls !== 'no'){
        var b = document.createElement('button'); b.type = 'button'; b.className = 'btn btn--plum btn--sm'; b.style.marginTop = '12px';
        b.textContent = 'Add this to my request';
        b.addEventListener('click', function(){ ctx.cover = res.short; ctx.state = st; ctx.ins = ins; renderCarry(); syncFormCoverage(st, ins); toast('Coverage added to your request'); });
        out.appendChild(b);
      }
    }
    $$('input,select', box).forEach(function(el){ el.addEventListener('change', run); });
    run();
  });

  function syncFormCoverage(st, ins){
    var f = $('#start'); if (!f) return;
    var s = f.querySelector('[name=state]'), i = f.querySelector('[name=insurance]');
    if (s && st && !s.disabled){ s.value = st; s.dispatchEvent(new Event('change', {bubbles:true})); }
    if (i && ins){ i.value = ins; i.dispatchEvent(new Event('change', {bubbles:true})); }
  }

  /* ---------- multi-step hero form ---------- */
  $$('form[data-steps]').forEach(function(f){
    var steps = $$('.step', f), bars = $$('.prog i', f), i = 0;
    function show(n){
      i = n;
      steps.forEach(function(s, k){ s.hidden = k !== n; });
      bars.forEach(function(b, k){ b.classList.toggle('on', k <= n); });
      var lab = f.querySelector('[data-steplabel]'); if (lab) lab.textContent = 'Step ' + (n + 1) + ' of ' + steps.length;
    }
    function valid(st){
      var els = $$('input,select,textarea', st);
      for (var k = 0; k < els.length; k++){ if (!els[k].checkValidity()){ els[k].reportValidity(); return false; } }
      return true;
    }
    $$('[data-next]', f).forEach(function(b){ b.addEventListener('click', function(){
      if (!valid(steps[i])) return;
      show(Math.min(i + 1, steps.length - 1));
      var first = steps[i].querySelector('input:not([type=hidden]),select'); if (first) first.focus({preventScroll:true});
    }); });
    $$('[data-back]', f).forEach(function(b){ b.addEventListener('click', function(){ show(Math.max(i - 1, 0)); }); });
    var st = f.querySelector('[name=state]'), ins = f.querySelector('[name=insurance]'), out = f.querySelector('[data-formcover]');
    function fc(){
      var s = st ? st.value : '', v = ins ? ins.value : '';
      ctx.state = s; ctx.ins = v;
      var r = cover(s, v); showCover(out, r);
      if (ins){ var w = ins.closest('.f-field'); if (w) w.hidden = s === 'other'; }
    }
    if (st) st.addEventListener('change', fc);
    if (ins) ins.addEventListener('change', fc);
    f.addEventListener('submit', function(e){
      e.preventDefault();
      if (!valid(steps[i])) return;
      var fd = new FormData(f), lines = [];
      lines.push('Ad group: ' + (fd.get('ad_group') || ''));
      if (ctx.stage) lines.push('Phase: ' + ctx.stage);
      if (ctx.focus.length || ctx.extra.length) lines.push('On their mind: ' + ctx.focus.concat(ctx.extra).join('; '));
      if (ctx.therapist) lines.push('Asked for: ' + ctx.therapist);
      var s = fd.get('state'); if (s) lines.push('State: ' + ({IL:'Illinois',TX:'Texas',other:'Other'}[s] || s));
      var v = fd.get('insurance'); if (v) lines.push('Insurance: ' + (PLAN[v] ? PLAN[v].label : v));
      var r = cover(s, v); if (r) lines.push('Coverage answer shown: ' + r.title);
      ['first','phone','email','best_time','contact_pref','note'].forEach(function(k){ var x = fd.get(k); if (x) lines.push(k.replace('_',' ') + ': ' + x); });
      var hid = f.querySelector('[name=context]'); if (hid) hid.value = lines.join('\n');
      var pre = f.querySelector('.f-done pre'); if (pre) pre.textContent = lines.join('\n');
      f.classList.add('is-sent');
      var d = f.querySelector('.f-done'); if (d){ d.setAttribute('tabindex','-1'); d.focus(); }
    });
    show(0);
  });

  /* ---------- matrescence map (phase timeline) ---------- */
  function facesFor(tags, state, max){
    var list = T.filter(function(t){ return (!state || t.s.indexOf(state) > -1) && t.t.some(function(x){ return tags.indexOf(x) > -1; }); });
    return list;
  }
  $$('[data-mmap]').forEach(function(m){
    var dots = $$('.mmap__dot', m), track = m.querySelector('.mmap__track'), panels = $$('.mmap__panel', m), cur = 0;
    var state = m.getAttribute('data-state') || 'IL';
    panels.forEach(function(p){
      var fw = p.querySelector('[data-faces]'); if (!fw) return;
      var tags = fw.getAttribute('data-faces').split('|'), list = facesFor(tags, state);
      if (!list.length){ fw.innerHTML = '<span>Ask our intake coordinator who fits this phase best.</span>'; return; }
      fw.innerHTML = '<span class="faces">' + list.slice(0, 5).map(function(t){ return '<img src="' + pic(t) + '" alt="" width="38" height="38" loading="lazy">'; }).join('') + '</span><span>' + list.length + ' of our therapists list this focus, including ' + list.slice(0, 2).map(function(t){ return esc(t.n); }).join(' and ') + '</span>';
    });
    function sel(n, scroll){
      cur = n;
      dots.forEach(function(d, k){ d.setAttribute('aria-selected', k === n ? 'true' : 'false'); d.tabIndex = k === n ? 0 : -1; });
      panels.forEach(function(p, k){ p.setAttribute('aria-hidden', k === n ? 'false' : 'true'); $$('a,button', p).forEach(function(x){ x.tabIndex = k === n ? 0 : -1; }); });
      if (scroll) track.scrollTo({left: n * track.clientWidth, behavior: RM ? 'auto' : 'smooth'});
    }
    dots.forEach(function(d, k){
      d.addEventListener('click', function(){ sel(k, true); });
      d.addEventListener('keydown', function(e){
        if (e.key === 'ArrowRight' || e.key === 'ArrowLeft'){ e.preventDefault(); var n = (k + (e.key === 'ArrowRight' ? 1 : -1) + dots.length) % dots.length; sel(n, true); dots[n].focus(); }
      });
    });
    var st;
    track.addEventListener('scroll', function(){ clearTimeout(st); st = setTimeout(function(){ var n = Math.round(track.scrollLeft / track.clientWidth); if (n !== cur) sel(n, false); }, 90); }, {passive:true});
    $$('[data-prev]', m).forEach(function(b){ b.addEventListener('click', function(){ sel(Math.max(0, cur - 1), true); }); });
    $$('[data-nextp]', m).forEach(function(b){ b.addEventListener('click', function(){ sel(Math.min(panels.length - 1, cur + 1), true); }); });
    $$('[data-stage]', m).forEach(function(b){ b.addEventListener('click', function(){
      MX.setStage(b.getAttribute('data-stage'));
      var add = b.getAttribute('data-add'); if (add) add.split('|').forEach(function(f){ MX.add(f, true); });
    }); });
    sel(0, false);
  });

  /* ---------- concern cloud ---------- */
  function syncCloud(){
    $$('[data-cloud] input').forEach(function(cb){ cb.checked = ctx.focus.indexOf(cb.value) > -1 || ctx.extra.indexOf(cb.value) > -1; });
  }
  $$('[data-cloud]').forEach(function(c){
    c.addEventListener('change', function(e){
      var cb = e.target; if (!cb.matches('input')) return;
      if (cb.checked) MX.add(cb.value, true); else MX.drop(cb.value);
      if (cb.checked) toast('Added: ' + cb.value);
    });
  });

  /* ---------- therapist filters: same groups, labels and logic as matrescence-therapy.com/find-a-therapist ---------- */
  var SLIDE = 'Sliding Scale (No Insurance)';
  function terms(t, tax){
    if (tax === 'specialty') return t.t;
    if (tax === 'insurance') return t.i.concat(t.sliding ? [SLIDE] : []);
    return t.s.map(function(s){ return s === 'TX' ? 'Texas' : 'Illinois'; });
  }
  $$('[data-matcher]').forEach(function(m, mi){
    var side = m.querySelector('.matcher__side'), out = m.querySelector('.tlist'), more = m.querySelector('[data-more]'), all = false;
    var home = m.getAttribute('data-state') === 'TX' ? 'Texas' : 'Illinois';
    var quick = $$('[name=mfocus]', m).map(function(x){ return x.value; });
    var spec = {}; T.forEach(function(t){ t.t.forEach(function(x){ spec[x] = 1; }); });
    var TAX = [
      {key:'specialty', label:'Specialty', opts:Object.keys(spec).sort(function(a, b){ return a.toLowerCase() < b.toLowerCase() ? -1 : 1; })},
      {key:'insurance', label:'Insurance', opts:['Aetna', 'BCBS', 'Cigna', SLIDE, 'UHC']},
      {key:'location', label:'Location', opts:['Illinois', 'Texas']}
    ];
    side.className = 'tfil rv in';
    side.innerHTML = '<div class="tfil__hd"><span class="tfil__title">Filter therapists</span><span class="tfil__act"><span class="tfil__count" data-meta aria-live="polite"></span><button type="button" class="tfil__clear" data-clear>Clear all</button></span></div>' +
      '<div class="tfil__row">' + TAX.map(function(g){
        return '<div class="tdd" data-tax="' + g.key + '"><button type="button" class="tdd__btn" aria-expanded="false" aria-controls="tdd-' + mi + '-' + g.key + '"><span>' + g.label + '</span><b class="tdd__badge" hidden></b><i aria-hidden="true"></i></button>' +
          '<div class="tdd__panel" id="tdd-' + mi + '-' + g.key + '" role="group" aria-label="' + g.label + '">' + g.opts.map(function(o){
            return '<label><input type="checkbox" value="' + esc(o) + '"' + (g.key === 'location' && o === home ? ' checked' : '') + '><span>' + esc(o) + '</span></label>';
          }).join('') + '</div></div>';
      }).join('') + '</div>' +
      (quick.length ? '<div class="tfil__quick"><span>Often on this page:</span>' + quick.map(function(q){ return '<button type="button" class="tq" aria-pressed="false" data-q="' + esc(q) + '">' + esc(q) + '</button>'; }).join('') + '</div>' : '');
    var meta = side.querySelector('[data-meta]'), clear = side.querySelector('[data-clear]');
    function picked(tax){ return $$('.tdd[data-tax="' + tax + '"] input:checked', side).map(function(x){ return x.value; }); }
    function qTags(q){ return (FOCUS[q] || []).filter(function(x){ return spec[x]; }); }
    function run(){
      var sel = {}; TAX.forEach(function(g){ sel[g.key] = picked(g.key); });
      TAX.forEach(function(g){
        var b = side.querySelector('.tdd[data-tax="' + g.key + '"] .tdd__badge'), n = sel[g.key].length;
        b.hidden = !n; b.textContent = n;
      });
      $$('.tq', side).forEach(function(b){
        var tg = qTags(b.getAttribute('data-q'));
        b.setAttribute('aria-pressed', tg.length && tg.every(function(x){ return sel.specialty.indexOf(x) > -1; }) ? 'true' : 'false');
      });
      clear.disabled = !(sel.specialty.length || sel.insurance.length || sel.location.length !== 1 || sel.location[0] !== home);
      var list = T.filter(function(t){
        return TAX.every(function(g){
          if (!sel[g.key].length) return true;
          var have = terms(t, g.key);
          return sel[g.key].some(function(x){ return have.indexOf(x) > -1; });
        });
      }).map(function(t, k){
        var hits = t.t.filter(function(x){ return sel.specialty.indexOf(x) > -1; });
        return {t:t, hits:hits, k:k};
      });
      list.sort(function(a, b){ return b.hits.length - a.hits.length || a.k - b.k; });
      var n = list.length, shown = all ? list : list.slice(0, 6);
      meta.textContent = n + (n === 1 ? ' therapist' : ' therapists');
      out.innerHTML = n ? shown.map(function(x){
        var t = x.t, tg = t.t.slice().sort(function(a, b){ return (x.hits.indexOf(b) > -1) - (x.hits.indexOf(a) > -1); }).slice(0, 5), ins = terms(t, 'insurance');
        return '<article class="tcard' + (ctx.therapist === t.n ? ' is-picked' : '') + '" data-name="' + esc(t.n) + '"><div class="tcard__hd"><img src="' + pic(t) + '" alt="' + esc(t.n) + '" width="68" height="68" loading="lazy"><div><h3>' + esc(t.n) + '</h3><div class="cred">' + esc(t.c) + '</div></div></div>' +
          '<div class="tags">' + tg.map(function(g){ return '<span' + (x.hits.indexOf(g) > -1 ? ' class="hit"' : '') + '>' + esc(g) + '</span>'; }).join('') + (t.t.length > 5 ? '<span class="more">+' + (t.t.length - 5) + ' more</span>' : '') + '</div>' +
          '<div class="cred">' + terms(t, 'location').join(' and ') + (ins.length ? ' · ' + ins.join(', ') : '') + '</div>' +
          '<button type="button" class="btn btn--ghost btn--sm" data-ask="' + esc(t.n) + '">Ask for ' + esc(t.n.split(' ')[0]) + '</button></article>';
      }).join('') : '<div class="card" style="grid-column:1/-1"><h3>No therapists match those filters</h3><p style="margin:0 0 12px">Our intake coordinator knows every therapist\'s openings and can still find you a fit.</p><button type="button" class="btn btn--ghost btn--sm" data-clear2>Clear filters</button> <a class="btn btn--coral btn--sm" href="#start" data-go>Find my therapist</a></div>';
      if (more){ more.hidden = n <= 6; more.textContent = all ? 'Show fewer' : 'Show all ' + n; }
    }
    function reset(){
      $$('.tdd input', side).forEach(function(x){ x.checked = x.closest('.tdd').getAttribute('data-tax') === 'location' && x.value === home; });
      all = false; run();
    }
    function closeAll(except){ $$('.tdd', side).forEach(function(d){ if (d !== except){ d.classList.remove('is-open'); d.querySelector('.tdd__btn').setAttribute('aria-expanded', 'false'); } }); }
    side.addEventListener('click', function(e){
      var b = e.target.closest('.tdd__btn'), q = e.target.closest('.tq');
      if (b){ var d = b.parentNode, open = !d.classList.contains('is-open'); closeAll(d); d.classList.toggle('is-open', open); b.setAttribute('aria-expanded', open ? 'true' : 'false'); }
      else if (q){
        var tg = qTags(q.getAttribute('data-q')), on = q.getAttribute('aria-pressed') !== 'true';
        $$('.tdd[data-tax="specialty"] input', side).forEach(function(x){ if (tg.indexOf(x.value) > -1) x.checked = on; });
        all = false; run();
      }
      else if (e.target.closest('[data-clear]')) reset();
    });
    side.addEventListener('change', function(){ all = false; run(); });
    side.addEventListener('keydown', function(e){ if (e.key === 'Escape'){ var d = e.target.closest('.tdd'); closeAll(); if (d) d.querySelector('.tdd__btn').focus(); } });
    document.addEventListener('click', function(e){ if (!side.contains(e.target)) closeAll(); });
    if (more) more.addEventListener('click', function(){ all = !all; run(); });
    out.addEventListener('click', function(e){
      if (e.target.closest('[data-clear2]')) return reset();
      var b = e.target.closest('[data-ask]'); if (!b) return;
      $$('.tq[aria-pressed=true]', side).forEach(function(q){ MX.add(q.getAttribute('data-q'), true); });
      MX.pickTherapist(b.getAttribute('data-ask'));
    });
    run();
  });

  /* static therapist rows (render by name) */
  $$('[data-team]').forEach(function(box){
    var names = box.getAttribute('data-team').split('|');
    box.innerHTML = names.map(function(nm){
      var t = T.filter(function(x){ return x.n === nm; })[0]; if (!t) return '';
      var focus = (box.getAttribute('data-hl') || '').split('|');
      var tg = t.t.slice().sort(function(a, b){ return (focus.indexOf(b) > -1) - (focus.indexOf(a) > -1); }).slice(0, 5);
      return '<article class="tcard" data-name="' + esc(t.n) + '"><div class="tcard__hd"><img src="' + pic(t) + '" alt="' + esc(t.n) + '" width="68" height="68" loading="lazy"><div><h3>' + esc(t.n) + '</h3><div class="cred">' + esc(t.c) + '</div></div></div><div class="tags">' + tg.map(function(g){ return '<span' + (focus.indexOf(g) > -1 ? ' class="hit"' : '') + '>' + esc(g) + '</span>'; }).join('') + '</div><button type="button" class="btn btn--ghost btn--sm" data-ask2="' + esc(t.n) + '">Ask for ' + esc(t.n.split(' ')[0]) + '</button></article>';
    }).join('');
    box.addEventListener('click', function(e){ var b = e.target.closest('[data-ask2]'); if (b) MX.pickTherapist(b.getAttribute('data-ask2')); });
  });

  /* ---------- flip cards, reveal timeline, tabs ---------- */
  $$('.tl button').forEach(function(b){
    var body = document.getElementById(b.getAttribute('aria-controls'));
    b.addEventListener('click', function(){
      var open = b.getAttribute('aria-expanded') !== 'true';
      b.setAttribute('aria-expanded', open ? 'true' : 'false');
      body.style.maxHeight = open ? body.scrollHeight + 'px' : '0px';
    });
  });
  $$('.tl').forEach(function(tl){
    var b = tl.querySelector('button[aria-controls]'); if (!b) return;
    var body = document.getElementById(b.getAttribute('aria-controls')); if (!body) return;
    b.setAttribute('aria-expanded', 'true'); body.style.maxHeight = '600px';
  });
  $$('.hero__form').forEach(function(h){
    if (h.querySelector('.after')) return;
    var u = document.createElement('ul'); u.className = 'after';
    u.innerHTML = ['We reply within a couple of business days', 'We check your benefits before you book', 'Kids are welcome in session', 'Video opens in your browser, no app'].map(function(t){ return '<li>' + t + '</li>'; }).join('');
    h.appendChild(u);
  });
  $$('[data-tabs]').forEach(function(t){
    var btns = $$('[role=tab]', t), panels = $$('[role=tabpanel]', t);
    function go(n){ btns.forEach(function(b, k){ b.setAttribute('aria-selected', k === n ? 'true' : 'false'); b.tabIndex = k === n ? 0 : -1; panels[k].hidden = k !== n; }); }
    btns.forEach(function(b, k){
      b.addEventListener('click', function(){ go(k); });
      b.addEventListener('keydown', function(e){ if (e.key === 'ArrowRight' || e.key === 'ArrowLeft'){ e.preventDefault(); var n = (k + (e.key === 'ArrowRight' ? 1 : -1) + btns.length) % btns.length; go(n); btns[n].focus(); } });
    });
    go(0);
  });
  $$('[data-addfocus]').forEach(function(b){ b.addEventListener('click', function(){ MX.add(b.getAttribute('data-addfocus')); }); });

  /* ---------- 3am thoughts (postpartum page) ---------- */
  $$('[data-thoughts]').forEach(function(w){
    var out = w.querySelector('[data-reply]'), data = MX.THOUGHTS || {};
    w.addEventListener('click', function(e){
      var b = e.target.closest('[data-th]'); if (!b) return;
      $$('[data-th]', w).forEach(function(x){ x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
      var d = data[b.getAttribute('data-th')]; if (!d) return;
      var who = facesFor(FOCUS[d.focus] || [], w.getAttribute('data-state') || '');
      out.innerHTML = '<div class="reply"><p class="reply__q">' + esc(b.textContent) + '</p><h3>' + esc(d.title) + '</h3><p>' + d.body + '</p>' +
        '<p class="reply__help"><b>How therapy helps:</b> ' + d.help + '</p>' +
        (who.length ? '<div class="mmap__who"><span class="faces">' + who.slice(0, 4).map(function(t){ return '<img src="' + pic(t) + '" alt="" width="38" height="38" loading="lazy">'; }).join('') + '</span><span>' + who.length + ' of our therapists list ' + esc(d.focus.toLowerCase()) + ', including ' + who.slice(0, 2).map(function(t){ return esc(t.n); }).join(' and ') + '</span></div>' : '') +
        (d.crisis ? '<div class="helpline" style="margin-bottom:12px">' + d.crisis + '</div>' : '') +
        '<button type="button" class="btn btn--coral" data-addfocus2="' + esc(d.focus) + '">Bring this to my first call</button></div>';
      out.classList.add('on');
      if (window.innerWidth < 980) out.scrollIntoView({behavior: RM ? 'auto' : 'smooth', block:'nearest'});
    });
    out.addEventListener('click', function(e){ var b = e.target.closest('[data-addfocus2]'); if (b) MX.add(b.getAttribute('data-addfocus2')); });
  });

  /* ---------- gentle check-in (non-diagnostic) ---------- */
  $$('[data-check]').forEach(function(c){
    var out = c.querySelector('[data-checkout]');
    c.querySelector('[data-checkbtn]').addEventListener('click', function(){
      var picked = $$('input:checked', c), harm = picked.some(function(x){ return x.value === 'harm'; });
      if (harm){
        out.innerHTML = '<div class="crisis"><h3>Please reach someone right now</h3><p>Thank you for being honest. You deserve support today, not on a waitlist.</p><p><a class="btn btn--coral" href="tel:988">Call or text 988</a> <a class="btn btn--white" href="tel:18338526262">Call 1-833-852-6262</a></p><p style="font-size:15px;margin:0">988 is the Suicide &amp; Crisis Lifeline, open 24/7. 1-833-TLC-MAMA is the National Maternal Mental Health Hotline, open 24/7 by call or text. If you or your baby are in danger, call 911.</p></div>';
      } else if (!picked.length){
        out.innerHTML = '<p>Nothing checked is still a fine answer. Therapy is also for the weeks when you mostly feel fine and want a space that is yours.</p>';
      } else {
        out.innerHTML = '<h3>What you checked is common, and it is treatable</h3><p>This is a check-in, not a diagnosis. Feelings like these after a baby are among the most common reasons moms reach out to us, and our perinatal therapists work with them every day. If they have lasted more than two weeks or are getting in the way of your days, it is a good time to talk with someone.</p><button type="button" class="btn btn--coral" data-checkadd>Share this with my therapist</button>';
        var b = out.querySelector('[data-checkadd]');
        b.addEventListener('click', function(){ MX.add('Check-in: ' + picked.map(function(x){ return x.getAttribute('data-short'); }).join(', ')); });
      }
      out.classList.add('on'); out.focus();
    });
  });

  /* ---------- night mode (for night feeds) ---------- */
  $$('[data-night]').forEach(function(b){
    function lab(){ var on = document.documentElement.classList.contains('night'); b.setAttribute('aria-pressed', on ? 'true' : 'false'); b.querySelector('span').textContent = on ? 'Day mode' : 'Night mode'; }
    b.addEventListener('click', function(){ document.documentElement.classList.toggle('night'); lab(); });
    lab();
  });

  /* ---------- chat-style matcher (Texas page) ---------- */
  $$('form[data-chat]').forEach(function(f){
    var log = f.querySelector('.chat__log'), steps = $$('.cstep', f), i = 0;
    function scroll(){ log.scrollTop = log.scrollHeight; }
    function next(){
      i++; if (!steps[i]) return;
      var s = steps[i];
      if (s.hasAttribute('data-recommend')) recommend(s);
      var typing = document.createElement('div'); typing.className = 'bub bub--bot typing'; typing.innerHTML = '<i></i><i></i><i></i>'; typing.setAttribute('aria-hidden','true');
      log.appendChild(typing); scroll();
      setTimeout(function(){ typing.remove(); s.hidden = false; scroll(); var x = s.querySelector('button,input:not([type=hidden]),select'); if (x) x.focus({preventScroll:true}); }, RM ? 0 : 650);
    }
    function answer(s, text){
      s.querySelector('.opts').hidden = true;
      var me = document.createElement('div'); me.className = 'bub bub--me'; me.textContent = text;
      s.appendChild(me);
      var ed = document.createElement('button'); ed.type = 'button'; ed.className = 'link chat__edit'; ed.textContent = 'Change'; ed.setAttribute('aria-label', 'Change answer: ' + text);
      ed.addEventListener('click', function(){ restart(steps.indexOf(s)); });
      s.appendChild(ed);
      next();
    }
    function restart(n){
      for (var k = n; k < steps.length; k++){
        var s = steps[k]; $$('.bub--me,.chat__edit', s).forEach(function(x){ x.remove(); });
        s.querySelector('.opts').hidden = false; if (k > n) s.hidden = true;
      }
      i = n; scroll();
    }
    function recommend(s){
      var tags = []; ctx.focus.forEach(function(p){ tags = tags.concat(FOCUS[p] || []); });
      var tx = T.filter(function(t){ return t.s.indexOf('TX') > -1; }).map(function(t){ return {t:t, hits:t.t.filter(function(x){ return tags.indexOf(x) > -1; })}; });
      tx.sort(function(a, b){ return b.hits.length - a.hits.length; });
      var txt = s.querySelector('[data-rec]');
      var best = tx[0];
      txt.innerHTML = best && best.hits.length ? 'From what you picked, <b>' + esc(best.t.n) + ', ' + esc(best.t.c) + '</b> lists ' + esc(best.hits.join(', ').toLowerCase()) + ' on her profile.' + (tx[1] && tx[1].hits.length ? ' <b>' + esc(tx[1].t.n) + '</b> also lists ' + esc(tx[1].hits.join(', ').toLowerCase()) + '.' : '') + ' Want to ask for someone?' : 'Both of our Texas therapists are moms and certified in perinatal mental health (PMH-C). Want to ask for someone, or let intake pick the best fit?';
      $$('[data-person]', s).forEach(function(b){ b.classList.toggle('is-rec', !!(best && best.hits.length && b.getAttribute('data-person') === best.t.n)); });
      $$('.tcard[data-name]').forEach(function(c){ c.classList.toggle('is-rec', !!(best && best.hits.length && c.getAttribute('data-name') === best.t.n)); });
    }
    steps.forEach(function(s, k){
      s.hidden = k !== 0;
      $$('[data-v]', s).forEach(function(b){ b.addEventListener('click', function(){
        var key = s.getAttribute('data-key'), v = b.getAttribute('data-v');
        if (key === 'stage') ctx.stage = v;
        if (key === 'ins'){ ctx.ins = v; ctx.state = 'TX'; var r = cover('TX', v); ctx.cover = r ? r.short : ''; var ans = s.parentNode.querySelector('[data-chatcover]'); if (ans && r) showCover(ans, r); }
        if (key === 'person'){ ctx.therapist = v === 'any' ? '' : v; }
        if (key === 'when') ctx.extra = ctx.extra.filter(function(x){ return !/^Best time/.test(x); }).concat(['Best time: ' + v]);
        renderCarry();
        answer(s, b.getAttribute('data-say') || b.textContent);
      }); });
      var multi = s.querySelector('[data-multi]');
      if (multi) multi.addEventListener('click', function(){
        var vals = $$('input:checked', s).map(function(x){ return x.value; });
        ctx.focus = vals.slice(); syncChecks(); renderCarry();
        answer(s, vals.length ? vals.join(', ') : 'Not sure yet');
      });
    });
    f.addEventListener('submit', function(e){
      e.preventDefault();
      var last = steps[steps.length - 1];
      var els = $$('input,select', last);
      for (var k = 0; k < els.length; k++){ if (!els[k].checkValidity()){ els[k].reportValidity(); return; } }
      var fd = new FormData(f), lines = ['Ad group: ' + fd.get('ad_group'), 'State: Texas'];
      if (ctx.stage) lines.push('Phase: ' + ctx.stage);
      if (ctx.focus.length) lines.push('On their mind: ' + ctx.focus.join('; '));
      if (ctx.cover) lines.push('Insurance: ' + ctx.cover);
      lines.push('Asked for: ' + (ctx.therapist || 'Best fit'));
      ctx.extra.forEach(function(x){ lines.push(x); });
      ['first','phone','email'].forEach(function(k){ var x = fd.get(k); if (x) lines.push(k + ': ' + x); });
      var pre = f.querySelector('.f-done pre'); if (pre) pre.textContent = lines.join('\n');
      var hid = f.querySelector('[name=context]'); if (hid) hid.value = lines.join('\n');
      f.classList.add('is-sent');
      var d = f.querySelector('.f-done'); d.setAttribute('tabindex','-1'); d.focus();
    });
  });

  /* ---------- sticky mobile bar + scroll reveal ---------- */
  var bar = $('.mbar'), hero = $('[data-hero]');
  if (bar && hero && 'IntersectionObserver' in window){
    new IntersectionObserver(function(es){ bar.classList.toggle('on', !es[0].isIntersecting); }, {rootMargin:'0px 0px -40% 0px'}).observe(hero);
  }
  var rv = $$('.rv');
  if (RM || !('IntersectionObserver' in window)) rv.forEach(function(el){ el.classList.add('in'); });
  else {
    var io = new IntersectionObserver(function(es){ es.forEach(function(e){ if (e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); } }); }, {rootMargin:'0px 0px -8% 0px'});
    rv.forEach(function(el){ io.observe(el); });
  }

  renderCarry();
})();
