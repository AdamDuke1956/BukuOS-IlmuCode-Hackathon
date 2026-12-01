# IlmuCode Hackathon (1–8 Dec 2026)

> **Offline-first, Bahasa Melayu-first order-to-takings PWA ledger for a Malaysian home food seller.**

Repository scaffold and system documentation for our IlmuCode Hackathon Build. Project planning artifacts are complete; application implementation begins once the live skeleton is set up (1–2 Dec).

---

## Project Snapshot

| Attribute | Details |
| :--- | :--- |
| **Hackathon Window** | 1–8 Dec 2026 (~42 person-hours across 4 team members) |
| **Target User (`Real User`)** | Home food seller outside the team (`UNKNOWN` — **Hard Stop: 3 Dec 2026**) |
| **Core Loop (3 Actions)** | `Tambah Pesanan` (Add Order) → `Tanda Sudah Bayar` (Mark Paid) → `Hari Ini` (`Hasil Hari Ini` + `Belum Bayar` count) |
| **Architecture** | Static offline-first PWA · On-device `localStorage` · Zero backend ([`ADR 0001`](docs/adr/0001-on-device-storage.md)) |
| **Language** | Bahasa Melayu (`BM`) first with English (`EN`) runtime toggle |
| **Hosting & Uptime** | GitHub Pages · Live URL active through **14 Dec 2026** |
| **SDG Alignment** | **SDG 8** (Decent Work & Economic Growth) — earned only via Real User before/after timing |

---

## System & Process Artifacts

### Product & Architecture
| Artifact | Purpose | Owner |
| :--- | :--- | :---: |
| [`intent.md`](intent.md) | Problem statement, Real User profile, target outcome, SDG 8 standard, v1 non-goals, and Terms 16.1/16.2 constraints | Member C |
| [`spec.md`](spec.md) | `Order` schema (5 user fields + internal `id`), 2-state payment machine, MYR/MYT rules, and test matrix (`T1–T8`) | Member C |
| [`design.md`](design.md) | User flow diagram, mobile wireframes (`Hari Ini` & `Tambah Pesanan`), canonical BM/EN copy dictionary, and deployment plan | Members B, A, C |
| [`docs/adr/0001-on-device-storage.md`](docs/adr/0001-on-device-storage.md) | Architecture Decision Record: `localStorage` adapter + static PWA vs. alternatives | Member C |
| [`GLOSSARY.md`](GLOSSARY.md) | Single canonical vocabulary (BM/EN) and "do not use" synonym guardrails | Member C |

### Execution & Working Agreements
| Artifact | Purpose | Owner |
| :--- | :--- | :---: |
| [`plan.md`](plan.md) | Day-by-day schedule (1–8 Dec), visual timeline, ownership matrix, **3 Dec Hard Stop**, and risk register | Joint (A–D) |
| [`skills.md`](skills.md) | Working agreements for teammates and coding agents (BM-first, scope locks, commits, Definition of Done) | Member C |

### Evidence & Submission Readiness
| Artifact | Purpose | Owner |
| :--- | :--- | :---: |
| [`review.md`](review.md) | `<= 2 min` demo run-of-show script, Real User interview timing worksheet, Proof-of-Use log, and open risks | Member D |
| [`verifier.md`](verifier.md) | Pre-submission compliance & release gate mapping Terms 7 / 9.1 / 9.1.4 / 11.1 / 16.1 / 16.2 | Member C (Joint sign-off) |

---

## Repository Guidelines

- **Conventional Commits:** Prefix all commits with `feat`, `fix`, `ref`, `docs`, `test`, `chore`, `style`, or `perf` per [`skills.md`](skills.md). Every commit must keep the PWA deployable.
- **Zero Sensitive Data (Terms 16.2):** Never commit secrets, API keys, bank/financial-account data, or customer phone numbers — including in mock data or screenshots.
- **Visibility & Judging Access:** Standard GitHub Free plans require a **public** repository for GitHub Pages. If kept private during initial setup on a plan supporting private Pages, ensure the judging account is explicitly added before the **7 Dec** gate in [`verifier.md`](verifier.md). Treat the repo as public from Day 1 regardless.
