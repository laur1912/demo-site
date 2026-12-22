(function () {
  var toast = document.querySelector('.toast'), timer;
  function say(text) {
    toast.textContent = text;
    toast.classList.add('on');
    clearTimeout(timer);
    timer = setTimeout(function () { toast.classList.remove('on'); }, 4000);
  }
  document.querySelectorAll('[data-live]').forEach(function (b) {
    b.addEventListener('click', function () { say('Preview only. This button works on the live site.'); });
  });
  document.querySelectorAll('form').forEach(function (f) {
    f.addEventListener('submit', function (e) { e.preventDefault(); say('Preview only. Nothing was sent.'); });
  });
  var burger = document.querySelector('.burger'), nav = document.getElementById('nav');
  if (burger) burger.addEventListener('click', function () {
    burger.setAttribute('aria-expanded', nav.classList.toggle('open'));
  });
  var drops = document.querySelectorAll('.dd');
  function closeAll(except) {
    drops.forEach(function (d) {
      if (d !== except) { d.classList.remove('open'); d.firstElementChild.setAttribute('aria-expanded', 'false'); }
    });
  }
  drops.forEach(function (d) {
    d.firstElementChild.addEventListener('click', function () {
      closeAll(d);
      this.setAttribute('aria-expanded', d.classList.toggle('open'));
    });
  });
  document.addEventListener('click', function (e) { if (!e.target.closest('.dd')) closeAll(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeAll(); });
  var here = location.pathname.split('/').pop();
  document.querySelectorAll('.hd li a').forEach(function (a) {
    if (a.getAttribute('href') === here) a.setAttribute('aria-current', 'page');
  });
})();
