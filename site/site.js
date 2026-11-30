(function () {
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* --- Sticky masthead: shadow once the page scrolls --- */
  var head = document.querySelector(".site-head");
  if (head) {
    var onScroll = function () {
      head.classList.toggle("is-scrolled", window.scrollY > 8);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  /* --- Scroll reveal (the same .reveal pattern as acreetionos.org) --- */
  var revealEls = document.querySelectorAll(".reveal");
  if (reduceMotion || !("IntersectionObserver" in window)) {
    for (var i = 0; i < revealEls.length; i++) { revealEls[i].classList.add("in"); }
  } else {
    var revealObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          revealObs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
    revealEls.forEach(function (el) { revealObs.observe(el); });
  }

  /* --- Stats band: count up when it enters the viewport ---
     The final figures are the text in the HTML; the animation only
     re-renders them from zero. Reduced motion (or no observer)
     leaves the printed figures exactly as published. */
  var nums = document.querySelectorAll(".stat-num[data-count]");
  if (nums.length && !reduceMotion && "IntersectionObserver" in window) {
    var format = function (el, val) {
      var decimals = parseInt(el.getAttribute("data-decimals") || "0", 10);
      var prefix = el.getAttribute("data-prefix") || "";
      var suffix = el.getAttribute("data-suffix") || "";
      return prefix + val.toFixed(decimals) + suffix;
    };
    var animate = function (el) {
      var target = parseFloat(el.getAttribute("data-count"));
      var started = null;
      var duration = 1400;
      var step = function (ts) {
        if (!started) { started = ts; }
        var t = Math.min((ts - started) / duration, 1);
        var eased = 1 - Math.pow(1 - t, 3);
        el.textContent = format(el, target * eased);
        if (t < 1) { requestAnimationFrame(step); }
        else { el.textContent = format(el, target); }
      };
      requestAnimationFrame(step);
    };
    var statObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          animate(entry.target);
          statObs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.4 });
    nums.forEach(function (el) { statObs.observe(el); });
  }
})();
