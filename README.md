# Harshal Dawande — Portfolio Showcase Site

[![CI](https://github.com/iHarshalDawande/portfolio-showcase-site/actions/workflows/ci.yml/badge.svg)](https://github.com/iHarshalDawande/portfolio-showcase-site/actions/workflows/ci.yml)
![License: MIT](https://img.shields.io/badge/License-MIT-117A4B?style=flat-square)
![Last Commit](https://img.shields.io/github/last-commit/iHarshalDawande/portfolio-showcase-site?style=flat-square&color=1858D6)
![JavaScript](https://img.shields.io/badge/JS-Zero%20External%20Deps-b45309?style=flat-square)
![Projects](https://img.shields.io/badge/Portfolio-06%20Repositories-0f766e?style=flat-square)

> **In Plain English:** A fast, single-page front door that lets anyone browse all six of my engineering and AI product projects — with interactive diagrams, filters, and direct GitHub links.

> **Why I Built This & Trade-offs (Hiring Managers):** Rather than burying work behind a heavy framework build, I shipped a **zero-dependency static site** in a calm **Precision Ledger** aesthetic so reviewers load it instantly on desktop or mobile, inspect each project's architecture diagram inline, and jump straight to live code or decks. **Next:** enable GitHub Pages and add live demo badges as hosted endpoints come online.

A zero-dependency static showcase website styled in a **Precision Ledger** daylight aesthetic, unifying six engineering and AI product-strategy repositories with tailored **inline SVG architecture diagrams**, filterable indexing, keyboard-accessible dossier modals, and crisp print export.

---

## Portfolio Architecture Map

```mermaid
flowchart LR
    %% Portfolio showcase routes into 4 core disciplines covering 6 standalone repos
    HUB["06 Portfolio Showcase Site"]
    AI["AI Systems"]
    BE["Backend and LLD"]
    DB["Databases"]
    PM["Product Strategy"]

    TD["00 TrustDesk: Guardrails and Evals"]
    PK["02 Smart Parking: Concurrency LLD"]
    TM["03 TaskMaster: REST and WebSocket API"]
    BMS["01 BookMyShow: BCNF MySQL Schema"]
    ZEP["04 Zepto Print: 0-to-1 Discovery Deck"]
    STR["05 Stripe Docs: Hybrid RAG Cost Model"]

    HUB --> AI
    HUB --> BE
    HUB --> DB
    HUB --> PM

    AI --> TD
    BE --> PK
    BE --> TM
    DB --> BMS
    PM --> ZEP
    PM --> STR
```

---

## Indexed Repositories

| Index | Code | Project | Discipline | Diagram in Dossier | Link |
| :---: | :---: | :--- | :--- | :--- | :--- |
| `00` | `TD-OPS` | **TrustDesk** — AI Support Operations Agent | AI Systems | Guardrail & Approval Pipeline | [GitHub](https://github.com/iHarshalDawande/TrustDesk) |
| `01` | `DB-BMS` | **BookMyShow SQL Design** — BCNF MySQL 8.0 Schema | Databases | BCNF Schema & Covering Index | [GitHub](https://github.com/iHarshalDawande/bookmyshow-sql-design) |
| `02` | `LLD-PK` | **Smart Parking Lot LLD** — Concurrency-Safe Design | Backend & LLD | Two-Phase Lock & Rollback Flow | [GitHub](https://github.com/iHarshalDawande/smart-parking-lld) |
| `03` | `API-TM` | **TaskMaster Backend API** — REST + WebSocket Service | Backend & LLD | HTTP + WebSocket + AI Architecture | [GitHub](https://github.com/iHarshalDawande/taskmaster-backend) |
| `04` | `PM-ZEP` | **Zepto On-Demand Printing** — 0-to-1 Discovery | Product Strategy | Dark-Store Print Pod Flow | [GitHub](https://github.com/iHarshalDawande/zepto-product-discovery) |
| `05` | `AI-STR` | **Stripe Docs AI Strategy** — RAG & Unit Economics | Product Strategy | Hybrid RAG & Model Router Flow | [GitHub](https://github.com/iHarshalDawande/stripe-docs-ai-strategy) |

---

## Features

| Capability | Implementation |
| :--- | :--- |
| **Zero Build Step** | Pure HTML, CSS, and vanilla JavaScript — zero npm runtime packages or bundlers |
| **Inline SVG Diagrams** | Six bespoke architecture diagrams rendered via `createElementNS` inside the dossier modal with legend & accessible `<title>` |
| **Filterable Project Index** | Instant filtering across `All`, `AI Systems`, `Backend & LLD`, `Databases`, and `Product Strategy` with live tabular counts |
| **Accessible Dossier Modal** | `Esc` closes, `ArrowLeft`/`ArrowRight` step across entries, Tab focus trap, focus restoration, and clipboard quick-start copy |
| **Responsive & Print Ready** | Clean desktop grid collapsing to single-column mobile (`390x844`, zero horizontal overflow), `prefers-reduced-motion`, and `@media print` rules |

---

## Local Preview

Serve directly from this directory:

```bash
python -m http.server 8080
```

Open [http://localhost:8080/](http://localhost:8080/).

---

## Verification

```bash
node --check data/projects.js
node --check app.js
```

---

## Project Structure

```text
06-portfolio-showcase-site/
├── index.html          # Semantic layout, hero snapshot, standards strip, filterable grid, modal shell
├── styles.css          # Precision Ledger daylight tokens, SVG diagram frame, responsive & print styles
├── app.js              # Filtering, inline SVG architecture renderer, clipboard copy, keyboard nav
├── data/
│   └── projects.js     # Structured metadata catalog for all 6 portfolio repositories
├── .gitignore
└── README.md
```

---

## Deployment

Deploy directly on **GitHub Pages**, **Vercel**, or **Netlify** with **no build command** and output directory set to `.`.
