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

  /* Project lightbox */
  var lb = document.querySelector(".lightbox");
  if (lb) {
    var lbImg = lb.querySelector(".lightbox-stage img");
    var lbTitle = lb.querySelector(".lb-title");
    var lbCount = lb.querySelector(".lb-count");
    var lbThumbs = lb.querySelector(".lightbox-thumbs");
    var images = [], idx = 0, lastFocus = null;

    function show(i) {
      idx = (i + images.length) % images.length;
      lbImg.src = images[idx];
      lbCount.textContent = (idx + 1) + " / " + images.length;
      lbThumbs.querySelectorAll("button").forEach(function (b, n) { b.classList.toggle("active", n === idx); });
    }
    function open(card) {
      images = JSON.parse(card.getAttribute("data-images") || "[]");
      if (!images.length) return;
      lastFocus = card;
      lbTitle.textContent = card.getAttribute("data-title") || "";
      lbImg.alt = card.getAttribute("data-title") || "";
      lbThumbs.innerHTML = "";
      images.forEach(function (src, n) {
        var b = document.createElement("button");
        b.type = "button";
        b.setAttribute("aria-label", (n + 1) + "");
        b.innerHTML = '<img src="' + src + '" alt="" loading="lazy">';
        b.addEventListener("click", function () { show(n); });
        lbThumbs.appendChild(b);
      });
      show(0);
      lb.classList.add("open");
      document.body.style.overflow = "hidden";
      lb.querySelector(".lb-close").focus();
    }
    function close() {
      lb.classList.remove("open");
      document.body.style.overflow = "";
      if (lastFocus) lastFocus.focus();
    }
    document.querySelectorAll("[data-images]").forEach(function (card) {
      card.addEventListener("click", function (e) { e.preventDefault(); open(card); });
    });
    lb.querySelector(".lb-close").addEventListener("click", close);
    lb.querySelector(".lb-prev").addEventListener("click", function () { show(idx - 1); });
    lb.querySelector(".lb-next").addEventListener("click", function () { show(idx + 1); });
    document.addEventListener("keydown", function (e) {
      if (!lb.classList.contains("open")) return;
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") show(isAr ? idx - 1 : idx + 1);
      if (e.key === "ArrowLeft") show(isAr ? idx + 1 : idx - 1);
    });
    var sx = null;
    lb.addEventListener("touchstart", function (e) { sx = e.touches[0].clientX; }, { passive: true });
    lb.addEventListener("touchend", function (e) {
      if (sx === null) return;
      var dx = e.changedTouches[0].clientX - sx;
      if (Math.abs(dx) > 50) show(idx + ((dx < 0) !== isAr ? 1 : -1));
      sx = null;
    });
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
