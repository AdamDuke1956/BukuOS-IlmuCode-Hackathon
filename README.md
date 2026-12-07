# IlmuCode Hackathon (1–8 Dec 2026)

> **Offline-first, Bahasa Melayu-first order-to-takings PWA ledger for a Malaysian home food seller.**

Repository scaffold and system documentation for our IlmuCode Hackathon Build. Project planning artifacts are complete; application implementation begins once the live skeleton is set up (1–2 Dec).

## Repository Layout

- `app/` — Vite PWA source. Run `npm` commands (`dev`, `test`, `check`, `build`) here, or use the root shim `package.json` which delegates to `app/`.
- `docs/` — spec, design, glossary, ADRs, and process artifacts.
- `README.md` — this file, at repo root.

---

## Project Snapshot
| Attribute | Details |
| --- | --- |
| **Hackathon Window** | 1–8 Dec 2026 (~42 person-hours across 4 team members) |
| **Target User (`Real User`)** | **Ali**, owner of a home food seller shop, outside the team |
| **Core Loop (3 Actions)** | `Tambah Pesanan` (Add Order) → `Tanda Sudah Bayar` (Mark Order Paid) → `Hari Ini` (Today: `Hasil Hari Ini` / Today's Takings + `Belum Bayar` / Unpaid Count) |
| **Architecture** | Static offline-first PWA; on-device `localStorage`; zero backend ([`ADR 0001`](docs/adr/0001-on-device-storage.md)); user-initiated JSON/CSV export/import; cost log + ROI (v1.1) |
| **Language** | Bahasa Melayu (`BM`) first, with an English (`EN`) runtime toggle |
| **Hosting & Uptime** | GitHub Pages; live URL active through **14 Dec 2026** |
| **SDG Alignment** | **SDG 8** (Decent Work & Economic Growth); earned only via Real User before-and-after timing |


---

## System & Process Artifacts

### Product & Architecture
| Artifact | Purpose |
| :--- | :--- | 
| [`intent.md`](docs/intent.md) | Problem statement, Real User profile, target outcome, SDG 8 standard, v1 non-goals, and Terms 16.1/16.2 constraints | 
| [`spec.md`](docs/spec.md) | `Order` schema (5 user fields + internal `id`), 2-state payment machine, MYR/MYT rules, and test matrix (`T1–T8`) | 
| [`design.md`](docs/design.md) | User flow diagram, mobile wireframes (`Hari Ini` & `Tambah Pesanan`), canonical BM/EN copy dictionary, and deployment plan | 
| [`docs/adr/0001-on-device-storage.md`](docs/adr/0001-on-device-storage.md) | Architecture Decision Record: `localStorage` adapter + static PWA vs. alternatives | 
| [`docs/adr/0002-export-import.md`](docs/adr/0002-export-import.md) | Architecture Decision Record: user-initiated JSON/CSV export/import | 
| [`docs/adr/0003-costs-and-roi.md`](docs/adr/0003-costs-and-roi.md) | Cost tracking and ROI scope decision (v1.1) | 
| [`GLOSSARY.md`](docs/GLOSSARY.md) | Single canonical vocabulary (BM/EN) and "do not use" synonym guardrails | 

### Execution & Working Agreements
| Artifact | Purpose | 
| :--- | :--- |
| [`plan.md`](docs/plan.md) | Day-by-day schedule (1–8 Dec), visual timeline, ownership matrix, **3 Dec Hard Stop**, and risk register | 
| [`skills.md`](docs/skills.md) | Working agreements for teammates and coding agents (BM-first, scope locks, commits, Definition of Done) | 

### Evidence & Submission Readiness
| Artifact | Purpose |
| :--- | :--- | 
| [`review.md`](docs/review.md) | `<= 2 min` demo run-of-show script, Real User interview timing worksheet, Proof-of-Use log, and open risks | 
| [`verifier.md`](docs/verifier.md) | Pre-submission compliance & release gate mapping Terms 7 / 9.1 / 9.1.4 / 11.1 / 16.1 / 16.2 | 

---

## Repository Guidelines

- **Conventional Commits:** Prefix all commits with `feat`, `fix`, `ref`, `docs`, `test`, `chore`, `style`, or `perf` per [`skills.md`](docs/skills.md). Every commit must keep the PWA deployable.
- **Zero Sensitive Data (Terms 16.2):** Never commit secrets, API keys, bank/financial-account data, or customer phone numbers — including in mock data or screenshots.
- **Visibility & Judging Access:** Standard GitHub Free plans require a **public** repository for GitHub Pages. If kept private during initial setup on a plan supporting private Pages, ensure the judging account is explicitly added before the **7 Dec** gate in [`verifier.md`](docs/verifier.md). Treat the repo as public from Day 1 regardless.
