<div align="center">

# Buku555 Digital

**Offline-first, Bahasa Melayu-first order-to-takings PWA ledger for a Malaysian home food seller.**

[![Stack](https://img.shields.io/badge/Stack-React_19_%C2%B7_Vite_6-333?style=flat-square)](#-quick-start)
[![Storage](https://img.shields.io/badge/Storage-localStorage-333?style=flat-square)](docs/adr/0001-on-device-storage.md)

</div>

> **On-device only.** All records live in this browser's `localStorage` - no backend, no account, no sync. Clear site data and the ledger is gone; export first.

---

## 🚀 Quick start

```bash
npm --prefix app install   # once
npm run dev
```

---
## 📁Project Structure

- `app/` — Vite PWA source. Run `npm` commands (`dev`, `test`, `check`, `build`) here, or use the root shim `package.json` which delegates to `app/`.
- `docs/` — spec, design, glossary, ADRs, and process artifacts.
- `README.md` — this file, at repo root.

---

## 📚 Artifacts

| Artifact | Purpose |
| :--- | :--- |
| [`intent.md`](docs/intent.md) | Problem statement, Real User profile, target outcome, v1 non-goals, Terms 16.1/16.2 constraints |
| [`spec.md`](docs/spec.md) | `Order` schema, 2-state payment machine, MYR/MYT rules, test matrix `T1–T8` |
| [`design.md`](docs/design.md) | User flow, mobile wireframes, canonical BM/EN copy, deployment plan |
| [`docs/adr/0001-on-device-storage.md`](docs/adr/0001-on-device-storage.md) | `localStorage` adapter + static PWA vs. alternatives |
| [`docs/adr/0002-export-import.md`](docs/adr/0002-export-import.md) | User-initiated JSON/CSV export/import |
| [`docs/adr/0003-costs-and-roi.md`](docs/adr/0003-costs-and-roi.md) | Cost tracking and ROI scope (v1.1) |
| [`GLOSSARY.md`](docs/GLOSSARY.md) | Canonical BM/EN vocabulary and synonym guardrails |
| [`plan.md`](docs/plan.md) | Day-by-day schedule, ownership matrix, 3 Dec hard stop, risk register |
| [`skills.md`](docs/skills.md) | Working agreements and Definition of Done |
| [`review.md`](docs/review.md) | Demo run-of-show, Real User timing worksheet, Proof-of-Use log |
| [`verifier.md`](docs/verifier.md) | Pre-submission compliance gate (Terms 7 / 9.1 / 9.1.4 / 11.1 / 16.1 / 16.2) |
| [`improvements.md`](docs/improvements.md) | Minute review findings for UI, deployment, and workflow, with severity, effort, and owner per item |
| [`adb-wireless.md`](docs/adb-wireless.md) | Wireless ADB pair, connect, and reverse steps for testing the dev server on a real Android phone |

---

## ⚠️ Limitation

- No sync or multi-device use : each browser holds its own ledger.
- Clearing site data wipes the ledger; export first.
- Export/import is manual, user-initiated JSON/CSV.

---

## 🧭 Repository Guidelines

- **Conventional Commits:** Prefix every commit with `feat`, `fix`, `ref`, `docs`, `test`, `chore`, `style`, or `perf` per [`skills.md`](docs/skills.md); every commit keeps the PWA deployable.
- **Zero Sensitive Data (Terms 16.2):** Never commit secrets, API keys, bank/financial-account data, or customer phone numbers — including in mock data or screenshots.
- **Visibility & Judging Access:** GitHub Free needs a **public** repo for GitHub Pages. If private during setup, add the judging account before the **7 Dec** gate in [`verifier.md`](docs/verifier.md).

---

<div align="center">

Built for ILMUcode Hackathon: Jom Bina by Team Zero-Day Levelling : Danial Aiman, Ilhan Nurizzwan, Nur Sarah Aina, Arshadah Farhana 

</div>
