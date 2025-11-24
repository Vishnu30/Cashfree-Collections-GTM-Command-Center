document.addEventListener("DOMContentLoaded", () => {
  // TAB SWITCHING
  const tabs = document.querySelectorAll(".nav-pill");
  const sections = {
    personas: document.getElementById("tab-personas"),
    usecases: document.getElementById("tab-usecases"),
    segments: document.getElementById("tab-segments"),
    gtm: document.getElementById("tab-gtm"),
    adoption: document.getElementById("tab-adoption"),
    roi: document.getElementById("tab-roi")
  };

  tabs.forEach((btn) => {
    btn.addEventListener("click", () => {
      const t = btn.dataset.tab;
      tabs.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      Object.entries(sections).forEach(([key, section]) => {
        if (!section) return;
        section.classList.toggle("hidden", key !== t);
      });
    });
  });

  // PERSONAS DATA
  const personas = [
    {
      id: "cfo",
      name: "CFO / Head of Finance",
      type: "Economic buyer",
      companySize: "Mid–large NBFCs, marketplaces, SaaS, mid-market B2B",
      pains: [
        "Days Sales Outstanding is creeping up; collections and reconciliation are manually stitched.",
        "No clear visibility on who has paid, what failed, and what is stuck with the bank or gateway.",
        "Collections stack is fragmented across links, bank transfers, and legacy NACH.",
        "Collections team cost is rising but recovery rate isn't improving proportionally."
      ],
      triggers: [
        "Missed quarter because large receivables slipped.",
        "RBI / audit pressure on reconciliation and data trails.",
        "Expanding into new lines of business or geographies with different payment preferences."
      ],
      objections: [
        "Will this actually reduce DSO or is it just another dashboard?",
        "How deep is the integration with our ERP / accounting system?",
        "How complex is the change management for finance + ops teams?"
      ],
      messaging: [
        "From 'chasing payments' to predictable cashflow: reduce DSO with automated, multi-rail collections.",
        "Single-source-of-truth for inflows: links, mandates, UPI, and bank transfers reconciled in one place.",
        "Lower cost per rupee collected by reducing manual follow-ups and failure chaos."
      ],
      productAngles: [
        "Showcase Collections as a cashflow product first, payment rails second.",
        "Lead with metrics: DSO, recovery %, failed payments, and team cost saved.",
        "Bundle with reconciliation + payouts to pitch 'closed-loop money movement'."
      ]
    },
    {
      id: "collections-manager",
      name: "Collections / AR Manager",
      type: "Power user & champion",
      companySize: "NBFCs, lending apps, B2B services, EdTech",
      pains: [
        "Teams spend most of the day on Excel lists, calls, and WhatsApp reminders.",
        "Failed payments and partial payments are hard to track and re-engage.",
        "No simple way to segment defaulters vs late payers vs good customers.",
        "Manual reconciliations with finance slow down closure."
      ],
      triggers: [
        "Growing delinquency buckets.",
        "Team burnout from manual chase.",
        "Mandate / NACH failures causing revenue leakage."
      ],
      objections: [
        "Will this actually make my team faster, or add another system to update?",
        "Can I see all pending, failed, and upcoming payments in one place?",
        "How much control do I have on message templates and cadence?"
      ],
      messaging: [
        "Turn your collections team into a command center, not a calling factory.",
        "Smart reminders, payment links, and mandates that adapt to customer behaviour.",
        "One view for all invoices, dues, retries, and reconciled payments."
      ],
      productAngles: [
        "Demo list views, filters, and workflows — not just APIs.",
        "Highlight auto-reminders, recovery flows, and failure handling.",
        "Show how their day changes: 'from 120 manual calls to 20 strategic escalations.'"
      ]
    },
    {
      id: "founder-smb",
      name: "Founder / CXO – SMB / mid-market",
      type: "Owner / decision-maker",
      companySize: "Digital-first SMBs, bootstrapped SaaS, agencies, D2C brands",
      pains: [
        "Cashflow is lumpy; business spends energy on chasing invoices.",
        "Hard to offer flexible payment options without breaking operations.",
        "No time to evaluate complex banking / gateway integrations."
      ],
      triggers: [
        "Hiring first finance lead.",
        "Expanding AR / collections headcount.",
        "Getting tired of using spreadsheets and bank statements."
      ],
      objections: [
        "Is this overkill for our stage?",
        "Do I need a dev team to integrate?",
        "Will it work with my existing gateway / bank?"
      ],
      messaging: [
        "Simple, no-nonsense collections that just work — payment links, autopay, and reconciliation in one place.",
        "Get paid faster without hiring a bigger finance team.",
        "Start no-code, scale to APIs when your volume demands it."
      ],
      productAngles: [
        "Lead with no-code flows and time-to-value.",
        "Show a 'launch in a day' path: create link → share → track → reconcile.",
        "Offer starter bundles tied to volume bands instead of complex pricing."
      ]
    },
    {
      id: "ops-lead",
      name: "Operations / Business Head",
      type: "Strong influencer",
      companySize: "Logistics, marketplaces, multi-city services",
      pains: [
        "Collections are deeply tied to service delivery (e.g., COD, on-field payments).",
        "Ops teams juggle spreadsheets, CRMs, and payment dashboards.",
        "Difficult to track which orders are 'fulfilled but not collected'."
      ],
      triggers: [
        "High 'delivered but unpaid' rate.",
        "Piloting new business models that change when & how they collect.",
        "Ops and finance constantly blame each other for gaps."
      ],
      objections: [
        "Will this slow down field teams?",
        "Can I see status by hub, region, and agent?",
        "How much effort to train the field / ops teams?"
      ],
      messaging: [
        "Tie every order or trip to a clear payment status.",
        "Collections that are built for how your operations actually run.",
        "Give ops, finance, and support the same view on 'who has paid for what'."
      ],
      productAngles: [
        "Position Collections as an ops-enabler, not just a finance tool.",
        "Show dashboards by route, branch, and agent.",
        "Connect to order IDs, shipments, or service tickets."
      ]
    },
    {
      id: "tech",
      name: "Tech / Product Lead",
      type: "Technical gatekeeper",
      companySize: "Mid–large tech-first companies",
      pains: [
        "Too many point solutions with brittle integrations.",
        "Risk of downtime or reconciliation issues from poorly designed flows.",
        "Pressure to ship new payment experiences without adding tech debt."
      ],
      triggers: [
        "Rewriting billing / payment stack.",
        "Rapid scale exposing legacy integration issues.",
        "Security, compliance, or audit requirements."
      ],
      objections: [
        "How mature are the APIs, SDKs, and webhooks?",
        "What happens during partial outages?",
        "How flexible is it if our flows are non-standard?"
      ],
      messaging: [
        "Collections rails that are developer-friendly and future-proof.",
        "Clean APIs and events so you can orchestrate your own customer journeys.",
        "Trusted by modern Indian fintechs and SaaS companies."
      ],
      productAngles: [
        "Lead with docs, sandbox experiences, and reference architectures.",
        "Highlight idempotency, retries, and observability.",
        "Show examples: 'how other teams wired Collections into their stack'."
      ]
    }
  ];

  const personaListEl = document.getElementById("persona-list");
  const personaDetailEl = document.getElementById("persona-detail");

  function renderPersonaList() {
    if (!personaListEl) return;
    personas.forEach((p, idx) => {
      const btn = document.createElement("button");
      btn.className = "chip-toggle" + (idx === 0 ? " active" : "");
      btn.dataset.id = p.id;
      btn.innerHTML = `<strong>${p.name}</strong><br/><span style="font-size:0.7rem;color:var(--text-softer);">${p.type}</span>`;
      btn.addEventListener("click", () => {
        personaListEl.querySelectorAll(".chip-toggle").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        renderPersonaDetail(p.id);
      });
      personaListEl.appendChild(btn);
    });
  }

  function renderPersonaDetail(id) {
    if (!personaDetailEl) return;
    const p = personas.find((x) => x.id === id) || personas[0];
    personaDetailEl.innerHTML = `
      <h3>${p.name}</h3>
      <div class="detail-meta">
        <span class="badge badge-primary">${p.type}</span>
        <span class="badge">Typical: ${p.companySize}</span>
      </div>
      <div class="detail-columns">
        <div class="detail-box">
          <h4>Pains we speak to</h4>
          <ul class="bullets">
            ${p.pains.map((item) => `<li>${item}</li>`).join("")}
          </ul>
        </div>
        <div class="detail-box">
          <h4>Buying triggers</h4>
          <ul class="bullets">
            ${p.triggers.map((item) => `<li>${item}</li>`).join("")}
          </ul>
        </div>
        <div class="detail-box">
          <h4>Likely objections</h4>
          <ul class="bullets">
            ${p.objections.map((item) => `<li>${item}</li>`).join("")}
          </ul>
        </div>
      </div>
      <div class="detail-columns" style="margin-top:0.55rem;">
        <div class="detail-box">
          <h4>Messaging pillars</h4>
          <ul class="bullets">
            ${p.messaging.map((item) => `<li>${item}</li>`).join("")}
          </ul>
        </div>
        <div class="detail-box">
          <h4>How I&apos;d position Collections</h4>
          <ul class="bullets">
            ${p.productAngles.map((item) => `<li>${item}</li>`).join("")}
          </ul>
        </div>
      </div>
    `;
  }

  // USE CASES
  const usecases = [
    {
      id: "b2b-invoice",
      title: "B2B invoice collections",
      tag: "Invoice · B2B",
      kind: "invoice",
      before: [
        "Invoices sent over email / WhatsApp with static bank details.",
        "Finance and sales teams chase via calls and manual reminders.",
        "No easy link between invoice status and payment status.",
        "Difficult to offer partial, split, or milestone-based payments."
      ],
      after: [
        "Each invoice comes with a smart payment link (UPI, cards, netbanking, NACH where relevant).",
        "Automated, branded reminders with due date and amount.",
        "Payment status is synced to ERP / accounting; finance closes books faster.",
        "Optional auto-retries and late fee logic embedded in flows."
      ],
      story: [
        "Lead with 'faster cash-in, fewer manual chases'.",
        "Bundle Collections + reconciliation so CFO sees close-book impact.",
        "Show segment-specific stories: agencies, SaaS, distributors."
      ]
    },
    {
      id: "emi-lending",
      title: "EMI & loan repayments (NBFC)",
      tag: "Recurring · EMI",
      kind: "recurring",
      before: [
        "NACH / mandate failures lead to manual outbound chase.",
        "Borrowers use different payment methods each time.",
        "No unified view of who is at risk vs who is habitually late.",
        "Collections teams operate with CSVs and disjointed tools."
      ],
      after: [
        "Borrowers can choose UPI AutoPay, e-mandate, or links depending on segment.",
        "Smart retries and reminders tuned to salary cycles or due dates.",
        "Risk views that highlight segments by bucket and behaviour.",
        "APIs keep loan management systems and Collections in sync."
      ],
      story: [
        "Position Collections as a way to reduce delinquencies and agent cost.",
        "Tie value to vintage curves and roll rates — not just payment success %.",
        "Use NBFC-specific proof points and flows to build credibility."
      ]
    },
    {
      id: "fees-edtech",
      title: "Education & fee collections",
      tag: "Fees · Education",
      kind: "fees",
      before: [
        "Fees collected via cash, bank transfers, or third-party apps with no central control.",
        "Parents are unsure of due dates, partial payment options, or receipts.",
        "Institutions struggle with reconciliation and reminders at scale."
      ],
      after: [
        "Each student / batch has a clear, digital fee plan.",
        "Automated reminders before, on, and after due dates with one-tap pay links.",
        "Support for instalments and multiple payment options.",
        "Finance has a dashboard of paid / pending / overdue fees."
      ],
      story: [
        "Anchor narrative on parent convenience + admin efficiency.",
        "Highlight UPI + cards + netbanking to cover diverse payer preferences.",
        "Position as a step towards a 'modern digital school' experience."
      ]
    },
    {
      id: "subscription-saas",
      title: "SaaS & subscription renewals",
      tag: "Recurring · SaaS",
      kind: "recurring",
      before: [
        "Credit card declines and expiry lead to silent churn.",
        "No unified approach to UPI / bank / card subscriptions.",
        "Lots of manual outreach for high-value customers."
      ],
      after: [
        "Multiple rails to keep subscriptions active (UPI, mandates, cards).",
        "Branded renewal journeys via email, in-app, and WhatsApp.",
        "Playbooks for handling expiry, upgrades, and downgrades."
      ],
      story: [
        "Talk about net revenue retention, not just payment success.",
        "Bundle with pricing experiments and upgrade flows.",
        "Collaborate with product to get Collections into the product roadmap."
      ]
    },
    {
      id: "logistics-cod",
      title: "Logistics & COD recovery",
      tag: "COD · Logistics",
      kind: "cod",
      before: [
        "Drivers collect cash or partial digital payments with poor tracking.",
        "Reconciling by route, driver, and hub is manual.",
        "Orders marked delivered but unpaid slip through cracks."
      ],
      after: [
        "Drivers use dynamic payment links / QR tied to each order.",
        "Ops can see real-time 'delivered vs collected' views.",
        "Exceptions (partial, failed, disputed) routed automatically."
      ],
      story: [
        "Position Collections as a control tower for COD-heavy businesses.",
        "Show ops + finance both in the same story.",
        "Highlight how it reduces disputes and leakages."
      ]
    }
  ];

  const usecaseFilterRow = document.getElementById("usecase-filter-row");
  const usecaseGrid = document.getElementById("usecase-grid");
  const usecaseDetail = document.getElementById("usecase-detail");
  let currentUsecaseFilter = "all";

  function renderUsecaseCards() {
    if (!usecaseGrid || !usecaseDetail) return;
    usecaseGrid.innerHTML = "";
    const filtered = usecases.filter(
      (u) => currentUsecaseFilter === "all" || u.kind === currentUsecaseFilter
    );
    filtered.forEach((u) => {
      const card = document.createElement("article");
      card.className = "usecase-card";
      card.innerHTML = `
        <h3>${u.title}</h3>
        <span class="usecase-tag">${u.tag}</span>
        <p style="margin:0.3rem 0 0.1rem;font-size:0.78rem;color:var(--text-soft);">Before → After → Story.</p>
      `;
      card.addEventListener("click", () => renderUsecaseDetail(u.id));
      usecaseGrid.appendChild(card);
    });
    if (filtered.length > 0) {
      renderUsecaseDetail(filtered[0].id);
    } else {
      usecaseDetail.innerHTML =
        "<p style='font-size:0.8rem;color:var(--text-soft);'>No use cases for this filter yet.</p>";
    }
  }

  function renderUsecaseDetail(id) {
    if (!usecaseDetail) return;
    const u = usecases.find((x) => x.id === id);
    if (!u) return;
    usecaseDetail.innerHTML = `
      <h3>${u.title}</h3>
      <div class="detail-meta">
        <span class="badge badge-primary">${u.tag}</span>
        <span class="badge">Motion: ${u.kind}</span>
      </div>
      <div class="detail-columns">
        <div class="detail-box">
          <h4>Before Cashfree</h4>
          <ul class="bullets">
            ${u.before.map((item) => `<li>${item}</li>`).join("")}
          </ul>
        </div>
        <div class="detail-box">
          <h4>With Collections</h4>
          <ul class="bullets">
            ${u.after.map((item) => `<li>${item}</li>`).join("")}
          </ul>
        </div>
        <div class="detail-box">
          <h4>How I&apos;d tell this story</h4>
          <ul class="bullets">
            ${u.story.map((item) => `<li>${item}</li>`).join("")}
          </ul>
        </div>
      </div>
    `;
  }

  if (usecaseFilterRow) {
    usecaseFilterRow.addEventListener("click", (e) => {
      const btn = e.target.closest(".chip-toggle");
      if (!btn) return;
      usecaseFilterRow
        .querySelectorAll(".chip-toggle")
        .forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      currentUsecaseFilter = btn.dataset.kind;
      renderUsecaseCards();
    });
  }

  // SEGMENTS
  const segments = [
    {
      id: "nbfc",
      name: "NBFCs & lending",
      size: "Large & growing",
      urgency: "High",
      priority: "Tier 1",
      why: [
        "Steady EMI volumes with predictable behaviour patterns.",
        "Clear ROI from reducing delinquency and agent workload.",
        "Regulatory + audit needs make reconciled inflows valuable."
      ],
      strategy: [
        "Account-based marketing around key NBFC clusters.",
        "Co-branded content with bureaus, partners, or LOS/LMS vendors.",
        "Deep integrations with LOS / LMS to make Collections a default choice."
      ]
    },
    {
      id: "b2b-saas",
      name: "B2B SaaS & subscriptions",
      size: "Medium–large",
      urgency: "Medium–high",
      priority: "Tier 1",
      why: [
        "Revenue is subscription-led; churn from payment failures is painful.",
        "Strong overlap with existing payment gateway customer base.",
        "Early adopters of UPI, mandates, and experiment-friendly."
      ],
      strategy: [
        "Persona-led messaging for founders & finance leads.",
        "Playbooks for 'revenue rescue' from failed renewals.",
        "Partner with SaaS-focused VCs, accelerators, and billing platforms."
      ]
    },
    {
      id: "marketplaces",
      name: "Marketplaces & aggregators",
      size: "Large",
      urgency: "Medium",
      priority: "Tier 1–2",
      why: [
        "High transaction volumes and multiple counterparties.",
        "Complex flows across pay-ins and payouts.",
        "Strong value in positioning Collections as part of a full money-movement stack."
      ],
      strategy: [
        "Lead with order-level reconciliation and COD/collection flows.",
        "Bundle with payouts to own both sides of the flow.",
        "Win lighthouse accounts, then build repeatable patterns."
      ]
    },
    {
      id: "education",
      name: "EdTech & traditional education",
      size: "Medium",
      urgency: "Medium",
      priority: "Tier 2",
      why: [
        "Clear recurring fee patterns; high reminder needs.",
        "Parents increasingly expect digital experiences.",
        "Good candidate for pre-packaged solutions (templates)."
      ],
      strategy: [
        "Vertical-specific templates for schools, coaching, and colleges.",
        "Partner-led go-to-market via ERPs and school CRMs.",
        "Case studies anchored on parent experience + admin time saved."
      ]
    },
    {
      id: "logistics",
      name: "Logistics & field-heavy operations",
      size: "Medium",
      urgency: "Segmented",
      priority: "Tier 2",
      why: [
        "COD-heavy businesses struggle with leakages.",
        "Field collections benefit from link / QR flows.",
        "Strong overlap with payouts & vendor payments."
      ],
      strategy: [
        "Pilot with a few focused innovators to refine playbooks.",
        "Tell stories around 'delivered vs collected' visibility.",
        "Bundle operational analytics narratives, not just payment stories."
      ]
    }
  ];

  const segmentList = document.getElementById("segment-list");
  const segmentDetail = document.getElementById("segment-detail");

  function renderSegmentList() {
    if (!segmentList) return;
    segments.forEach((s, idx) => {
      const btn = document.createElement("button");
      btn.className = "chip-toggle" + (idx === 0 ? " active" : "");
      btn.dataset.id = s.id;
      btn.innerHTML = `<strong>${s.name}</strong><br/><span style="font-size:0.7rem;color:var(--text-softer);">Priority: ${s.priority}</span>`;
      btn.addEventListener("click", () => {
        segmentList.querySelectorAll(".chip-toggle").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        renderSegmentDetail(s.id);
      });
      segmentList.appendChild(btn);
    });
  }

  function renderSegmentDetail(id) {
    if (!segmentDetail) return;
    const s = segments.find((x) => x.id === id) || segments[0];
    segmentDetail.innerHTML = `
      <h3>${s.name}</h3>
      <div class="detail-meta">
        <span class="badge badge-primary">Priority: ${s.priority}</span>
        <span class="badge">Market size: ${s.size}</span>
        <span class="badge">Urgency: ${s.urgency}</span>
      </div>
      <div class="detail-columns">
        <div class="detail-box">
          <h4>Why this segment matters</h4>
          <ul class="bullets">
            ${s.why.map((item) => `<li>${item}</li>`).join("")}
          </ul>
        </div>
        <div class="detail-box">
          <h4>How I&apos;d go after it</h4>
          <ul class="bullets">
            ${s.strategy.map((item) => `<li>${item}</li>`).join("")}
          </ul>
        </div>
      </div>
    `;
  }

  // GTM STAGES
  const gtmDetail = document.getElementById("gtm-detail");
  const gtmStageList = document.getElementById("gtm-stage-list");

  const gtmStages = {
    awareness: {
      title: "Awareness · Make Collections a problem they recognise",
      summary:
        "At this stage, we are educating the market that collections is not just 'payment links' but a lever for cashflow, NPA, and team efficiency.",
      plays: [
        {
          title: "Vertical narratives & reports",
          bullets: [
            "Produce simple, India-specific reports like 'The State of Collections for NBFCs 2025'.",
            "Partner with ecosystems (VCs, associations, SaaS platforms) for distribution.",
            "Anchor all numbers around DSO, recovery %, and manual effort."
          ]
        },
        {
          title: "Search & content for high-intent problems",
          bullets: [
            "Own keywords like 'automate B2B collections', 'EMI collection failure', 'NACH vs UPI AutoPay'.",
            "Landing pages aligned to personas: CFOs vs founders vs collections leads.",
            "Retarget visitors into deeper explainer content and webinars."
          ]
        }
      ]
    },
    consideration: {
      title: "Consideration · Show why Cashfree is a better Collections stack",
      summary:
        "Now they know they have a collections problem; this stage is about showing that Cashfree understands their specific use case better than point tools.",
      plays: [
        {
          title: "Use-case led demos & microsites",
          bullets: [
            "Dedicated demo flows for NBFC, SaaS, education, and logistics.",
            "Interactive journeys (like this microsite) for each use case.",
            "Show end-to-end flows: reminder → payment → reconciliation → reporting."
          ]
        },
        {
          title: "Comparison narratives",
          bullets: [
            "Battlecards vs legacy NACH, manual processes, and rival solutions.",
            "Short videos: 'A day in the life' before/after Collections.",
            "Gated docs for tech teams with detailed integration options."
          ]
        }
      ]
    },
    conversion: {
      title: "Conversion · Reduce friction in buying & integrating",
      summary:
        "Here, the goal is to help finance, ops, and tech all say yes with minimal risk perceived and clear ROI.",
      plays: [
        {
          title: "Aligned trial & pilot design",
          bullets: [
            "Design pilots around specific metrics (e.g., EMI bucket recovery, DSO reduction).",
            "Pre-build dashboards for pilot cohorts so value is visible quickly.",
            "Offer structured migration paths from existing tools / flows."
          ]
        },
        {
          title: "Sales enablement for Collections",
          bullets: [
            "One-page ROI calculators sales can use live with customers.",
            "Persona-based pitch decks with relevant flows and screenshots.",
            "Objection libraries embedded in the CRM / sales tools."
          ]
        }
      ]
    },
    expansion: {
      title: "Expansion & Retention · Turn Collections into a platform relationship",
      summary:
        "Once live, Collections becomes a wedge into payouts, reconciliation, and other Cashfree products.",
      plays: [
        {
          title: "Data-backed QBRs",
          bullets: [
            "Quarterly reviews anchored on money recovered, time saved, and customer experience.",
            "Highlight cross-sell opportunities (payouts, recon, marketplace flows).",
            "Show benchmarks vs similar companies (anonymised)."
          ]
        },
        {
          title: "Usage-based nudges & lifecycle PMM",
          bullets: [
            "Triggered campaigns when adoption of key features is low (reminders, mandates, etc.).",
            "Customer stories that match their profile and next-step opportunities.",
            "In-dashboard prompts to explore deeper integrations or new rails."
          ]
        }
      ]
    }
  };

  if (gtmStageList) {
    gtmStageList.addEventListener("click", (e) => {
      const btn = e.target.closest(".chip-toggle");
      if (!btn) return;
      gtmStageList
        .querySelectorAll(".chip-toggle")
        .forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const stage = btn.dataset.stage;
      renderGtmStage(stage);
    });
  }

  function renderGtmStage(stageKey) {
    if (!gtmDetail) return;
    const stage = gtmStages[stageKey] || gtmStages.awareness;
    gtmDetail.innerHTML = `
      <h3>${stage.title}</h3>
      <p style="font-size:0.8rem;color:var(--text-soft);margin:0.2rem 0 0.6rem;">${stage.summary}</p>
      <div class="detail-columns">
        ${stage.plays
          .map(
            (p) => `
          <div class="detail-box">
            <h4>${p.title}</h4>
            <ul class="bullets">
              ${p.bullets.map((b) => `<li>${b}</li>`).join("")}
            </ul>
          </div>
        `
          )
          .join("")}
      </div>
    `;
  }

  // ROI SIMULATOR
  const roiVolume = document.getElementById("roi-volume");
  const roiTicket = document.getElementById("roi-ticket");
  const roiFailCurrent = document.getElementById("roi-fail-current");
  const roiFailNew = document.getElementById("roi-fail-new");
  const roiCostAgent = document.getElementById("roi-cost-agent");
  const roiAgentCount = document.getElementById("roi-agent-count");
  const roiRun = document.getElementById("roi-run");
  const roiOutput = document.getElementById("roi-output");

  function formatINR(n) {
    return "₹" + Math.round(n).toLocaleString("en-IN");
  }

  function runRoi() {
    if (!roiOutput) return;
    const volume = Number(roiVolume?.value || 0);
    const ticket = Number(roiTicket?.value || 0);
    const failCurrent = Number(roiFailCurrent?.value || 0);
    const failNew = Number(roiFailNew?.value || 0);
    const costAgent = Number(roiCostAgent?.value || 0);
    const agentCount = Number(roiAgentCount?.value || 0);

    const monthlyValue = volume * ticket;
    const failRateCurrent = failCurrent / 100;
    const failRateNew = failNew / 100;

    const failedCurrent = monthlyValue * failRateCurrent;
    const failedNew = monthlyValue * failRateNew;
    const recovered = Math.max(failedCurrent - failedNew, 0);

    const teamCostCurrent = agentCount * costAgent;
    const teamCostNew = agentCount * 0.7 * costAgent; // assume 30% efficiency gain
    const teamSavings = Math.max(teamCostCurrent - teamCostNew, 0);

    const totalImpact = recovered + teamSavings;

    roiOutput.innerHTML = `
      <h3>Directional ROI story for this customer</h3>
      <p style="font-size:0.8rem;color:var(--text-soft);margin:0.2rem 0 0.6rem;">
        This is how I&apos;d frame Collections value in a CFO or founder conversation — using their own numbers instead of generic benchmarks.
      </p>
      <div class="roi-metrics">
        <div class="roi-card">
          <h4>Monthly value at risk today</h4>
          <p class="roi-value">${formatINR(failedCurrent)}</p>
          <p class="roi-note">Based on ${volume.toLocaleString(
            "en-IN"
          )} invoices/EMIs × ${formatINR(ticket)} × ${failCurrent}% failure / delay rate.</p>
        </div>
        <div class="roi-card">
          <h4>Recovered with Collections</h4>
          <p class="roi-value">${formatINR(recovered)}</p>
          <p class="roi-note">If we bring failure / delay down to ${failNew}% using smarter rails, reminders, and retries.</p>
        </div>
        <div class="roi-card">
          <h4>Team cost impact</h4>
          <p class="roi-value">${formatINR(teamSavings)}</p>
          <p class="roi-note">Assuming ${agentCount} FTEs today at ${formatINR(
      costAgent
    )} each, and a conservative 30% productivity gain.</p>
        </div>
        <div class="roi-card">
          <h4>Total monthly upside</h4>
          <p class="roi-value">${formatINR(totalImpact)}</p>
          <p class="roi-note">Over a year, that&apos;s ~${formatINR(
            totalImpact * 12
          )} in value that can justify Collections investment.</p>
        </div>
      </div>
      <p class="microcopy">As a PMM, I&apos;d turn this into a simple, shareable artefact for sales &amp; CSMs so they can tell a consistent value story across segments.</p>
    `;
  }

  if (roiRun) {
    roiRun.addEventListener("click", runRoi);
  }

  // INITIAL RENDERS
  renderPersonaList();
  renderPersonaDetail(personas[0].id);
  renderUsecaseCards();
  renderSegmentList();
  renderSegmentDetail(segments[0].id);
  renderGtmStage("awareness");
  runRoi();
});
