/* The LMR lead form on the landing pages: same questions, look and HubSpot form as marketinglmr.com.
   Copied from src/_includes/shared/lead-form.html in the lmr-website repository, Dec 31, 2026 (rules: docs/lead-form.md there).
   Change both together. The form id and the thank-you address come from lmr-config.js. */
(function(){
  var HTML=`<div class="lmrlf" id="lmrlf">
  <form data-hs-do-not-collect="true" novalidate hidden>
    <div class="lmrlf-row">
      <div class="lmrlf-f"><label for="lmrlf-first">First name</label><input id="lmrlf-first" name="firstname" autocomplete="given-name" required data-need="Please add your first name."></div>
      <div class="lmrlf-f"><label for="lmrlf-last">Last name <em>(optional)</em></label><input id="lmrlf-last" name="lastname" autocomplete="family-name"></div>
    </div>
    <div class="lmrlf-row lmrlf-row--wide">
      <div class="lmrlf-f"><label for="lmrlf-email">Email</label><input id="lmrlf-email" name="email" type="email" inputmode="email" autocomplete="email" required data-need="Please add an email like name@practice.com."></div>
      <div class="lmrlf-f"><label for="lmrlf-phone">Phone number</label><input id="lmrlf-phone" name="phone" type="tel" inputmode="tel" autocomplete="tel" required data-need="Please add a phone number with at least 10 digits."></div>
    </div>
    <div class="lmrlf-f"><label for="lmrlf-org">Practice name <em>(optional)</em></label><input id="lmrlf-org" name="company" autocomplete="organization"></div>
    <fieldset class="lmrlf-set" data-need="Please pick your practice size.">
      <legend>How large is your practice?</legend>
      <div class="lmrlf-hint">Number of clinicians<div class="lmrlf-chairs" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M6 11V7.5A3.5 3.5 0 0 1 9.5 4h5A3.5 3.5 0 0 1 18 7.5V11a2.2 2.2 0 0 1 3 2v4.5a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V13a2.2 2.2 0 0 1 3-2zM6 11v3.5h12V11M6 18.5V21M18 18.5V21"/></svg><svg viewBox="0 0 24 24"><path d="M6 11V7.5A3.5 3.5 0 0 1 9.5 4h5A3.5 3.5 0 0 1 18 7.5V11a2.2 2.2 0 0 1 3 2v4.5a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V13a2.2 2.2 0 0 1 3-2zM6 11v3.5h12V11M6 18.5V21M18 18.5V21"/></svg><svg viewBox="0 0 24 24"><path d="M6 11V7.5A3.5 3.5 0 0 1 9.5 4h5A3.5 3.5 0 0 1 18 7.5V11a2.2 2.2 0 0 1 3 2v4.5a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V13a2.2 2.2 0 0 1 3-2zM6 11v3.5h12V11M6 18.5V21M18 18.5V21"/></svg><svg viewBox="0 0 24 24"><path d="M6 11V7.5A3.5 3.5 0 0 1 9.5 4h5A3.5 3.5 0 0 1 18 7.5V11a2.2 2.2 0 0 1 3 2v4.5a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V13a2.2 2.2 0 0 1 3-2zM6 11v3.5h12V11M6 18.5V21M18 18.5V21"/></svg><svg viewBox="0 0 24 24"><path d="M6 11V7.5A3.5 3.5 0 0 1 9.5 4h5A3.5 3.5 0 0 1 18 7.5V11a2.2 2.2 0 0 1 3 2v4.5a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V13a2.2 2.2 0 0 1 3-2zM6 11v3.5h12V11M6 18.5V21M18 18.5V21"/></svg><svg viewBox="0 0 24 24"><path d="M6 11V7.5A3.5 3.5 0 0 1 9.5 4h5A3.5 3.5 0 0 1 18 7.5V11a2.2 2.2 0 0 1 3 2v4.5a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V13a2.2 2.2 0 0 1 3-2zM6 11v3.5h12V11M6 18.5V21M18 18.5V21"/></svg><svg viewBox="0 0 24 24"><path d="M6 11V7.5A3.5 3.5 0 0 1 9.5 4h5A3.5 3.5 0 0 1 18 7.5V11a2.2 2.2 0 0 1 3 2v4.5a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V13a2.2 2.2 0 0 1 3-2zM6 11v3.5h12V11M6 18.5V21M18 18.5V21"/></svg></div></div>
      <div class="lmrlf-taps lmrlf-size">
        <label><input type="radio" name="practice_size" value="1 Clinician"><span><b>1<i class="lmrlf-sr"> clinician</i></b></span></label>
        <label><input type="radio" name="practice_size" value="2-10 Clinicians"><span><b>2&ndash;10<i class="lmrlf-sr"> clinicians</i></b></span></label>
        <label><input type="radio" name="practice_size" value="11-50 Clinicians"><span><b>11&ndash;50<i class="lmrlf-sr"> clinicians</i></b></span></label>
        <label><input type="radio" name="practice_size" value="50+ Clinicians"><span><b>50+<i class="lmrlf-sr"> clinicians</i></b></span></label>
      </div>
    </fieldset>
    <fieldset class="lmrlf-set" data-need="Please pick at least one.">
      <legend>Which services interest you most?</legend>
      <div class="lmrlf-hint">Pick as many as you like.</div>
      <div class="lmrlf-taps lmrlf-svc">
        <label><input type="checkbox" name="services_most_interested_in" value="Google Ads"><span>Google Ads</span></label>
        <label><input type="checkbox" name="services_most_interested_in" value="SEO"><span>SEO/AEO</span></label>
        <label><input type="checkbox" name="services_most_interested_in" value="Social Media"><span>Social media</span></label>
        <label><input type="checkbox" name="services_most_interested_in" value="Web Design"><span>Web design</span></label>
      </div>
    </fieldset>
    <fieldset class="lmrlf-set" data-need="Please pick at least one.">
      <legend>Does your practice accept insurance?</legend>
      <div class="lmrlf-hint">Pick all that fit.</div>
      <div class="lmrlf-taps lmrlf-ins">
        <label><input type="checkbox" name="does_your_practice_accept_insurance_" value="We accept private insurance (at least 1 carrier)"><span>Private insurance</span></label>
        <label><input type="checkbox" name="does_your_practice_accept_insurance_" value="We accept medicaid"><span>Medicaid</span></label>
        <label><input type="checkbox" name="does_your_practice_accept_insurance_" value="We are private pay only"><span>Self-pay only</span></label>
      </div>
    </fieldset>
    <div class="lmrlf-f"><label for="lmrlf-msg">How can we help you? <em>(optional)</em></label><textarea id="lmrlf-msg" name="message" rows="3"></textarea></div>
    <label class="lmrlf-ok"><input type="checkbox" name="textok"><span>Yes, LMR Digital Marketing may text me about my inquiry and appointment reminders at the number above. Message frequency varies. Message and data rates may apply. Reply STOP to opt out or HELP for help. Agreeing to texts is not required to book or to work with us. See our <a href="https://marketinglmr.com/privacy-policy/" target="_blank" rel="noopener">Privacy Policy</a>.</span></label>
    <input type="hidden" name="context">
    <button type="submit" class="lmrlf-go">Send and pick a time</button>
    <p class="lmrlf-err lmrlf-fail" role="alert" hidden></p>
  </form>
  <div class="lmrlf-test" hidden></div>
  <div class="lmrlf-hs" id="lmrlf-hs"></div>
</div>`;
  var C=window.LMR_HS,slot=document.getElementById('lead-form');
  if(!C||!slot){return;}
  slot.innerHTML=HTML;slot.classList.add('is-ready');
  var box=document.getElementById('lmrlf');
  var form=box.querySelector('form'),sets=[].slice.call(form.querySelectorAll('.lmrlf-set'));
  var fail=box.querySelector('.lmrlf-fail'),send=form.querySelector('[type=submit]'),test=box.querySelector('.lmrlf-test'),hs=document.getElementById('lmrlf-hs');
  var live=C.live;

  /* The HubSpot form: shown when HubSpot turns a submission down (for example when CAPTCHA is on for the form in HubSpot). */
  function hubspotForm(){
    if(hs.getAttribute('data-on')){return;}
    hs.setAttribute('data-on','1');
    var go=function(){window.hbspt.forms.create({region:C.region,portalId:C.portalId,formId:C.formId,target:'#lmrlf-hs',redirectUrl:C.redirectUrl});};
    if(window.hbspt){if(window.hbspt.forms){go();return;}}
    var s=document.createElement('script');
    s.src='https://js.hsforms.net/forms/embed/v2.js';s.charset='utf-8';s.async=true;s.onload=go;
    s.onerror=function(){hs.removeAttribute('data-on');hs.innerHTML='<p class="lmrlf-note">The form did not load. Please refresh the page to try again.</p>';};
    document.head.appendChild(s);
  }
  form.hidden=false;
  function mark(i,msg){
    var id=i.id+'-err',p=document.getElementById(id);
    if(!msg){i.removeAttribute('aria-invalid');i.removeAttribute('aria-describedby');if(p){p.remove();}return true;}
    if(!p){p=document.createElement('p');p.id=id;p.className='lmrlf-err';(i.closest('.lmrlf-set')||i.parentNode).appendChild(p);}
    p.textContent=msg;i.setAttribute('aria-invalid','true');i.setAttribute('aria-describedby',id);
    return false;
  }
  function check(i){
    var v=i.value.trim(),bad=i.required&&!v;
    if(i.type==='email'&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)){bad=true;}
    if(i.type==='tel'&&v.replace(/\D/g,'').length<10){bad=true;}
    return mark(i,bad?i.getAttribute('data-need'):'');
  }
  /* A tap question: the message goes under the buttons, and the first button takes the focus. */
  function picked(s){return [].filter.call(s.querySelectorAll('input'),function(i){return i.checked;}).map(function(i){return i.value;});}
  function checkSet(s){var f=s.querySelector('input');if(!f.id){f.id='lmrlf-'+f.name;}return mark(f,picked(s).length?'':s.getAttribute('data-need'));}
  /* The chairs fill with the size picked. */
  var chairs=box.querySelectorAll('.lmrlf-chairs svg'),sizes=[].slice.call(form.elements.practice_size);
  function dress(){
    var n=sizes.findIndex(function(i){return i.checked;});
    [].forEach.call(chairs,function(c,k){c.classList.toggle('is-on',k<=n*2);});
  }
  /* A refresh or an interruption keeps the answers: this browser tab only, never sent anywhere, and cleared once the form is sent.
     The text consent is not kept, so it is always given fresh. */
  var KEEP='lmr_form_draft';
  function keep(){
    var d={};
    [].forEach.call(form.elements,function(i){if(!i.name||i.name==='textok'||i.name==='context'){return;}if(i.type==='radio'||i.type==='checkbox'){if(i.checked){(d[i.name]=d[i.name]||[]).push(i.value);}}else if(i.value){d[i.name]=i.value;}});
    try{sessionStorage.setItem(KEEP,JSON.stringify(d));}catch(e){}
  }
  function forget(){try{sessionStorage.removeItem(KEEP);}catch(e){}}
  try{
    var was=JSON.parse(sessionStorage.getItem(KEEP)||'{}')||{};
    [].forEach.call(form.elements,function(i){var v=was[i.name];if(v===undefined||i.name==='textok'||i.name==='context'){return;}if(i.type==='radio'||i.type==='checkbox'){i.checked=v.indexOf(i.value)>-1;}else{i.value=v;}});
  }catch(e){}
  /* Self-pay only and an insurance answer cannot both be true: the newest pick wins. */
  function agree(t){
    if(t.name!=='does_your_practice_accept_insurance_'||!t.checked){return;}
    var self=/private pay only/;
    [].forEach.call(form.querySelectorAll('[name="'+t.name+'"]'),function(i){if(i!==t&&self.test(i.value)!==self.test(t.value)){i.checked=false;}});
  }
  dress();
  /* A moment later, so a message that appears does not push a button out from under the tap that left the field. */
  form.addEventListener('focusout',function(e){var i=e.target;if(i.required&&i.value.trim()){setTimeout(function(){if(document.activeElement!==i){check(i);}},250);}});
  form.addEventListener('input',function(e){
    var s=e.target.closest('.lmrlf-set');
    agree(e.target);dress();keep();
    if(s){if(s.querySelector('.lmrlf-err')){checkSet(s);}}else if(e.target.getAttribute('aria-invalid')){check(e.target);}
  });

  /* Field names and values are HubSpot's own (contact properties). Several answers go in one value with ; between them. */
  function payload(){
    var fields=[],add=function(n,v){if(v){fields.push({objectTypeId:'0-1',name:n,value:v});}};
    ['firstname','lastname','email','phone','company'].forEach(function(k){add(k,form.elements[k].value.trim());});
    sets.forEach(function(s){add(s.querySelector('input').name,picked(s).join(';'));});
    /* The text consent goes in the message until the sms_consent field is on the HubSpot form. */
    var told=form.elements.context.value.trim();
    add('message',[form.elements.message.value.trim(),told?'Picked on the landing page: '+told:'',form.elements.textok.checked?'Agreed to texts: Yes':''].filter(Boolean).join('\n'));
    var context={pageUri:location.href,pageName:document.title},m=document.cookie.match(/(?:^|; )hubspotutk=([^;]*)/);
    if(m){context.hutk=decodeURIComponent(m[1]);}
    return {fields:fields,context:context};
  }
  form.addEventListener('submit',function(e){
    e.preventDefault();
    var bad=[].filter.call(form.querySelectorAll('input[required],.lmrlf-set'),function(i){return i.matches('.lmrlf-set')?!checkSet(i):!check(i);}).map(function(i){return i.matches('.lmrlf-set')?i.querySelector('input'):i;});
    if(bad.length){bad[0].focus();return;}
    var body=payload();
    if(!live){
      forget();
      /* A preview opened with ?lmrtest=<the test contact's booking-link token> goes on to Tori's real times. HubSpot gets nothing. */
      var key=new URLSearchParams(location.search).get('lmrtest');
      if(key){location.assign(C.redirectUrl+'?t='+encodeURIComponent(key));return;}
      form.hidden=true;test.hidden=false;
      test.innerHTML='<strong>Preview only. Nothing was sent.</strong> On the live site this goes to HubSpot and Tori\u2019s open times come up next.<pre></pre>';
      test.querySelector('pre').textContent=body.fields.map(function(f){return f.name+': '+f.value;}).join('\n');
      return;
    }
    send.disabled=true;send.textContent='Sending...';fail.hidden=true;
    fetch('https://api.hsforms.com/submissions/v3/integration/submit/'+C.portalId+'/'+C.formId,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)})
    .then(function(r){
      if(r.ok){
        forget();
        /* The same message HubSpot's own form sends, so lmr-config.js hands the email to the booking page. */
        window.postMessage({type:'hsFormCallback',id:C.formId,eventName:'onFormSubmitted',data:{submissionValues:{email:form.elements.email.value.trim()}}},location.origin);
        /* The thank-you page counts one Google Ads conversion per submissionGuid. HubSpot's own form adds one, so this does too. */
        var id=window.crypto&&crypto.randomUUID?crypto.randomUUID():Date.now()+'-'+Math.random().toString(36).slice(2);
        setTimeout(function(){location.assign(C.redirectUrl+'?submissionGuid='+id);},300);
        return;
      }
      if(r.status>=400&&r.status<500&&r.status!==429){
        form.hidden=true;
        hs.insertAdjacentHTML('beforebegin','<p class="lmrlf-note" role="alert">That did not go through on our side. Please use this version of the form instead.</p>');
        hubspotForm();return;
      }
      throw new Error('HubSpot '+r.status);
    }).catch(function(){
      send.disabled=false;send.textContent='Send and pick a time';
      fail.textContent='That did not send. Your answers are still here, so please try again.';fail.hidden=false;
    });
  });
})();

