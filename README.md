# Harshal Dawande — Portfolio Showcase Site

A zero-dependency static showcase website styled in a **Precision Ledger** daylight aesthetic, unifying six projects across AI Systems, Backend & LLD, Relational Databases, and AI Product Strategy.

## Indexed Projects

| Index | Code | Project | Discipline | Link |
| :---: | :---: | :--- | :--- | :--- |
| `00` | `TD-OPS` | **TrustDesk** — AI Support Operations Agent | AI Systems | [GitHub](https://github.com/iHarshalDawande/TrustDesk) · `../TrustDesk` |
| `01` | `DB-BMS` | **BookMyShow SQL Design** — BCNF MySQL 8.0 Schema | Databases | `../01-bookmyshow-sql-design` |
| `02` | `LLD-PK` | **Smart Parking Lot LLD** — Concurrency-Safe Design | Backend & LLD | `../02-smart-parking-lld` |
| `03` | `API-TM` | **TaskMaster Backend API** — REST + WebSocket Service | Backend & LLD | `../03-taskmaster-backend` |
| `04` | `PM-ZEP` | **Zepto On-Demand Printing** — 0-to-1 Discovery | Product Strategy | `../04-zepto-product-discovery` |
| `05` | `AI-STR` | **Stripe Docs AI Strategy** — RAG & Unit Economics | Product Strategy | `../05-stripe-docs-ai-strategy` |

## Features

- **Zero Build Step:** Pure HTML, CSS, and vanilla JavaScript (`index.html`, `styles.css`, `app.js`, `data/projects.js`). Opens directly in a browser or serves from any static host.
- **Filterable Project Index:** Instant category filtering (`All Projects`, `AI Systems`, `Backend & LLD`, `Databases`, `Product Strategy`) with live entry counts.
- **Interactive Dossier Drawer:** Accessible slide-over modal with problem statement, architecture highlights, tech stack tags, key metrics, copyable quick-start commands, and direct links to GitHub, local docs, and interactive HTML decks.
- **Keyboard Navigation:** `Esc` closes the drawer, `ArrowLeft` / `ArrowRight` step across projects, and focus stays trapped inside the open dialog before returning to the trigger button.
- **Responsive Layout:** Desktop ledger grid collapsing cleanly to single-column mobile (`390x844`) with zero horizontal overflow.

## Local Preview

Serve from the parent `portfolio/` directory so relative links to sibling projects and interactive decks resolve seamlessly:

```bash
cd ..
python -m http.server 8080
```

Then open [http://localhost:8080/06-portfolio-showcase-site/](http://localhost:8080/06-portfolio-showcase-site/).

## Syntax Check

```bash
node --check data/projects.js
node --check app.js
```

## Project Structure

```text
06-portfolio-showcase-site/
├── index.html          # Semantic layout, hero, standards strip, filterable grid, modal shell
├── styles.css          # Precision Ledger daylight design tokens and responsive rules
├── app.js              # Filtering, modal rendering, clipboard copy, keyboard navigation
├── data/
│   └── projects.js     # Structured metadata catalog for all 6 portfolio projects
├── .gitignore
└── README.md
```

## Deployment

Compatible out of the box with **GitHub Pages**, **Vercel**, or **Netlify** with no build command and output directory set to `.`.
