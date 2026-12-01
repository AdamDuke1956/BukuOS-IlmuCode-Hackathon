# Pre-Submission Compliance & Release Gate (`verifier.md`)

| Field | Value |
| :--- | :--- |
| **Owner** | Member C (verified jointly by Members A, B, C, D on **7 Dec 2026**) |
| **Terms Mapped** | Terms 7, 9.1, 9.1.4, 11.1, 16.1, and 16.2 |
| **Confirmed Submission Deadline (MYT)** | `[TBD — resolve 11:59 AM vs 12:00 PM MYT conflict between Terms 7 and 9.1]` |

> [!CAUTION]
> **Hard Release Rule:** **Any unchecked item blocks submission.** Do not submit until every box below is verified with direct evidence on **7 Dec 2026**.

---

## Gate 1 — Deployment, Repository & Deadline (Terms 7 / 9.1 / 11.1)

- [ ] **Live URL on Mobile:** GitHub Pages live URL loads cleanly on a real mobile phone and is committed to stay up until at least **14 Dec 2026**.
- [ ] **Intact Commit History:** GitHub repository preserves clean commit history with substantial code authored between **1–8 Dec 2026** (using conventional commits per [`skills.md`](skills.md)).
- [ ] **Judging Access Confirmed:** Repository is either **public** (standard GitHub Pages) or the **judging account is explicitly identified and granted access** if kept private (Terms 11.1).
- [ ] **Single MYT Deadline Confirmed:** Conflict between **Terms 7** (`12:00 PM`) and **Terms 9.1** (`11:59 AM`) on 8 Dec is resolved into one confirmed MYT deadline string recorded in the header above.

---

## Gate 2 — Functional & Spec Verification ([`spec.md`](spec.md))

- [ ] **Under-60s Offline Loop:** A new user can add an order, mark it `Sudah Bayar`, and see `Hasil Hari Ini` update **offline on a phone in under 60 seconds**.
- [ ] **Accurate Manual Reconciliation:** `Hasil Hari Ini` matches a manual calculation (including sen precision, e.g., `RM 12.10 + RM 8.20 = RM 20.30`) and displays the *"not revenue, not profit"* narration.
- [ ] **Non-Overwriting & Idempotency:** Adding two orders for the same customer/item keeps both; tapping `Tanda Sudah Bayar` twice changes nothing.
- [ ] **BM-First + EN Toggle:** Language toggle switches all visible copy cleanly between Bahasa Melayu and English without losing stored orders or breaking mobile layout.
- [ ] **MYT Date Handling:** Default date reflects local `Asia/Kuala_Lumpur` (`MYT`, UTC+8) calendar date, not UTC.

---

## Gate 3 — Real User, Proof of Use & Demo Video (Terms 9.1.4 / 16.1)

- [ ] **Named Real User & Consent (Terms 16.1):** Real User is named (zero `UNKNOWN` placeholders remaining across all files) and has explicitly agreed to screenshots and screen recording.
- [ ] **Proof of Use Complete (Terms 9.1.4):** Dated screenshots + screen recording + consent statement are all collected and logged in [`review.md`](review.md).
- [ ] **Real Interview Timings Recorded:** Before/after timing numbers in [`intent.md`](intent.md) and [`review.md`](review.md) come directly from the Real User interview (no estimates).
- [ ] **Demo Video Ready:** Demo video is **`<= 2:00`**, spoken/captioned in English or BM, follows [`review.md`](review.md), and clearly displays the live URL and SDG 8 link to measured timings.

---

## Gate 4 — Privacy & Security Audit (Terms 16.2)

- [ ] **Zero Financial-Account Data:** No bank logins, bank account numbers, e-wallet IDs, or imported balances exist anywhere in the app, screenshots, demo video, or repository.
- [ ] **Zero Secrets or Customer PII:** No API keys, tokens, secrets, or customer phone numbers exist in the codebase, test data, screenshots, or git commit history.
- [ ] **On-Device Only:** Verified via browser DevTools Network tab that adding or marking orders paid triggers **zero** network requests carrying user data.

---

## Final Sign-Off (Target: 7 Dec 2026)

| Member | Area Verified | Sign-Off | Date (MYT) |
| :---: | :--- | :---: | :---: |
| **Member A** | PWA core, offline SW, `localStorage`, GitHub Pages URL | `[ ]` | `[TBD]` |
| **Member B** | BM-first UI, EN toggle, mobile ergonomics, disclaimer | `[ ]` | `[TBD]` |
| **Member C** | Artifacts consistency, Terms mapping, repo audit | `[ ]` | `[TBD]` |
| **Member D** | Real User consent, Proof of Use bundle, `<= 2:00` demo video | `[ ]` | `[TBD]` |

---

**Related Artifacts:** [README](README.md) · [Plan](plan.md) · [Review](review.md) · [Spec](spec.md) · [Skills](skills.md)
