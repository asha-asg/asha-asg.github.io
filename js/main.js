/* ==========================================================================
   Asha K. — Portfolio Interactive Layer
   - Sculptural 60fps Crimson Data-Wave Canvas (prefers-reduced-motion aware)
   - Verified 5-Project Case Study Modal (real metrics from GitHub READMEs)
   - Category Filter Pills, Scroll-Spy Nav, Mobile Drawer, Copy-to-Clipboard
   ========================================================================== */

(function () {
  "use strict";

  const EMAIL = "asha0501k@gmail.com";

  /* ------------------------------------------------------------------------
     Verified Case Study Data (sourced strictly from github.com/asha-asg/*)
     ------------------------------------------------------------------------ */
  const PROJECTS = {
    ecommerce: {
      index: "01",
      repo: "ecommerce-sales-performance-analytics",
      url: "https://github.com/asha-asg/ecommerce-sales-performance-analytics",
      title: "E-Commerce Sales & Profit Performance Analytics",
      eyebrow: "Case Study 01 · Profitability & Discount Diagnostic",
      metrics: [
        { val: "$3.48M", lbl: "Net Revenue (Completed)" },
        { val: "23.32%", lbl: "Overall Profit Margin" },
        { val: "-4.67%", lbl: "Margin at 25%–35% Off" }
      ],
      problem:
        "Leadership needed clarity across a 24-month window (2024-01 to 2025-12) on which categories and regions drive actual net profit rather than top-line volume, at what discount threshold promotions start leaking margin, and how heavily revenue depends on repeat buyers and Q4 seasonality.",
      approach:
        "Built a star-schema dataset of 7,754 completed orders (16,286 line items; 32,773 units) with T-SQL DDL constraints, a reusable dbo.vw_sales_reporting view, and diagnostic queries using aggregations and window logic. Delivered a live-formula Excel KPI workbook and a complete Power BI DAX build guide (star schema, DimDate, margin & MoM growth measures).",
      findings: [
        "<strong>Profit vs. volume gap:</strong> Electronics generated 43.88% of net revenue ($1.53M) at only 12.49% margin (932 loss lines), while Home & Living led total profit ($267.9K, 30.89% margin) and Office Supplies hit the highest margin (36.84%).",
        "<strong>Discount leakage:</strong> Zero-discount orders earned 36.80% margin (0% loss lines), whereas heavy 25%–35% discounts swung to -4.67% margin (-$29.6K net loss; 54.52% loss-making lines).",
        "<strong>Growth & peak seasonality:</strong> Completed revenue rose +13.97% YoY ($1.63M in 2024 to $1.86M in 2025), peaking in December 2025 ($203.5K) versus February 2024 ($92.1K).",
        "<strong>Repeat customer base:</strong> Frequent buyers (4+ orders; 985 customers) contributed 62.63% of net revenue, with 90.16% of orders fulfilled successfully."
      ],
      tools: ["Microsoft SQL (T-SQL)", "Microsoft Excel", "Power BI", "VS Code", "Python Validation"],
      artifactNote: "Repo includes SQL scripts, CSV star schema, live-formula Excel workbook (ecommerce_kpi_workbook.xlsx), and Power BI DAX build guide."
    },
    telecom: {
      index: "02",
      repo: "telecom-customer-churn-analysis",
      url: "https://github.com/asha-asg/telecom-customer-churn-analysis",
      title: "Telecom Customer Churn & Retention Analysis",
      eyebrow: "Case Study 02 · Subscriber Retention & Risk Cohort",
      metrics: [
        { val: "8,000", lbl: "Synthetic Subscribers" },
        { val: "32.25%", lbl: "Overall Churn Rate" },
        { val: "$30.4K", lbl: "Active High-Risk MRR" }
      ],
      problem:
        "Acquiring telecom subscribers costs significantly more than retaining existing accounts. The analysis set out to pinpoint which contract types, tenure cohorts, and billing behaviors drive sharp churn, measure how support load correlates with cancellation, and quantify active MRR at immediate risk.",
      approach:
        "Modeled a normalized 4-table T-SQL schema (PK, FK, CHECK, KEEPNULLS) and built dbo.vw_high_risk_cohort alongside 9 analytical SQL queries. Executed an end-to-end Python/Jupyter EDA notebook auditing schemas, imputing missing values using plan-tier medians, inspecting IQR billing outliers, verifying SQL logic via sqlite3, and generating 300 DPI diagnostics.",
      findings: [
        "<strong>Contract gap:</strong> Month-to-Month accounts churned at 54.56% (2,219 of 4,067) versus 15.12% on 1-Year and 2.75% on 2-Year contracts — nearly 20× lower churn on 2-year terms.",
        "<strong>First-year cliff:</strong> Churn dropped steadily from 68.63% (1–6 mo) and 56.47% (7–12 mo) down to 11.90% (25–48 mo) and 6.17% (49+ mo).",
        "<strong>Support & billing friction:</strong> Subscribers with 4+ tickets churned at 76.81% vs. 12.85% with 0 tickets (r = +0.42). Manual-pay accounts churned at 41.11% vs. 25.15% on AutoPay.",
        "<strong>Actionable target cohort:</strong> Early-tenure Month-to-Month accounts (≤12 mo) with 2+ tickets or manual billing cover 1,882 subscribers at 74.55% churn — leaving $30,367.11 in active MRR ready for outreach."
      ],
      tools: ["Python", "Jupyter Notebook", "Microsoft SQL (T-SQL)", "VS Code", "pandas & seaborn"],
      artifactNote: "Repo includes full executed notebook, 4 normalized SQL/CSV tables, cohort view, and four 300 DPI analysis charts."
    },
    food: {
      index: "03",
      repo: "food-delivery-operations-analytics",
      url: "https://github.com/asha-asg/food-delivery-operations-analytics",
      title: "Food Delivery Operations & Delay Analytics",
      eyebrow: "Case Study 03 · SLA Bottlenecks & Fulfillment Funnel",
      metrics: [
        { val: "14,000", lbl: "Orders Evaluated" },
        { val: "38.02%", lbl: "On-Time Delivery SLA" },
        { val: "4.52 → 3.03", lbl: "Rating Drop (>10 min)" }
      ],
      problem:
        "Operations teams needed clear visibility into why delivery SLAs slipped during peak dining hours and bad weather — specifically separating kitchen prep delays from transit delays, tracing where cancellations occur, and quantifying how late deliveries hurt customer ratings.",
      approach:
        "Designed a relational delivery dataset in Microsoft SQL Server using CTEs and window functions (RANK() for worst zones, ROW_NUMBER() PARTITION BY zone_name for slowest partner kitchen per zone). Staged a 149-formula Excel SLA workbook and authored a complete Tableau build guide with calculated fields for SLA status, delay minutes, and breach rates.",
      findings: [
        "<strong>Zone & peak-hour pressure:</strong> Zone F led SLA breaches at 89.93% (avg 47.46 min total, 11.79 min delay). Lunch/dinner peaks (12–13 & 19–20) hit 84.25% breaches — more than double off-peak (40.30%).",
        "<strong>Weather escalation:</strong> Heavy Rain drove SLA breaches to 93.34% and cancellations to 15.97% (29.31 min transit), versus 54.94% / 4.01% on clear days.",
        "<strong>Cancellation funnel:</strong> Kitchen Prep drove 41.00% of cancellations (328), ahead of Pre-Acceptance (32.88%) and Rider Assignment (26.13%).",
        "<strong>Rating penalty:</strong> On-time orders averaged 4.52/5 (0.04% rated ≤3), sliding to 3.03/5 (49.95% rated ≤3) when delays exceeded 10 minutes."
      ],
      tools: ["Microsoft SQL (T-SQL)", "Tableau", "Microsoft Excel", "VS Code"],
      artifactNote: "Repo includes T-SQL window-function scripts, 149-formula Excel staging sheet (delivery_sla_staging.xlsx), and Tableau build guide."
    },
    hr: {
      index: "04",
      repo: "hr-workforce-attrition-dashboard",
      url: "https://github.com/asha-asg/hr-workforce-attrition-dashboard",
      title: "HR Workforce Attrition & Compensation Dashboard",
      eyebrow: "Case Study 04 · Privacy-Safe Turnover Diagnostics",
      metrics: [
        { val: "1,500", lbl: "Clean Validated Rows" },
        { val: "20.20%", lbl: "Overall Attrition Rate" },
        { val: "38.28%", lbl: "Overtime Attrition (2.9×)" }
      ],
      problem:
        "HR and operations leaders wanted to diagnose avoidable turnover using strictly non-personal workplace metrics — identifying high-attrition departments, salary bands, overtime load, commute buckets, and survey patterns without touching protected demographic attributes or PII.",
      approach:
        "Executed a reproducible Python cleaning notebook turning 1,515 raw rows into 1,500 validated records (dropping 15 exact duplicates, fixing 18 casing/whitespace inconsistencies, imputing 55 missing survey scores via department medians, and asserting 0 nulls). Built a 78-formula automated Excel tracker via openpyxl plus a Power BI DAX build guide.",
      findings: [
        "<strong>Overtime signal:</strong> Overtime staff (418) attrited at 38.28% versus 13.22% for non-overtime staff (1,082) — nearly 2.9× higher turnover.",
        "<strong>Department variance:</strong> Customer Support (25.58%) and Sales (23.99%) experienced the highest separation rates, compared to Finance (14.91%) and Engineering (15.48%).",
        "<strong>Compensation band & commute:</strong> Entry-band staff (Band 1, $3,517 avg comp) exited at 31.87% versus 11.62% in Band 3. Long commutes (30+ km) reached 28.92% vs. 18.12% for 0–5 km.",
        "<strong>Data hygiene proof:</strong> Every KPI in the Excel tracker runs on live COUNTIFS/SUMIFS/AVERAGEIFS/IFERROR formulas with zero hardcoded totals."
      ],
      tools: ["Microsoft Excel", "Power BI", "Python", "Jupyter Notebook"],
      artifactNote: "Repo includes executed cleaning notebook, 78-formula Excel tracker (hr_attrition_tracker.xlsx), charts, and Power BI DAX build guide."
    },
    hospital: {
      index: "05",
      repo: "hospital-patient-flow-analysis",
      url: "https://github.com/asha-asg/hospital-patient-flow-analysis",
      title: "Hospital Appointment No-Show & Patient Flow Analysis",
      eyebrow: "Case Study 05 · Non-Clinical Scheduling Optimization",
      metrics: [
        { val: "15,000", lbl: "Appointments Modeled" },
        { val: "24.41%", lbl: "Baseline No-Show Rate" },
        { val: "-19.05 pp", lbl: "SMS Reminder Lift" }
      ],
      problem:
        "Outpatient clinics lose capacity and create avoidable waiting-room congestion when appointments go unfilled. This strictly non-clinical study quantified how booking lead times, SMS reminders, and weekday-hour peaks drive missed appointments — with zero patient PII or PHI.",
      approach:
        "Built a 4-table normalized T-SQL schema with strict CHECK integrity constraints and 9 operational queries (CASE WHEN, CTEs, RANK(), HAVING). Verified logic in Python/Jupyter via sqlite3, plotted lead-time curves and weekday × hour congestion heatmaps, and documented a full Tableau build guide with copy-paste calculated fields.",
      findings: [
        "<strong>SMS reminder impact:</strong> Appointments without an SMS reminder posted a 37.09% no-show rate versus 18.04% with an SMS reminder — a 19.05 percentage-point reduction.",
        "<strong>Lead-time risk curve:</strong> No-shows climbed from 17.37% (3–7 days) and 19.38% (0–2 days) up to 28.52% (15–30 days) and 41.02% (31+ days).",
        "<strong>Department ranking:</strong> Dermatology Clinic (26.77%) and Physical Therapy (26.43%) topped missed appointments, compared to Cardiology Clinic (20.89%).",
        "<strong>Peak slot utilization:</strong> Morning and early-afternoon peaks (09:00–11:00, 14:00–15:00) ran at 89.50% capacity (9,899 bookings), and 865 anonymous records missed 2+ slots."
      ],
      tools: ["Python", "Jupyter Notebook", "Microsoft SQL (T-SQL)", "Tableau", "VS Code"],
      artifactNote: "Repo includes 4-table non-clinical T-SQL schema, executed EDA notebook, congestion heatmap visuals, and Tableau build guide."
    }
  };

  /* ------------------------------------------------------------------------
     Utility: Toast Feedback
     ------------------------------------------------------------------------ */
  const toastEl = document.getElementById("toast");
  const toastMsgEl = document.getElementById("toast-message");
  let toastTimer = null;

  function showToast(message) {
    if (!toastEl || !toastMsgEl) return;
    toastMsgEl.textContent = message;
    toastEl.classList.add("is-visible");
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove("is-visible");
    }, 2600);
  }

  /* ------------------------------------------------------------------------
     Click-to-Copy Email
     ------------------------------------------------------------------------ */
  function copyEmail() {
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard
        .writeText(EMAIL)
        .then(() => showToast("Email copied — " + EMAIL))
        .catch(() => fallbackCopy(EMAIL));
    } else {
      fallbackCopy(EMAIL);
    }
  }

  function fallbackCopy(text) {
    const temp = document.createElement("textarea");
    temp.value = text;
    temp.setAttribute("readonly", "");
    temp.style.position = "fixed";
    temp.style.opacity = "0";
    document.body.appendChild(temp);
    temp.select();
    try {
      document.execCommand("copy");
      showToast("Email copied — " + text);
    } catch {
      showToast("Email: " + text);
    }
    document.body.removeChild(temp);
  }

  document.querySelectorAll("[data-copy-email]").forEach((btn) => {
    btn.addEventListener("click", copyEmail);
  });

  /* ------------------------------------------------------------------------
     Sticky Header Scroll State & Active Section Scroll-Spy
     ------------------------------------------------------------------------ */
  const header = document.getElementById("site-header");
  const navLinks = Array.from(document.querySelectorAll(".nav-link"));
  const drawerLinks = Array.from(document.querySelectorAll(".mobile-drawer__link"));
  const sections = Array.from(document.querySelectorAll("main section[id]"));

  function updateHeaderScroll() {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 28);
  }

  window.addEventListener("scroll", updateHeaderScroll, { passive: true });
  updateHeaderScroll();

  function setActiveNav(id) {
    navLinks.forEach((link) => {
      const match = link.getAttribute("href") === "#" + id;
      link.classList.toggle("is-active", match);
      if (match) {
        link.setAttribute("aria-current", "true");
      } else {
        link.removeAttribute("aria-current");
      }
    });
    drawerLinks.forEach((link) => {
      link.classList.toggle("is-active", link.getAttribute("href") === "#" + id);
    });
  }

  if ("IntersectionObserver" in window && sections.length) {
    const spy = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length) {
          setActiveNav(visible[0].target.id);
        }
      },
      { rootMargin: "-32% 0px -52% 0px", threshold: [0.05, 0.2, 0.45] }
    );
    sections.forEach((section) => spy.observe(section));
  }

  /* ------------------------------------------------------------------------
     Mobile Hamburger Drawer
     ------------------------------------------------------------------------ */
  const menuToggle = document.getElementById("menu-toggle");
  const drawer = document.getElementById("mobile-drawer");
  const drawerClose = document.getElementById("drawer-close");

  function openDrawer() {
    if (!drawer) return;
    drawer.classList.add("is-open");
    drawer.setAttribute("aria-hidden", "false");
    menuToggle?.setAttribute("aria-expanded", "true");
    document.body.style.overflow = "hidden";
  }

  function closeDrawer() {
    if (!drawer) return;
    drawer.classList.remove("is-open");
    drawer.setAttribute("aria-hidden", "true");
    menuToggle?.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
  }

  menuToggle?.addEventListener("click", openDrawer);
  drawerClose?.addEventListener("click", closeDrawer);
  drawer?.querySelector(".mobile-drawer__backdrop")?.addEventListener("click", closeDrawer);
  drawerLinks.forEach((link) => link.addEventListener("click", closeDrawer));

  /* ------------------------------------------------------------------------
     Scroll Reveal Animations
     ------------------------------------------------------------------------ */
  const revealEls = Array.from(document.querySelectorAll(".reveal"));
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (reducedMotion || !("IntersectionObserver" in window)) {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  } else {
    const revealObs = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -36px 0px" }
    );
    revealEls.forEach((el) => revealObs.observe(el));
  }

  /* ------------------------------------------------------------------------
     Interactive Project Filter Pills
     ------------------------------------------------------------------------ */
  const filterBtns = Array.from(document.querySelectorAll(".filter-pill"));
  const projectCards = Array.from(document.querySelectorAll(".project-card"));
  const projectsGrid = document.getElementById("projects-grid");
  const filterCount = document.getElementById("filter-count");

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const tag = btn.dataset.filter || "all";

      filterBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-pressed", String(active));
      });

      let visibleCount = 0;
      projectCards.forEach((card) => {
        const tags = (card.dataset.tags || "").split(/\s+/);
        const match = tag === "all" || tags.includes(tag);
        card.classList.toggle("is-hidden", !match);
        if (match) {
          visibleCount += 1;
          card.classList.add("is-visible");
        }
      });

      if (projectsGrid) {
        projectsGrid.classList.toggle("is-filtered", tag !== "all");
        projectsGrid.classList.toggle("has-odd", tag !== "all" && visibleCount % 2 === 1);
      }

      if (filterCount) {
        filterCount.textContent =
          tag === "all"
            ? `Showing all ${visibleCount} projects`
            : `Showing ${visibleCount} ${visibleCount === 1 ? "project" : "projects"} · ${tag}`;
      }
    });
  });

  /* ------------------------------------------------------------------------
     Case Study Modal
     ------------------------------------------------------------------------ */
  const modal = document.getElementById("case-study-modal");
  const modalClose = document.getElementById("modal-close");
  const modalEyebrow = document.getElementById("modal-eyebrow");
  const modalTitle = document.getElementById("modal-title");
  const modalMetrics = document.getElementById("modal-metrics");
  const modalProblem = document.getElementById("modal-problem");
  const modalApproach = document.getElementById("modal-approach");
  const modalFindings = document.getElementById("modal-findings");
  const modalTools = document.getElementById("modal-tools");
  const modalNote = document.getElementById("modal-note");
  const modalRepoLink = document.getElementById("modal-repo-link");
  let lastTrigger = null;

  function openCaseStudy(key, triggerEl) {
    const data = PROJECTS[key];
    if (!data || !modal) return;
    lastTrigger = triggerEl || null;

    modalEyebrow.textContent = data.eyebrow;
    modalTitle.textContent = data.title;
    modalProblem.textContent = data.problem;
    modalApproach.textContent = data.approach;
    modalNote.textContent = data.artifactNote;
    modalRepoLink.href = data.url;

    modalMetrics.innerHTML = data.metrics
      .map(
        (m) => `
        <div class="modal-metric">
          <div class="modal-metric__val">${m.val}</div>
          <div class="modal-metric__lbl">${m.lbl}</div>
        </div>`
      )
      .join("");

    modalFindings.innerHTML = data.findings.map((f) => `<li>${f}</li>`).join("");
    modalTools.innerHTML = data.tools.map((t) => `<span class="tool-tag">${t}</span>`).join("");

    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    modalClose?.focus();
  }

  function closeCaseStudy() {
    if (!modal || !modal.classList.contains("is-open")) return;
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    lastTrigger?.focus();
  }

  document.querySelectorAll("[data-case-study]").forEach((btn) => {
    btn.addEventListener("click", () => openCaseStudy(btn.dataset.caseStudy, btn));
  });

  modalClose?.addEventListener("click", closeCaseStudy);
  modal?.querySelector(".modal__backdrop")?.addEventListener("click", closeCaseStudy);

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (modal?.classList.contains("is-open")) closeCaseStudy();
      if (drawer?.classList.contains("is-open")) closeDrawer();
    }
  });

  /* ------------------------------------------------------------------------
     Hero Sculptural Flowing Crimson Ribbon / Data-Wave Canvas
     - Predominantly deep ruby & #DC0208 luminous threads
     - Subtle warm-ivory wireframe intersections
     - Razor-thin faint #FFEF93 specular crest shimmer (strict micro-accent)
     - Respects prefers-reduced-motion (renders crisp static frame)
     ------------------------------------------------------------------------ */
  const canvas = document.getElementById("hero-wave");
  if (canvas) {
    const ctx = canvas.getContext("2d", { alpha: true });
    let width = 0;
    let height = 0;
    let dpr = 1;
    let rafId = null;
    let isRunning = true;
    let phase = 1.15;

    function resize() {
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      drawFrame(phase);
    }

    function ribbonY(t, idxNorm, time) {
      // Sculptural diagonal ribbon curve inspired by flowing light-threads
      const base = height * 0.56 - (t - 0.5) * height * 0.32;
      const spread = (idxNorm - 0.5) * height * 0.38;
      const waveA = Math.sin(t * 5.0 + time * 0.65 + idxNorm * 2.2) * height * 0.1;
      const waveB = Math.cos(t * 3.0 - time * 0.42 + idxNorm * 4.0) * height * 0.052;
      const envelope = Math.sin(t * Math.PI);
      const pinch = 0.24 + 0.76 * Math.pow(envelope, 0.9);
      return base + (spread * pinch) + waveA * (0.38 + 0.62 * envelope) + waveB;
    }

    function ribbonX(t, idxNorm, time) {
      const pad = -width * 0.02;
      const drift = Math.sin(t * 4.2 + idxNorm * 3.1 + time * 0.5) * width * 0.016;
      return pad + t * (width - pad * 2) + drift;
    }

    function drawFrame(time) {
      if (!width || !height) return;
      ctx.clearRect(0, 0, width, height);

      // Ambient deep ruby core bloom beneath the ribbon
      const glow = ctx.createRadialGradient(
        width * 0.54,
        height * 0.48,
        width * 0.04,
        width * 0.54,
        height * 0.5,
        width * 0.56
      );
      glow.addColorStop(0, "rgba(220, 2, 8, 0.27)");
      glow.addColorStop(0.45, "rgba(122, 4, 8, 0.18)");
      glow.addColorStop(1, "rgba(16, 0, 1, 0)");
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, width, height);

      const layers = 32;
      const steps = 76;
      const coords = [];

      // Compute vertices once so cross-ribs & longitudinal threads align cleanly
      for (let i = 0; i < layers; i++) {
        const idxNorm = i / (layers - 1);
        const pts = [];
        for (let s = 0; s <= steps; s++) {
          const t = s / steps;
          pts.push({
            x: ribbonX(t, idxNorm, time),
            y: ribbonY(t, idxNorm, time)
          });
        }
        coords.push(pts);
      }

      // Faint wireframe cross-ribs (data-mesh aesthetic)
      ctx.lineWidth = 0.6;
      for (let s = 4; s < steps; s += 4) {
        const t = s / steps;
        const alpha = Math.sin(t * Math.PI) * 0.12;
        ctx.strokeStyle = `rgba(247, 241, 240, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        for (let i = 0; i < layers; i++) {
          const p = coords[i][s];
          if (i === 0) ctx.moveTo(p.x, p.y);
          else ctx.lineTo(p.x, p.y);
        }
        ctx.stroke();
      }

      // Longitudinal crimson & deep-ruby flowing threads
      for (let i = 0; i < layers; i++) {
        const idxNorm = i / (layers - 1);
        const pts = coords[i];
        const centerDist = Math.abs(idxNorm - 0.5) * 2;
        const isRidge = i === 9 || i === 22;
        const isSpecular = i === 15;

        const grad = ctx.createLinearGradient(0, 0, width, height);
        if (isSpecular) {
          // Razor-thin micro-accent shimmer along one ridge (champagne <= 3-4% total)
          grad.addColorStop(0, "rgba(220, 2, 8, 0)");
          grad.addColorStop(0.28, "rgba(220, 2, 8, 0.55)");
          grad.addColorStop(0.54, "rgba(255, 239, 147, 0.72)");
          grad.addColorStop(0.76, "rgba(247, 241, 240, 0.35)");
          grad.addColorStop(1, "rgba(122, 4, 8, 0)");
          ctx.lineWidth = 1.15;
        } else if (isRidge) {
          grad.addColorStop(0, "rgba(122, 4, 8, 0)");
          grad.addColorStop(0.24, "rgba(220, 2, 8, 0.78)");
          grad.addColorStop(0.55, "rgba(247, 241, 240, 0.42)");
          grad.addColorStop(0.84, "rgba(220, 2, 8, 0.62)");
          grad.addColorStop(1, "rgba(122, 4, 8, 0)");
          ctx.lineWidth = 1.35;
        } else {
          const peakAlpha = (1 - centerDist * 0.55) * 0.58;
          grad.addColorStop(0, "rgba(122, 4, 8, 0)");
          grad.addColorStop(0.22, `rgba(122, 4, 8, ${(peakAlpha * 0.75).toFixed(3)})`);
          grad.addColorStop(0.52, `rgba(220, 2, 8, ${peakAlpha.toFixed(3)})`);
          grad.addColorStop(0.82, `rgba(122, 4, 8, ${(peakAlpha * 0.85).toFixed(3)})`);
          grad.addColorStop(1, "rgba(122, 4, 8, 0)");
          ctx.lineWidth = 0.85;
        }

        ctx.strokeStyle = grad;
        ctx.beginPath();
        ctx.moveTo(pts[0].x, pts[0].y);
        for (let s = 1; s <= steps; s++) {
          ctx.lineTo(pts[s].x, pts[s].y);
        }
        ctx.stroke();
      }

      // Subtle floating data-node points along the specular ridge
      const nodeIndices = [18, 34, 49, 62];
      nodeIndices.forEach((s, k) => {
        const pt = coords[15][s];
        const radius = k === 2 ? 3.2 : 2.1;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, radius * 2.4, 0, Math.PI * 2);
        ctx.fillStyle = k === 2 ? "rgba(243, 226, 140, 0.14)" : "rgba(220, 2, 8, 0.18)";
        ctx.fill();

        ctx.beginPath();
        ctx.arc(pt.x, pt.y, radius, 0, Math.PI * 2);
        ctx.fillStyle = k === 2 ? "#F3E28C" : "#F7F1F0";
        ctx.fill();
      });
    }

    function loop() {
      if (!isRunning || reducedMotion) return;
      phase += 0.0095;
      drawFrame(phase);
      rafId = requestAnimationFrame(loop);
    }

    resize();

    if ("ResizeObserver" in window) {
      const ro = new ResizeObserver(resize);
      ro.observe(canvas);
    } else {
      window.addEventListener("resize", resize);
    }

    document.addEventListener("visibilitychange", () => {
      if (document.hidden) {
        isRunning = false;
        if (rafId) cancelAnimationFrame(rafId);
      } else if (!reducedMotion) {
        isRunning = true;
        rafId = requestAnimationFrame(loop);
      }
    });

    if (!reducedMotion) {
      rafId = requestAnimationFrame(loop);
    }
  }
})();
