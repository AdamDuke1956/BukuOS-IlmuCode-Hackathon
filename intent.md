# Intent - Order-to-Takings Ledger for Ali's Dessert Shop

| Field | Value |
| :--- | :--- |
| **Project** | IlmuCode Hackathon Build (1–8 Dec 2026) |
| **Status** | Active — Real User **Ali** (owner of home food seller Shop) |
| **SDG Alignment** | SDG 8 — Decent Work and Economic Growth |
| **Compliance** | Terms 9.1, 11.1, 16.1, and 16.2 |

---

## 1. Problem Statement ("Why")

| Profile Field | Details |
| :--- | :--- |
| **Real User** | **Ali**, owner of home food seller shop |
| **Device** | Single personal smartphone used throughout the week |
| **Current Tools** | WhatsApp chat threads + phone notes |
| **Daily Friction** | Cannot quickly answer two essential questions: **(1) Who has not paid?** and **(2) How much came in today?** |

Today, incoming food orders and payment updates are scattered across WhatsApp chats and ad-hoc notes. Reconciling unpaid customers and totaling daily cash/transfer takings requires manually scrolling back through messages, which is slow and error-prone during busy cooking and delivery hours.

---

## 2. Target Outcome & Measured Impact

Deliver **one focused daily loop** built around **three core actions**:

1. **Add an Order (`Tambah Pesanan`)** — record a customer's order in seconds (defaults to `Belum Bayar`).
2. **Mark Paid (`Tanda Sudah Bayar`)** — flip an unpaid order to `Sudah Bayar` in one tap once payment is received.
3. **Check Today's Summary (`Hari Ini`)** — immediately see **Takings (`Hasil Hari Ini`)** and the **Pending Count (`Belum Bayar`)**.

### Success Measurement (Before vs. After)

| Metric | Before (WhatsApp + Notes) | After (Build) | Source |
| :--- | :---: | :---: | :--- |
| Time to record 1 new order | `[TBD — 3 Dec]` | `[TBD — 6 Dec]` | Real User timed interview |
| Time to identify all unpaid orders | `[TBD — 3 Dec]` | `[TBD — 6 Dec]` | Real User timed interview |
| Time to verify today's takings (`Hasil Hari Ini`) | `[TBD — 3 Dec]` | `[TBD — 6 Dec]` | Real User timed interview |

> [!IMPORTANT]
> **Acceptance Target:** A new user can add an order, mark it paid, and see `Hasil Hari Ini` update **offline, on a phone, in under 60 seconds** (see [`spec.md`](spec.md)).

---

## 3. SDG 8 Alignment

- **Goal:** **SDG 8 (Decent Work and Economic Growth)** — reducing administrative friction for a micro-entrepreneur so Ali spends less time chasing scattered records and has clearer visibility into daily cash inflow.
- **Evidence Standard:** The SDG 8 impact claim is earned **only** if the before/after timing numbers come directly from the **Real User** interview and **Proof of Use** (logged in [`review.md`](review.md)) — never from team estimates or synthetic benchmarks.

---

## 4. Scope Boundaries (1–8 Dec 2026)

To ship a reliable tool within ~42 person-hours, v1 scope is strictly locked. Any addition outside v1 requires an explicit team decision and ADR.

| In Scope (v1)                                             | Explicit Non-Goals (Out of Scope for 1–8 Dec)             |
| :-------------------------------------------------------- | :-------------------------------------------------------- |
| Recording an `Order` with 5 user-facing fields            | Inventory / stock tracking                                |
| Two-state `Payment State` (`Belum Bayar` / `Sudah Bayar`) | Partial, refunded, or cancelled payment states            |
| Daily `Hasil Hari Ini` total + `Belum Bayar` count & list | Revenue / income / sales accounting or analytics         |
| Bahasa Melayu-first UI with English toggle                | WhatsApp integration or automated payment reminders       |
| Offline-first static PWA on one phone (`localStorage`)    | Backend server, cloud sync, login, or multi-device access |
| Manual amount entry only                                  | Bank integrations, account numbers, or imported balances  |
| Customer name + ordered item only                         | Customer phone numbers, addresses, or free-text notes     |
| On-device daily use across hackathon week                 |                                                           |
| User-initiated JSON/CSV export and import (no network)    |                                                           |
| Cooking cost log + net profit / ROI view (v1.1, ADR 0003) |                                                           |

---

## 5. Compliance & Privacy Constraints

> [!CAUTION]
> **Terms 16.2 (No Financial-Account Data):** Collecting sensitive personal data — including financial-account information — is strictly prohibited.
> - All RM amounts are **typed manually** by the Real User.
> - **No** bank logins, account numbers, e-wallet IDs, imported balances, or customer phone numbers anywhere in the app or repository.

- **Terms 16.1 (Real User Consent):** The Real User is named (**Ali**, owner of home food seller shop) and must provide explicit consent before any screenshots or screen recordings are captured for Proof of Use.
- **Export/Import Boundary:** Export is **user-initiated and local-only** — a file downloaded to the device. It must **never phone home**: no network call, no cloud sync, no third-party service.

---

**Related Artifacts:** [Glossary](GLOSSARY.md) · [Spec](spec.md) · [Design](design.md) · [Week Plan](plan.md) · [Verifier](verifier.md)
