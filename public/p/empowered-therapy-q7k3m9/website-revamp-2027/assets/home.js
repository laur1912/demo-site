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

  /* Specialty cards open on hover with a mouse and on tap with a finger or pen */
  var lastPointer = "mouse";
  root.addEventListener(
    "pointerdown",
    function (e) {
      lastPointer = e.pointerType || "mouse";
    },
    true
  );

  /* Specialty cards: CBT thought card flips to a balanced read; each visit shows the next thought */
  (function cbtThoughts() {
    var card = root.querySelector(".et-spec-cbt");
    if (!card) return;
    var play = card.querySelector(".et-spec-play");
    var front = card.querySelector(".et-cbt-front b");
    var back = card.querySelector(".et-cbt-back b");
    if (!play || !front || !back) return;
    var thoughts = [
      [front.textContent, back.textContent],
      ["They haven't texted back. They must be upset with me.", "They're probably busy. I can check in later."],
      ["If it isn't perfect, I've failed.", "Good enough still counts, and I can keep improving."]
    ];
    var at = 0;
    var timer = null;
    var next = function () {
      clearTimeout(timer);
      timer = setTimeout(function () {
        at = (at + 1) % thoughts.length;
        front.textContent = thoughts[at][0];
        back.textContent = thoughts[at][1];
      }, 320);
    };
    play.addEventListener("pointerenter", function (e) {
      if (e.pointerType === "mouse") clearTimeout(timer);
    });
    play.addEventListener("pointerleave", function (e) {
      if (e.pointerType === "mouse" && !card.classList.contains("is-open")) next();
    });
    play.addEventListener("click", function () {
      if (lastPointer === "mouse") return;
      var open = card.classList.toggle("is-open");
      if (!open) next();
    });
    play.querySelector(".et-cbt").addEventListener("keydown", function (e) {
      if (e.key !== "Enter" && e.key !== " ") return;
      e.preventDefault();
      var open = card.classList.toggle("is-open");
      if (!open) next();
    });
  })();

  /* Specialty cards: couples circles move together as the pointer nears the middle; tap toggles on touch screens */
  (function couplesPair() {
    var card = root.querySelector(".et-spec-couples");
    if (!card) return;
    var play = card.querySelector(".et-spec-play");
    var pair = card.querySelector(".et-pair");
    if (!play || !pair) return;
    play.addEventListener("pointermove", function (e) {
      if (e.pointerType !== "mouse") return;
      var r = play.getBoundingClientRect();
      var x = (e.clientX - r.left) / r.width;
      var c = Math.max(0, Math.min(1, 1.15 - Math.abs(x - 0.5) * 2.6));
      pair.style.setProperty("--c", c.toFixed(3));
    });
    play.addEventListener("pointerleave", function () {
      pair.style.removeProperty("--c");
    });
    play.addEventListener("click", function () {
      if (lastPointer !== "mouse") card.classList.toggle("is-open");
    });
  })();

  /* Specialty cards: parts pop out from Self on hover; tap toggles them on touch screens */
  (function ifsParts() {
    var card = root.querySelector(".et-spec-ifs");
    if (!card) return;
    var play = card.querySelector(".et-spec-play");
    play.addEventListener("click", function () {
      if (lastPointer !== "mouse") card.classList.toggle("is-open");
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
