# Technical Specification (`spec.md`)

| Field | Value |
| :--- | :--- |
| **Status** | v1 Baseline |
| **Timezone** | Malaysia Time — `Asia/Kuala_Lumpur` (`MYT`, UTC+8) |
| **Currency** | Malaysian Ringgit (`MYR` / `RM`) |
| **Storage** | On-device only (see [`ADR 0001`](docs/adr/0001-on-device-storage.md)) |

---

## 1. Domain Model: `Order`

Every `Order` has **5 user-facing fields** plus **1 internal system identifier** (`id`) required to prevent overwrites and guarantee idempotent state updates.

### Schema

| Field | Category | Type | Required | Constraints & Format |
| :--- | :--- | :--- | :---: | :--- |
| `id` | System (internal) | `string` | Auto | Unique immutable ID (e.g., `crypto.randomUUID()` with fallback). Never shown as an input field. |
| `customerName` | User-facing (1/5) | `string` | Yes | Trimmed non-empty string (`1–80` chars). Customer name or nickname only. |
| `item` | User-facing (2/5) | `string` | Yes | Trimmed non-empty string (`1–120` chars). Food item and optional quantity (e.g., `"Nasi Lemak Ayam x2"`). |
| `amount` | User-facing (3/5) | `number` | Yes | Finite number `>= 0`, max 2 decimal places (MYR). Stored/summed using integer sen (`Math.round(amount * 100)`) to avoid floating-point drift. |
| `paymentState` | User-facing (4/5) | `enum` | Yes | `'BelumBayar' \| 'SudahBayar'`. Defaults to `'BelumBayar'`. |
| `date` | User-facing (5/5) | `string` | Yes | Local MYT date in `YYYY-MM-DD` format. Defaults to today in `Asia/Kuala_Lumpur`. |

> [!CAUTION]
> **Prohibited Fields (Terms 16.2 & Privacy Scope):** Do **not** add `phoneNumber`, `notes`, `address`, bank names, account numbers, or e-wallet identifiers to the `Order` object or form.

---

## 2. Payment State Machine

v1 supports **only two values**. There is no `Partial`, `Refunded`, `Cancelled`, or revert-to-unpaid transition in v1.

```mermaid
stateDiagram-v2
    [*] --> BelumBayar : Tambah Pesanan (default)
    [*] --> SudahBayar : Tambah Pesanan (pre-paid)
    BelumBayar --> SudahBayar : Tanda Sudah Bayar
    SudahBayar --> SudahBayar : Idempotent (no-op)
```

| Code Enum | BM Display Label | EN Display Label | Behavior |
| :--- | :--- | :--- | :--- |
| `BelumBayar` | `Belum Bayar` | `Unpaid` | Default on new order; counted in `Pending Count`; shows 1-tap mark-paid action. |
| `SudahBayar` | `Sudah Bayar` | `Paid` | Included in `Hasil Hari Ini`; terminal in v1; tapping again changes nothing. |

---

## 3. Core Calculations

For any `selectedDate` (`YYYY-MM-DD`, defaulting to today in MYT):

- **Takings (`Hasil Hari Ini`):**
  ```text
  hasilHariIniSen = sum(round(order.amount * 100))
                    for all orders where order.date === selectedDate
                                     and order.paymentState === 'SudahBayar'
  display         = "RM " + (hasilHariIniSen / 100).toFixed(2)
  ```
  - **Mandatory Narration Rule:** `Hasil Hari Ini` is cash/payments collected for the selected date — **not revenue, not profit**. The UI must display this clarification visibly on the `Hari Ini` screen in both BM and EN (exact copy in [`design.md`](design.md)).

- **Pending Count (`Belum Bayar`):**
  ```text
  pendingCount = count(orders where order.date === selectedDate
                                and order.paymentState === 'BelumBayar')
  ```

---

## 4. Business Rules & Invariants

1. **Non-Destructive Inserts:** Adding an order always appends a new record with a unique `id`. Two orders with the same `customerName`, `item`, and `date` must both be preserved — never overwrite an existing order.
2. **Idempotent Mark-Paid:** Marking an order `SudahBayar` by `id` is strictly idempotent. Tapping the action twice (or firing duplicate click events) produces the exact same state and total.
3. **MYT Date Accuracy:** "Today" must be computed using local MYT calendar date (`Asia/Kuala_Lumpur`, UTC+8) — **never** `new Date().toISOString().slice(0, 10)`, which produces yesterday's date between `00:00` and `07:59 MYT`.
4. **Input Validation:** Block submission and show clear inline feedback if:
   - `customerName.trim()` is empty
   - `item.trim()` is empty
   - `amount` is empty, `NaN`, `< 0`, or has more than 2 decimal places
   - `date` is missing or not a valid `YYYY-MM-DD` string
5. **Local-Only Privacy:** All order data stays strictly on the device. The Build must make **zero network calls** containing user or order data.
6. **Offline Resilience:** After initial load on a phone, all **Three Core Actions** (add order, mark paid, view today's summary) must work with airplane mode enabled, and persisted records must survive page reloads.
7. **Local Export/Import Only:** Export/import is a local file operation. Never send order data to a server.
8. **Cost Data Boundary:** Cost entries are a separate record type with `amount`, `category`, `date`, and optional `label` only. Never add bank accounts, e-wallets, or customer identifiers to a cost entry. Net profit and ROI are derived, never stored as a second source of truth (see [`ADR 0003`](docs/adr/0003-costs-and-roi.md)).

---

## 5. Acceptance Criteria

### Primary Acceptance Benchmark

> A new user can **add an order**, **mark it paid**, and **see `Hasil Hari Ini` update**, **offline**, on a **phone**, in **under 60 seconds**.

### Verification Test Matrix

| # | Scenario | Expected Result |
| :---: | :--- | :--- |
| **T1** | Add valid order (default state) | Order saved with unique `id`, `BelumBayar`, today's MYT date; appears in `Belum Bayar` list; `Pending Count` increases by `1`; `Hasil Hari Ini` unchanged. |
| **T2** | Add second order for same customer & item | Both orders exist independently; first order is not overwritten. |
| **T3** | Tap `Tanda Sudah Bayar` on an unpaid order | Order moves to `Sudah Bayar`; `Pending Count` decreases by `1`; `Hasil Hari Ini` increases by exact order `amount`. |
| **T4** | Trigger mark-paid twice rapidly on same order | Total only adds `amount` once; no duplicate records or console errors. |
| **T5** | Decimal precision check (`RM 12.10` + `RM 8.20`) | `Hasil Hari Ini` renders exactly `RM 20.30` (never `RM 20.299999999999997`). |
| **T6** | Validation check (blank name or `amount = -5`) | Form does not submit; clear inline BM/EN error message guides correction. |
| **T7** | Reload app while offline (airplane mode) | App loads from Service Worker cache; all previously entered orders and totals remain intact. |
| **T8** | Toggle BM ↔ EN | All labels, buttons, empty states, and the "not revenue, not profit" disclaimer switch immediately without clearing entered orders. |
| **T9** | Export JSON then import it back | Order list identical (ids, fields, states, dates); no duplicates created; bad file shows an error and changes nothing. |
| **T10** | Log a cost, then view ROI | Net profit equals paid takings minus logged costs for the selected range; ROI is `0%` with no costs; changing the date range updates both figures. |

---

**Related Artifacts:** [Intent](intent.md) · [Design](design.md) · [Glossary](GLOSSARY.md) · [ADR 0001](docs/adr/0001-on-device-storage.md) · [Verifier](verifier.md)
