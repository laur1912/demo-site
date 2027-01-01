/* LMR landing pages, round 4 (Dec 31, 2026). Loaded after lp-r2.js and lp-r3.js.
   Motion and small helpers ported from marketinglmr.com. Every section reads fine without this script,
   and with reduced motion everything simply sits in its final place. */
(function () {
  var d = document;
  var $ = function (s, r) { return (r || d).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || d).querySelectorAll(s)); };
  var still = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  var cl = function (x) { return x < 0 ? 0 : x > 1 ? 1 : x; };
  var canSee = 'IntersectionObserver' in window;
  function track(a, l) { if (window.LMRtrack) window.LMRtrack(a, l); }
  function on(el) { return el.getAttribute('aria-pressed') === 'true' || el.getAttribute('aria-selected') === 'true'; }
  function seen(el, fn, th) {
    if (!canSee) { fn(); return; }
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { io.disconnect(); fn(); } }); }, { threshold: th || 0.2 });
    io.observe(el);
  }

  /* Cards that sit side by side arrive one after another. */
  $$('.r4 ul, .r4 ol, .r4 .d3grid, .r4 .grid3, .rev4').forEach(function (g) {
    var k = 0; Array.prototype.forEach.call(g.children, function (c) { if (c.classList.contains('rv')) c.style.setProperty('--k4', Math.min(k++, 5)); });
  });

  /* Choices: every row is full and no label wraps. Then a mint pill slides to whatever is chosen. */
  $$('.seg').forEach(function (box) {
    var items = $$('button', box), n = items.length, max = +box.getAttribute('data-max') || n;
    var tries = (n === 4 ? [4, 2, 1] : [n, 1]).filter(function (c) { return c <= max; });
    var pill = d.createElement('span'), first = true, w = 0;
    pill.className = 'seg-pill'; pill.setAttribute('aria-hidden', 'true');
    box.appendChild(pill); box.classList.add('glide');
    function place() {
      var a = items.filter(on)[0];
      if (!a || !a.offsetWidth) { pill.style.opacity = '0'; first = true; return; }
      if (first || still) pill.style.transition = 'none';
      pill.style.width = a.offsetWidth + 'px'; pill.style.height = a.offsetHeight + 'px';
      pill.style.transform = 'translate(' + a.offsetLeft + 'px,' + a.offsetTop + 'px)'; pill.style.opacity = '1';
      if (first) { void pill.offsetWidth; first = false; }
      if (!still) pill.style.transition = '';
    }
    function fit() {
      if (!box.offsetWidth) return;
      w = box.offsetWidth;
      for (var i = 0; i < tries.length; i++) {
        box.style.setProperty('--cols', tries[i]); box.setAttribute('data-cols', tries[i]);
        box.classList.remove('uneven');
        if (items.every(function (b) { return b.scrollWidth <= b.clientWidth; })) break;
        /* One long label: the row stays one row, and each option is as wide as its words need. */
        if (tries[i] === n && w > 600) { box.classList.add('uneven'); if (box.scrollWidth <= box.clientWidth && items.every(function (b) { return b.scrollWidth <= b.clientWidth; })) break; box.classList.remove('uneven'); }
      }
      first = true; place();
    }
    fit();
    new MutationObserver(place).observe(box, { subtree: true, attributes: true, attributeFilter: ['aria-pressed', 'aria-selected'] });
    if ('ResizeObserver' in window) new ResizeObserver(function () { if (box.offsetWidth !== w) fit(); }).observe(box); else window.addEventListener('resize', fit);
    if (d.fonts && d.fonts.ready) d.fonts.ready.then(fit);
  });

  /* The quiz and the priority switch show the same plan, so they agree. New words ease in. */
  function planMoves() {
    if (still || !d.body.animate) return;
    $$('#plan-road li > div, .side90 > div').forEach(function (el, i) {
      el.animate([{ opacity: 0, transform: 'translateY(10px)' }, { opacity: 1, transform: 'none' }], { duration: 450, delay: i * 60, fill: 'backwards', easing: 'cubic-bezier(.2,.8,.2,1)' });
    });
  }
  $$('[data-q="goal"]').forEach(function (b) {
    b.addEventListener('click', function () { $$('[data-road]').forEach(function (x) { x.setAttribute('aria-pressed', x.getAttribute('data-road') === b.getAttribute('data-v') ? 'true' : 'false'); }); });
  });
  $$('[data-q], [data-road]').forEach(function (b) { b.addEventListener('click', planMoves); });

  /* Why LMR: the photo opens clear and close while the headline rises in word by word. Then the photo falls back, softens and
     darkens, and the light color sweeps across the headline from left to right as the color cards rise.
     Every value glides toward the scroll position instead of jumping to it, so a mouse wheel looks as smooth as a trackpad. */
  var why = $('.why5');
  if (why && !still) (function () {
    var inn = $('.why5-in', why), cards = $$('.why5-cards li', why), words = [], now = null, running = false;
    var ease = function (x) { x = cl(x); return x * x * (3 - 2 * x); };
    $$('.why5 h2, .why5 h2 .swash').forEach(function (box) {
      Array.prototype.slice.call(box.childNodes).forEach(function (n) {
        if (n.nodeType !== 3) return;
        var f = d.createDocumentFragment();
        n.nodeValue.split(/(\s+)/).forEach(function (t) {
          if (!t.trim()) { f.appendChild(d.createTextNode(t)); return; }
          var w = d.createElement('span'); w.className = 'w5'; w.textContent = t; f.appendChild(w);
        });
        box.replaceChild(f, n);
      });
    });
    $$('.why5 .w5').forEach(function (w) {
      words.push({ el: w });
    });
    var goal = function () {
      var vh = window.innerHeight, r = why.getBoundingClientRect(), top = inn.getBoundingClientRect().top;
      return [1 - r.top / vh, (vh * 1.02 - top - cards[0].offsetTop) / (vh * 0.56)].concat(cards.map(function (c) { return cl((vh * 1.05 - top - c.offsetTop) / (vh * 0.56)); }))
        .map(function (v) { return Math.max(-0.2, Math.min(1.4, v)); });
    };
    var draw = function () {
      var t = now[0], dark = ease(now[1]), n = words.length;
      why.style.setProperty('--a', (1 - Math.pow(1 - cl(t / 0.9), 3)).toFixed(4));
      why.style.setProperty('--d', dark.toFixed(4));
      words.forEach(function (w, i) {
        var k = i / Math.max(1, n - 1), up = cl((t - 0.16 - k * 0.14) / 0.42), e = 1 - Math.pow(1 - up, 2.4), c = cl((dark - 0.48) / 0.28 * n - i) * 100;
        w.el.style.transform = e < 1 ? 'translateY(' + ((1 - e) * 130).toFixed(1) + 'px)' : 'none';
        w.el.style.opacity = cl(e * 1.25).toFixed(3);
        w.el.style.setProperty('--c5', c.toFixed(1) + '%');
      });
      cards.forEach(function (c, i) { c.style.setProperty('--p', (1 - Math.pow(1 - cl(now[i + 2]), 2)).toFixed(4)); });
    };
    var last = 0;
    var glide = function (ts) {
      var g = goal(), k = 1 - Math.pow(0.86, Math.min(50, ts - last || 16) / 16), far = false; last = ts;
      now = now.map(function (v, i) { var x = g[i] - v; if (Math.abs(x) < 0.0008) return g[i]; far = true; return v + x * k; });
      draw(); running = far; if (far) window.requestAnimationFrame(glide);
    };
    var ask = function () {
      var r = why.getBoundingClientRect(), near = r.bottom > -200 && r.top < window.innerHeight + 200;
      if (!near) { now = goal(); return; }
      if (!running) { running = true; last = 0; window.requestAnimationFrame(glide); }
    };
    now = goal(); draw(); window.addEventListener('scroll', ask, { passive: true }); window.addEventListener('resize', ask); window.addEventListener('load', ask);
  })();

  /* Why LMR: a big two-line headline whose longest line runs exactly as wide as the three cards. The cards come to rest just under it. */
  var line = $('.why5 h2'), row = $('.why5-cards');
  if (line && row) {
    var span = function () {
      line.style.fontSize = '';
      if (window.innerWidth <= 900) return;
      var room = line.clientWidth, cs = getComputedStyle(line), pen = d.createElement('canvas').getContext('2d'), best = 0;
      var cap = Math.min(73, window.innerHeight * 0.084), words = line.textContent.trim().split(/\s+/);
      pen.font = cs.fontWeight + ' 100px ' + cs.fontFamily;
      for (var i = 1; i < words.length; i++) {
        var wide = Math.max(pen.measureText(words.slice(0, i).join(' ')).width, pen.measureText(words.slice(i).join(' ')).width);
        best = Math.max(best, Math.min(cap, 99.6 * room / wide));
      }
      line.style.fontSize = best.toFixed(2) + 'px';
      var rest = row.children[0].offsetHeight + 56;
      row.parentNode.style.setProperty('--m', rest + 'px');
      row.parentNode.style.setProperty('--pt', Math.max(56, Math.round(window.innerHeight * 0.84 - 104 - line.parentNode.offsetHeight - rest)) + 'px');
    };
    span(); window.addEventListener('resize', span); if (d.fonts && d.fonts.ready) d.fonts.ready.then(span);
  }

  /* Marketing stuck: the right column ends level with the list, until a line is opened. */
  var left = $('.stuck5l'), right = $('.stuck5r');
  if (left && right) {
    var level = function () { if (!$('.srow.on', left)) right.style.setProperty('--left', left.offsetHeight + 'px'); };
    level(); window.addEventListener('resize', level); window.addEventListener('load', level);
    if (d.fonts && d.fonts.ready) d.fonts.ready.then(level);
  }

  /* The strategy call: the same steps as "Paid Advertising" on marketinglmr.com/marketing-for-mental-health/.
     Card one fills the row, the row splits for card two, then for card three. It plays by itself while in view. */
  var ol = $('.steps5');
  if (ol && !still && canSee) {
    var li = Array.prototype.slice.call(ol.children), dash5 = $$('.dash5 i'), pic = $('.call5-bg'), n = 0, clock = null, begun = false, inView = false;
    var small = function () { return window.innerWidth <= 900; };
    /* Keep the height of the finished row, so nothing around it moves while the cards open. */
    var tall = function () {
      var was = ol.classList.contains('play'); ol.classList.remove('play');
      var h = ol.offsetHeight; if (was) ol.classList.add('play');
      ol.style.setProperty('--tall', h + 'px');
    };
    var set = function (k) {
      n = k;
      li.forEach(function (x, i) {
        x.classList.toggle('is-open', i <= k); x.classList.toggle('is-current', i === k); x.classList.toggle('is-done', i < k || (k === li.length - 1 && i === k));
        x.setAttribute('aria-hidden', i <= k ? 'false' : 'true'); x.inert = i > k;
      });
      dash5.forEach(function (x, i) { x.classList.toggle('on', i <= k); });
      pic.style.setProperty('--go', [4, 0, -4][k] + '%');
    };
    var go = function () {
      clearTimeout(clock); set(n < li.length - 1 ? n + 1 : 0);
      if (inView && !(small() && n === li.length - 1)) clock = setTimeout(go, n === li.length - 1 ? 6000 : 3400);
    };
    li.forEach(function (x, i) { x.addEventListener('click', function (e) {
      if (e.target.closest('a') || !x.classList.contains('is-current')) return;
      go(); track('call_step', 'step ' + (n + 1));
    }); });
    tall(); window.addEventListener('resize', tall); if (d.fonts && d.fonts.ready) d.fonts.ready.then(tall);
    ol.classList.add('play'); set(0);
    if (pic.hasAttribute('data-lit')) pic.classList.add('lit'); /* a bright photo starts lighter, then darkens as the cards arrive */
    new IntersectionObserver(function (es) {
      inView = es[es.length - 1].isIntersecting; clearTimeout(clock);
      if (inView) pic.classList.remove('lit');
      if (inView && !(small() && n === li.length - 1)) { clock = setTimeout(go, begun ? 2400 : 2600); begun = true; }
    }, { threshold: 0.45 }).observe(ol);
  }

  /* Results: the cards start as one stacked hand, then fan out into their places. */
  $$('[data-fan4]').forEach(function (el) {
    var kids = Array.prototype.slice.call(el.children);
    if (still || !canSee || kids.length < 2) return;
    var r = el.getBoundingClientRect();
    kids.forEach(function (k, i) {
      var q = k.getBoundingClientRect();
      k.style.transition = 'none'; k.style.setProperty('--i', i); k.style.zIndex = String(kids.length - i); k.style.position = 'relative';
      k.style.transform = 'translate(' + (r.left + r.width / 2 - q.left - q.width / 2) + 'px,' + (r.top + Math.min(r.height, 520) / 2 - q.top - q.height / 2) + 'px) rotate(' + (i - (kids.length - 1) / 2) * 7 + 'deg) scale(.9)';
    });
    void el.offsetWidth; kids.forEach(function (k) { k.style.transition = ''; });
    /* On a phone the stack is tall, so go by how far its top is up the screen. */
    var go = function () {
      if (el.getBoundingClientRect().top > window.innerHeight * 0.66) return;
      window.removeEventListener('scroll', go);
      kids.forEach(function (k) { k.style.transform = ''; });
      setTimeout(function () { kids.forEach(function (k) { k.style.zIndex = ''; k.style.position = ''; k.style.setProperty('--i', 0); }); }, 1300);
    };
    window.addEventListener('scroll', go, { passive: true }); go();
  });

  /* Questions: one open at a time. The answer's lines swing up one after another while the last answer closes. */
  if (d.body.animate) {
    var EASE = 'cubic-bezier(.65,.05,.05,.9)', MS = 500;
    var words = function (panel) {
      var made = [], undo = [], walk = d.createTreeWalker(panel, NodeFilter.SHOW_TEXT), nodes = [], t;
      while ((t = walk.nextNode())) if (t.nodeValue.trim()) nodes.push(t);
      var h = panel.scrollHeight;
      nodes.forEach(function (t) {
        var f = d.createDocumentFragment(), bits = [];
        t.nodeValue.split(/(\s+)/).forEach(function (s) {
          if (!s) return;
          if (!s.trim()) { var sp = d.createTextNode(s); f.appendChild(sp); bits.push(sp); return; }
          var o = d.createElement('fq-w'), i = d.createElement('fq-i'); i.textContent = s; o.appendChild(i); f.appendChild(o); bits.push(o); made.push(o);
        });
        t.parentNode.replaceChild(f, t); undo.push([bits, t]);
      });
      return { made: made, same: Math.abs(panel.scrollHeight - h) < 2, back: function () { undo.forEach(function (u) { var f = u[0][0]; if (f && f.parentNode) f.parentNode.insertBefore(u[1], f); u[0].forEach(function (x) { if (x.parentNode) x.parentNode.removeChild(x); }); }); undo = []; } };
    };
    var run = function (dt, open) {
      var panel = $('.ans', dt), from = dt._run ? panel.getBoundingClientRect().height : null;
      if (dt._run) dt._run();
      if (open) { dt.removeAttribute('data-closing'); dt.open = true; } else dt.setAttribute('data-closing', '');
      panel.classList.add('moving');
      var full = panel.getBoundingClientRect().height, pb = getComputedStyle(panel).paddingBottom, anims = [], w = null, end = 0;
      if (open) {
        w = words(panel);
        if (!w.same) { w.back(); w = null; anims.push(panel.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 400, delay: 150, fill: 'backwards' })); }
        else {
          var line = -1, bottom = -1e9, left = 0;
          w.made.map(function (x) { return x.getBoundingClientRect(); }).forEach(function (q, k) {
            if (q.top > bottom - q.height * 0.4) { line++; left = q.left; bottom = q.bottom; }
            var dl = 170 + line * 60; end = Math.max(end, dl + 520);
            anims.push(w.made[k].firstChild.animate([{ transform: 'translateY(' + (q.height * 1.05 + (q.left - left) * 0.0384).toFixed(1) + 'px) rotate(2.2deg)' }, { transform: 'none' }], { duration: 520, delay: dl, fill: 'backwards', easing: 'cubic-bezier(.2,.75,.2,1)' }));
          });
        }
      }
      var zero = { height: '0px', paddingBottom: '0px' }, all = { height: full + 'px', paddingBottom: pb };
      anims.push(panel.animate([from !== null ? { height: from + 'px', paddingBottom: pb } : open ? zero : all, open ? all : zero], { duration: MS, easing: EASE, fill: 'both' }));
      var done = false, timer, finish = function () {
        if (done) return; done = true; clearTimeout(timer);
        if (!open) { dt.open = false; dt.removeAttribute('data-closing'); }
        anims.forEach(function (a) { a.cancel(); }); if (w) w.back();
        panel.classList.remove('moving'); dt._run = null;
      };
      dt._run = finish; timer = setTimeout(finish, Math.max(MS, end) + 40);
    };
    /* A long answer closing above would pull the page up, so keep the tapped question in view. */
    var hold = function (dt) {
      var s = $('summary', dt), min = Math.min(s.getBoundingClientRect().top, 110), t0 = performance.now();
      (function step() { var off = s.getBoundingClientRect().top - min; if (off < -1) window.scrollBy({ top: off, left: 0, behavior: 'instant' }); if (performance.now() - t0 < MS + 60) window.requestAnimationFrame(step); })();
    };
    $$('.q4').forEach(function (list) {
      var all = $$('details', list), isOpen = function (x) { return x.open && !x.hasAttribute('data-closing'); };
      all.forEach(function (dt) {
        $('summary', dt).addEventListener('click', function (e) {
          e.preventDefault();
          var open = !isOpen(dt), others = open ? all.filter(function (x) { return x !== dt && isOpen(x); }) : [];
          if (still) { others.forEach(function (x) { x.open = false; }); dt.open = open; return; }
          if (others.length) hold(dt);
          others.forEach(function (x) { run(x, false); });
          run(dt, open);
        });
      });
    });
  }

  /* Dashboard labels: each one brings up its note. */
  var dash = $('.art-dash');
  if (dash) {
    var pins = $$('.pin', dash), outs = $$('.dash-out > div', dash);
    pins.forEach(function (p, i) { p.addEventListener('click', function () {
      pins.forEach(function (x) { x.setAttribute('aria-pressed', x === p ? 'true' : 'false'); });
      outs.forEach(function (o, k) { o.classList.toggle('on', k === i); });
      track('dashboard_label', p.textContent.trim());
    }); });
  }

  /* Websites: the two behind fan out, and the buttons swap the one in front. */
  var sites = $('.art-sites');
  if (sites) {
    if (!still) { sites.classList.add('shut'); setTimeout(function () { sites.classList.remove('shut'); }, 350); }
    var shot = $('.view img', sites), url = $('.bar span', sites), sw = $$('.seg button', sites);
    sw.forEach(function (b) { b.addEventListener('click', function () {
      sw.forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
      shot.style.animation = 'none'; shot.src = b.getAttribute('data-src'); shot.alt = b.getAttribute('data-alt'); url.textContent = b.getAttribute('data-url');
      void shot.offsetWidth; shot.style.animation = '';
      track('site_preview', b.textContent.trim());
    }); });
  }

  /* Phone: a search types itself, then the ad opens under it. */
  var sx = $('.sx');
  if (sx && !still && canSee) {
    var q = $('.sx-q', sx), sets = $$('.sx-set', sx), at = 0, live = false, timer = null;
    sx.classList.add('run');
    var wait = function (fn, ms) { clearTimeout(timer); timer = setTimeout(function () { if (live) fn(); }, ms); };
    var type = function (txt, c) { q.textContent = txt.slice(0, c); if (c < txt.length) wait(function () { type(txt, c + 1); }, 45 + Math.random() * 45); else wait(function () { sx.classList.add('open'); wait(shut, 4600); }, 350); };
    var wipe = function () { var t = q.textContent.slice(0, -1); q.textContent = t; if (t) wait(wipe, 18); else { at = (at + 1) % sets.length; start(); } };
    var shut = function () { sx.classList.remove('open'); wait(wipe, 500); };
    var start = function () { sets.forEach(function (s, k) { s.classList.toggle('on', k === at); }); type(sets[at].getAttribute('data-q'), 1); };
    q.textContent = '';
    new IntersectionObserver(function (es) { var v = es[es.length - 1].isIntersecting; if (v && !live) { live = true; sx.classList.remove('open'); start(); } if (!v) { live = false; clearTimeout(timer); } }, { threshold: 0.2 }).observe(sx);
  }
})();

