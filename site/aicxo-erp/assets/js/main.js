/* AICXO ERP landing page — vanilla JS, no dependencies */
(function () {
  "use strict";
  var doc = document;
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var $ = function (s, c) { return (c || doc).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || doc).querySelectorAll(s)); };

  /* ---------- Header: scroll state + progress ---------- */
  var header = $(".site-header"), bar = $(".progress"), ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () {
      var y = window.scrollY, max = doc.documentElement.scrollHeight - window.innerHeight;
      header.classList.toggle("scrolled", y > 8);
      if (bar) bar.style.transform = "scaleX(" + (max > 0 ? Math.min(y / max, 1) : 0) + ")";
      ticking = false;
    });
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- Mobile navigation ---------- */
  var menuBtn = $(".menu-btn"), nav = $("#site-nav");
  function setMenu(open) {
    nav.classList.toggle("open", open);
    menuBtn.setAttribute("aria-expanded", String(open));
    menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  }
  menuBtn.addEventListener("click", function () { setMenu(menuBtn.getAttribute("aria-expanded") !== "true"); });
  nav.addEventListener("click", function (e) { if (e.target.closest("a")) setMenu(false); });
  doc.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && menuBtn.getAttribute("aria-expanded") === "true") { setMenu(false); menuBtn.focus(); }
  });
  window.addEventListener("resize", function () { if (window.innerWidth > 960) setMenu(false); });

  /* ---------- Scroll reveal ---------- */
  var revealEls = $$(".reveal");
  if ("IntersectionObserver" in window && !reduceMotion) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("in"); });
  }

  /* ---------- Active nav link (scroll-spy) ---------- */
  var links = $$(".nav-link");
  if ("IntersectionObserver" in window) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        links.forEach(function (a) {
          if (a.getAttribute("href") === "#" + en.target.id) a.setAttribute("aria-current", "true");
          else a.removeAttribute("aria-current");
        });
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    links.forEach(function (a) { var t = $(a.getAttribute("href")); if (t) spy.observe(t); });
  }

  /* ---------- Generic accessible tabs ---------- */
  function initTabs(root, tabSel, panelFor, onSelect) {
    var tabs = $$(tabSel, root);
    function select(tab, focus) {
      tabs.forEach(function (t) {
        var on = t === tab;
        t.setAttribute("aria-selected", String(on));
        t.tabIndex = on ? 0 : -1;
        var p = panelFor(t);
        if (on) {
          p.hidden = false;
          p.classList.remove("enter"); void p.offsetWidth; p.classList.add("enter");
        } else { p.hidden = true; p.classList.remove("enter"); }
      });
      if (focus) tab.focus();
      if (onSelect) onSelect(tab);
    }
    tabs.forEach(function (t, i) {
      t.addEventListener("click", function () { select(t, false); });
      t.addEventListener("keydown", function (e) {
        var n = null;
        if (e.key === "ArrowRight" || e.key === "ArrowDown") n = tabs[(i + 1) % tabs.length];
        else if (e.key === "ArrowLeft" || e.key === "ArrowUp") n = tabs[(i - 1 + tabs.length) % tabs.length];
        else if (e.key === "Home") n = tabs[0];
        else if (e.key === "End") n = tabs[tabs.length - 1];
        if (n) { e.preventDefault(); select(n, true); }
      });
    });
    return { select: select, tabs: tabs };
  }

  /* Workspace explorer — on large screens the section pins and scrolling steps through the eight workspaces */
  var exSec = $("#workspaces"), exTrack = $(".ex-track", exSec), exProg = $(".ex-prog i", exSec);
  var pinned = false, fromScroll = false, lockIdx = null, lockTimer = 0, exTicking = false;
  function exTop() { return exTrack.getBoundingClientRect().top + window.scrollY; }
  function exTotal() { return exTrack.offsetHeight - window.innerHeight; }
  function exPos(i) { return exTop() + (i + 0.5) / 8 * exTotal(); }
  function exGoto(i) {
    lockIdx = i; clearTimeout(lockTimer); lockTimer = setTimeout(function () { lockIdx = null; }, 1600);
    window.scrollTo({ top: exPos(i), behavior: reduceMotion ? "auto" : "smooth" });
  }
  var explorer = initTabs(exSec, "#ws-tabs [role=tab]", function (t) { return $("#" + t.getAttribute("aria-controls")); },
    function (tab) { if (pinned && !fromScroll) exGoto(explorer.tabs.indexOf(tab)); });
  initTabs($("#roles"), "#role-list [role=tab]", function (t) { return $("#" + t.getAttribute("aria-controls")); });

  function evalPin() {
    var want = window.innerWidth > 960 && window.innerHeight >= 680;
    exSec.classList.toggle("pin", want);
    if (want) {
      // every workspace panel must fit inside one screen, otherwise fall back to plain tabs
      var cur = explorer.tabs.filter(function (t) { return t.getAttribute("aria-selected") === "true"; })[0] || explorer.tabs[0];
      var avail = window.innerHeight - 76 - 12, ok = true;
      explorer.tabs.forEach(function (t) { $("#" + t.getAttribute("aria-controls")).hidden = (t !== cur) ? true : false; });
      explorer.tabs.forEach(function (t) {
        var p = $("#" + t.getAttribute("aria-controls")); p.hidden = false;
        explorer.tabs.forEach(function (o) { if (o !== t) $("#" + o.getAttribute("aria-controls")).hidden = true; });
        if ($(".ex-stick .wrap", exSec).offsetHeight > avail) ok = false;
      });
      explorer.tabs.forEach(function (t) { $("#" + t.getAttribute("aria-controls")).hidden = (t !== cur); });
      if (!ok) { exSec.classList.remove("pin"); want = false; }
    }
    pinned = want; if (pinned) exUpdate();
  }
  function exUpdate() {
    if (!pinned) return;
    var total = exTotal(), p = total > 0 ? Math.min(Math.max((window.scrollY - exTop()) / total, 0), 1) : 0;
    var idx = Math.min(7, Math.floor(p * 8));
    if (exProg) exProg.parentNode.style.setProperty("--p", p.toFixed(3));
    if (lockIdx !== null) { if (idx === lockIdx) lockIdx = null; else return; }
    var t = explorer.tabs[idx];
    if (t && t.getAttribute("aria-selected") !== "true") { fromScroll = true; explorer.select(t, false); fromScroll = false; }
  }
  window.addEventListener("scroll", function () {
    if (!pinned || exTicking) return; exTicking = true;
    requestAnimationFrame(function () { exTicking = false; exUpdate(); });
  }, { passive: true });
  window.addEventListener("resize", evalPin);
  window.addEventListener("load", evalPin);
  evalPin();

  // Links that jump to a given workspace tab (role cards, footer)
  $$("[data-ws]").forEach(function (a) {
    a.addEventListener("click", function (e) {
      var t = $("#tab-" + a.getAttribute("data-ws"));
      if (!t) return;
      if (pinned) { e.preventDefault(); explorer.select(t, false); }   // select() scrolls to that workspace's stop
      else explorer.select(t, false);
    });
  });

  /* ---------- FAQ accordion ---------- */
  $$(".qa").forEach(function (qa) {
    var btn = $("button", qa), ans = $(".ans", qa);
    btn.addEventListener("click", function () {
      var open = !qa.classList.contains("open");
      qa.classList.toggle("open", open);
      btn.setAttribute("aria-expanded", String(open));
      ans.setAttribute("aria-hidden", String(!open));
      ans.toggleAttribute("inert", !open);
    });
  });

  /* ---------- Screenshot lightbox ---------- */
  var lb = $("#lightbox"), lbImg = $("#lightbox img"), lastTrigger = null;
  $$("[data-zoom]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var img = $("img", btn);
      lbImg.src = img.currentSrc || img.src;
      lbImg.alt = img.alt;
      lastTrigger = btn;
      lb.showModal();
    });
  });
  function closeLb() { lb.close(); if (lastTrigger) lastTrigger.focus(); }
  $(".lb-close", lb).addEventListener("click", closeLb);
  lb.addEventListener("click", function (e) { if (e.target === lb) closeLb(); });

  /* ---------- Enquiry form ---------- */
  var form = $("#enquiry-form"), select = $("#f-type"), status = $("#form-status");
  function setStatus(kind, msg) {
    status.className = "form-status show " + kind;
    status.textContent = msg;
  }
  $$("[data-enquiry]").forEach(function (a) {
    a.addEventListener("click", function () { select.value = a.getAttribute("data-enquiry"); });
  });
  var rules = {
    "f-name": function (v) { return v.trim() ? "" : "Please enter your name."; },
    "f-email": function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) ? "" : "Please enter a valid work email address."; },
    "f-org": function (v) { return v.trim() ? "" : "Please enter your organisation."; },
    "f-type": function (v) { return v ? "" : "Please choose an enquiry type."; }
  };
  function check(id) {
    var el = $("#" + id), msg = rules[id](el.value), err = $("#" + id + "-err");
    el.setAttribute("aria-invalid", msg ? "true" : "false");
    err.textContent = msg;
    return !msg;
  }
  Object.keys(rules).forEach(function (id) { $("#" + id).addEventListener("blur", function () { check(id); }); });

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var firstBad = null;
    Object.keys(rules).forEach(function (id) { if (!check(id) && !firstBad) firstBad = $("#" + id); });
    if (firstBad) { firstBad.focus(); setStatus("bad", "Please correct the highlighted fields."); return; }
    if ($("#f-company-site").value) return; // honeypot

    var endpoint = (form.getAttribute("data-endpoint") || "").trim();
    if (!endpoint) {
      setStatus("info", "Your details have not been sent. The enquiry route for this page is not connected yet — Rooman needs to supply a form endpoint (see README). Nothing has been submitted.");
      return;
    }
    var payload = {
      name: $("#f-name").value.trim(), email: $("#f-email").value.trim(), organisation: $("#f-org").value.trim(),
      enquiryType: select.value, message: $("#f-msg").value.trim(), source: "aicxo-erp-landing-page"
    };
    var btn = $("button[type=submit]", form);
    btn.disabled = true; setStatus("info", "Sending…");
    fetch(endpoint, { method: "POST", headers: { "Content-Type": "application/json", "Accept": "application/json" }, body: JSON.stringify(payload) })
      .then(function (r) { if (!r.ok) throw new Error("HTTP " + r.status); form.reset(); setStatus("ok", "Thank you — your enquiry has been sent to the Rooman team."); })
      .catch(function () { setStatus("bad", "Sorry, your enquiry could not be sent. Please try again later."); })
      .finally(function () { btn.disabled = false; });
  });
})();
