/* Lightning Ninja Academy v2 — shared JS (no dependencies) */
(function () {
  "use strict";

  /* Mobile nav toggle */
  var toggle = document.querySelector(".nav-toggle");
  var mobileNav = document.querySelector(".mobile-nav");
  if (toggle && mobileNav) {
    toggle.addEventListener("click", function () {
      var open = mobileNav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    mobileNav.addEventListener("click", function (e) {
      if (e.target.tagName === "A") {
        mobileNav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  /* Mark current page in nav (skip in-page anchor links) */
  var path = window.location.pathname.replace(/\.html$/, "").replace(/\/$/, "") || "/";
  document.querySelectorAll(".main-nav a, .mobile-nav a").forEach(function (a) {
    var href = a.getAttribute("href");
    if (!href || href.indexOf("#") !== -1) return;
    var clean = href.replace(/\.html$/, "").replace(/\/$/, "") || "/";
    if (clean === path) a.setAttribute("aria-current", "page");
  });

  /* Desktop dropdown menus — caret click/keyboard toggle (hover is CSS) */
  function closeAllDrops() {
    document.querySelectorAll('.nav-item[data-open="true"]').forEach(function (item) {
      item.setAttribute("data-open", "false");
      var c = item.querySelector(".drop-caret");
      if (c) c.setAttribute("aria-expanded", "false");
    });
  }
  document.querySelectorAll(".nav-item").forEach(function (item) {
    var caret = item.querySelector(".drop-caret");
    if (!caret) return;
    caret.addEventListener("click", function (e) {
      e.stopPropagation();
      var wasOpen = item.getAttribute("data-open") === "true";
      closeAllDrops();
      if (!wasOpen) {
        item.setAttribute("data-open", "true");
        caret.setAttribute("aria-expanded", "true");
      }
    });
  });
  document.addEventListener("click", function (e) {
    if (e.target.closest && e.target.closest(".nav-item")) return;
    closeAllDrops();
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closeAllDrops();
  });

  /* Scroll reveal */
  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && revealEls.length) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("in"); });
  }

  /* Only one FAQ open at a time within a group */
  document.querySelectorAll("[data-faq-group]").forEach(function (group) {
    group.addEventListener("toggle", function (e) {
      if (e.target.open) {
        group.querySelectorAll("details[open]").forEach(function (d) {
          if (d !== e.target) d.open = false;
        });
      }
    }, true);
  });

  /* ======================================================================
     Lightbox — fullscreen slideshow for content photos
     ====================================================================== */
  (function initLightbox() {
    var SELECTOR = ".gallery img, .split img, img.framed, .card-media img, .photo-wide img, [data-lightbox]";
    var items = Array.prototype.slice.call(document.querySelectorAll(SELECTOR)).filter(function (img) {
      return img.tagName === "IMG" && !img.closest(".lightbox");
    });
    if (!items.length) return;

    /* Build overlay once */
    var lb = document.createElement("div");
    lb.className = "lightbox";
    lb.setAttribute("role", "dialog");
    lb.setAttribute("aria-modal", "true");
    lb.setAttribute("aria-label", "Photo viewer");
    lb.hidden = true;
    lb.innerHTML =
      '<button type="button" class="lb-btn lb-close" aria-label="Close photo viewer">&#10005;</button>' +
      '<button type="button" class="lb-btn lb-prev" aria-label="Previous photo">&#8249;</button>' +
      '<figure><img alt=""><figcaption class="lb-caption"></figcaption></figure>' +
      '<button type="button" class="lb-btn lb-next" aria-label="Next photo">&#8250;</button>' +
      '<div class="lb-counter" aria-live="polite"></div>';
    document.body.appendChild(lb);

    var lbImg = lb.querySelector("figure img");
    var lbCaption = lb.querySelector(".lb-caption");
    var lbCounter = lb.querySelector(".lb-counter");
    var btnClose = lb.querySelector(".lb-close");
    var btnPrev = lb.querySelector(".lb-prev");
    var btnNext = lb.querySelector(".lb-next");
    var current = 0;
    var lastFocus = null;

    function render() {
      var src = items[current].currentSrc || items[current].src;
      lbImg.src = src;
      lbImg.alt = items[current].alt || "";
      lbCaption.textContent = items[current].alt || "";
      lbCounter.textContent = (current + 1) + " / " + items.length;
      btnPrev.style.visibility = items.length > 1 ? "visible" : "hidden";
      btnNext.style.visibility = items.length > 1 ? "visible" : "hidden";
    }
    function open(index) {
      current = index;
      lastFocus = document.activeElement;
      render();
      lb.hidden = false;
      document.body.style.overflow = "hidden";
      btnClose.focus();
    }
    function close() {
      lb.hidden = true;
      document.body.style.overflow = "";
      if (lastFocus && lastFocus.focus) lastFocus.focus();
    }
    function step(delta) {
      current = (current + delta + items.length) % items.length;
      render();
    }

    items.forEach(function (img, i) {
      img.classList.add("lb-zoomable");
      img.setAttribute("tabindex", "0");
      img.setAttribute("role", "button");
      img.setAttribute("aria-label", "View photo full screen: " + (img.alt || "gym photo"));
      img.addEventListener("click", function () { open(i); });
      img.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(i); }
      });
    });

    btnClose.addEventListener("click", close);
    btnPrev.addEventListener("click", function () { step(-1); });
    btnNext.addEventListener("click", function () { step(1); });
    lb.addEventListener("click", function (e) {
      /* click on the dark backdrop (not the image or buttons) closes */
      if (e.target === lb || e.target.tagName === "FIGURE" || e.target === lbCaption) close();
    });

    document.addEventListener("keydown", function (e) {
      if (lb.hidden) return;
      if (e.key === "Escape") { close(); return; }
      if (e.key === "ArrowLeft") { step(-1); return; }
      if (e.key === "ArrowRight") { step(1); return; }
      if (e.key === "Tab") {
        /* focus trap: cycle between the three buttons */
        var focusables = [btnClose, btnPrev, btnNext].filter(function (b) {
          return b.style.visibility !== "hidden";
        });
        var idx = focusables.indexOf(document.activeElement);
        if (e.shiftKey) {
          if (idx <= 0) { e.preventDefault(); focusables[focusables.length - 1].focus(); }
        } else {
          if (idx === focusables.length - 1 || idx === -1) { e.preventDefault(); focusables[0].focus(); }
        }
      }
    });

    /* Basic swipe support */
    var touchX = null;
    lb.addEventListener("touchstart", function (e) {
      if (e.touches.length === 1) touchX = e.touches[0].clientX;
    }, { passive: true });
    lb.addEventListener("touchend", function (e) {
      if (touchX === null) return;
      var dx = e.changedTouches[0].clientX - touchX;
      touchX = null;
      if (Math.abs(dx) > 48) step(dx > 0 ? -1 : 1);
    }, { passive: true });
  })();

  /* ======================================================================
     Newsletter signup — progressive front-end demo (nothing is stored)
     ====================================================================== */
  document.querySelectorAll("[data-newsletter]").forEach(function (box) {
    var steps = box.querySelectorAll(".nl-step");
    var form1 = box.querySelector(".nl-form-email");
    var form2 = box.querySelector(".nl-form-details");
    function show(n) {
      steps.forEach(function (s, i) { s.hidden = i !== n; });
      var focusTarget = steps[n].querySelector("input, a, button");
      if (focusTarget) focusTarget.focus();
    }
    if (form1) {
      form1.addEventListener("submit", function (e) {
        e.preventDefault();
        if (!form1.checkValidity()) { form1.reportValidity(); return; }
        show(1);
      });
    }
    if (form2) {
      form2.addEventListener("submit", function (e) {
        e.preventDefault();
        if (!form2.checkValidity()) { form2.reportValidity(); return; }
        show(2);
      });
    }
  });

  /* ======================================================================
     Booking widget — static demo scheduler (no backend)
     ====================================================================== */
  (function initBooker() {
    var root = document.getElementById("booking-widget");
    if (!root) return;

    var daysWrap = root.querySelector(".bk-days");
    var slotsWrap = root.querySelector(".bk-slots");
    var reserveBtn = root.querySelector(".bk-reserve");
    var picker = root.querySelector(".bk-picker");
    var success = root.querySelector(".bk-success");
    var successDetail = root.querySelector(".bk-success-detail");

    /* Sample weekly class times (0 = Sunday … 6 = Saturday) */
    var SCHEDULE = {
      0: [], /* Sunday — closed */
      1: [["4:00 PM", "Kids Ninja L1 · Ages 5–8"], ["5:15 PM", "Kids Ninja L2 · Ages 9–12"], ["6:30 PM", "Teens Ninja · Ages 13+"]],
      2: [["10:30 AM", "Mini Ninja · Ages 3–4"], ["4:00 PM", "Kids Ninja L1 · Ages 5–8"], ["5:15 PM", "Teens & Elite · Ages 13+"]],
      3: [["4:00 PM", "Kids Ninja L1 · Ages 5–8"], ["5:15 PM", "Kids Ninja L2 · Ages 9–12"], ["6:30 PM", "Open Gym Intro · Ages 5+"]],
      4: [["10:30 AM", "Homeschool P.E. · Ages 5–17"], ["4:00 PM", "Kids Ninja L1 · Ages 5–8"], ["5:15 PM", "Teens Ninja · Ages 13+"]],
      5: [["4:00 PM", "Kids Ninja L1 · Ages 5–8"], ["5:15 PM", "Kids Ninja L2 · Ages 9–12"]],
      6: [["10:00 AM", "Beginners Ninja · Ages 5–8"], ["11:15 AM", "Mini Ninja · Ages 3–4"], ["12:30 PM", "Kids Ninja L1+L2 · Ages 5–12"]]
    };
    var DAY_NAMES = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
    var MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

    var days = [];
    var today = new Date();
    for (var i = 0; i < 7; i++) {
      var d = new Date(today.getFullYear(), today.getMonth(), today.getDate() + i);
      days.push(d);
    }

    var selectedDay = null;
    var selectedSlot = null;

    function renderSlots() {
      slotsWrap.innerHTML = "";
      selectedSlot = null;
      reserveBtn.disabled = true;
      var list = SCHEDULE[selectedDay.getDay()];
      if (!list.length) {
        var p = document.createElement("p");
        p.className = "bk-empty";
        p.textContent = "We're closed Sundays — pick another day and we'll see you on the course!";
        slotsWrap.appendChild(p);
        return;
      }
      list.forEach(function (slot) {
        var b = document.createElement("button");
        b.type = "button";
        b.className = "bk-slot";
        b.setAttribute("aria-pressed", "false");
        b.innerHTML = "<span>" + slot[0] + "</span><small>" + slot[1] + "</small>";
        b.addEventListener("click", function () {
          slotsWrap.querySelectorAll(".bk-slot").forEach(function (x) { x.setAttribute("aria-pressed", "false"); });
          b.setAttribute("aria-pressed", "true");
          selectedSlot = slot;
          reserveBtn.disabled = false;
        });
        slotsWrap.appendChild(b);
      });
    }

    days.forEach(function (d, i) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "bk-day";
      b.setAttribute("aria-pressed", "false");
      b.innerHTML = "<span>" + (i === 0 ? "Today" : DAY_NAMES[d.getDay()]) + "</span><small>" + MONTHS[d.getMonth()] + " " + d.getDate() + "</small>";
      b.addEventListener("click", function () {
        daysWrap.querySelectorAll(".bk-day").forEach(function (x) { x.setAttribute("aria-pressed", "false"); });
        b.setAttribute("aria-pressed", "true");
        selectedDay = d;
        renderSlots();
      });
      daysWrap.appendChild(b);
      if (i === 0) { b.setAttribute("aria-pressed", "true"); selectedDay = d; }
    });
    renderSlots();

    reserveBtn.addEventListener("click", function () {
      if (!selectedSlot || !selectedDay) return;
      successDetail.textContent =
        DAY_NAMES[selectedDay.getDay()] + ", " + MONTHS[selectedDay.getMonth()] + " " + selectedDay.getDate() +
        " at " + selectedSlot[0] + " — " + selectedSlot[1];
      picker.hidden = true;
      success.hidden = false;
      success.querySelector("h3").focus();
    });
  })();
})();
