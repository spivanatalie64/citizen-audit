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

/* --- How this works: PDF popup (injected once, wired to every
       [data-how-open] button under the System status line) --- */
(function () {
  var openers = document.querySelectorAll("[data-how-open]");
  if (!openers.length) { return; }
  var overlay = document.createElement("div");
  overlay.className = "how-modal";
  overlay.hidden = true;
  overlay.setAttribute("role", "dialog");
  overlay.setAttribute("aria-modal", "true");
  overlay.setAttribute("aria-label", "How this works");
  overlay.innerHTML =
    '<div class="how-modal-box">' +
    '<div class="how-modal-head"><h2>How this works</h2>' +
    '<button type="button" class="how-modal-close">Close</button></div>' +
    '<iframe class="how-modal-frame" title="How this works (PDF)"></iframe>' +
    '<p class="how-modal-fallback">If the document does not appear above, ' +
    '<a href="/how-this-works.pdf">download the PDF</a>.</p></div>';
  document.body.appendChild(overlay);
  var frame = overlay.querySelector(".how-modal-frame");
  var closeBtn = overlay.querySelector(".how-modal-close");
  var lastFocus = null;
  function openHow() {
    lastFocus = document.activeElement;
    if (!frame.getAttribute("src")) { frame.setAttribute("src", "/how-this-works.pdf"); }
    overlay.hidden = false;
    document.body.classList.add("how-open");
    closeBtn.focus();
  }
  function closeHow() {
    overlay.hidden = true;
    document.body.classList.remove("how-open");
    if (lastFocus && lastFocus.focus) { lastFocus.focus(); }
  }
  for (var i = 0; i < openers.length; i++) {
    openers[i].addEventListener("click", openHow);
  }
  closeBtn.addEventListener("click", closeHow);
  overlay.addEventListener("click", function (ev) {
    if (ev.target === overlay) { closeHow(); }
  });
  document.addEventListener("keydown", function (ev) {
    if (ev.key === "Escape" && !overlay.hidden) { closeHow(); }
  });
})();
