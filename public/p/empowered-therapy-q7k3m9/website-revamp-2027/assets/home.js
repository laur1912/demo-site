(function () {
  "use strict";

  var root = document.querySelector(".et");
  if (!root) return;

  var reduceMotion = function () {
    return window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  };

  root.classList.add("et-js");

  /* Page effects: scroll reveals and header shadow */
  (function pageEffects() {
    var header = document.querySelector(".et-header");
    if (header) {
      var onScroll = function () {
        header.classList.toggle("is-scrolled", window.scrollY > 40);
      };
      window.addEventListener("scroll", onScroll, { passive: true });
      onScroll();
    }

    var els = root.querySelectorAll("[data-reveal]");
    if (reduceMotion() || !("IntersectionObserver" in window)) {
      els.forEach(function (el) {
        el.classList.add("is-in");
      });
      return;
    }
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    els.forEach(function (el) {
      io.observe(el);
    });
  })();

  /* Hero headline: heal, rebuild, change rotate every 2.6s; clicking one picks it and stops the rotation */
  (function heroVerbs() {
    var wrap = root.querySelector(".et-verbs");
    if (!wrap) return;
    var buttons = Array.prototype.slice.call(wrap.querySelectorAll(".et-verb"));
    if (!buttons.length) return;
    var verb = 0;
    var timer = null;

    var set = function (i) {
      verb = i;
      wrap.setAttribute("data-verb", String(i));
      buttons.forEach(function (b, k) {
        b.classList.toggle("is-on", k === i);
        b.setAttribute("aria-pressed", k === i ? "true" : "false");
      });
    };

    buttons.forEach(function (b, i) {
      b.addEventListener("click", function () {
        set(i);
        if (timer) {
          clearInterval(timer);
          timer = null;
        }
      });
    });

    if (!reduceMotion()) {
      timer = setInterval(function () {
        set((verb + 1) % buttons.length);
      }, 2600);
    }
  })();

  /* "What brings you to therapy?" picker: tabs that show one answer at a time */
  (function feelingPicker() {
    var list = root.querySelector(".et-chips[role='tablist']");
    if (!list) return;
    var tabs = Array.prototype.slice.call(list.querySelectorAll("[role='tab']"));

    var select = function (tab) {
      tabs.forEach(function (t) {
        var on = t === tab;
        t.setAttribute("aria-selected", on ? "true" : "false");
        t.classList.toggle("is-on", on);
        var panel = document.getElementById(t.getAttribute("aria-controls"));
        if (panel) panel.hidden = !on;
      });
    };

    tabs.forEach(function (t, i) {
      t.addEventListener("click", function () {
        select(t);
      });
      t.addEventListener("keydown", function (e) {
        var next = null;
        if (e.key === "ArrowRight" || e.key === "ArrowDown") next = tabs[(i + 1) % tabs.length];
        else if (e.key === "ArrowLeft" || e.key === "ArrowUp") next = tabs[(i - 1 + tabs.length) % tabs.length];
        else if (e.key === "Home") next = tabs[0];
        else if (e.key === "End") next = tabs[tabs.length - 1];
        if (!next) return;
        e.preventDefault();
        next.focus();
        select(next);
      });
    });
  })();

  /* Specialty cards: art canvas you can draw on */
  (function artCanvas() {
    var c = root.querySelector("canvas.et-art");
    if (!c || !c.getContext) return;
    var names = ["--et-teal", "--et-tan", "--et-blue"];
    var last = null;
    var n = 0;

    var fit = function () {
      var r = c.getBoundingClientRect();
      var dpr = window.devicePixelRatio || 1;
      c.width = r.width * dpr;
      c.height = r.height * dpr;
      var ctx = c.getContext("2d");
      ctx.scale(dpr, dpr);
      var css = getComputedStyle(c);
      names.forEach(function (v, k) {
        ctx.strokeStyle = css.getPropertyValue(v).trim();
        ctx.lineWidth = 7;
        ctx.lineCap = "round";
        ctx.beginPath();
        var y = r.height * (0.32 + k * 0.16);
        ctx.moveTo(r.width * 0.16, y);
        ctx.bezierCurveTo(r.width * 0.36, y - 24, r.width * 0.56, y + 24, r.width * (0.72 + k * 0.04), y - 4);
        ctx.stroke();
      });
    };
    fit();
    window.addEventListener("resize", fit);

    c.addEventListener("pointermove", function (e) {
      var r = c.getBoundingClientRect();
      var x = e.clientX - r.left;
      var y = e.clientY - r.top;
      var ctx = c.getContext("2d");
      ctx.strokeStyle =
        getComputedStyle(c).getPropertyValue(names[Math.floor(n / 40) % 3]).trim() || "#2e8276";
      ctx.lineWidth = 7;
      ctx.lineCap = "round";
      var from = last || { x: x, y: y };
      ctx.beginPath();
      ctx.moveTo(from.x, from.y);
      ctx.lineTo(x, y);
      ctx.stroke();
      last = { x: x, y: y };
      n += 1;
    });
    c.addEventListener("pointerleave", function () {
      last = null;
    });
  })();

  /* Specialty cards: bars follow the pointer (both rows on the couples card) */
  (function danceBars() {
    var first = root.querySelector(".et-dance");
    if (!first) return;
    var play = first.parentNode;
    var rows = Array.prototype.slice.call(play.querySelectorAll(".et-dance"));
    play.addEventListener("pointermove", function (e) {
      var r = play.getBoundingClientRect();
      var x = ((e.clientX - r.left) / r.width).toFixed(3);
      rows.forEach(function (el) {
        el.style.setProperty("--x", x);
      });
    });
  })();

  /* Specialty cards: parts pop out from Self on hover; tap toggles them on touch screens */
  (function ifsParts() {
    var card = root.querySelector(".et-spec-ifs");
    if (!card) return;
    var play = card.querySelector(".et-spec-play");
    play.addEventListener("click", function () {
      card.classList.toggle("is-open");
    });
  })();

  /* Step tracker: tap a step (or Back / Next step) to see what happens */
  (function stepTracker() {
    var wrap = root.querySelector(".et-steps");
    if (!wrap) return;
    var bar = wrap.querySelector(".et-steps-bar");
    var dots = Array.prototype.slice.call(bar.querySelectorAll(".et-step-dot"));
    var card = wrap.querySelector(".et-step-card");
    var big = card.querySelector(".et-step-big");
    var title = card.querySelector("h3");
    var body = card.querySelector("p");
    var navButtons = card.querySelectorAll(".et-step-nav button");
    var back = navButtons[0];
    var next = navButtons[1];
    var steps = Array.prototype.slice.call(wrap.querySelectorAll("ol.et-sr > li")).map(function (li, i) {
      var label = dots[i].querySelector(".et-step-t").textContent;
      var t = label.replace(/^Step \d+:\s*/, "");
      var full = li.textContent;
      return { title: t, body: full.slice(full.indexOf(":") + 1).trim() };
    });
    var step = 0;

    var set = function (i) {
      if (i === step) return;
      step = i;
      bar.style.setProperty("--p", String(step / (steps.length - 1)));
      dots.forEach(function (d, k) {
        d.classList.toggle("is-done", k <= step);
        d.classList.toggle("is-on", k === step);
        if (k === step) d.setAttribute("aria-current", "step");
        else d.removeAttribute("aria-current");
      });
      big.textContent = String(step + 1);
      title.textContent = steps[step].title;
      body.textContent = steps[step].body;
      back.disabled = step === 0;
      next.disabled = step === steps.length - 1;
      if (!reduceMotion()) {
        card.style.animation = "none";
        void card.offsetWidth;
        card.style.animation = "";
      }
    };

    dots.forEach(function (d, i) {
      d.addEventListener("click", function () {
        set(i);
      });
    });
    back.addEventListener("click", function () {
      set(Math.max(0, step - 1));
    });
    next.addEventListener("click", function () {
      set(Math.min(steps.length - 1, step + 1));
    });
  })();
})();
