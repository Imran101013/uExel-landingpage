/* ==========================================================================
   uExel — homepage behaviours (vanilla JS, no dependencies)
   Works on the static page and inside Elementor: every feature looks up its
   own elements by class and quietly does nothing if they are absent.
   WordPress: enqueue in the footer, or paste into WPCode Lite (Footer).
   ========================================================================== */
(function () {
  "use strict";

  var doc = document;
  var root = doc.documentElement;
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  var hasIO = "IntersectionObserver" in window;

  window.uxReady = true;

  function $(sel, ctx) { return (ctx || doc).querySelector(sel); }
  function $$(sel, ctx) { return Array.prototype.slice.call((ctx || doc).querySelectorAll(sel)); }
  function onView(els, cb, opts) {
    if (!els.length) return;
    if (!hasIO) { els.forEach(function (el) { cb(el, true); }); return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { cb(e.target, e.isIntersecting, io); });
    }, opts || { rootMargin: "0px 0px -12% 0px", threshold: 0.12 });
    els.forEach(function (el) { io.observe(el); });
  }

  /* 1 · Stagger indices --------------------------------------------------- */
  $$(".ux-stagger").forEach(function (group) {
    var i = 0;
    $$(".ux-reveal", group).forEach(function (el) {
      if (el.parentElement.closest(".ux-stagger") === group) el.style.setProperty("--i", i++);
    });
  });

  /* 2 · Scroll reveals -----------------------------------------------------
     .is-in plays the entrance; .is-seen persists for inner animations.
     The reveal classes are removed afterwards so hover transitions on the
     same element are not delayed or overridden.                            */
  var revealEls = $$(".ux-reveal");
  function reveal(el) {
    el.classList.add("is-in", "is-seen");
    var delay = parseFloat(el.style.getPropertyValue("--i") || 0) * 85;
    setTimeout(function () {
      el.classList.remove("ux-reveal", "ux-reveal--right", "ux-reveal--scale", "is-in");
    }, 1150 + delay);
  }
  if (!root.classList.contains("ux-motion")) {
    revealEls.forEach(function (el) { el.classList.add("is-seen"); });
  } else {
    onView(revealEls, function (el, visible, io) {
      if (visible) { reveal(el); if (io) io.unobserve(el); }
    });
  }

  /* 3 · Pause decorative loops while off-screen ---------------------------- */
  onView($$(".ux-loop"), function (el, visible) {
    el.classList.toggle("is-paused", !visible);
  }, { rootMargin: "120px 0px", threshold: 0 });

  /* 4 · Count-up statistics ----------------------------------------------- */
  function countUp(el) {
    var finalText = el.textContent.trim();
    var target = parseFloat(finalText.replace(/,/g, ""));
    if (isNaN(target) || reduceMotion) return;
    el.style.minWidth = el.getBoundingClientRect().width + "px";
    el.style.display = "inline-block";
    var start = null, dur = 1700 + Math.min(target, 2000) * 0.2;
    function frame(t) {
      if (!start) start = t;
      var p = Math.min((t - start) / dur, 1);
      var eased = 1 - Math.pow(1 - p, 4);
      el.textContent = Math.round(target * eased).toLocaleString("en-US");
      if (p < 1) requestAnimationFrame(frame); else el.textContent = finalText;
    }
    el.textContent = "0";
    requestAnimationFrame(frame);
  }
  onView($$(".ux-count"), function (el, visible, io) {
    if (visible) { countUp(el); if (io) io.unobserve(el); }
  }, { threshold: 0.6 });

  /* 5 · Header: scrolled state, dropdowns, mobile drawer ------------------- */
  var header = $(".ux-header");
  if (header) {
    var setScrolled = function () { header.classList.toggle("is-scrolled", window.scrollY > 8); };
    setScrolled();
    window.addEventListener("scroll", setScrolled, { passive: true });
  }

  var menus = $$(".ux-has-menu");
  function closeMenus(except) {
    menus.forEach(function (m) {
      if (m === except) return;
      m.classList.remove("is-open");
      var b = $(".ux-nav__link", m); if (b) b.setAttribute("aria-expanded", "false");
    });
  }
  menus.forEach(function (item) {
    var btn = $(".ux-nav__link", item);
    var timer, openedAt = 0;
    function open() {
      clearTimeout(timer);
      if (!item.classList.contains("is-open")) openedAt = Date.now();
      closeMenus(item); item.classList.add("is-open"); btn.setAttribute("aria-expanded", "true");
    }
    function close() { item.classList.remove("is-open"); btn.setAttribute("aria-expanded", "false"); }
    // A click right after hover-open must not toggle the menu shut again.
    btn.addEventListener("click", function () {
      if (!item.classList.contains("is-open")) open();
      else if (Date.now() - openedAt > 450) close();
    });
    if (finePointer) {
      item.addEventListener("mouseenter", open);
      item.addEventListener("mouseleave", function () { timer = setTimeout(close, 140); });
    }
    item.addEventListener("focusout", function (e) { if (!item.contains(e.relatedTarget)) close(); });
    item.addEventListener("click", function (e) { if (e.target.closest(".ux-menu a")) close(); });
    item.addEventListener("keydown", function (e) { if (e.key === "Escape") { close(); btn.focus(); } });
  });
  doc.addEventListener("click", function (e) { if (!e.target.closest(".ux-has-menu")) closeMenus(); });

  var burger = $(".ux-burger");
  var drawer = $("#uxDrawer");
  if (burger && drawer) {
    var setDrawer = function (open) {
      burger.setAttribute("aria-expanded", String(open));
      burger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
      root.style.overflow = open ? "hidden" : "";
      if (open) {
        drawer.hidden = false;
        requestAnimationFrame(function () { drawer.classList.add("is-open"); });
        var first = $("summary, a", drawer); if (first) first.focus({ preventScroll: true });
      } else {
        drawer.classList.remove("is-open");
        setTimeout(function () { if (!drawer.classList.contains("is-open")) drawer.hidden = true; }, reduceMotion ? 0 : 360);
      }
    };
    burger.addEventListener("click", function () { setDrawer(burger.getAttribute("aria-expanded") !== "true"); });
    drawer.addEventListener("click", function (e) {
      if (e.target === drawer || e.target.closest("a")) setDrawer(false);
    });
    doc.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && burger.getAttribute("aria-expanded") === "true") { setDrawer(false); burger.focus(); }
    });
    window.addEventListener("resize", function () { if (window.innerWidth > 1024) setDrawer(false); });
  }

  /* 6 · Hero parallax (desktop, fine pointer only) ------------------------ */
  var stage = $("#heroStage");
  if (stage && finePointer && !reduceMotion) {
    var hero = stage.closest(".ux-hero") || stage;
    var tx = 0, ty = 0, cx = 0, cy = 0, raf = null;
    var tick = function () {
      cx += (tx - cx) * 0.08; cy += (ty - cy) * 0.08;
      stage.style.setProperty("--mx", cx.toFixed(3));
      stage.style.setProperty("--my", cy.toFixed(3));
      raf = (Math.abs(tx - cx) > 0.001 || Math.abs(ty - cy) > 0.001) ? requestAnimationFrame(tick) : null;
    };
    hero.addEventListener("pointermove", function (e) {
      var r = hero.getBoundingClientRect();
      tx = ((e.clientX - r.left) / r.width - 0.5) * 2;
      ty = ((e.clientY - r.top) / r.height - 0.5) * 2;
      if (!raf) raf = requestAnimationFrame(tick);
    });
    hero.addEventListener("pointerleave", function () { tx = 0; ty = 0; if (!raf) raf = requestAnimationFrame(tick); });
  }

  /* 7 · Carousels -----------------------------------------------------------
     [data-marquee] (logos, technologies): a continuous right-to-left loop
     through a cloned set; CSS runs it and stops it on hover or focus, and
     .ux-loop pauses it off-screen. The value is seconds per item. Under
     reduced motion it stays still and scrolls sideways instead.
     Otherwise (insights) Thoughtworks-style stepping: one slide at a time on
     a 1 s ease with pause / previous / next; autoplay stops for reduced
     motion, on hover or focus, and off-screen.                             */
  $$("[data-carousel]").forEach(function (car) {
    var track = $(".ux-carousel__track", car);
    if (!track) return;
    var slides = $$(".ux-carousel__slide", track);
    var n = slides.length;
    if (n < 2) return;
    var marquee = car.hasAttribute("data-marquee");
    var toggle = $('[data-c="toggle"]', car);
    if (marquee && reduceMotion) {
      car.classList.add("is-static");
      if (toggle) toggle.hidden = true;
      return;
    }
    var prev = $('[data-c="prev"]', car), next = $('[data-c="next"]', car), count = $('[data-c="count"]', car);
    slides.forEach(function (s) {
      var c = s.cloneNode(true);
      c.setAttribute("aria-hidden", "true");
      c.classList.add("is-clone");
      $$("a, button", c).forEach(function (a) { a.tabIndex = -1; });
      $$("img", c).forEach(function (im) { im.alt = ""; });
      $$("[id]", c).forEach(function (el) { el.removeAttribute("id"); });
      track.appendChild(c);
    });
    if (marquee) {
      car.style.setProperty("--dur", (n * (parseFloat(car.getAttribute("data-marquee")) || 3)) + "s");
      car.classList.add("is-marquee");
      if (toggle) {
        toggle.setAttribute("aria-pressed", "false");
        toggle.addEventListener("click", function () {
          toggle.setAttribute("aria-pressed", String(car.classList.toggle("is-held")));
        });
      }
      return;
    }
    var interval = parseInt(car.getAttribute("data-autoplay"), 10) || 0;
    var idx = 0, timer = null, inView = false, hoverPaused = false;
    var userPaused = reduceMotion || !interval;
    if (toggle) {
      toggle.setAttribute("aria-pressed", String(userPaused));
      if (!interval) toggle.hidden = true;
    }
    function stepW() {
      var a = track.children[0].getBoundingClientRect(), b = track.children[1].getBoundingClientRect();
      return b.left - a.left;
    }
    function place(animate) {
      track.classList.toggle("is-snapping", !animate);
      track.style.transform = "translate3d(" + (-idx * stepW()).toFixed(2) + "px,0,0)";
      var real = ((idx % n) + n) % n;
      if (count) count.textContent = (real + 1) + " / " + n;
      slides.forEach(function (s, k) { s.classList.toggle("is-current", k === real); });
    }
    function normalize() { if (idx >= n) { idx -= n; place(false); } }
    function go(i) {
      if (i < 0) { idx = n; place(false); void track.offsetWidth; i = n - 1; }
      idx = i;
      place(true);
      if (reduceMotion) normalize();
      schedule();
    }
    track.addEventListener("transitionend", function (e) { if (e.target === track) normalize(); });
    function schedule() {
      clearTimeout(timer);
      if (userPaused || hoverPaused || !inView) return;
      timer = setTimeout(function () { go(idx + 1); }, interval);
    }
    if (prev) prev.addEventListener("click", function () { go(idx - 1); });
    if (next) next.addEventListener("click", function () { go(idx + 1); });
    if (toggle) toggle.addEventListener("click", function () {
      userPaused = !userPaused;
      toggle.setAttribute("aria-pressed", String(userPaused));
      schedule();
    });
    car.addEventListener("mouseenter", function () { hoverPaused = true; schedule(); });
    car.addEventListener("mouseleave", function () { hoverPaused = false; schedule(); });
    car.addEventListener("focusin", function () { hoverPaused = true; schedule(); });
    car.addEventListener("focusout", function (e) { if (!car.contains(e.relatedTarget)) { hoverPaused = false; schedule(); } });
    car.addEventListener("keydown", function (e) {
      if (e.key === "ArrowRight") { e.preventDefault(); go(idx + 1); }
      else if (e.key === "ArrowLeft") { e.preventDefault(); go(idx - 1); }
    });
    window.addEventListener("resize", function () { place(false); });
    onView([car], function (el, visible) { inView = visible; schedule(); }, { threshold: 0.3 });
    place(false);
  });

  /* 8 · Cursor spotlight on cards (HatchWorks) ---------------------------- */
  if (finePointer && !reduceMotion) {
    $$(".ux-spot").forEach(function (el) {
      el.addEventListener("pointermove", function (e) {
        var r = el.getBoundingClientRect();
        el.style.setProperty("--mx", (e.clientX - r.left).toFixed(0) + "px");
        el.style.setProperty("--my", (e.clientY - r.top).toFixed(0) + "px");
      });
    });
  }

  /* 9 · Industries spotlight (Accenture) ---------------------------------
     Hovering, clicking or focusing an industry in the list swaps the
     featured panel with a curtain reveal. The rows are buttons.           */
  $$("[data-spotlight]").forEach(function (sp) {
    var rows = $$(".ux-spot-row", sp), panels = $$(".ux-spot-panel", sp);
    if (!rows.length || rows.length !== panels.length) return;
    var cur = 0, t = null, seen = !root.classList.contains("ux-motion");
    if (seen) panels[0].classList.add("is-shown");
    function show(i) {
      if (i === cur) return;
      panels[cur].classList.remove("is-active", "is-shown");
      rows[cur].classList.remove("is-active");
      rows[cur].setAttribute("aria-pressed", "false");
      cur = i;
      var p = panels[i];
      p.classList.add("is-active");
      rows[i].classList.add("is-active");
      rows[i].setAttribute("aria-pressed", "true");
      if (!seen) return;
      requestAnimationFrame(function () { requestAnimationFrame(function () { p.classList.add("is-shown"); }); });
    }
    rows.forEach(function (r, i) {
      if (finePointer) {
        r.addEventListener("mouseenter", function () { clearTimeout(t); t = setTimeout(function () { show(i); }, 110); });
        r.addEventListener("mouseleave", function () { clearTimeout(t); });
      }
      r.addEventListener("focus", function () { show(i); });
      r.addEventListener("click", function () { show(i); });
    });
    if (!seen) onView([sp], function (el, visible, io) {
      if (visible) { seen = true; panels[cur].classList.add("is-shown"); if (io) io.unobserve(el); }
    }, { threshold: 0.25 });
  });

  /* 10 · Process stepper: the line fills with scroll, steps light up ------ */
  $$(".ux-stepper").forEach(function (tl) {
    var steps = $$(".ux-pstep", tl);
    var ticking = false, active = false;
    function update() {
      ticking = false;
      var r = tl.getBoundingClientRect();
      var vh = window.innerHeight;
      // 0 when the stepper top reaches 85% of the viewport, 1 when it is well inside
      var p = (vh * 0.85 - r.top) / (r.height + vh * 0.35);
      p = Math.max(0, Math.min(1, p));
      tl.style.setProperty("--p", p.toFixed(4));
      var n = steps.length, current = -1;
      steps.forEach(function (s, i) {
        var on = p > 0 && p >= (n === 1 ? 0 : i / (n - 1)) - 0.001;
        s.classList.toggle("is-active", on);
        if (on) current = i;
      });
      steps.forEach(function (s, i) { s.classList.toggle("is-current", i === current && p < 1); });
    }
    function onScroll() { if (!ticking) { ticking = true; requestAnimationFrame(update); } }
    if (reduceMotion) { tl.style.setProperty("--p", 1); steps.forEach(function (s) { s.classList.add("is-active"); }); return; }
    onView([tl], function (el, visible) {
      if (visible) { if (!active) { active = true; window.addEventListener("scroll", onScroll, { passive: true }); update(); } }
      else if (active) { active = false; window.removeEventListener("scroll", onScroll); update(); }
    }, { threshold: 0 });
  });

  /* 11 · Floating "right fit" bar (WebPhase) ------------------------------
     Appears once the hero has scrolled away, hides near the contact
     section and footer, and stays dismissed for the session.              */
  var fit = $("#uxFitbar");
  if (fit) {
    var dismissed = false;
    try { dismissed = sessionStorage.getItem("uxFitbar") === "1"; } catch (e) { /* storage blocked */ }
    if (!dismissed) {
      var pastHero = false, nearEnd = {};
      var setFit = function () {
        var on = pastHero && !Object.keys(nearEnd).some(function (k) { return nearEnd[k]; });
        fit.classList.toggle("is-on", on);
        fit.inert = !on;
        fit.setAttribute("aria-hidden", String(!on));
      };
      fit.hidden = false;
      setFit();
      var heroEl = $(".ux-hero");
      if (heroEl) onView([heroEl], function (el, visible) { pastHero = !visible; setFit(); }, { threshold: 0 });
      else window.addEventListener("scroll", function () { pastHero = window.scrollY > 700; setFit(); }, { passive: true });
      var ends = [$("#contact"), $(".ux-footer")].filter(Boolean);
      ends.forEach(function (el, k) { el.setAttribute("data-fit-end", k); });
      onView(ends, function (el, visible) { nearEnd[el.getAttribute("data-fit-end")] = visible; setFit(); }, { threshold: 0 });
      $(".ux-fitbar__x", fit).addEventListener("click", function () {
        try { sessionStorage.setItem("uxFitbar", "1"); } catch (e) { /* storage blocked */ }
        pastHero = false; setFit();
        setTimeout(function () { fit.hidden = true; }, reduceMotion ? 0 : 700);
      });
    }
  }

  /* 12 · Footer year ------------------------------------------------------ */
  var y = $("#uxYear"); if (y) y.textContent = new Date().getFullYear();
})();
