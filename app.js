/* Precision Ledger Portfolio — interactive filter index, inline SVG diagrams & modal */
(function () {
  "use strict";

  const meta = window.PORTFOLIO_META;
  const categories = window.PORTFOLIO_CATEGORIES || [];
  const standards = window.ENGINEERING_STANDARDS || [];
  const projects = window.PORTFOLIO_PROJECTS || [];

  const SVG_NS = "http://www.w3.org/2000/svg";

  /* Structured inline SVG specs for each project — zero external assets */
  const DIAGRAMS = {
    trustdesk: {
      caption: "Guardrail & Approval Pipeline",
      title: "TrustDesk guardrail and human approval pipeline",
      width: 580,
      height: 178,
      nodes: [
        { x: 10, y: 24, w: 92, h: 48, title: "Ticket + KB", sub: "Untrusted input", tone: "core" },
        { x: 124, y: 24, w: 104, h: 48, title: "Hybrid Search", sub: "FTS5 + TF-IDF", tone: "core" },
        { x: 250, y: 24, w: 106, h: 48, title: "Guardrails", sub: "Inject / Quarantine", tone: "risk" },
        { x: 378, y: 24, w: 92, h: 48, title: "ModelAdapter", sub: "Policy Draft", tone: "core" },
        { x: 492, y: 24, w: 78, h: 48, title: "Cited Reply", sub: "Low risk", tone: "gate" },
        { x: 250, y: 108, w: 126, h: 48, title: "Approval Gate", sub: "403 / 409 / 422", tone: "gate" },
        { x: 404, y: 108, w: 166, h: 48, title: "Tool + SQLite WAL", sub: "Idempotent + Trace", tone: "core" },
      ],
      edges: [
        { d: "M102 48 L124 48" },
        { d: "M228 48 L250 48" },
        { d: "M356 48 L378 48" },
        { d: "M470 48 L492 48" },
        { d: "M424 72 L424 90 L313 90 L313 108", accent: true },
        { d: "M376 132 L404 132", accent: true },
      ],
    },
    "bookmyshow-sql": {
      caption: "BCNF Schema & Covering Index",
      title: "BookMyShow BCNF relational schema flow",
      width: 580,
      height: 178,
      nodes: [
        { x: 10, y: 20, w: 80, h: 44, title: "CITY", sub: "PK city_id", tone: "core" },
        { x: 112, y: 20, w: 94, h: 44, title: "THEATRE", sub: "FK city_id", tone: "core" },
        { x: 228, y: 20, w: 94, h: 44, title: "SCREEN", sub: "FK theatre_id", tone: "core" },
        { x: 344, y: 20, w: 108, h: 44, title: "SEAT_LAYOUT", sub: "Template seats", tone: "core" },
        { x: 10, y: 104, w: 86, h: 44, title: "MOVIE", sub: "PK movie_id", tone: "core" },
        { x: 118, y: 104, w: 108, h: 44, title: "LANG_FORMAT", sub: "2D / IMAX / 3D", tone: "core" },
        { x: 248, y: 104, w: 114, h: 44, title: "MOVIE_SHOW", sub: "Covering idx", tone: "gate" },
        { x: 384, y: 104, w: 98, h: 44, title: "SHOW_SEAT", sub: "Live inventory", tone: "gate" },
        { x: 500, y: 62, w: 72, h: 86, title: "BOOKING", sub: "Customer\nref UK", tone: "risk" },
      ],
      edges: [
        { d: "M90 42 L112 42" },
        { d: "M206 42 L228 42" },
        { d: "M322 42 L344 42" },
        { d: "M96 126 L118 126" },
        { d: "M226 126 L248 126" },
        { d: "M275 64 L275 104" },
        { d: "M362 126 L384 126", accent: true },
        { d: "M433 64 L433 104" },
        { d: "M482 126 L500 126", accent: true },
      ],
    },
    "smart-parking-lld": {
      caption: "Two-Phase Lock & Rollback Flow",
      title: "Smart Parking Lot two-phase reservation and payment rollback flow",
      width: 580,
      height: 178,
      nodes: [
        { x: 10, y: 24, w: 96, h: 48, title: "50+ Entries", sub: "Burst arrival", tone: "risk" },
        { x: 128, y: 24, w: 114, h: 48, title: "KeyedLockMgr", sub: "FIFO AsyncMutex", tone: "gate" },
        { x: 264, y: 24, w: 110, h: 48, title: "Alloc Strategy", sub: "Nearest / Floor", tone: "core" },
        { x: 396, y: 24, w: 106, h: 48, title: "Atomic Reserve", sub: "0 double-books", tone: "gate" },
        { x: 520, y: 24, w: 52, h: 48, title: "Ticket", sub: "Active", tone: "core" },
        { x: 168, y: 110, w: 122, h: 48, title: "FeeCalculator", sub: "Tiered + Peak", tone: "core" },
        { x: 314, y: 110, w: 120, h: 48, title: "PaymentProc", sub: "Idempotent", tone: "gate" },
        { x: 456, y: 110, w: 116, h: 48, title: "Rollback / Free", sub: "Spot reused", tone: "risk" },
      ],
      edges: [
        { d: "M106 48 L128 48" },
        { d: "M242 48 L264 48" },
        { d: "M374 48 L396 48" },
        { d: "M502 48 L520 48" },
        { d: "M546 72 L546 92 L229 92 L229 110" },
        { d: "M290 134 L314 134", accent: true },
        { d: "M434 134 L456 134", accent: true },
      ],
    },
    "taskmaster-backend": {
      caption: "HTTP + WebSocket + AI Architecture",
      title: "TaskMaster backend architecture with JWT RBAC, repository adapter, AI breakdown, and WebSocket hub",
      width: 580,
      height: 178,
      nodes: [
        { x: 10, y: 24, w: 96, h: 48, title: "REST + WS", sub: "Client / OpenAPI", tone: "core" },
        { x: 128, y: 24, w: 108, h: 48, title: "JWT + RBAC", sub: "403 role guard", tone: "gate" },
        { x: 258, y: 24, w: 104, h: 48, title: "API Routes", sub: "Tasks / Teams", tone: "core" },
        { x: 384, y: 24, w: 188, h: 48, title: "Repository Adapter", sub: "Memory / Prisma Postgres", tone: "core" },
        { x: 204, y: 108, w: 158, h: 48, title: "AI Task Generator", sub: "Offline / LLM env hook", tone: "risk" },
        { x: 384, y: 108, w: 188, h: 48, title: "RFC 6455 WS Hub", sub: "Live task broadcasts", tone: "gate" },
      ],
      edges: [
        { d: "M106 48 L128 48" },
        { d: "M236 48 L258 48" },
        { d: "M362 48 L384 48" },
        { d: "M310 72 L310 108", accent: true },
        { d: "M478 72 L478 108", accent: true },
        { d: "M362 132 L384 132" },
      ],
    },
    "zepto-discovery": {
      caption: "Dark-Store Print Pod Flow",
      title: "Zepto on-demand printing dark-store fulfillment and privacy flow",
      width: 580,
      height: 170,
      nodes: [
        { x: 10, y: 50, w: 86, h: 52, title: "Upload", sub: "PDF / Photo", tone: "core" },
        { x: 116, y: 50, w: 96, h: 52, title: "Vault", sub: "Encrypted temp", tone: "risk" },
        { x: 232, y: 50, w: 96, h: 52, title: "Print Pod", sub: "Dark store", tone: "gate" },
        { x: 348, y: 50, w: 104, h: 52, title: "QC + Purge", sub: "Auto-delete", tone: "risk" },
        { x: 472, y: 50, w: 98, h: 52, title: "10-Min Drop", sub: "Rider batching", tone: "gate" },
      ],
      edges: [
        { d: "M96 76 L116 76" },
        { d: "M212 76 L232 76" },
        { d: "M328 76 L348 76", accent: true },
        { d: "M452 76 L472 76", accent: true },
      ],
      footerNote: "Target: 10 orders/day break-even · ~80-day pod payback (illustrative estimates)",
    },
    "stripe-docs-ai": {
      caption: "Hybrid RAG & Model Router Flow",
      title: "Stripe developer documentation hybrid RAG, router, and citation verifier pipeline",
      width: 580,
      height: 178,
      nodes: [
        { x: 10, y: 24, w: 84, h: 48, title: "Dev Query", sub: "SDK / API v*", tone: "core" },
        { x: 114, y: 24, w: 98, h: 48, title: "Safety Gate", sub: "PII + Inject", tone: "risk" },
        { x: 232, y: 24, w: 98, h: 48, title: "Sem. Cache", sub: "Hit bypass", tone: "core" },
        { x: 350, y: 24, w: 110, h: 48, title: "Hybrid RAG", sub: "BM25 + Vector", tone: "gate" },
        { x: 480, y: 24, w: 92, h: 48, title: "Router", sub: "Small / Large", tone: "core" },
        { x: 274, y: 108, w: 138, h: 48, title: "Citation Verifier", sub: "OpenAPI / NLI check", tone: "gate" },
        { x: 434, y: 108, w: 138, h: 48, title: "Cited / Abstain", sub: "Zero guessing", tone: "risk" },
      ],
      edges: [
        { d: "M94 48 L114 48" },
        { d: "M212 48 L232 48" },
        { d: "M330 48 L350 48" },
        { d: "M460 48 L480 48" },
        { d: "M526 72 L526 90 L343 90 L343 108", accent: true },
        { d: "M412 132 L434 132", accent: true },
      ],
    },
  };

  let activeCategory = "all";
  let activeProjectIndex = -1;
  let lastFocusedTrigger = null;

  const dom = {
    heroStats: document.getElementById("hero-stats"),
    standardsGrid: document.getElementById("standards-grid"),
    filterBar: document.getElementById("filter-bar"),
    resultsCount: document.getElementById("results-count"),
    projectGrid: document.getElementById("project-grid"),
    modalBackdrop: document.getElementById("modal-backdrop"),
    modalPanel: document.getElementById("project-modal"),
    modalClose: document.getElementById("modal-close"),
    modalCode: document.getElementById("modal-code"),
    modalCategory: document.getElementById("modal-category"),
    modalStatus: document.getElementById("modal-status"),
    modalTitle: document.getElementById("modal-title"),
    modalSubtitle: document.getElementById("modal-subtitle"),
    modalMetrics: document.getElementById("modal-metrics"),
    modalDiagram: document.getElementById("modal-diagram"),
    modalDiagramCaption: document.getElementById("modal-diagram-caption"),
    modalProblem: document.getElementById("modal-problem"),
    modalArch: document.getElementById("modal-arch"),
    modalStack: document.getElementById("modal-stack"),
    modalCommand: document.getElementById("modal-command"),
    modalAltCommand: document.getElementById("modal-alt-command"),
    copyCommandBtn: document.getElementById("copy-command"),
    modalLinks: document.getElementById("modal-links"),
    modalPrev: document.getElementById("modal-prev"),
    modalNext: document.getElementById("modal-next"),
  };

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (typeof text === "string") node.textContent = text;
    return node;
  }

  function svgEl(tag, attrs, text) {
    const node = document.createElementNS(SVG_NS, tag);
    if (attrs) {
      Object.keys(attrs).forEach((k) => {
        node.setAttribute(k, String(attrs[k]));
      });
    }
    if (typeof text === "string") node.textContent = text;
    return node;
  }

  function renderArchitectureDiagram(projectId) {
    if (!dom.modalDiagram) return;
    dom.modalDiagram.textContent = "";
    const spec = DIAGRAMS[projectId];
    if (!spec) {
      if (dom.modalDiagramCaption) dom.modalDiagramCaption.textContent = "";
      return;
    }

    if (dom.modalDiagramCaption) {
      dom.modalDiagramCaption.textContent = spec.caption;
    }

    const svg = svgEl("svg", {
      viewBox: "0 0 " + spec.width + " " + spec.height,
      role: "img",
      "aria-label": spec.title,
    });

    svg.appendChild(svgEl("title", null, spec.title));

    const defs = svgEl("defs");
    const makeMarker = (id, color) => {
      const marker = svgEl("marker", {
        id: id,
        markerWidth: 7,
        markerHeight: 7,
        refX: 6,
        refY: 3.5,
        orient: "auto",
      });
      marker.appendChild(svgEl("path", { d: "M0,0 L7,3.5 L0,7 Z", fill: color }));
      return marker;
    };
    defs.appendChild(makeMarker("arrow-slate", "#71717a"));
    defs.appendChild(makeMarker("arrow-emerald", "#0f766e"));
    svg.appendChild(defs);

    // Subtle ledger grid lines for visual craft
    for (let gy = 24; gy < spec.height; gy += 36) {
      svg.appendChild(
        svgEl("line", {
          x1: 0,
          y1: gy,
          x2: spec.width,
          y2: gy,
          stroke: "#efeee9",
          "stroke-width": 1,
        })
      );
    }

    // Edges first so nodes sit cleanly on top
    spec.edges.forEach((edge) => {
      const isAccent = Boolean(edge.accent);
      svg.appendChild(
        svgEl("path", {
          d: edge.d,
          fill: "none",
          stroke: isAccent ? "#0f766e" : "#71717a",
          "stroke-width": isAccent ? 1.6 : 1.3,
          "marker-end": isAccent ? "url(#arrow-emerald)" : "url(#arrow-slate)",
        })
      );
    });

    const tonePalette = {
      core: { fill: "#ffffff", stroke: "#c9c6bb", title: "#18181b", sub: "#52525b" },
      gate: { fill: "#e6f4f2", stroke: "#0f766e", title: "#0f766e", sub: "#115e59" },
      risk: { fill: "#fdf3e7", stroke: "#b45309", title: "#92400e", sub: "#78350f" },
    };

    spec.nodes.forEach((node) => {
      const pal = tonePalette[node.tone] || tonePalette.core;
      const g = svgEl("g");
      g.appendChild(
        svgEl("rect", {
          x: node.x,
          y: node.y,
          width: node.w,
          height: node.h,
          rx: 4,
          ry: 4,
          fill: pal.fill,
          stroke: pal.stroke,
          "stroke-width": 1.25,
        })
      );

      const cx = node.x + node.w / 2;
      const hasMultilineSub = node.sub && node.sub.indexOf("\n") !== -1;

      g.appendChild(
        svgEl(
          "text",
          {
            x: cx,
            y: hasMultilineSub ? node.y + 24 : node.y + node.h / 2 - 4,
            "text-anchor": "middle",
            "font-family": "ui-monospace, SFMono-Regular, Menlo, Consolas, monospace",
            "font-size": 10.2,
            "font-weight": 700,
            fill: pal.title,
          },
          node.title
        )
      );

      if (hasMultilineSub) {
        node.sub.split("\n").forEach((line, idx) => {
          g.appendChild(
            svgEl(
              "text",
              {
                x: cx,
                y: node.y + 44 + idx * 14,
                "text-anchor": "middle",
                "font-family": "-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
                "font-size": 8.9,
                fill: pal.sub,
              },
              line
            )
          );
        });
      } else if (node.sub) {
        g.appendChild(
          svgEl(
            "text",
            {
              x: cx,
              y: node.y + node.h / 2 + 11,
              "text-anchor": "middle",
              "font-family": "-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
              "font-size": 8.9,
              fill: pal.sub,
            },
            node.sub
          )
        );
      }

      svg.appendChild(g);
    });

    if (spec.footerNote) {
      svg.appendChild(
        svgEl(
          "text",
          {
            x: spec.width / 2,
            y: spec.height - 16,
            "text-anchor": "middle",
            "font-family": "ui-monospace, SFMono-Regular, Menlo, Consolas, monospace",
            "font-size": 8.8,
            fill: "#52525b",
          },
          spec.footerNote
        )
      );
    }

    dom.modalDiagram.appendChild(svg);

    const legend = el("div", "diagram-legend");
    const addLegendItem = (cls, label) => {
      const item = el("span", "legend-item");
      item.appendChild(el("span", "legend-swatch " + cls));
      item.appendChild(document.createTextNode(label));
      legend.appendChild(item);
    };
    addLegendItem("swatch-core", "Core Service / Table");
    addLegendItem("swatch-gate", "Verified Gate / Index");
    addLegendItem("swatch-risk", "Security / Rollback / Constraint");
    dom.modalDiagram.appendChild(legend);
  }

  function getFilteredProjects() {
    if (activeCategory === "all") return projects;
    return projects.filter((p) => p.category === activeCategory);
  }

  function formatCount(n) {
    return String(n).padStart(2, "0");
  }

  function renderHeroStats() {
    if (!dom.heroStats || !meta || !Array.isArray(meta.stats)) return;
    dom.heroStats.textContent = "";
    meta.stats.forEach((item) => {
      const cell = el("div", "stat-cell");
      cell.appendChild(el("dt", "", item.label));
      cell.appendChild(el("dd", "", item.value));
      dom.heroStats.appendChild(cell);
    });
  }

  function renderStandards() {
    if (!dom.standardsGrid) return;
    dom.standardsGrid.textContent = "";
    standards.forEach((std) => {
      const card = el("article", "standard-item");
      const top = el("div", "standard-top");
      top.appendChild(el("span", "standard-idx", std.index));
      top.appendChild(el("h3", "standard-title", std.title));
      card.appendChild(top);
      card.appendChild(el("p", "standard-summary", std.summary));
      card.appendChild(el("span", "standard-ref", std.ref));
      dom.standardsGrid.appendChild(card);
    });
  }

  function renderFilters() {
    if (!dom.filterBar) return;
    dom.filterBar.textContent = "";
    categories.forEach((cat, idx) => {
      const count =
        cat.id === "all"
          ? projects.length
          : projects.filter((p) => p.category === cat.id).length;

      const isActive = cat.id === activeCategory;
      const btn = el("button", "filter-tab");
      btn.type = "button";
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-selected", String(isActive));
      btn.setAttribute("aria-controls", "project-grid");
      btn.setAttribute("tabindex", isActive ? "0" : "-1");
      btn.dataset.category = cat.id;

      btn.appendChild(el("span", "", cat.label));
      btn.appendChild(el("span", "filter-count", formatCount(count)));

      btn.addEventListener("click", () => {
        activeCategory = cat.id;
        renderFilters();
        renderProjects();
      });

      btn.addEventListener("keydown", (event) => {
        if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
        event.preventDefault();
        const delta = event.key === "ArrowRight" ? 1 : -1;
        const nextIdx = (idx + delta + categories.length) % categories.length;
        activeCategory = categories[nextIdx].id;
        renderFilters();
        renderProjects();
        const nextBtn = dom.filterBar.querySelector('[data-category="' + activeCategory + '"]');
        if (nextBtn) nextBtn.focus();
      });

      dom.filterBar.appendChild(btn);
    });
  }

  function renderProjects() {
    if (!dom.projectGrid) return;
    const filtered = getFilteredProjects();

    if (dom.resultsCount) {
      dom.resultsCount.textContent =
        "Showing " + formatCount(filtered.length) + " of " + formatCount(projects.length) + " entries";
    }

    dom.projectGrid.textContent = "";

    filtered.forEach((project) => {
      const card = el("article", "project-card");

      const header = el("div", "card-header");
      const idGroup = el("div", "card-id-group");
      idGroup.appendChild(el("span", "mono-tag", project.index + " · " + project.code));
      idGroup.appendChild(el("span", "category-pill", project.categoryLabel));
      header.appendChild(idGroup);

      const toneClass = project.statusTone === "amber" ? "tone-amber" : "tone-emerald";
      header.appendChild(el("span", "status-pill " + toneClass, project.status));
      card.appendChild(header);

      card.appendChild(el("h3", "card-title", project.title));
      card.appendChild(el("p", "card-subtitle", project.subtitle));
      card.appendChild(el("p", "card-summary", project.summary));

      const metricsList = el("dl", "card-metrics");
      project.metrics.forEach((m) => {
        const cell = el("div", "metric-cell");
        cell.appendChild(el("dt", "", m.label));
        cell.appendChild(el("dd", "", m.value));
        metricsList.appendChild(cell);
      });
      card.appendChild(metricsList);

      const tags = el("div", "tag-list");
      project.stack.slice(0, 4).forEach((item) => {
        tags.appendChild(el("span", "tech-tag", item));
      });
      if (project.stack.length > 4) {
        tags.appendChild(el("span", "tech-tag", "+" + (project.stack.length - 4)));
      }
      card.appendChild(tags);

      const footer = el("div", "card-footer");
      const quickLinks = el("div", "card-quick-links");
      const primaryLink = project.links.find((l) => l.primary) || project.links[0];
      if (primaryLink) {
        const a = el("a", "card-link", primaryLink.label + (primaryLink.external ? " \u2197" : " \u2192"));
        a.href = primaryLink.href;
        if (primaryLink.external) {
          a.target = "_blank";
          a.rel = "noopener noreferrer";
        }
        quickLinks.appendChild(a);
      }
      footer.appendChild(quickLinks);

      const inspectBtn = el("button", "inspect-btn", "Inspect Dossier");
      inspectBtn.type = "button";
      inspectBtn.setAttribute("aria-label", "Inspect details for " + project.title);
      inspectBtn.addEventListener("click", () => openModal(project.id, inspectBtn));
      footer.appendChild(inspectBtn);

      card.appendChild(footer);
      dom.projectGrid.appendChild(card);
    });
  }

  function populateModal(project) {
    dom.modalCode.textContent = project.index + " · " + project.code;
    dom.modalCategory.textContent = project.categoryLabel;

    dom.modalStatus.textContent = project.status;
    dom.modalStatus.className =
      "status-pill " + (project.statusTone === "amber" ? "tone-amber" : "tone-emerald");

    dom.modalTitle.textContent = project.title;
    dom.modalSubtitle.textContent = project.subtitle;
    dom.modalProblem.textContent = project.problem;

    dom.modalMetrics.textContent = "";
    project.metrics.forEach((m) => {
      const cell = el("div", "metric-cell");
      cell.appendChild(el("dt", "", m.label));
      cell.appendChild(el("dd", "", m.value));
      dom.modalMetrics.appendChild(cell);
    });

    renderArchitectureDiagram(project.id);

    dom.modalArch.textContent = "";
    project.architecture.forEach((item) => {
      dom.modalArch.appendChild(el("li", "", item));
    });

    dom.modalStack.textContent = "";
    project.stack.forEach((item) => {
      dom.modalStack.appendChild(el("span", "tech-tag", item));
    });

    dom.modalCommand.textContent = project.quickStart;
    dom.copyCommandBtn.textContent = "Copy";
    dom.modalAltCommand.textContent = project.altCommand
      ? "Alternative: " + project.altCommand
      : "";

    dom.modalLinks.textContent = "";
    project.links.forEach((lnk) => {
      const cls = lnk.primary ? "btn btn-emerald" : "btn btn-secondary";
      const a = el("a", cls, lnk.label + (lnk.external ? " \u2197" : ""));
      a.href = lnk.href;
      if (lnk.external) {
        a.target = "_blank";
        a.rel = "noopener noreferrer";
      }
      dom.modalLinks.appendChild(a);
    });
  }

  function setBackgroundInert(isInert) {
    const regions = document.querySelectorAll("header, main, footer");
    regions.forEach((region) => {
      if (isInert) {
        region.setAttribute("inert", "");
      } else {
        region.removeAttribute("inert");
      }
    });
  }

  function openModal(projectId, triggerEl) {
    const idx = projects.findIndex((p) => p.id === projectId);
    if (idx === -1) return;

    activeProjectIndex = idx;
    lastFocusedTrigger = triggerEl || document.activeElement;

    populateModal(projects[idx]);
    dom.modalBackdrop.hidden = false;
    document.body.classList.add("modal-open");
    setBackgroundInert(true);
    dom.modalClose.focus();
  }

  function closeModal() {
    if (dom.modalBackdrop.hidden) return;
    dom.modalBackdrop.hidden = true;
    document.body.classList.remove("modal-open");
    setBackgroundInert(false);
    activeProjectIndex = -1;
    if (lastFocusedTrigger && typeof lastFocusedTrigger.focus === "function") {
      lastFocusedTrigger.focus();
      lastFocusedTrigger = null;
    }
  }

  function stepModal(delta) {
    if (activeProjectIndex === -1 || projects.length === 0) return;
    activeProjectIndex = (activeProjectIndex + delta + projects.length) % projects.length;
    populateModal(projects[activeProjectIndex]);
    const body = dom.modalPanel.querySelector(".modal-body");
    if (body) body.scrollTop = 0;
  }

  function handleCopyCommand() {
    const text = dom.modalCommand.textContent || "";
    if (!text) return;

    const markCopied = () => {
      dom.copyCommandBtn.textContent = "Copied";
      window.setTimeout(() => {
        dom.copyCommandBtn.textContent = "Copy";
      }, 1600);
    };

    if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
      navigator.clipboard.writeText(text).then(markCopied).catch(fallbackCopy);
    } else {
      fallbackCopy();
    }

    function fallbackCopy() {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.position = "absolute";
      ta.style.left = "-9999px";
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand("copy");
        markCopied();
      } catch (_err) {
        dom.copyCommandBtn.textContent = "Select & Copy";
      }
      document.body.removeChild(ta);
    }
  }

  function trapFocusInModal(event) {
    if (event.key !== "Tab" || dom.modalBackdrop.hidden) return;
    const focusable = dom.modalPanel.querySelectorAll(
      'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
    );
    if (focusable.length === 0) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];

    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

  function bindEvents() {
    if (dom.modalClose) dom.modalClose.addEventListener("click", closeModal);
    if (dom.modalPrev) dom.modalPrev.addEventListener("click", () => stepModal(-1));
    if (dom.modalNext) dom.modalNext.addEventListener("click", () => stepModal(1));
    if (dom.copyCommandBtn) dom.copyCommandBtn.addEventListener("click", handleCopyCommand);

    if (dom.modalBackdrop) {
      dom.modalBackdrop.addEventListener("click", (event) => {
        if (event.target === dom.modalBackdrop) closeModal();
      });
    }

    document.addEventListener("keydown", (event) => {
      if (dom.modalBackdrop.hidden) return;
      const inScrollableDiagram =
        dom.modalDiagram && dom.modalDiagram.contains(document.activeElement);
      if (event.key === "Escape") {
        event.preventDefault();
        closeModal();
      } else if (event.key === "ArrowLeft" && !inScrollableDiagram) {
        stepModal(-1);
      } else if (event.key === "ArrowRight" && !inScrollableDiagram) {
        stepModal(1);
      } else {
        trapFocusInModal(event);
      }
    });
  }

  renderHeroStats();
  renderStandards();
  renderFilters();
  renderProjects();
  bindEvents();
})();
