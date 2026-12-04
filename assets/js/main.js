/* Awtad AlFahd — site script (no dependencies) */
(function () {
  "use strict";
  var doc = document.documentElement;
  var isAr = doc.lang === "ar";

  /* Sticky header shadow + back-to-top */
  var header = document.querySelector(".site-header");
  var toTop = document.querySelector(".to-top");
  function onScroll() {
    var y = window.scrollY;
    if (header) header.classList.toggle("is-scrolled", y > 10);
    if (toTop) toTop.classList.toggle("show", y > 600);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  if (toTop) toTop.addEventListener("click", function () { window.scrollTo({ top: 0, behavior: "smooth" }); });

  /* Mobile menu */
  var toggle = document.querySelector(".menu-toggle");
  var nav = document.getElementById("site-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open);
      document.body.style.overflow = open ? "hidden" : "";
    });
  }

  /* Dropdown (click for touch / keyboard) */
  document.querySelectorAll(".has-dropdown > button").forEach(function (btn) {
    btn.addEventListener("click", function (e) {
      e.preventDefault();
      var li = btn.parentElement;
      var open = li.classList.toggle("open");
      btn.setAttribute("aria-expanded", open);
    });
  });
  document.addEventListener("click", function (e) {
    document.querySelectorAll(".has-dropdown.open").forEach(function (li) {
      if (!li.contains(e.target) && window.innerWidth > 960) {
        li.classList.remove("open");
        li.querySelector("button").setAttribute("aria-expanded", "false");
      }
    });
  });

  /* Reveal on scroll */
  var reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("in"); });
  }

  /* Projects rail arrows */
  var rail = document.querySelector(".projects-rail");
  document.querySelectorAll("[data-rail]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      if (!rail) return;
      var dir = btn.getAttribute("data-rail") === "next" ? 1 : -1;
      if (isAr) dir = -dir;
      rail.scrollBy({ left: dir * rail.clientWidth * 0.8, behavior: "smooth" });
    });
  });

  /* Portfolio filter */
  var bento = document.querySelector(".projects-bento");
  document.querySelectorAll(".filter-bar .chip").forEach(function (chip, _, chips) {
    chip.addEventListener("click", function () {
      var f = chip.getAttribute("data-filter");
      chips.forEach(function (c) {
        var on = c === chip;
        c.classList.toggle("active", on);
        c.setAttribute("aria-pressed", on);
      });
      if (!bento) return;
      bento.classList.toggle("filtered", f !== "all");
      bento.querySelectorAll(".project-card").forEach(function (card) {
        var show = f === "all" || card.getAttribute("data-cat") === f;
        card.classList.toggle("is-hidden", !show);
        card.classList.remove("pop");
        if (show) { void card.offsetWidth; card.classList.add("pop"); }
      });
    });
  });

  /* Project lightbox */
  var lb = document.querySelector(".lightbox");
  if (lb) {
    var frame = lb.querySelector(".lb-frame");
    var lbImg = frame.querySelector("img");
    var lbTitle = lb.querySelector(".lb-title");
    var lbCat = lb.querySelector(".lb-cat");
    var lbCount = lb.querySelector(".lb-count");
    var lbBar = lb.querySelector(".lb-progress span");
    var lbThumbs = lb.querySelector(".lightbox-thumbs");
    var projPrev = lb.querySelector(".lb-proj-prev");
    var projNext = lb.querySelector(".lb-proj-next");
    var cards = Array.prototype.slice.call(document.querySelectorAll("[data-images]"));
    var images = [], idx = 0, cardIdx = 0, lastFocus = null, token = 0;

    function visibleCards() {
      return cards.filter(function (c) { return !c.classList.contains("is-hidden"); });
    }
    function preload(src) { var im = new Image(); im.src = src; }

    function show(i) {
      idx = (i + images.length) % images.length;
      var src = images[idx], my = ++token;
      frame.classList.remove("zoomed");
      lbImg.classList.add("loading");
      frame.classList.add("is-loading");
      var tmp = new Image();
      tmp.onload = tmp.onerror = function () {
        if (my !== token) return;
        lbImg.src = src;
        lbImg.classList.remove("loading");
        frame.classList.remove("is-loading");
      };
      tmp.src = src;
      lbCount.textContent = (idx + 1) + " / " + images.length;
      lbBar.style.width = ((idx + 1) / images.length * 100) + "%";
      lbThumbs.querySelectorAll("button").forEach(function (b, n) {
        var on = n === idx;
        b.classList.toggle("active", on);
        b.setAttribute("aria-current", on);
        if (on) b.scrollIntoView({ block: "nearest", inline: "center", behavior: "smooth" });
      });
      preload(images[(idx + 1) % images.length]);
      preload(images[(idx - 1 + images.length) % images.length]);
    }

    function load(card, startAt) {
      var list = visibleCards();
      cardIdx = Math.max(0, list.indexOf(card));
      images = JSON.parse(card.getAttribute("data-images") || "[]");
      var title = card.getAttribute("data-title") || "";
      lbTitle.textContent = title;
      lbCat.textContent = card.getAttribute("data-catname") || "";
      lbImg.alt = title;
      lbThumbs.innerHTML = "";
      images.forEach(function (src, n) {
        var b = document.createElement("button");
        b.type = "button";
        b.setAttribute("aria-label", title + " " + (n + 1));
        b.innerHTML = '<img src="' + src.replace("w_1600", "w_200") + '" alt="" loading="lazy">';
        b.addEventListener("click", function () { show(n); });
        lbThumbs.appendChild(b);
      });
      if (projPrev && list.length > 1) {
        projPrev.querySelector("b").textContent = list[(cardIdx - 1 + list.length) % list.length].getAttribute("data-title");
        projNext.querySelector("b").textContent = list[(cardIdx + 1) % list.length].getAttribute("data-title");
      }
      var key = card.getAttribute("data-key");
      if (key && history.replaceState) history.replaceState(null, "", "#project-" + key);
      show(startAt || 0);
    }

    function stepProject(d) {
      var list = visibleCards();
      if (list.length < 2) return;
      load(list[(cardIdx + d + list.length) % list.length], 0);
    }

    function open(card) {
      if (!card.getAttribute("data-images")) return;
      lastFocus = card;
      load(card, 0);
      lb.classList.add("open");
      document.body.style.overflow = "hidden";
      lb.querySelector(".lb-close").focus();
    }
    function close() {
      lb.classList.remove("open");
      document.body.style.overflow = "";
      if (history.replaceState) history.replaceState(null, "", location.pathname + location.search);
      if (lastFocus) lastFocus.focus();
    }

    cards.forEach(function (card) {
      card.addEventListener("click", function (e) { e.preventDefault(); open(card); });
    });
    lb.querySelector(".lb-close").addEventListener("click", close);
    lb.querySelector(".lb-prev").addEventListener("click", function () { show(idx - 1); });
    lb.querySelector(".lb-next").addEventListener("click", function () { show(idx + 1); });
    if (projPrev) {
      projPrev.addEventListener("click", function () { stepProject(-1); });
      projNext.addEventListener("click", function () { stepProject(1); });
    }
    /* click empty area to close, click image to zoom */
    lb.querySelector(".lightbox-stage").addEventListener("click", function (e) {
      if (e.target === e.currentTarget || e.target === frame) close();
    });
    lbImg.addEventListener("click", function (e) {
      var r = lbImg.getBoundingClientRect();
      lbImg.style.transformOrigin = ((e.clientX - r.left) / r.width * 100) + "% " + ((e.clientY - r.top) / r.height * 100) + "%";
      frame.classList.toggle("zoomed");
    });

    document.addEventListener("keydown", function (e) {
      if (!lb.classList.contains("open")) return;
      var fwd = isAr ? "ArrowLeft" : "ArrowRight", back = isAr ? "ArrowRight" : "ArrowLeft";
      if (e.key === "Escape") close();
      else if (e.key === fwd) show(idx + 1);
      else if (e.key === back) show(idx - 1);
      else if (e.key === "ArrowDown" || e.key === "PageDown") { e.preventDefault(); stepProject(1); }
      else if (e.key === "ArrowUp" || e.key === "PageUp") { e.preventDefault(); stepProject(-1); }
      else if (e.key === "Tab") { /* keep focus inside */
        var f = lb.querySelectorAll("button"), first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });
    var sx = null, sy = null;
    lb.addEventListener("touchstart", function (e) { sx = e.touches[0].clientX; sy = e.touches[0].clientY; }, { passive: true });
    lb.addEventListener("touchend", function (e) {
      if (sx === null || frame.classList.contains("zoomed")) { sx = null; return; }
      var dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy;
      if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) show(idx + ((dx < 0) !== isAr ? 1 : -1));
      else if (dy > 90 && Math.abs(dy) > Math.abs(dx)) close();
      sx = null;
    });

    /* open from link: portfolio.html#project-hotel */
    var m = location.hash.match(/^#project-([\w-]+)$/);
    if (m) {
      var target = document.querySelector('[data-key="' + m[1] + '"][data-images]');
      if (target) open(target);
    }
  }

  /* Contact form (AJAX, falls back to normal POST) */
  var form = document.querySelector(".contact-form");
  if (form && window.fetch) {
    var status = form.querySelector(".form-status");
    var btn = form.querySelector('button[type="submit"]');
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      status.className = "form-status";
      status.textContent = form.getAttribute("data-sending");
      btn.disabled = true;
      fetch(form.action, { method: "POST", body: new FormData(form), headers: { "Accept": "application/json" } })
        .then(function (r) { return r.json().catch(function () { return { ok: r.ok }; }); })
        .then(function (res) {
          if (res && res.ok) {
            status.className = "form-status ok";
            status.textContent = form.getAttribute("data-ok");
            form.reset();
          } else { throw new Error(); }
        })
        .catch(function () {
          status.className = "form-status err";
          status.textContent = form.getAttribute("data-err");
        })
        .finally(function () { btn.disabled = false; });
    });
  }

  /* Footer year */
  document.querySelectorAll("[data-year]").forEach(function (el) { el.textContent = new Date().getFullYear(); });
})();
