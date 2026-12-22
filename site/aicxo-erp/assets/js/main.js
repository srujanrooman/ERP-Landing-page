/* AICXO — The Business Operating Experience | Scroll & Interaction Engine */
(function () {
  "use strict";
  var doc = document;
  var $ = function (s, c) { return (c || doc).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || doc).querySelectorAll(s)); };
  var isDesktopPin = function () { return window.innerWidth > 1100; };

  /* ---------- Data ---------- */
  var ECOSYSTEM = [
    { id: "setup", name: "Setup", cat: "FOUNDATION", desc: "Company, users, designations, templates and system settings for Accounts, Buying, Stock and POS.", chips: ["Company & Users", "Designations", "Email Templates", "Module Settings"], img: "assets/img/setup.webp", alt: "AICXO ERP Setup workspace screenshot." },
    { id: "accounts", name: "Accounts", cat: "FINANCE", desc: "Chart of Accounts, Purchase Invoice, financial statements, banking, taxes and budgeting navigation.", chips: ["Chart of Accounts", "Purchase Invoice", "Financial Ratios", "TDS Summary"], img: "assets/img/accounts.webp", alt: "AICXO ERP Accounts workspace screenshot." },
    { id: "selling", name: "Selling", cat: "SALES", desc: "Customer, Quotation, Sales Order, Delivery Note, Warranty Claim and sales report shortcuts.", chips: ["Customer", "Quotation", "Sales Order", "Delivery Note"], img: "assets/img/selling.webp", alt: "AICXO ERP Selling workspace screenshot." },
    { id: "buying", name: "Buying", cat: "PROCUREMENT", desc: "Material Request, RFQ, Supplier Quotation, Purchase Order, Purchase Receipt and Purchase Invoice.", chips: ["Supplier", "Material Request", "RFQ", "Purchase Order"], img: "assets/img/buying.webp", alt: "AICXO ERP Buying workspace screenshot." },
    { id: "stock", name: "Stock", cat: "INVENTORY", desc: "Items, warehouses, Stock Entry, Stock Ledger, Stock Balance, Serial and Batch records and audit reports.", chips: ["Item & Warehouse", "Stock Entry", "Stock Ledger", "Serial & Batch"], img: "assets/img/stock.webp", alt: "AICXO ERP Stock workspace screenshot." },
    { id: "projects", name: "Projects", cat: "TIMESHEETS", desc: "Timesheet records and Timesheet Billing Summary report navigation.", chips: ["Timesheet", "Billing Summary", "Reports", "Setup"], img: "assets/img/projects.webp", alt: "AICXO ERP Projects workspace screenshot." },
    { id: "assets", name: "Assets", cat: "SETUP ACCESS", desc: "Assets workspace exposing a Setup → Item configuration pathway.", chips: ["Assets workspace", "Setup → Item"], img: "assets/img/assets.webp", alt: "AICXO ERP Assets workspace screenshot." },
    { id: "quality", name: "Quality", cat: "QUALITY", desc: "Quality Goal, Quality Procedure, Quality Review, Non Conformance, Quality Action and inspection reports.", chips: ["Quality Goal", "Non Conformance", "Quality Action", "Inspection Summary"], img: "assets/img/quality.webp", alt: "AICXO ERP Quality workspace screenshot." }
  ];

  var JOURNEY = [
    { flow: "buying", tag: "BUYING · STEP 01", title: "Material Request", desc: "Internal record entry point capturing requested items and quantities ahead of supplier outreach.", note: "Observed first in the reviewed Buying navigation sequence.", img: "assets/img/buying.webp" },
    { flow: "buying", tag: "BUYING · STEP 02", title: "Request for Quotation", desc: "Documented step for issuing item requirements to shortlisted suppliers.", note: "Follows Material Request in the Buying sidebar.", img: "assets/img/buying.webp" },
    { flow: "buying", tag: "BUYING · STEP 03", title: "Supplier Quotation", desc: "Entry point for recording received supplier prices and commercial terms.", note: "Enables side-by-side comparison via Supplier Quotation Comparison report.", img: "assets/img/buying.webp" },
    { flow: "buying", tag: "BUYING · STEP 04", title: "Purchase Order", desc: "Procurement record listing ordered items, suppliers and delivery schedules.", note: "Tracked via Purchase Order Analysis and procurement reports.", img: "assets/img/buying.webp" },
    { flow: "buying", tag: "BUYING · STEP 05", title: "Purchase Receipt", desc: "Receiving entry point visible in both Buying and Stock navigation.", note: "Links incoming deliveries with warehouse stock records.", img: "assets/img/stock.webp" },
    { flow: "buying", tag: "BUYING · STEP 06", title: "Purchase Invoice", desc: "Supplier billing entry point connecting procurement with the Accounts workspace.", note: "Visible in both Buying and Accounts navigation groups.", img: "assets/img/accounts.webp" },
    { flow: "selling", tag: "SELLING · STEP 01", title: "Customer", desc: "Customer profile and contact entry point at the start of the Selling cycle.", note: "Starts the documented Selling navigation sequence.", img: "assets/img/selling.webp" },
    { flow: "selling", tag: "SELLING · STEP 02", title: "Quotation", desc: "Sales proposal entry point listed before confirmed orders.", note: "Supported by Quotation Trends and Lost Quotations report links.", img: "assets/img/selling.webp" },
    { flow: "selling", tag: "SELLING · STEP 03", title: "Sales Order", desc: "Confirmed order list showing delivery status labels such as Overdue and To Deliver and Bill.", note: "Demonstrated with fictional Apex Industrial Solutions records.", img: "assets/img/selling.webp" },
    { flow: "selling", tag: "SELLING · STEP 04", title: "Delivery Note", desc: "Dispatch record entry point visible across both Selling and Stock workspaces.", note: "Connects confirmed sales orders to warehouse dispatch records.", img: "assets/img/stock.webp" }
  ];

  var AGENTS = [
    {
      pill: "ACCOUNTS", name: "Lekha", ws: "Accounts workspace", wsIdx: 1, tone: "orange",
      desc: "Checks Accounts every hour and posts alerts at the top of the workspace so finance teams can jump directly to relevant records.",
      alert: "Pending supplier invoices awaiting review",
      q: "“Which Purchase Invoices need attention in Accounts?”",
      a: "Illustrative example: Ask AICXO opens in a new tab to help review ledger records, payables and tax summaries."
    },
    {
      pill: "BILLING", name: "Nidhi", ws: "Buying & Selling", wsIdx: 2, tone: "red",
      desc: "Checks billing status every hour and surfaces alerts at the top of the workspace linking straight to the relevant billing records.",
      alert: "Sales Orders marked To Deliver and Bill",
      q: "“Show delivered orders waiting to be billed.”",
      a: "Illustrative example: Ask AICXO opens in a new tab to help teams inspect billing queues and order links."
    },
    {
      pill: "STOCK", name: "Bhandari", ws: "Stock workspace", wsIdx: 4, tone: "orange",
      desc: "Checks Stock every hour and posts inventory alerts at the top of the workspace so warehouse teams can inspect linked item records.",
      alert: "Item shortage and reorder report shortcuts ready",
      q: "“Which items appear under Stock Ageing or shortage?”",
      a: "Illustrative example: Ask AICXO opens in a new tab to explore Stock Ledger, balances and warehouse records."
    },
    {
      pill: "HR APPROVALS", name: "Sahay", ws: "Setup & Approvals", wsIdx: 0, tone: "green",
      desc: "Checks approval items every hour and surfaces alerts at the top of the workspace. HR approval workflows must be confirmed in a live demo.",
      alert: "Approval items posted at workspace top",
      q: "“Are there pending approvals waiting for review?”",
      a: "Illustrative example: Ask AICXO opens in a new tab for plain-language queries on permitted workspace records."
    }
  ];

  /* ---------- Chapter 07 Business Visibility Filters ---------- */

  /* ---------- Build Chapter 02 radial ecosystem ---------- */
  var ecoNodesEl = $("#ecoNodes"), ecoSpokesEl = $("#ecoSpokes");
  var ecoNodeBtns = [], ecoSpokeEls = [];
  if (ecoNodesEl && ecoSpokesEl) {
    ECOSYSTEM.forEach(function (item, i) {
      var angle = (i / 8) * Math.PI * 2 - Math.PI / 2;
      var x = 300 + Math.cos(angle) * 218;
      var y = 300 + Math.sin(angle) * 218;
      var line = doc.createElementNS("http://www.w3.org/2000/svg", "line");
      line.setAttribute("x1", "300"); line.setAttribute("y1", "300");
      line.setAttribute("x2", x.toFixed(1)); line.setAttribute("y2", y.toFixed(1));
      line.setAttribute("stroke-opacity", "0.14");
      var len = 218;
      line.setAttribute("stroke-dasharray", len);
      line.setAttribute("stroke-dashoffset", len);
      line.style.transition = "stroke-dashoffset .55s ease, stroke .3s, stroke-opacity .3s";
      ecoSpokesEl.appendChild(line);
      ecoSpokeEls.push(line);

      var btn = doc.createElement("button");
      btn.type = "button";
      btn.className = "eco-node";
      btn.style.left = ((x / 600) * 100).toFixed(2) + "%";
      btn.style.top = ((y / 600) * 100).toFixed(2) + "%";
      btn.textContent = item.name;
      btn.addEventListener("click", function () { setEco(i); });
      ecoNodesEl.appendChild(btn);
      ecoNodeBtns.push(btn);
    });
  }
  var WS_TONES = ["neutral", "navy", "orange", "navy", "orange", "neutral", "neutral", "green"];
  var lastEco = -1;
  function setEco(idx) {
    idx = Math.max(0, Math.min(7, idx));
    if (idx === lastEco) return;
    lastEco = idx;
    var item = ECOSYSTEM[idx];
    $("#ecoIdx").textContent = item.cat;
    $("#ecoName").textContent = item.name;
    $("#ecoDesc").textContent = item.desc;
    var readout = $("#ecoReadout");
    if (readout) { readout.classList.remove("is-changing"); void readout.offsetWidth; readout.classList.add("is-changing"); }
    var bar = $("#ecoBar");
    if (bar) bar.style.transform = "scaleX(" + ((idx + 1) / 8).toFixed(3) + ")";
    ecoNodeBtns.forEach(function (b, k) {
      b.classList.toggle("is-on", k <= idx);
      b.classList.toggle("is-active", k === idx);
    });
    ecoSpokeEls.forEach(function (l, k) {
      l.setAttribute("stroke-dashoffset", k <= idx ? "0" : "218");
      l.setAttribute("stroke", k === idx ? "#F49426" : "#272B69");
      l.setAttribute("stroke-opacity", k === idx ? "0.95" : k < idx ? "0.35" : "0.12");
    });
  }
  setEco(0);

  /* ---------- Chapter 03 RED -> ORANGE -> GREEN Document Flow ---------- */
  var ch3 = $("#ch-03"), jDocEls = $$(".jdoc", ch3), jBar = $("#jrnBar"), jRunner = $("#jrnRunner");
  var lastJrnPhase = "";
  var DOC_RISK = ["Pending demand", "Awaiting quotes", "Rate review", "Pending Purchase Order", "Receipt awaiting confirmation", "Invoice awaiting reconciliation"];
  var DOC_PROG = ["Document linked", "Quotes collected", "Supplier selected", "Order in progress", "Receipt in review", "Invoice matching"];
  var DOC_DONE = ["Linked in workflow", "Connected record", "Verified entry", "Order connected", "Receipt recorded", "Purchase Register updated"];

  function updateJourneyStory(p) {
    if (!ch3) return;
    var pct = Math.max(0.06, Math.min(1, p));
    if (jBar) jBar.style.transform = "scaleX(" + pct.toFixed(3) + ")";
    if (jRunner) jRunner.style.left = (pct * 100).toFixed(2) + "%";

    var phase = p < 0.28 ? "risk" : p < 0.78 ? "progress" : "done";
    ch3.setAttribute("data-jrn-phase", phase);

    // Per-card progressive transformation across scroll
    var activeStep = Math.min(5, Math.floor(Math.max(0, (p - 0.24) / 0.54) * 6));
    jDocEls.forEach(function (card, i) {
      var stEl = $(".jdoc-state", card);
      card.classList.remove("is-risk", "is-dim", "is-progress", "is-done");
      if (phase === "risk") {
        if (i >= 3) { card.classList.add("is-risk"); }
        else { card.classList.add("is-dim"); }
        if (stEl) stEl.textContent = DOC_RISK[i];
      } else if (phase === "progress") {
        if (i < activeStep) { card.classList.add("is-done"); if (stEl) stEl.textContent = DOC_DONE[i]; }
        else if (i === activeStep) { card.classList.add("is-progress"); if (stEl) stEl.textContent = DOC_PROG[i]; }
        else { card.classList.add("is-dim"); if (stEl) stEl.textContent = DOC_RISK[i]; }
      } else {
        card.classList.add("is-done");
        if (stEl) stEl.textContent = DOC_DONE[i];
      }
    });

    if (phase === lastJrnPhase) return;
    var isInitJrn = lastJrnPhase === "";
    lastJrnPhase = phase;
    var pill = $("#jrnPhasePill"), ctr = $("#jrnCounter");
    var tag = $("#jrnNarTag"), title = $("#jrnNarTitle"), desc = $("#jrnNarDesc");
    var nbLbl = $("#jrnNbLabel"), nbVal = $("#jrnNbValue");
    if (!isInitJrn) replayAnim($(".jrn-narrative", ch3), "is-changing", 420);

    if (phase === "risk") {
      if (pill) pill.innerHTML = "<i></i>Attention required";
      if (ctr) ctr.textContent = "BUSINESS AT RISK";
      if (tag) tag.textContent = "BUSINESS AT RISK";
      if (title) title.textContent = "Disconnected pending records create operational risk.";
      if (desc) desc.textContent = "Pending Purchase Orders, receipts awaiting confirmation and invoices awaiting reconciliation need clear visibility before work can move forward.";
      if (nbLbl) nbLbl.textContent = "ILLUSTRATIVE STATUS";
      if (nbVal) nbVal.textContent = "3 records pending";
    } else if (phase === "progress") {
      if (pill) pill.innerHTML = "<i></i>Work in progress";
      if (ctr) ctr.textContent = "IN PROGRESS";
      if (tag) tag.textContent = "WORKFLOW CONNECTING";
      if (title) title.textContent = "Every document connects sequentially across the process.";
      if (desc) desc.textContent = "From Material Request and RFQ through Supplier Quotation, Purchase Order, Purchase Receipt and Purchase Invoice, teams follow one documented order.";
      if (nbLbl) nbLbl.textContent = "DOCUMENTED ORDER";
      if (nbVal) nbVal.textContent = "6 records linked";
    } else {
      if (pill) pill.innerHTML = "<i></i>Workflow organised";
      if (ctr) ctr.textContent = "BUSINESS-READY";
      if (tag) tag.textContent = "BUSINESS-READY";
      if (title) title.textContent = "Documents connected and Purchase Register updated.";
      if (desc) desc.textContent = "Organised buying records keep procurement and Accounts aligned — helping teams review completed workflows quickly. Confirm automation rules in a live demo.";
      if (nbLbl) nbLbl.textContent = "COMPLETED STATE";
      if (nbVal) nbVal.textContent = "6 / 6 organised";
    }
  }
  updateJourneyStory(0);

  /* ---------- Build Chapter 04 Eight Workspaces ---------- */
  var wsJumpsEl = $("#wsJumps"), wsJumpBtns = [], lastWs = -1;
  if (wsJumpsEl) {
    ECOSYSTEM.forEach(function (w, i) {
      var b = doc.createElement("button");
      b.type = "button";
      b.setAttribute("role", "tab");
      b.textContent = w.name;
      b.addEventListener("click", function () { setWs(i); });
      wsJumpsEl.appendChild(b);
      wsJumpBtns.push(b);
    });
  }
  var wsResetTimer = 0;
  function setWs(idx) {
    idx = Math.max(0, Math.min(7, idx));
    if (idx === lastWs) return;
    var isInit = lastWs === -1;
    var isForward = isInit || idx > lastWs;
    lastWs = idx;
    var w = ECOSYSTEM[idx];
    var sec = $("#ch-04"), info = $(".ws-info"), frame = $(".ws-frame"), counter = $("#wsCounter");
    if (sec) sec.setAttribute("data-ws-tone", WS_TONES[idx] || "navy");
    counter.textContent = w.name;
    $("#wsBar").style.transform = "scaleX(" + ((idx + 1) / 8).toFixed(3) + ")";
    $("#wsCat").textContent = w.cat;
    $("#wsName").textContent = w.name;
    $("#wsDesc").textContent = w.desc;
    $("#wsFrameLabel").textContent = "AICXO ERP · " + w.name;
    $("#wsChips").innerHTML = w.chips.map(function (c) { return "<span>" + c + "</span>"; }).join("");
    var img = $("#wsImg");
    img.src = w.img;
    img.alt = w.alt;
    wsJumpBtns.forEach(function (b, k) {
      b.classList.toggle("active", k === idx);
      b.setAttribute("aria-selected", String(k === idx));
    });
    if (!isInit) {
      clearTimeout(wsResetTimer);
      if (frame) {
        frame.classList.remove("is-flip-fwd", "is-flip-rev");
        void frame.offsetWidth;
        frame.classList.add(isForward ? "is-flip-fwd" : "is-flip-rev");
      }
      if (info) {
        info.classList.remove("is-changing");
        void info.offsetWidth;
        info.classList.add("is-changing");
      }
      if (counter) {
        counter.classList.remove("is-changing");
        void counter.offsetWidth;
        counter.classList.add("is-changing");
      }
      wsResetTimer = setTimeout(function () {
        if (frame) frame.classList.remove("is-flip-fwd", "is-flip-rev");
        if (info) info.classList.remove("is-changing");
        if (counter) counter.classList.remove("is-changing");
      }, 520);
    }
  }
  setWs(0);

  function replayAnim(el, cls, ms) {
    if (!el) return;
    el.classList.remove(cls);
    void el.offsetWidth;
    el.classList.add(cls);
    clearTimeout(el._gxTimer);
    el._gxTimer = setTimeout(function () { el.classList.remove(cls); }, ms || 480);
  }

  /* ---------- Chapter 05 Pinned Scroll-Driven Product in Motion ---------- */
  var motionListEl = $("#motionList"), motionFlow = "buying", lastMotionGlobal = -1;
  function setMotionGlobal(gIdx, animate) {
    gIdx = Math.max(0, Math.min(JOURNEY.length - 1, gIdx));
    if (gIdx === lastMotionGlobal && animate) return;
    var isInit = lastMotionGlobal === -1;
    var isForward = isInit || gIdx > lastMotionGlobal;
    lastMotionGlobal = gIdx;

    var st = JOURNEY[gIdx];
    var mTones = ["navy", "navy", "orange", "orange", "red", "green", "navy", "navy", "orange", "green"];
    var ch5 = $("#ch-05");
    if (ch5) ch5.setAttribute("data-m-tone", mTones[gIdx] || "navy");
    motionFlow = st.flow;
    $$(".m-sw").forEach(function (b) {
      var on = b.getAttribute("data-mflow") === motionFlow;
      b.classList.toggle("active", on);
      b.setAttribute("aria-selected", String(on));
    });

    var items = JOURNEY.filter(function (j) { return j.flow === motionFlow; });
    var localIdx = items.indexOf(st);

    if (motionListEl) {
      motionListEl.innerHTML = "";
      items.forEach(function (it, i) {
        var b = doc.createElement("button");
        b.type = "button";
        b.className = "m-item" + (i === localIdx ? " active" : "");
        b.innerHTML = "<span>0" + (i + 1) + "</span><b>" + it.title + "</b>";
        b.addEventListener("click", function () {
          var targetGlobal = JOURNEY.indexOf(it);
          setMotionGlobal(targetGlobal, true);
        });
        motionListEl.appendChild(b);
      });
    }

    var seq = $("#mSeq"), rail = $("#mRailFill"), gBar = $("#mGlobalBar"), capK = $("#mCapK");
    if (seq) seq.textContent = st.title;
    if (rail) rail.style.transform = "scaleY(" + ((localIdx + 1) / items.length).toFixed(3) + ")";
    if (gBar) gBar.style.transform = "scaleX(" + ((gIdx + 1) / JOURNEY.length).toFixed(3) + ")";
    if (capK) capK.textContent = (motionFlow === "buying" ? "BUYING" : "SELLING") + " · LINKED RECORD";

    $("#mBarTitle").textContent = "AICXO ERP · " + (motionFlow === "buying" ? "Buying" : "Selling") + " · " + st.title;
    $("#mImg").src = st.img;
    $("#mImg").alt = "AICXO ERP " + st.title + " workspace view";
    $("#mCapTitle").textContent = st.title;
    $("#mCapText").textContent = st.desc + " " + st.note;

    if (!isInit && animate) {
      var prev = $("#motionPreview");
      if (prev) {
        prev.classList.remove("is-flip-fwd", "is-flip-rev");
        void prev.offsetWidth;
        prev.classList.add(isForward ? "is-flip-fwd" : "is-flip-rev");
        clearTimeout(prev._gxTimer);
        prev._gxTimer = setTimeout(function () {
          prev.classList.remove("is-flip-fwd", "is-flip-rev");
        }, 480);
      }
    }
  }
  $$(".m-sw").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var targetFlow = btn.getAttribute("data-mflow");
      var firstIdx = JOURNEY.findIndex(function (j) { return j.flow === targetFlow; });
      if (firstIdx >= 0) setMotionGlobal(firstIdx, true);
    });
  });
  setMotionGlobal(0, false);

  /* ---------- Chapter 06 BOS-AI Command Experience ---------- */
  var cmdTabs = $$(".cmd-tab"), lastAi = -1;
  function setAgent(idx) {
    idx = Math.max(0, Math.min(3, idx));
    if (idx === lastAi) return;
    var isInit = lastAi === -1;
    lastAi = idx;
    var a = AGENTS[idx];
    $("#aiRolePill").textContent = a.pill;
    $("#aiAgentName").textContent = a.name;
    $("#aiAgentDesc").textContent = a.desc;
    var al = $("#cmdAlert");
    if (al) al.setAttribute("data-tone", a.tone);
    $("#cmdAlertWs").textContent = a.ws;
    $("#cmdAlertTitle").textContent = a.alert;
    $("#cmdAskQ").textContent = a.q;
    $("#cmdAskA").textContent = a.a;
    var openBtn = $("#cmdOpenLink");
    if (openBtn) openBtn.onclick = function () { setWs(a.wsIdx); };
    cmdTabs.forEach(function (b, k) {
      var on = k === idx;
      b.classList.toggle("active", on);
      b.setAttribute("aria-selected", String(on));
    });
    if (!isInit) {
      replayAnim($("#cmdLeft"), "is-changing", 460);
      replayAnim($("#cmdAsk"), "is-changing", 460);
    }
  }
  cmdTabs.forEach(function (b) {
    b.addEventListener("click", function () { setAgent(Number(b.getAttribute("data-agent"))); });
  });
  setAgent(0);

  /* ---------- Chapter 07 Business Visibility — Continuous Auto Showcase ---------- */
  (function initVisShowcase() {
    var visSection = $("#ch-07");
    var visCards = $$(".vis-card");
    var visFilterBtns = $$(".vis-f");
    if (!visSection || !visCards.length) return;

    var INTERVAL = 2600;
    var motionMQ = window.matchMedia ? window.matchMedia("(prefers-reduced-motion: reduce)") : { matches: false };
    var reducedMotion = !!motionMQ.matches;
    var activeFilter = "all";
    var currentPos = 0;
    var inViewport = false;
    var isPageHidden = document.hidden;
    var timerId = null;

    function getVisibleCards() {
      return visCards.filter(function (c) { return !c.classList.contains("is-hidden"); });
    }

    function clearTimer() {
      if (timerId !== null) {
        clearTimeout(timerId);
        timerId = null;
      }
    }

    function scheduleNext() {
      clearTimer();
      if (reducedMotion || !inViewport || isPageHidden) return;
      var visible = getVisibleCards();
      if (visible.length <= 1) return;
      timerId = setTimeout(function () {
        timerId = null;
        goTo((currentPos + 1) % visible.length);
      }, INTERVAL);
    }

    function goTo(pos) {
      var visible = getVisibleCards();
      if (!visible.length) return;
      currentPos = ((pos % visible.length) + visible.length) % visible.length;
      var activeCard = visible[currentPos];

      visCards.forEach(function (card) {
        card.classList.toggle("is-active", card === activeCard);
        card.classList.remove("is-entering");
      });

      if (!reducedMotion && activeCard) {
        void activeCard.offsetWidth;
        activeCard.classList.add("is-entering");
        setTimeout(function () { activeCard.classList.remove("is-entering"); }, 600);
      }

      scheduleNext();
    }

    // Clicking a card focuses it immediately (except card 9 link which navigates to #ch-06)
    visCards.forEach(function (card) {
      card.addEventListener("click", function () {
        if (card.tagName === "A") return;
        var visible = getVisibleCards();
        var pos = visible.indexOf(card);
        if (pos !== -1 && pos !== currentPos) goTo(pos);
      });
    });

    // Scenario filters (stay synced with automatic sequence)
    visFilterBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        activeFilter = btn.getAttribute("data-vf");
        visFilterBtns.forEach(function (b) {
          var on = b === btn;
          b.classList.toggle("active", on);
          b.setAttribute("aria-selected", String(on));
        });
        visCards.forEach(function (card) {
          var match = activeFilter === "all" || card.getAttribute("data-vt") === activeFilter;
          card.classList.toggle("is-hidden", !match);
          if (match) replayAnim(card, "is-pop", 460);
        });
        goTo(0);
      });
    });

    // Pause only when browser tab is hidden (never on cursor hover)
    document.addEventListener("visibilitychange", function () {
      isPageHidden = document.hidden;
      if (isPageHidden) clearTimer();
      else if (inViewport && !reducedMotion) scheduleNext();
    });

    // Live prefers-reduced-motion response
    if (motionMQ.addEventListener) {
      motionMQ.addEventListener("change", function (ev) {
        reducedMotion = !!ev.matches;
        if (reducedMotion) clearTimer();
        else if (inViewport && !isPageHidden) scheduleNext();
      });
    }

    // Run continuously whenever section is visible (independent of cursor)
    if ("IntersectionObserver" in window) {
      var visIO = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            if (!inViewport) {
              inViewport = true;
              scheduleNext();
            }
          } else if (inViewport) {
            inViewport = false;
            clearTimer();
          }
        });
      }, { threshold: 0.18 });
      visIO.observe(visSection);
    } else {
      inViewport = true;
      scheduleNext();
    }
  })();

  /* ---------- Chapter 08 Removed (Reporting Experience) ---------- */

  /* ---------- Chapter 09 Conversion & Form ---------- */
  var interestSel = $("#interestSelect"), cOpts = $$(".c-opt");
  function setInterest(val) {
    if (interestSel && val) interestSel.value = val;
    cOpts.forEach(function (o) { o.classList.toggle("active", o.getAttribute("data-set-interest") === val); });
    replayAnim($(".conv-form"), "is-changing", 420);
  }
  cOpts.forEach(function (o) { o.addEventListener("click", function () { setInterest(o.getAttribute("data-set-interest")); }); });
  $$("[data-interest]").forEach(function (a) { a.addEventListener("click", function () { setInterest(a.getAttribute("data-interest")); }); });

  var form = $("#enquiryForm"), statusEl = $("#formStatus");
  if (form && statusEl) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = form.name.value.trim(), email = form.email.value.trim(), org = form.organisation.value.trim();
      if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) || !org) {
        statusEl.className = "cf-status is-error";
        statusEl.textContent = "Please enter your name, a valid work email and your organisation.";
        return;
      }
      var endpoint = (form.getAttribute("data-endpoint") || "").trim();
      if (!endpoint) {
        statusEl.className = "cf-status is-ok";
        statusEl.textContent = "Preview ready for " + name + " (" + org + "). No data was sent — connect data-endpoint before launch.";
        return;
      }
      fetch(endpoint, { method: "POST", headers: { "Content-Type": "application/json", "Accept": "application/json" }, body: JSON.stringify({ name: name, email: email, organisation: org, interest: interestSel.value, message: form.message.value.trim(), source: "aicxo-erp-landing-page" }) })
        .then(function (r) { if (!r.ok) throw new Error(); form.reset(); statusEl.className = "cf-status is-ok"; statusEl.textContent = "Thank you — your enquiry has been sent to Rooman Technologies."; })
        .catch(function () { statusEl.className = "cf-status is-error"; statusEl.textContent = "Sorry, your enquiry could not be sent right now."; });
    });
  }

  /* ---------- Reusable Continuous Viewport-Aware Auto Engine (No Media Controls) ---------- */
  var motionMQGlobal = window.matchMedia ? window.matchMedia("(prefers-reduced-motion: reduce)") : { matches: false };
  function createAutoDeck(cfg) {
    var section = $(cfg.section);
    if (!section || !cfg.count) return null;

    var interval = cfg.interval || 3000;
    var reduced = !!motionMQGlobal.matches;
    var index = 0;
    var inView = false;
    var pageHidden = document.hidden;
    var timerId = null;

    function clearTimer() {
      if (timerId !== null) {
        clearTimeout(timerId);
        timerId = null;
      }
    }

    function schedule() {
      clearTimer();
      if (reduced || !inView || pageHidden || cfg.count <= 1) return;
      timerId = setTimeout(function () {
        timerId = null;
        go((index + 1) % cfg.count, false);
      }, interval);
    }

    function go(nextIdx, isManual) {
      index = ((nextIdx % cfg.count) + cfg.count) % cfg.count;
      cfg.onChange(index, !!isManual);
      schedule();
    }

    function notify(nextIdx) {
      index = ((nextIdx % cfg.count) + cfg.count) % cfg.count;
      schedule();
    }

    document.addEventListener("visibilitychange", function () {
      pageHidden = document.hidden;
      if (pageHidden) clearTimer();
      else if (inView && !reduced) schedule();
    });

    if (motionMQGlobal.addEventListener) {
      motionMQGlobal.addEventListener("change", function (ev) {
        reduced = !!ev.matches;
        if (reduced) clearTimer();
        else if (inView && !pageHidden) schedule();
      });
    }

    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            if (!inView) {
              inView = true;
              schedule();
            }
          } else if (inView) {
            inView = false;
            clearTimer();
          }
        });
      }, { threshold: 0.16 });
      io.observe(section);
    } else {
      inView = true;
      schedule();
    }

    return { go: go, notify: notify };
  }

  /* ---------- Attach Individually Timed Automatic Playback ---------- */
  var ecoDeck = createAutoDeck({
    section: "#ch-02",
    slot: "#ecoAutoSlot",
    label: "ecosystem workspace",
    count: ECOSYSTEM.length,
    interval: 2800,
    onChange: function (i) { setEco(i); }
  });
  ecoNodeBtns.forEach(function (btn, i) {
    btn.addEventListener("click", function () { if (ecoDeck) ecoDeck.notify(i); });
  });

  var JRN_BEATS = [0.08, 0.30, 0.39, 0.48, 0.57, 0.66, 0.74, 0.94];
  createAutoDeck({
    section: "#ch-03",
    slot: "#jrnAutoSlot",
    label: "document workflow stage",
    count: JRN_BEATS.length,
    interval: 3200,
    onChange: function (i) { updateJourneyStory(JRN_BEATS[i]); }
  });

  var wsDeck = createAutoDeck({
    section: "#ch-04",
    slot: "#wsAutoSlot",
    label: "workspace",
    count: ECOSYSTEM.length,
    interval: 3600,
    onChange: function (i) { setWs(i); }
  });
  wsJumpBtns.forEach(function (btn, i) {
    btn.addEventListener("click", function () { if (wsDeck) wsDeck.notify(i); });
  });

  var motionDeck = createAutoDeck({
    section: "#ch-05",
    slot: "#motionAutoSlot",
    label: "product stage",
    count: JOURNEY.length,
    interval: 3300,
    onChange: function (i) { setMotionGlobal(i, true); }
  });
  $$(".m-sw").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var targetFlow = btn.getAttribute("data-mflow");
      var firstIdx = JOURNEY.findIndex(function (j) { return j.flow === targetFlow; });
      if (firstIdx >= 0 && motionDeck) motionDeck.notify(firstIdx);
    });
  });

  var aiDeck = createAutoDeck({
    section: "#ch-06",
    slot: "#aiAutoSlot",
    label: "BOS-AI specialist",
    count: AGENTS.length,
    interval: 4200,
    onChange: function (i) { setAgent(i); }
  });
  cmdTabs.forEach(function (btn) {
    btn.addEventListener("click", function () {
      if (aiDeck) aiDeck.notify(Number(btn.getAttribute("data-agent")));
    });
  });

  /* ---------- Navigation Progress Chrome Only (zero scroll-driven content) ---------- */
  var header = $("#siteHeader"), prog = $("#scrollProgress"), ticking = false;
  function updateScroll() {
    ticking = false;
    var y = window.scrollY;
    if (header) header.classList.toggle("scrolled", y > 16);
    if (prog) {
      var max = doc.documentElement.scrollHeight - window.innerHeight;
      prog.style.transform = "scaleX(" + (max > 0 ? Math.min(y / max, 1) : 0).toFixed(4) + ")";
    }
  }
  window.addEventListener("scroll", function () {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(updateScroll);
  }, { passive: true });
  window.addEventListener("resize", updateScroll);
  updateScroll();

  /* ---------- Mobile Menu ---------- */
  var menuBtn = $(".menu-toggle"), nav = $("#mainNav");
  if (menuBtn && nav) {
    menuBtn.addEventListener("click", function () {
      var open = menuBtn.getAttribute("aria-expanded") !== "true";
      nav.classList.toggle("open", open);
      menuBtn.setAttribute("aria-expanded", String(open));
    });
    nav.addEventListener("click", function (e) { if (e.target.closest("a")) { nav.classList.remove("open"); menuBtn.setAttribute("aria-expanded", "false"); } });
  }

  /* ---------- Scroll Reveal & Chapter Rail Spy ---------- */
  var reveals = $$(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("is-visible"); io.unobserve(en.target); } });
    }, { threshold: 0.08 });
    reveals.forEach(function (el) { io.observe(el); });

    var railLinks = $$(".chapter-rail a");
    var navLinks = $$('.main-nav a[href^="#"]').filter(function (a) { return !a.classList.contains("nav-cta"); });
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        var id = en.target.id;
        railLinks.forEach(function (a) { a.classList.toggle("active", a.getAttribute("data-ch") === id); });
        navLinks.forEach(function (a) { a.classList.toggle("is-active", a.getAttribute("href") === "#" + id); });
      });
    }, { rootMargin: "-40% 0px -50% 0px" });
    var chIo = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) en.target.classList.add("ch-entered");
      });
    }, { threshold: 0.14 });
    $$("main > section, footer.site-footer").forEach(function (s) { chIo.observe(s); });

    $$("main > section").forEach(function (s) { spy.observe(s); });
  } else {
    reveals.forEach(function (el) { el.classList.add("is-visible"); });
  }
})();