/* Testimonials: the main site's logo switcher (review-switcher.html), unchanged. */
(function(){
  if(window.lmrSwitcher)return;window.lmrSwitcher=1;
  function start(box){
    var pairs=[].slice.call(box.querySelectorAll('.lmrs-pair')),logos=[].slice.call(box.querySelectorAll('.lmrs-logo')),say=box.querySelector('.lmrs-say');
    var calm=matchMedia('(prefers-reduced-motion: reduce)'),now=0,EASE='cubic-bezier(.22,.7,.3,1)';
    function cards(p){return [p.querySelector('.lmrs-photo'),p.querySelector('.lmrs-quote')];}
    function stop(p){p.getAnimations({subtree:true}).forEach(function(a){a.cancel();});p.classList.remove('is-leaving');p.style.zIndex='';}
    function show(n){
      if(n===now)return;
      var old=pairs[now],next=pairs[n],k=cards(old);
      /* Freeze the old pair where it is, even mid-flight, then clear every other animation. */
      var seen=getComputedStyle(old).opacity,held=k.map(function(c){return getComputedStyle(c).transform;});
      pairs.forEach(stop);
      now=n;
      pairs.forEach(function(p,i){p.classList.toggle('is-on',i===n);});
      logos.forEach(function(b,i){if(i===n)b.setAttribute('aria-current','true');else b.removeAttribute('aria-current');});
      if(say)say.textContent='Showing the review from '+next.getAttribute('data-who')+'.';
      if(!old.animate)return;
      old.classList.add('is-leaving');
      var t=calm.matches?200:240;
      if(!calm.matches)k.forEach(function(c,i){c.animate([{transform:held[i]},{transform:held[i]}],{duration:t});});
      old.animate([{opacity:seen},{opacity:0}],{duration:t,easing:'ease-out',fill:'forwards'}).onfinish=function(){if(old!==pairs[now])stop(old);};
      if(calm.matches){next.animate([{opacity:0},{opacity:1}],{duration:200});return;}
      next.style.zIndex='1';
      next.animate([{opacity:0},{opacity:1,offset:.3},{opacity:1}],{duration:600,easing:'linear'});
      /* Both cards start small, low and almost straight behind the logo row, then fan out together. */
      var row=box.querySelector('.lmrs-logos').getBoundingClientRect(),mid=row.top+row.height/2;
      var pr=next.getBoundingClientRect(),cx=pr.left+pr.width/2;
      cards(next).forEach(function(c,i){
        var w=c.offsetWidth,h=c.offsetHeight,x=pr.left+c.offsetLeft-next.offsetLeft+w/2,y=pr.top+c.offsetTop-next.offsetTop+h/2;
        var end=getComputedStyle(c).transform,rot=c.classList.contains('lmrs-photo')?-.5:.5;
        var dx=(cx-x)*.45,dy=Math.min(mid-h*.24-y,h*.62);
        c.animate([{transform:'translate('+dx+'px,'+dy+'px) scale(.5) rotate('+rot+'deg)'},{transform:end}],{duration:620,easing:EASE});
      });
    }
    logos.forEach(function(b,i){b.addEventListener('click',function(){show(i);});});
    box.addEventListener('click',function(e){
      var o=e.target.closest('[data-full]');if(o){var d=document.getElementById(o.getAttribute('data-full'));if(d&&d.showModal)d.showModal();return;}
      if(e.target.closest('[data-close]')||e.target.matches('dialog.lmrs-full'))e.target.closest('dialog').close();
    });
  }
  function all(){[].forEach.call(document.querySelectorAll('.lmrs'),start);}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',all);else all();
})();
document.addEventListener('click', function (e) {
  var b = e.target.closest && e.target.closest('.lmrs-logo');
  if (b && window.LMRtrack) window.LMRtrack('review_logo', b.querySelector('img').alt);
});
/* Services tabs: each card is as tall as its content, so ease from one height to the next */
(function () {
  if (!window.ResizeObserver || !Element.prototype.animate) return;
  var still = matchMedia('(prefers-reduced-motion: reduce)');
  [].forEach.call(document.querySelectorAll('[data-tabs]'), function (root) {
    var panels = [].filter.call(root.children, function (p) { return p.matches('.svx-panel') && p.querySelector('.card6'); });
    if (!panels.length) return;
    var open = null, height = 0, run = null;
    function seen() { return panels.filter(function (p) { return !p.hidden; })[0]; }
    new MutationObserver(function () {
      var p = seen(); if (!p || p === open) return;
      var from = height;
      if (run) run.cancel();
      open = p; height = p.offsetHeight;
      if (!from || from === height || still.matches) return;
      p.style.overflow = 'hidden';
      run = p.animate([{ height: from + 'px' }, { height: height + 'px' }], { duration: 320, easing: 'cubic-bezier(.2,.8,.2,1)' });
      run.onfinish = run.oncancel = function () { p.style.overflow = ''; };
    }).observe(root, { subtree: true, attributes: true, attributeFilter: ['hidden'] });
    var size = new ResizeObserver(function () {
      var p = seen(); if (p && (!run || run.playState !== 'running')) { open = p; height = p.offsetHeight; }
    });
    panels.forEach(function (p) { size.observe(p); });
  });
})();
