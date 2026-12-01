# Team & Agent Working Agreements (`skills.md`)

| Field | Value |
| :--- | :--- |
| **Owner** | Member C |
| **Applies To** | All team members (A, B, C, D) and any AI coding assistants working in this repository |
| **Rule Authority** | Enforces [`intent.md`](intent.md), [`spec.md`](spec.md), [`GLOSSARY.md`](GLOSSARY.md), and [`ADR 0001`](docs/adr/0001-on-device-storage.md) |

---

## 1. Language & Vocabulary Rules

- **BM-First, Single Codebase:** All UI copy defaults to Bahasa Melayu (`BM`). English (`EN`) is a runtime toggle backed by one shared `i18n` dictionary — **never** duplicate screens or fork components for English.
- **Strict Glossary Adherence:** Use the exact domain terms from [`GLOSSARY.md`](GLOSSARY.md) across code, UI, commits, and docs. Do not invent synonyms (never call `Hasil Hari Ini` "revenue" or "profit", and never call `Customer` "Real User").

---

## 2. Architecture & Scope Guardrails

- **Zero Backend:** No servers, no databases, no Google Apps Script, and no external APIs that receive user or order data (see [`ADR 0001`](docs/adr/0001-on-device-storage.md)).
- **Strict v1 Scope:** Do not add features listed under **Non-Goals** in [`intent.md`](intent.md) (inventory, WhatsApp integration, reminders, analytics, export, or extra payment states) without an explicit team decision and a new ADR.
- **Minimal Data Shape:** Keep the `Order` form strictly to the 5 user-facing fields (`customerName`, `item`, `amount`, `paymentState`, `date`) plus internal `id`.

---

## 3. Privacy & Security Non-Negotiables

> [!CAUTION]
> **Hard Prohibition (Terms 16.2):** Never write, log, hardcode, or commit any of the following anywhere in the repository, test fixtures, screenshots, or demo recordings:
> - Secrets, tokens, or API keys
> - Financial-account data (bank names, account numbers, e-wallet IDs, imported balances)
> - Customer phone numbers or home addresses

---

## 4. Ownership & Async Collaboration

Because our 4-person team works **1–2 hrs/day in non-overlapping shifts**, discipline keeps everyone unblocked:

- **One Owner per Area:** Respect the ownership matrix in [`plan.md`](plan.md). Do not edit files outside your assigned area without coordinating with that owner first.
- **Small, Self-Contained Changes:** Keep edits focused and leave clear notes in your commit body if another teammate depends on your change in the next shift.

---

## 5. Git & Commit Standard

Use **Conventional Commits** (`<type>: <concise imperative summary>`):

| Type | When to Use | Example |
| :--- | :--- | :--- |
| `feat` | User-facing feature or core action | `feat: implement idempotent mark-paid action` |
| `fix` | Bug fix (logic, MYT date, rounding, UI) | `fix: use local MYT date instead of UTC ISO string` |
| `ref` | Code refactor without behavior change | `ref: isolate localStorage read/write into storage adapter` |
| `docs` | Process artifacts, README, ADR updates | `docs: update review.md with 3 Dec baseline timings` |
| `test` | Automated or verification test additions | `test: add sen rounding precision tests for Hasil Hari Ini` |
| `chore` | Tooling, config, PWA manifest/build setup | `chore: add webmanifest and offline service worker` |
| `style` | Styling, layout, spacing, contrast polish | `style: increase mobile tap targets to 44px minimum` |
| `perf` | Load-time or offline caching optimization | `perf: precache app shell assets in service worker` |

> [!IMPORTANT]
> **Always-Deployable Invariant:** Every commit pushed to the deployment branch must leave the static PWA building cleanly and working on GitHub Pages. Never leave broken code at the end of a shift.

---

## 6. Definition of Done (Before Pushing Code)

- [ ] Works on a mobile viewport (`360px–430px`) with no horizontal scroll and `>= 44px` tap targets.
- [ ] Works offline after initial load (Service Worker + `localStorage` intact on reload).
- [ ] Both `BM` and `EN` modes render cleanly with no missing keys or broken layout.
- [ ] No console errors, no network calls with user data, and no secrets/PII anywhere in the diff.
- [ ] Matches [`spec.md`](spec.md) rules (non-overwriting add, idempotent mark-paid, MYT date, accurate sen total).

---

**Related Artifacts:** [Plan](plan.md) · [Glossary](GLOSSARY.md) · [Spec](spec.md) · [Verifier](verifier.md)
