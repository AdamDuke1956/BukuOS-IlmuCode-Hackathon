# Week Execution Plan (1–8 Dec 2026)

| Field | Value |
| :--- | :--- |
| **Owner** | Joint (Members A, B, C, D) |
| **Window** | 1–8 Dec 2026 (7 active build days + submission morning) |
| **Team Capacity** | 4 people × 1–2 hrs/day, non-overlapping shifts (~42 person-hours total) |
| **Critical Gate** | **3 Dec HARD STOP** — confirm Real User & consent |
| **Deadline Conflict** | **Open:** resolve `11:59 AM` vs `12:00 PM MYT` on 8 Dec (Terms 7 vs. 9.1) — confirm by 2 Dec and treat `11:59 AM MYT` as the safe internal cutoff until confirmed |

---

## 1. Execution Timeline

```mermaid
flowchart LR
    D12["1-2 Dec: Setup & Live Skeleton"] --> D3["3 Dec: HARD STOP (Real User + Consent)"]
    D3 --> D45["4-5 Dec: Build & Real Field Use"]
    D45 --> D6["6 Dec: Demo Video & Proof of Use"]
    D6 --> D7["7 Dec: Verifier Gate & Bug Freeze"]
    D7 --> D8["8 Dec: Submit Before MYT Cutoff"]
```

---

## 2. Team Ownership Matrix

Per [`skills.md`](skills.md), each area and artifact has **one primary owner** to prevent merge conflicts across non-overlapping shifts.

| Owner | Primary Scope | Owned Files / Deliverables |
| :---: | :--- | :--- |
| **Member A** | **PWA Core & Deployment** | Application data model, `localStorage` adapter, **Three Core Actions** logic, offline Service Worker + `manifest.webmanifest`, GitHub Pages deployment |
| **Member B** | **BM-First UI & EN Toggle** | `Hari Ini` and `Tambah Pesanan` screens, single-codebase `i18n` (`BM` / `EN`) dictionary, mobile responsiveness, touch targets & WCAG AA contrast |
| **Member C** | **Process, Spec & Governance** | [`README.md`](README.md), [`intent.md`](intent.md), [`design.md`](design.md), [`spec.md`](spec.md), [`skills.md`](skills.md), [`GLOSSARY.md`](GLOSSARY.md), [`docs/adr/0001-on-device-storage.md`](docs/adr/0001-on-device-storage.md), [`verifier.md`](verifier.md) |
| **Member D** | **Real User Evidence & Demo** | [`review.md`](review.md), Real User interview & before/after timing capture, consent statement, dated field screenshots, `<= 2 min` demo video |
| **Joint (A–D)** | **Planning & Sign-Off** | [`plan.md`](plan.md), Real User onboarding (3 Dec), final [`verifier.md`](verifier.md) pre-submission sign-off (7 Dec) |

---

## 3. Day-by-Day Milestones & Exit Gates

| Dates | Phase | Concrete Deliverables | Owner(s) | Exit Gate |
| :--- | :--- | :--- | :---: | :--- |
| **1–2 Dec** | **Foundation & Skeleton** | - Repo initialized with all process artifacts committed<br>- Resolve Terms 7 vs. 9.1 deadline conflict (`11:59 AM` vs `12:00 PM MYT`) and identify judging account<br>- Deploy minimal static PWA skeleton to GitHub Pages | C, A, Joint | Live URL opens on a mobile phone; all artifacts aligned |
| **3 Dec** | **HARD STOP — Real User Onboarding** | - Replace `UNKNOWN` with confirmed Real User (name/initials)<br>- Obtain explicit recording/screenshot consent (Terms 16.1)<br>- Measure **Before** timings (WhatsApp + notes workflow)<br>- Confirm she will use the Build on her phone across the week | D, Joint | Named Real User + consent logged in [`review.md`](review.md) + baseline timing recorded |
| **4–5 Dec** | **Core Build & Real Field Use** | - Implement data model, `localStorage` adapter, offline SW, and **Three Core Actions** (`Tambah Pesanan`, `Tanda Sudah Bayar`, `Hari Ini`)<br>- Implement BM-first UI + EN toggle + mandatory takings disclaimer<br>- Real User enters first genuine daily orders on her phone | A, B, D | All test cases `T1–T8` in [`spec.md`](spec.md) pass offline on a phone in `< 60s`; real orders recorded |
| **6 Dec** | **Evidence & Demo Capture** | - Capture **After** timings with Real User on the same tasks<br>- Collect dated phone screenshots + consent statement<br>- Record & edit `<= 2 min` demo video (BM or EN) following [`review.md`](review.md)<br>- Sanitize all visuals (zero phone numbers / bank details) | D (support: A, B) | Video `<= 2:00` exported; all Proof-of-Use links filled in [`review.md`](review.md) |
| **7 Dec** | **Verification & Blocker Freeze** | - Run full [`verifier.md`](verifier.md) compliance checklist jointly<br>- **Feature freeze:** fix release blockers only<br>- Confirm repo visibility / judging account access and offline URL stability | C, Joint | 100% of [`verifier.md`](verifier.md) boxes checked and signed off by A–D |
| **8 Dec** | **Submission** | - Final sanity check on live URL, demo video, and repo access<br>- Submit package **at least 60 minutes before** the confirmed MYT deadline | Joint | Submission receipt confirmed; keep GitHub Pages live until **14 Dec 2026** |

> [!CAUTION]
> **3 Dec Hard Stop Rule:** If the Real User is still `UNKNOWN` on **3 Dec**, **stop all feature work immediately**. All four team members switch to finding, confirming, and consenting a Real User before writing another line of feature code.

---

## 4. Risk Register & Mitigations

| Risk | Severity | Impact | Mitigation Plan | Owner |
| :--- | :---: | :--- | :--- | :---: |
| **Real User remains `UNKNOWN` past 3 Dec** | Critical | Blocks Terms 9.1.4 / 16.1 and invalidates SDG 8 evidence | Trigger **3 Dec Hard Stop**; reach out to personal/family home-food contacts starting Day 1 | D / Joint |
| **8 Dec deadline conflict (`11:59 AM` vs `12:00 PM MYT`)** | High | Risk of missed submission window | Confirm official cutoff with organizers by 2 Dec; enforce **10:59 AM MYT** internal submission target | C |
| **Phone reset or browser data cleared mid-week** | High | Loses on-device `localStorage` orders during field use | Brief Real User not to use Private/Incognito mode or clear site data; capture dated screenshots daily | D / A |
| **GitHub Pages requires public repo vs. private drafting** | Medium | Live URL 404 or judges cannot inspect repo | Verify account plan by 2 Dec; keep zero secrets/PII from Day 1 so repo can be public or shared safely | A / C |
| **Non-overlapping shifts cause merge conflicts** | Medium | Wasted hours out of 42h budget | Enforce strict file ownership table above; push small, deployable commits with clear conventional messages | Joint |

---

**Related Artifacts:** [README](README.md) · [Intent](intent.md) · [Spec](spec.md) · [Skills](skills.md) · [Review](review.md) · [Verifier](verifier.md)
