(function(){
  var t,box;
  function say(m){box=box||document.querySelector('.pv-toast');box.textContent=m;box.hidden=false;clearTimeout(t);t=setTimeout(function(){box.hidden=true},4000)}
  document.addEventListener('click',function(e){
    if(e.target.closest('.client-note')){e.stopPropagation();return}
    var a=e.target.closest('[data-demo-booking]');
    if(a){e.preventDefault();say('Booking is turned off in this preview. On the live site this opens the booking page.')}
  },true);
  document.addEventListener('submit',function(e){e.preventDefault();e.stopImmediatePropagation();say('The newsletter form is turned off in this preview. Nothing was sent.')},true);
  // keyboard access for the FAQ rows
  document.querySelectorAll('.accordion-item-wrapper').forEach(function(i){
    var h=i.querySelector('.accordion-heading');h.tabIndex=0;h.setAttribute('role','button');
    h.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();h.click()}});
  });
})();