/* "Request a call" buttons. The page is long and its pictures load while it scrolls, so the browser's own jump
   stopped short, in the questions above the form. This goes straight there and holds its place while the page settles.
   On phones it goes to the form card, not to the text above it. */
(function(){
  var start=document.getElementById('start'),card=document.getElementById('f2-panel');
  if(!start||!card){return;}
  function go(){
    var to=window.innerWidth<=900?card:start,head=document.querySelector('header.top'),moved=false,n=0;
    [].forEach.call(start.querySelectorAll('.rv'),function(e){e.classList.add('in');});
    var stop=function(){moved=true;};
    ['wheel','touchstart','pointerdown','keydown'].forEach(function(k){window.addEventListener(k,stop,{once:true,passive:true});});
    (function hold(){
      if(moved||n++>20){return;}
      var y=to.getBoundingClientRect().top-(to===card?(head?head.offsetHeight:0)+14:0);
      if(Math.abs(y)>3){window.scrollTo({top:window.scrollY+y,behavior:'instant'});}
      setTimeout(hold,150);
    })();
  }
  document.addEventListener('click',function(e){
    var a=e.target.closest&&e.target.closest('a[href="#start"]');
    if(!a||e.defaultPrevented||e.metaKey||e.ctrlKey||e.shiftKey){return;}
    e.preventDefault();history.replaceState(null,'','#start');
    card.setAttribute('tabindex','-1');card.style.outline='none';card.focus({preventScroll:true});go();
  });
  if(location.hash==='#start'){go();}
})();
