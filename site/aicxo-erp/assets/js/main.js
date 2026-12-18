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
  var exSec = $("#workspaces"), exTrack = $(".ex-track", exSec), exBar = $(".ex-bar", exSec), exCount = $(".ex-count b", exSec), exTiles = $$(".ex-tiles i", exSec);
  var pinned = false, fromScroll = false, lockIdx = null, lockTimer = 0, exTicking = false;
  function exTop() { return exTrack.getBoundingClientRect().top + window.scrollY; }
  function exTotal() { return exTrack.offsetHeight - window.innerHeight; }
  function exPos(i) { return exTop() + (i + 0.5) / 8 * exTotal(); }
  function exGoto(i) {
    lockIdx = i; clearTimeout(lockTimer); lockTimer = setTimeout(function () { lockIdx = null; }, 1600);
    window.scrollTo({ top: exPos(i), behavior: reduceMotion ? "auto" : "smooth" });
  }
  var explorer = initTabs(exSec, "#ws-tabs [role=tab]", function (t) { return $("#" + t.getAttribute("aria-controls")); },
    function (tab) {
      var i = explorer.tabs.indexOf(tab);
      if (exCount) exCount.textContent = (i < 9 ? "0" : "") + (i + 1);
      exTiles.forEach(function (t, k) { t.classList.toggle("on", k === i); });
      if (pinned && !fromScroll) exGoto(i);
    });
  exTiles.forEach(function (t, k) { t.classList.toggle("on", k === 0); });
  var rlSec = $("#roles"), rlTrack = $(".rl-track", rlSec), rlBar = $(".rl-bar i", rlSec);
  var rlPinned = false, rlFromScroll = false, rlLock = null, rlLockTimer = 0, rlTicking = false;
  function rlTop() { return rlTrack.getBoundingClientRect().top + window.scrollY; }
  function rlTotal() { return rlTrack.offsetHeight - window.innerHeight; }
  function rlGoto(i) {
    rlLock = i; clearTimeout(rlLockTimer); rlLockTimer = setTimeout(function () { rlLock = null; }, 1600);
    window.scrollTo({ top: rlTop() + (i + 0.5) / roleTabs.tabs.length * rlTotal(), behavior: reduceMotion ? "auto" : "smooth" });
  }
  var roleTabs = initTabs(rlSec, "#role-list [role=tab]", function (t) { return $("#" + t.getAttribute("aria-controls")); },
    function (tab) { if (rlPinned && !rlFromScroll) rlGoto(roleTabs.tabs.indexOf(tab)); });
  function rlEval() {
    var want = window.innerWidth > 960 && window.innerHeight >= 600;
    rlSec.classList.toggle("pin", want);
    if (want) {
      var avail = window.innerHeight - 76 - 12, ok = true;
      var cur = roleTabs.tabs.filter(function (t) { return t.getAttribute("aria-selected") === "true"; })[0] || roleTabs.tabs[0];
      roleTabs.tabs.forEach(function (t) {
        roleTabs.tabs.forEach(function (o) { $("#" + o.getAttribute("aria-controls")).hidden = (o !== t); });
        if ($(".rl-stick .wrap", rlSec).offsetHeight > avail) ok = false;
      });
      roleTabs.tabs.forEach(function (o) { $("#" + o.getAttribute("aria-controls")).hidden = (o !== cur); });
      if (!ok) { rlSec.classList.remove("pin"); want = false; }
    }
    rlPinned = want; if (rlPinned) rlUpdate();
  }
  function rlUpdate() {
    if (!rlPinned) return;
    var n = roleTabs.tabs.length, total = rlTotal(), p = total > 0 ? Math.min(Math.max((window.scrollY - rlTop()) / total, 0), 1) : 0;
    var idx = Math.min(n - 1, Math.floor(p * n));
    if (rlBar) rlBar.parentNode.style.setProperty("--p", p.toFixed(3));
    if (rlLock !== null) { if (idx === rlLock) rlLock = null; else return; }
    var t = roleTabs.tabs[idx];
    if (t && t.getAttribute("aria-selected") !== "true") { rlFromScroll = true; roleTabs.select(t, false); rlFromScroll = false; }
  }
  window.addEventListener("scroll", function () {
    if (!rlPinned || rlTicking) return; rlTicking = true;
    requestAnimationFrame(function () { rlTicking = false; rlUpdate(); });
  }, { passive: true });
  window.addEventListener("resize", rlEval);
  window.addEventListener("load", rlEval);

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
    if (exBar) exBar.style.setProperty("--p", p.toFixed(3));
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
  rlEval();

  // Links that jump to a given workspace tab (role cards, footer)
  $$("[data-ws]").forEach(function (a) {
    a.addEventListener("click", function (e) {
      var t = $("#tab-" + a.getAttribute("data-ws"));
      if (!t) return;
      if (pinned) { e.preventDefault(); explorer.select(t, false); }   // select() scrolls to that workspace's stop
      else explorer.select(t, false);
    });
  });

  /* ---------- Hero: interactive workspace network ---------- */
  (function () {
    var net = $(".net"); if (!net) return;
    var wsEls = $$(".ws", net), segs = $$(".seg", net), ind = $(".ind", net), panel = $("#net-panel"), n = wsEls.length;
    var lens = segs.map(function (p) { return p.getTotalLength(); });
    var pName = $(".np-name", panel), pDesc = $(".np-desc", panel), pIco = $(".np-ico use", panel), pLink = $(".np-link", panel);
    var s = 0, raf = 0, timer = 0, leaveTimer = 0, paused = false, pinned = false, offscreen = false, sel = -1, activeIdx = -2;
    var DWELL = 1500, TRAVEL = 2600;
    var stacked = window.matchMedia("(max-width: 960px)");

    function wrap(v) { return ((v % n) + n) % n; }
    /* name-only tag shown beside the node while the orange indicator rests on it (autoplay) */
    var tag = document.createElement("div"); tag.className = "net-tag"; tag.setAttribute("aria-hidden", "true"); net.appendChild(tag);
    function showTag(i) {
      if (i < 0 || sel > -1) { tag.classList.remove("show"); return; }
      var el = wsEls[i], nr = net.getBoundingClientRect(), r = $(".anchor", el).getBoundingClientRect();
      var x = r.left + r.width / 2 - nr.left, y = r.top + r.height / 2 - nr.top, cx = nr.width / 2, cy = nr.height / 2;
      var dx = cx - x, dy = cy - y, d = Math.hypot(dx, dy) || 1, off = nr.width * 0.085 + 18;
      tag.textContent = el.getAttribute("data-name");
      tag.style.left = (x + dx / d * off).toFixed(0) + "px"; tag.style.top = (y + dy / d * off).toFixed(0) + "px";
      tag.classList.add("show");
    }
    function setActive(i) {
      if (i === activeIdx) return; activeIdx = i;
      wsEls.forEach(function (el, k) { el.classList.toggle("active", k === i); });
      showTag(i);
    }
    function setS(v) {
      s = v; var m = wrap(v), i = Math.floor(m) % n, t = m - Math.floor(m);
      var p = segs[i].getPointAtLength(lens[i] * t);
      ind.setAttribute("transform", "translate(" + p.x.toFixed(1) + " " + p.y.toFixed(1) + ")");
      var r = Math.round(m) % n;
      setActive(Math.abs(m - Math.round(m)) < 0.035 ? r : -1);
    }
    function ease(t) { return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }
    function go(target, dur, done) {
      cancelAnimationFrame(raf);
      if (reduceMotion || dur <= 0) { setS(target); if (done) done(); return; }
      var from = s, t0 = performance.now();
      (function step(now) {
        var k = Math.min((now - t0) / dur, 1);
        setS(from + (target - from) * ease(k));
        if (k < 1) raf = requestAnimationFrame(step); else { raf = 0; if (done) done(); }
      })(t0);
    }
    function auto() {
      clearTimeout(timer);
      if (reduceMotion || paused || offscreen || document.hidden) return;
      timer = setTimeout(function () {
        if (paused || offscreen || document.hidden) return;
        go(Math.round(s) + 1, TRAVEL, auto);
      }, DWELL);
    }
    function resumeAuto() {
      if (reduceMotion) return;
      paused = false; clearTimeout(timer);
      if (Math.abs(s - Math.round(s)) > 0.001) go(Math.ceil(s), 900, auto); else auto();
    }

    /* panel */
    function place(el) {
      if (stacked.matches) { panel.style.transform = ""; return; }
      var nr = net.getBoundingClientRect();
      var pw = panel.offsetWidth, ph = panel.offsetHeight, m = 4;
      var maxX = Math.min(nr.width, window.innerWidth - nr.left - 12) - m;
      var pts = wsEls.map(function (o) {
        var r = $(".anchor", o).getBoundingClientRect();
        return { el: o, x: r.left + r.width / 2 - nr.left, y: r.top + r.height / 2 - nr.top };
      });
      var me = pts.filter(function (p) { return p.el === el; })[0];
      function overlaps(x, y, p, padX, padY) { return p.x > x - padX && p.x < x + pw + padX && p.y > y - padY && p.y < y + ph + padY; }
      var best = null, bestD = 1e9, fallback = null, fbD = 1e9, ys = [me.y + 46, me.y - ph - 46, me.y - ph / 2], k, yi;
      for (yi = 0; yi < ys.length; yi++) {
        for (k = -9; k <= 9; k++) {
          var x = me.x - pw / 2 + k * 32, y = ys[yi];
          if (yi === 2) x = me.x + (k < 0 ? -(54 + pw) + (k + 9) * 0 : 54) + (Math.abs(k) % 2 ? 0 : 0);
          if (x < m || y < m || x + pw > maxX || y + ph > nr.height - m) continue;
          var d = Math.hypot(x + pw / 2 - me.x, y + ph / 2 - me.y);
          if (overlaps(x, y, me, 44, 40)) continue;               // never cover the selected node
          if (d < fbD) { fbD = d; fallback = [x, y]; }
          var clash = pts.some(function (p) { return p.el !== el && overlaps(x, y, p, 38, 32); });
          if (!clash && d < bestD) { bestD = d; best = [x, y]; }
        }
      }
      best = best || fallback || [Math.max(m, Math.min(me.x + 54, maxX - pw)), Math.max(m, me.y - ph / 2)];
      panel.style.transform = "translate(" + best[0].toFixed(0) + "px," + best[1].toFixed(0) + "px)";
    }
    function showPanel(i) {
      var el = wsEls[i];
      pName.textContent = el.getAttribute("data-name"); pDesc.textContent = el.getAttribute("data-desc");
      pIco.setAttribute("href", "#i-" + el.getAttribute("data-id"));
      pLink.setAttribute("data-ws", el.getAttribute("data-id"));
      if (!panel.classList.contains("show")) {
        panel.style.transition = "none"; place(el); void panel.offsetWidth; panel.style.transition = "";
      } else place(el);
      panel.classList.add("show");
    }
    function select(i) {
      clearTimeout(leaveTimer); clearTimeout(timer);
      paused = true; sel = i;
      wsEls.forEach(function (el, k) { el.classList.toggle("sel", k === i); });
      net.classList.add("has-sel"); tag.classList.remove("show");
      var diff = i - wrap(s); if (diff > n / 2) diff -= n; if (diff <= -n / 2) diff += n;
      go(s + diff, Math.min(1100, 300 + Math.abs(diff) * 230));
      showPanel(i);
    }
    function clear() {
      sel = -1; pinned = false;
      wsEls.forEach(function (el) { el.classList.remove("sel"); });
      net.classList.remove("has-sel"); panel.classList.remove("show");
      activeIdx = -2; resumeAuto();
    }
    function scheduleClear() { clearTimeout(leaveTimer); leaveTimer = setTimeout(function () { if (!pinned) clear(); }, 260); }
    function openWorkspace(i) {
      var id = wsEls[i].getAttribute("data-id"), t = $("#tab-" + id);
      if (t) explorer.select(t, false);
      if (exSec.classList.contains("pin")) { if (t && t.getAttribute("aria-selected") === "true") exGoto(explorer.tabs.indexOf(t)); return; }
      var target = $("#workspaces"); if (target) target.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
    }

    wsEls.forEach(function (el, i) {
      el.addEventListener("pointerenter", function (e) { if (e.pointerType === "mouse") { select(i); } });
      el.addEventListener("pointerleave", function (e) { if (e.pointerType === "mouse") scheduleClear(); });
      el.addEventListener("click", function (e) {
        if (e.pointerType === "touch" || e.pointerType === "pen") { pinned = true; select(i); return; }  // tap = select
        if (e.detail === 0) return;                // keyboard-synthesised click is handled in keydown
        openWorkspace(i);                          // mouse click: jump to the workspace showcase
      });
      el.addEventListener("focus", function () { select(i); pinned = false; });
      el.addEventListener("blur", function () { scheduleClear(); });
      el.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openWorkspace(i); }
        else if (e.key === "Escape") { clear(); el.blur(); }
      });
    });
    panel.addEventListener("pointerenter", function () { clearTimeout(leaveTimer); });
    panel.addEventListener("pointerleave", function (e) { if (e.pointerType === "mouse") scheduleClear(); });
    panel.addEventListener("focusin", function () { clearTimeout(leaveTimer); });
    doc.addEventListener("pointerdown", function (e) {
      if (pinned && !e.target.closest(".net")) clear();                 // tap outside the network releases a touch selection
    });
    doc.addEventListener("keydown", function (e) { if (e.key === "Escape" && sel > -1) clear(); });
    window.addEventListener("resize", function () { if (sel > -1) place(wsEls[sel]); });
    doc.addEventListener("visibilitychange", function () { if (doc.hidden) { clearTimeout(timer); } else if (!paused) auto(); });
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (en) {
        offscreen = !en[0].isIntersecting;
        if (offscreen) clearTimeout(timer); else if (!paused) auto();
      }, { threshold: 0.05 }).observe(net);
    }

    setS(0);                       // start on Setup (also the static state under reduced motion)
    if (reduceMotion) { setActive(0); } else { auto(); }
    net.setAttribute("data-ready", "1");
  })();


  /* ---------- Typography: headline word reveal + verified count-up ---------- */
  if (!reduceMotion) {
    $$("h2.wr").forEach(function (h) {
      var k = 0;
      (function split(node) {
        Array.prototype.slice.call(node.childNodes).forEach(function (n) {
          if (n.nodeType === 3) {
            var frag = doc.createDocumentFragment();
            n.textContent.split(/(\s+)/).forEach(function (part) {
              if (!part) return;
              if (/^\s+$/.test(part)) { frag.appendChild(doc.createTextNode(" ")); return; }
              var s = doc.createElement("span"); s.className = "w"; s.style.setProperty("--k", k++); s.textContent = part; frag.appendChild(s);
            });
            node.replaceChild(frag, n);
          } else if (n.nodeType === 1) split(n);
        });
      })(h);
    });
    var counters = $$("[data-count]");
    if (counters.length && "IntersectionObserver" in window) {
      var cio = new IntersectionObserver(function (en) {
        en.forEach(function (e) {
          if (!e.isIntersecting) return; cio.unobserve(e.target);
          var el = e.target, end = parseInt(el.getAttribute("data-count"), 10), t0 = performance.now();
          (function step(now) {
            var k = Math.min((now - t0) / 1100, 1), v = Math.round(end * (1 - Math.pow(1 - k, 3)));
            el.textContent = String(v); if (k < 1) requestAnimationFrame(step);
          })(t0);
        });
      }, { threshold: 0.6 });
      counters.forEach(function (el) { el.textContent = "0"; cio.observe(el); });
    }
  }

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
