{
  // Highlight the current section in the table of contents
  const links=[...document.querySelectorAll('.toc a')];
  const map=new Map(links.map(a=>[a.getAttribute('href').slice(1),a]));
  if('IntersectionObserver' in window&&links.length){
    const tocObs=new IntersectionObserver(es=>{es.forEach(e=>{if(e.isIntersecting){links.forEach(l=>l.classList.remove('on'));const a=map.get(e.target.id);if(a){a.classList.add('on');const row=a.parentElement;const l=a.offsetLeft-row.offsetLeft,r=l+a.offsetWidth;if(l<row.scrollLeft||r>row.scrollLeft+row.clientWidth){row.scrollLeft=l-(row.clientWidth-a.offsetWidth)/2}}}})},{rootMargin:'-40% 0px -55% 0px'});
    map.forEach((a,id)=>{const el=document.getElementById(id);if(el)tocObs.observe(el)});
  }

  // Checklists with a progress meter
  document.querySelectorAll('.check').forEach(box=>{
    const boxes=[...box.querySelectorAll('input[type=checkbox]')];
    const bar=box.querySelector('.meter i');const msg=box.querySelector('.msg');
    const msgs=JSON.parse(box.dataset.msgs||'[]');
    const upd=()=>{const n=boxes.filter(b=>b.checked).length;const pct=boxes.length?n/boxes.length*100:0;if(bar)bar.style.width=pct+'%';if(msg&&msgs.length){msg.textContent=n===0?msgs[0]:n===boxes.length?msgs[2]:msgs[1]}};
    boxes.forEach(b=>b.addEventListener('change',upd));upd();
  });

  // Demo forms: nothing is sent anywhere
  document.querySelectorAll('form.demo').forEach(f=>{
    f.addEventListener('submit',e=>{e.preventDefault();const ok=f.querySelector('.sent');if(ok){ok.style.display='block';ok.focus?.()}f.reset()});
  });

  // Booking buttons on the demo point at the form instead of the live booking portal
  document.querySelectorAll('[data-demo-book]').forEach(b=>b.addEventListener('click',e=>{const t=document.getElementById('start');if(t){e.preventDefault();t.scrollIntoView({behavior:'smooth'});const first=t.querySelector('input');if(first)setTimeout(()=>first.focus({preventScroll:true}),500)}}));

  // Hide any remote image that cannot load so the branded placeholder shows
  document.querySelectorAll('.photo>img').forEach(img=>{const hide=()=>img.remove();if(img.complete&&!img.naturalWidth)hide();else img.addEventListener('error',hide)});
}
