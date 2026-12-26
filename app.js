/* Precision Ledger Portfolio — interactive filter index & accessible modal */
(function () {
  "use strict";

  const meta = window.PORTFOLIO_META;
  const categories = window.PORTFOLIO_CATEGORIES || [];
  const standards = window.ENGINEERING_STANDARDS || [];
  const projects = window.PORTFOLIO_PROJECTS || [];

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
    categories.forEach((cat) => {
      const count =
        cat.id === "all"
          ? projects.length
          : projects.filter((p) => p.category === cat.id).length;

      const btn = el("button", "filter-tab");
      btn.type = "button";
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-selected", String(cat.id === activeCategory));
      btn.dataset.category = cat.id;

      btn.appendChild(el("span", "", cat.label));
      btn.appendChild(el("span", "filter-count", formatCount(count)));

      btn.addEventListener("click", () => {
        activeCategory = cat.id;
        renderFilters();
        renderProjects();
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

      // Header row
      const header = el("div", "card-header");
      const idGroup = el("div", "card-id-group");
      idGroup.appendChild(el("span", "mono-tag", project.index + " · " + project.code));
      idGroup.appendChild(el("span", "category-pill", project.categoryLabel));
      header.appendChild(idGroup);

      const toneClass = project.statusTone === "amber" ? "tone-amber" : "tone-emerald";
      header.appendChild(el("span", "status-pill " + toneClass, project.status));
      card.appendChild(header);

      // Title + subtitle + summary
      card.appendChild(el("h3", "card-title", project.title));
      card.appendChild(el("p", "card-subtitle", project.subtitle));
      card.appendChild(el("p", "card-summary", project.summary));

      // Key metrics
      const metricsList = el("dl", "card-metrics");
      project.metrics.forEach((m) => {
        const cell = el("div", "metric-cell");
        cell.appendChild(el("dt", "", m.label));
        cell.appendChild(el("dd", "", m.value));
        metricsList.appendChild(cell);
      });
      card.appendChild(metricsList);

      // Tech stack tags (show top 4 on card)
      const tags = el("div", "tag-list");
      project.stack.slice(0, 4).forEach((item) => {
        tags.appendChild(el("span", "tech-tag", item));
      });
      if (project.stack.length > 4) {
        tags.appendChild(el("span", "tech-tag", "+" + (project.stack.length - 4)));
      }
      card.appendChild(tags);

      // Footer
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

    // Metrics
    dom.modalMetrics.textContent = "";
    project.metrics.forEach((m) => {
      const cell = el("div", "metric-cell");
      cell.appendChild(el("dt", "", m.label));
      cell.appendChild(el("dd", "", m.value));
      dom.modalMetrics.appendChild(cell);
    });

    // Architecture list
    dom.modalArch.textContent = "";
    project.architecture.forEach((item) => {
      dom.modalArch.appendChild(el("li", "", item));
    });

    // Stack tags
    dom.modalStack.textContent = "";
    project.stack.forEach((item) => {
      dom.modalStack.appendChild(el("span", "tech-tag", item));
    });

    // Commands
    dom.modalCommand.textContent = project.quickStart;
    dom.copyCommandBtn.textContent = "Copy";
    dom.modalAltCommand.textContent = project.altCommand
      ? "Alternative: " + project.altCommand
      : "";

    // Links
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

  function openModal(projectId, triggerEl) {
    const idx = projects.findIndex((p) => p.id === projectId);
    if (idx === -1) return;

    activeProjectIndex = idx;
    lastFocusedTrigger = triggerEl || document.activeElement;

    populateModal(projects[idx]);
    dom.modalBackdrop.hidden = false;
    document.body.classList.add("modal-open");
    dom.modalClose.focus();
  }

  function closeModal() {
    if (dom.modalBackdrop.hidden) return;
    dom.modalBackdrop.hidden = true;
    document.body.classList.remove("modal-open");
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
      if (event.key === "Escape") {
        event.preventDefault();
        closeModal();
      } else if (event.key === "ArrowLeft") {
        stepModal(-1);
      } else if (event.key === "ArrowRight") {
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
