/* Portfolio project catalog — zero-dependency static data module */
(function (root) {
  "use strict";

  const PORTFOLIO_META = {
    owner: "Harshal Dawande",
    role: "Software Engineering & AI Product Engineering",
    tagline:
      "Production-minded systems, normalized data architecture, concurrency-safe backend design, and unit-economics-grounded AI product strategy.",
    location: "India",
    githubProfile: "https://github.com/iHarshalDawande",
    availability: "Open to SWE, Backend & AI Product Engineering roles",
    stats: [
      { label: "Repositories", value: "06" },
      { label: "Tests & Evals", value: "29" },
      { label: "Interactive Decks", value: "02" },
      { label: "External Deps", value: "00" },
    ],
  };

  const PORTFOLIO_CATEGORIES = [
    { id: "all", label: "All Projects" },
    { id: "ai-systems", label: "AI Systems" },
    { id: "backend-lld", label: "Backend & LLD" },
    { id: "databases", label: "Databases" },
    { id: "product-strategy", label: "Product Strategy" },
  ];

  const ENGINEERING_STANDARDS = [
    {
      index: "01",
      title: "BCNF Normalization",
      summary:
        "Strict relational modeling from 1NF through BCNF with composite indexes for chronological, read-heavy workloads.",
      ref: "01-bookmyshow-sql-design",
    },
    {
      index: "02",
      title: "Concurrency Safety",
      summary:
        "Fine-grained atomic spot reservation and mutex-serialized state transitions guaranteeing zero double-bookings under contention.",
      ref: "02-smart-parking-lld",
    },
    {
      index: "03",
      title: "RBAC & Guardrails",
      summary:
        "Role-checked authorization (403), approval-gated tool execution (409), idempotency keys, and untrusted-doc quarantine.",
      ref: "TrustDesk · 03-taskmaster-backend",
    },
    {
      index: "04",
      title: "Unit Economics & Evals",
      summary:
        "Reproducible evaluation suites, transparent LLM token/cost models, and contribution-margin sensitivity analysis.",
      ref: "04-zepto · 05-stripe-docs",
    },
  ];

  const PORTFOLIO_PROJECTS = [
    {
      id: "trustdesk",
      index: "00",
      code: "TD-OPS",
      title: "TrustDesk",
      subtitle: "AI Support Operations Agent",
      category: "ai-systems",
      categoryLabel: "AI Systems",
      status: "Live on GitHub",
      statusTone: "emerald",
      year: "2026",
      summary:
        "AI-first customer support operations console combining hybrid policy retrieval, prompt-injection guardrails, human approval gates, idempotency, and a reproducible 8-case eval suite.",
      problem:
        "High-stakes support automation fails when agents hallucinate policy windows, obey injected instructions inside tickets or KB documents, or execute irreversible refund/replacement actions without manager oversight.",
      architecture: [
        "Hybrid retrieval fusing SQLite FTS5 BM25 with TF-IDF cosine ranking over canonical policy docs",
        "Pre-model and doc-quarantine guardrails flagging adversarial KB entries (KB-ADVERSARIAL-001) without hiding official security policies",
        "Role-checked human approval gate enforcing 403 (non-manager), 409 (unapproved), 422 (policy/cap violation), and idempotent replay",
        "Zero seed-label leakage and ticket created_at-relative return (7d) and warranty (12m/18m) policy evaluation",
        "Interactive Red-Team Lab, draft review lifecycle, and non-blocking threadpool eval runs persisted in SQLite WAL",
      ],
      stack: ["Python 3.10+", "FastAPI", "SQLite FTS5 + WAL", "Docker", "REST / OpenAPI", "HTML/CSS/JS"],
      metrics: [
        { label: "Eval Suite", value: "8/8 PASS" },
        { label: "Automated Tests", value: "8/8 PASS" },
        { label: "Tool Catalog", value: "6 Tools" },
        { label: "RBAC Tiers", value: "3 Roles" },
      ],
      quickStart: "docker compose up --build",
      altCommand: "python scripts/demo_walkthrough.py",
      links: [
        { label: "GitHub Repository", href: "https://github.com/iHarshalDawande/TrustDesk", external: true, primary: true },
        { label: "README", href: "https://github.com/iHarshalDawande/TrustDesk/blob/main/README.md", external: true },
        { label: "Demo Walkthrough", href: "https://github.com/iHarshalDawande/TrustDesk/blob/main/DEMO_WALKTHROUGH.md", external: true },
      ],
    },
    {
      id: "bookmyshow-sql",
      index: "01",
      code: "DB-BMS",
      title: "BookMyShow SQL Design",
      subtitle: "BCNF MySQL 8.0 Schema & Query Design",
      category: "databases",
      categoryLabel: "Databases",
      status: "Verified Local",
      statusTone: "emerald",
      year: "2026",
      summary:
        "Production-oriented relational database architecture for a movie ticketing platform serving 7-day rolling theatre schedules with strict referential integrity and seat-level inventory.",
      problem:
        "Ticketing schemas often duplicate venue metadata, drift on seat availability across simultaneous shows, or run expensive full-table scans for chronological theatre schedule lookups.",
      architecture: [
        "10 normalized entities progressing cleanly from 1NF through BCNF (City, Theatre, Screen, Seat Layout, Movie, Language Format, Show, Customer, Booking, Show Seat)",
        "Surrogate PKs paired with natural unique constraints (booking_ref, email, phone) and explicit FK cascades",
        "Seat-level inventory separation: static screen SEAT_LAYOUT template instantiated per screening in SHOW_SEAT",
        "Composite index design tuned for 7-day rolling theatre schedules and chronological show queries",
        "Runnable verification script alongside Docker Compose MySQL 8.0 setup and seed dataset",
      ],
      stack: ["MySQL 8.0+", "SQL DDL/DML", "BCNF Normalization", "Indexing", "Docker Compose", "Python"],
      metrics: [
        { label: "Normalization", value: "1NF → BCNF" },
        { label: "Core Entities", value: "10 Tables" },
        { label: "Schedule Window", value: "7-Day" },
        { label: "Verification", value: "Local Script" },
      ],
      quickStart: "docker compose up --build",
      altCommand: "mysql -u root -p < schema.sql",
      links: [
        { label: "GitHub Repository", href: "https://github.com/iHarshalDawande/bookmyshow-sql-design", external: true, primary: true },
        { label: "Schema SQL", href: "https://github.com/iHarshalDawande/bookmyshow-sql-design/blob/main/schema.sql", external: true },
        { label: "Design Notes", href: "https://github.com/iHarshalDawande/bookmyshow-sql-design/blob/main/DESIGN.md", external: true },
      ],
    },
    {
      id: "smart-parking-lld",
      index: "02",
      code: "LLD-PK",
      title: "Smart Parking Lot LLD",
      subtitle: "Concurrency-Safe Object-Oriented Design",
      category: "backend-lld",
      categoryLabel: "Backend & LLD",
      status: "TypeScript / Node 20",
      statusTone: "amber",
      year: "2026",
      summary:
        "Extensible low-level design implementing strategy-based spot allocation, dynamic tiered pricing, and fine-grained concurrency control preventing double-bookings under simultaneous entries.",
      problem:
        "Parking systems under bursty arrival traffic suffer race conditions where two concurrent vehicles reserve the same spot, alongside rigid allocation and pricing logic that resists new spot types or peak rules.",
      architecture: [
        "Typed domain model: ParkingLot, Floor, ParkingSpot, Vehicle, ParkingTicket, PaymentTransaction with strict enums",
        "Strategy pattern for pluggable allocation (NearestSpotStrategy, LowestFloorFirstStrategy)",
        "Configurable hourly and tiered dynamic pricing per VehicleType with peak multipliers and flat-rate/lost-ticket handling",
        "Fine-grained concurrency control (atomic reservation / mutex queue) eliminating double-booking races",
        "Built-in Node 20 test runner suite including a 50+ concurrent entry stress test on a 20-spot lot",
      ],
      stack: ["TypeScript", "Node.js 20", "Strategy Pattern", "Mutex / Atomic Ops", "node:test", "UML / Mermaid"],
      metrics: [
        { label: "Stress Target", value: "50+ → 20" },
        { label: "Double-Bookings", value: "0 Allowed" },
        { label: "Strategies", value: "2 Pluggable" },
        { label: "Test Runner", value: "node:test" },
      ],
      quickStart: "npm test",
      altCommand: "npx tsc --noEmit",
      links: [
        { label: "GitHub Repository", href: "https://github.com/iHarshalDawande/smart-parking-lld", external: true, primary: true },
        { label: "README", href: "https://github.com/iHarshalDawande/smart-parking-lld/blob/main/README.md", external: true },
      ],
    },
    {
      id: "taskmaster-backend",
      index: "03",
      code: "API-TM",
      title: "TaskMaster Backend API",
      subtitle: "Collaborative Task Tracking Service",
      category: "backend-lld",
      categoryLabel: "Backend & LLD",
      status: "REST + WebSocket",
      statusTone: "emerald",
      year: "2026",
      summary:
        "Full-featured collaborative task management API with JWT auth, team RBAC, task filtering/search/pagination, comments & attachments, live WebSocket broadcasts, and structured AI task breakdowns.",
      problem:
        "Engineering teams need real-time task state synchronization with strict role boundaries and zero-friction local verification—without forcing every reviewer to spin up external databases or paid LLM keys.",
      architecture: [
        "JWT authentication (register, login, refresh/me) with scrypt password hashing and profile management",
        "Team-scoped RBAC (OWNER, ADMIN, MEMBER) returning explicit 403 Forbidden responses on unauthorized mutations",
        "Repository abstraction backed by Prisma/PostgreSQL schema for production plus an immediate zero-dep runtime adapter",
        "Live WebSocket event broadcasts for task created, updated, assigned, and commented transitions",
        "POST /api/tasks/ai-generate behind a swappable provider interface (deterministic offline default + optional LLM env hook)",
      ],
      stack: ["Node.js 20", "TypeScript", "PostgreSQL / Prisma", "WebSockets", "JWT / RBAC", "OpenAPI 3"],
      metrics: [
        { label: "Capabilities", value: "14 Core" },
        { label: "RBAC Roles", value: "3 Tiers" },
        { label: "Realtime", value: "WebSocket" },
        { label: "Spec Format", value: "OpenAPI 3" },
      ],
      quickStart: "npm test",
      altCommand: "docker compose up --build",
      links: [
        { label: "GitHub Repository", href: "https://github.com/iHarshalDawande/taskmaster-backend", external: true, primary: true },
        { label: "OpenAPI Spec", href: "https://github.com/iHarshalDawande/taskmaster-backend/blob/main/openapi.json", external: true },
        { label: "Prisma Schema", href: "https://github.com/iHarshalDawande/taskmaster-backend/blob/main/prisma/schema.prisma", external: true },
      ],
    },
    {
      id: "zepto-discovery",
      index: "04",
      code: "PM-ZEP",
      title: "Zepto On-Demand Printing",
      subtitle: "0-to-1 Product Discovery Case Study",
      category: "product-strategy",
      categoryLabel: "Product Strategy",
      status: "Interactive Deck",
      statusTone: "amber",
      year: "2026",
      summary:
        "End-to-end 0-to-1 product discovery exploring 10-minute document, photo, and academic printing fulfilled from Zepto dark stores—spanning market sizing, JTBD, MVP PRD, privacy model, and unit economics.",
      problem:
        "Time-sensitive printing (assignments, boarding passes, legal/govt filings) forces urban users into unreliable neighborhood shops or delayed couriers, while quick-commerce dark stores seek higher-margin basket attach opportunities.",
      architecture: [
        "Bottom-up India quick-commerce printing TAM/SAM/SOM model with explicit, labeled assumptions",
        "Competitor teardown (Blinkit Print, local print shops, Printo, campus kiosks) and 2x2 positioning map",
        "Structured personas, JTBD canvas, Opportunity Solution Tree, and prioritized MVP vs Fast-Follow scope",
        "Dark-store fulfillment constraints plus automatic post-print document deletion security model",
        "Per-order unit economics (AOV, consumables, capex amortization, rider allocation, break-even daily orders) & sensitivity table",
      ],
      stack: ["Product Discovery", "JTBD Canvas", "PRD & Metrics", "Unit Economics", "Experiment Plan", "HTML Slide Deck"],
      metrics: [
        { label: "Case Study Docs", value: "04 Core" },
        { label: "Slide Deck", value: "~10 Slides" },
        { label: "Walkthrough", value: "3-Min Script" },
        { label: "Assumptions", value: "Transparent" },
      ],
      quickStart: "python -m http.server 8080",
      altCommand: "Open deck/index.html in zepto-product-discovery",
      links: [
        { label: "Interactive Deck", href: "https://github.com/iHarshalDawande/zepto-product-discovery/blob/main/deck/index.html", external: true, primary: true },
        { label: "GitHub Repository", href: "https://github.com/iHarshalDawande/zepto-product-discovery", external: true },
        { label: "Unit Economics", href: "https://github.com/iHarshalDawande/zepto-product-discovery/blob/main/docs/04-unit-economics.md", external: true },
        { label: "Loom Script", href: "https://github.com/iHarshalDawande/zepto-product-discovery/blob/main/loom-script.md", external: true },
      ],
    },
    {
      id: "stripe-docs-ai",
      index: "05",
      code: "AI-STR",
      title: "Stripe Docs AI Strategy",
      subtitle: "Developer Copilot & Unit Economics",
      category: "product-strategy",
      categoryLabel: "Product Strategy",
      status: "Interactive Deck",
      statusTone: "emerald",
      year: "2026",
      summary:
        "AI Product Strategy concept note for a grounded Stripe developer documentation assistant—pairing version-aware RAG architecture, build-vs-buy analysis, and a runnable Python cost model.",
      problem:
        "Integrating payment APIs across shifting API versions and SDK languages causes high developer friction. Naive LLM chat assistants erode trust by hallucinating deprecated parameters or leaking unverified snippets.",
      architecture: [
        "Developer DX friction analysis across startup integrators, enterprise architects, and integration maintainers",
        "Version-aware hybrid BM25 + vector RAG pipeline over OpenAPI specs, docs, and SDKs with metadata filtering",
        "Citation verification, abstention thresholds, prompt-injection checks, and secret-leakage guardrails",
        "Structured Build vs Buy vs Hybrid scoring matrix across latency, version control, citation fidelity, TCO, and time-to-market",
        "Zero-dependency Python cost model simulating token budgets, semantic caching, model routing tiering, and support deflection ROI",
      ],
      stack: ["AI Product Strategy", "RAG Architecture", "Build vs Buy", "Python 3.14", "Cost Modeling", "HTML Slide Deck"],
      metrics: [
        { label: "Scale Scenarios", value: "100K–5M/mo" },
        { label: "Cost Script", value: "Python CLI" },
        { label: "Strategy Docs", value: "04 Core" },
        { label: "Deck Format", value: "Standalone" },
      ],
      quickStart: "python scripts/cost_model.py",
      altCommand: "Open deck/index.html in stripe-docs-ai-strategy",
      links: [
        { label: "Interactive Deck", href: "https://github.com/iHarshalDawande/stripe-docs-ai-strategy/blob/main/deck/index.html", external: true, primary: true },
        { label: "GitHub Repository", href: "https://github.com/iHarshalDawande/stripe-docs-ai-strategy", external: true },
        { label: "RAG Architecture", href: "https://github.com/iHarshalDawande/stripe-docs-ai-strategy/blob/main/docs/02-rag-architecture.md", external: true },
        { label: "Cost Model Doc", href: "https://github.com/iHarshalDawande/stripe-docs-ai-strategy/blob/main/docs/04-unit-economics.md", external: true },
      ],
    },
  ];

  root.PORTFOLIO_META = PORTFOLIO_META;
  root.PORTFOLIO_CATEGORIES = PORTFOLIO_CATEGORIES;
  root.ENGINEERING_STANDARDS = ENGINEERING_STANDARDS;
  root.PORTFOLIO_PROJECTS = PORTFOLIO_PROJECTS;
})(typeof window !== "undefined" ? window : globalThis);
