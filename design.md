# Product & Technical Design (`design.md`)

| Field | Value |
| :--- | :--- |
| **Owners** | Member B (BM-first UI & EN toggle) · Member A (PWA Core & Storage) · Member C (Docs) |
| **Platform** | Mobile-first Static Progressive Web App (PWA) |
| **Language Strategy** | Bahasa Melayu (`BM`) first, English (`EN`) toggle — **single codebase** |
| **Hosting** | GitHub Pages (live through **14 Dec 2026**) |

---

## 1. End-to-End User Flow

The Build centers on **one repeatable daily loop** executed on the Real User's phone across the week, fully offline after first load.

```mermaid
flowchart LR
    Open["Open PWA (Offline-Ready)"] --> Today["Screen 1: Hari Ini"]
    Today -->|"Tap + Tambah Pesanan"| Add["Screen 2: Tambah Pesanan"]
    Add -->|"Save 5 Fields (Default: Belum Bayar)"| Saved["Saved On-Device (localStorage)"]
    Saved --> Today
    Today -->|"Customer Pays: 1-Tap Tanda Sudah Bayar"| Paid["State set to SudahBayar (Idempotent)"]
    Paid -->|"Recomputes Instantly"| Summary["Hasil Hari Ini + Pending Count Updated"]
```

---

## 2. Screen Architecture & Mobile Wireframes

Designed for one-handed smartphone use (`360px–430px` viewport width) in bright kitchen or outdoor lighting.

### Screen 1: `Hari Ini` (Home / Today's Dashboard)

Immediately answers the Real User's two daily questions on launch: **How much came in today?** and **Who has not paid?**

```text
+------------------------------------------+
| Buku Pesanan                 [ BM | EN ] |
| Tarikh: [ 04 Dec 2026 v ]                |
+------------------------------------------+
|  HASIL HARI INI                          |
|  RM 64.50                                |
|  Bayaran diterima hari ini sahaja        |
|  (bukan hasil jualan bersih / untung)    |
+------------------------------------------+
|  BELUM BAYAR: 2 pesanan                  |
+------------------------------------------+
|          [ + Tambah Pesanan ]            |
+------------------------------------------+
|  BELUM BAYAR (2)                         |
|  +------------------------------------+  |
|  | Kak Ana                  RM 18.00  |  |
|  | Nasi Lemak Ayam x2                 |  |
|  |              [ Tanda Sudah Bayar ] |  |
|  +------------------------------------+  |
|  | Abang Faiz               RM 12.50  |  |
|  | Kuih Seri Muka x1                  |  |
|  |              [ Tanda Sudah Bayar ] |  |
|  +------------------------------------+  |
|                                          |
|  SUDAH BAYAR (3)                         |
|  - Puan Salmah | Karipap x2   | RM 20.00 |
|  - Cik Nadia   | Mee Goreng   | RM 14.50 |
|  - Encik Rizal | Nasi Lemak   | RM 30.00 |
+------------------------------------------+
```

**Key Elements:**
- **Persistent Header:** App name + compact `BM | EN` language toggle + local MYT date picker (defaults to today).
- **Takings Card (`Hasil Hari Ini`):** Prominent RM total using tabular numerals (`tabular-nums`) plus the mandatory disclaimer clarifying it is **not revenue and not profit**.
- **Pending Counter:** High-visibility count of `Belum Bayar` orders for the selected date.
- **Primary Action:** Full-width `+ Tambah Pesanan` button (`>= 48px` height).
- **Actionable `Belum Bayar` List:** Each card displays `customerName`, `item`, `RM amount`, and a single `Tanda Sudah Bayar` button (`>= 44x44px` tap target).
- **Read-Only `Sudah Bayar` List:** Shown beneath `Belum Bayar` so the Real User (and judges) can reconcile `Hasil Hari Ini` against a manual count.

---

### Screen 2: `Tambah Pesanan` (Add Order)

Fast, zero-clutter entry form limited strictly to the **5 user-facing fields** defined in [`spec.md`](spec.md).

```text
+------------------------------------------+
| <- Kembali    Tambah Pesanan  [ BM | EN ]|
+------------------------------------------+
|  Nama Pelanggan *                        |
|  [ cth. Kak Ana                       ]  |
|                                          |
|  Pesanan / Menu *                        |
|  [ cth. Nasi Lemak Ayam x2            ]  |
|                                          |
|  Jumlah (RM) *                           |
|  [ 18.00                              ]  |
|                                          |
|  Status Bayaran                          |
|  [ (o) Belum Bayar ] [ ( ) Sudah Bayar ] |
|                                          |
|  Tarikh (MYT)                            |
|  [ 2026-12-04                         ]  |
|                                          |
|  [          Simpan Pesanan            ]  |
|              Batal                       |
+------------------------------------------+
```

**Form Ergonomics:**
- `Jumlah (RM)` uses `inputmode="decimal"` so mobile keyboards open directly to numbers.
- `Status Bayaran` defaults to `Belum Bayar` via a two-option segmented control (never a dropdown with extra states).
- `Tarikh` defaults to today's local MYT date (`YYYY-MM-DD`).
- **Strictly excluded:** No phone number field, no free-text notes field, no bank/e-wallet field.

---

## 3. Canonical UI Copy Dictionary (BM-First / EN Toggle)

All UI text must live in a single dictionary module (`i18n`) and match [`GLOSSARY.md`](GLOSSARY.md) verbatim. No duplicate screens or separate English codebase.

| Key | Bahasa Melayu (Default) | English (Toggle) |
| :--- | :--- | :--- |
| `nav.today` | `Hari Ini` | `Today` |
| `nav.addOrder` | `Tambah Pesanan` | `Add Order` |
| `summary.takingsLabel` | `Hasil Hari Ini` | `Today's Takings` |
| `summary.takingsNote` | `Jumlah bayaran diterima hari ini — bukan hasil jualan bersih atau untung.` | `Payments collected today — not revenue, not profit.` |
| `summary.pendingLabel` | `Belum Bayar` | `Unpaid` |
| `summary.paidLabel` | `Sudah Bayar` | `Paid` |
| `action.addOrder` | `+ Tambah Pesanan` | `+ Add Order` |
| `action.markPaid` | `Tanda Sudah Bayar` | `Mark as Paid` |
| `action.save` | `Simpan Pesanan` | `Save Order` |
| `action.cancel` | `Batal` | `Cancel` |
| `field.customerName` | `Nama Pelanggan` | `Customer Name` |
| `field.item` | `Pesanan / Menu` | `Food Item` |
| `field.amount` | `Jumlah (RM)` | `Amount (RM)` |
| `field.paymentState` | `Status Bayaran` | `Payment State` |
| `field.date` | `Tarikh` | `Date` |
| `empty.noOrders` | `Tiada pesanan untuk tarikh ini. Tekan "Tambah Pesanan" untuk mula.` | `No orders for this date yet. Tap "Add Order" to start.` |
| `empty.allPaid` | `Semua pesanan hari ini telah dibayar.` | `All orders for this date are paid.` |
| `error.required` | `Sila isi semua ruangan wajib dengan betul.` | `Please fill in all required fields correctly.` |
| `error.invalidAmount` | `Masukkan jumlah RM yang sah (0 atau lebih).` | `Enter a valid RM amount (0 or more).` |
| `error.storage` | `Storan peranti tidak tersedia. Pastikan mod privasi ditutup.` | `Device storage is unavailable. Check that private browsing is off.` |

---

## 4. Mobile Usability & UI States

- **Touch Targets:** Minimum `44x44px` on all interactive buttons, segmented controls, and the `BM | EN` toggle.
- **Readability & Contrast:** High-contrast palette meeting **WCAG AA (`>= 4.5:1`)** for body text so totals stay legible in bright outdoor or kitchen lighting. Distinct semantic badges for `Belum Bayar` (amber/warm warning tone) vs. `Sudah Bayar` (calm green confirmation tone), always paired with text labels (never color alone).
- **Tabular Numerals:** Apply `font-variant-numeric: tabular-nums` to all RM figures so currency values scan cleanly.
- **Required UI States:**
  - **Empty State:** Friendly prompt when no orders exist for the selected date, plus distinct "all paid" message when `Belum Bayar` hits `0`.
  - **Validation Error State:** Inline error feedback on invalid form submission without wiping valid fields.
  - **Storage Error State:** Non-crashing banner if `localStorage` throws (e.g., quota exceeded or restricted private mode).

---

## 5. Data & Offline PWA Architecture

| Layer | Implementation Choice | Reference |
| :--- | :--- | :--- |
| **Persistence** | On-device `localStorage` (versioned key `ilmucode_orders_v1`) behind a single `storage` adapter module | [`ADR 0001`](docs/adr/0001-on-device-storage.md) |
| **Record Shape** | 5 user-facing fields + internal `id` (`customerName`, `item`, `amount`, `paymentState`, `date`, `id`) | [`spec.md`](spec.md) |
| **Offline Shell** | `manifest.webmanifest` + lightweight cache-first Service Worker for HTML/CSS/JS/icons | Acceptance `< 60s` offline |
| **Network Traffic** | Static asset fetch on first visit only; **zero** API calls carrying user or order data | Terms 16.2 / `skills.md` |
| **Subpath Safety** | Use relative asset & Service Worker paths (`./`) so deployment works under `https://<user>.github.io/<repo>/` | GitHub Pages constraint |

---

## 6. Deployment & Repository Visibility Plan

- **Hosting Target:** Static PWA deployed directly from the judging repository via **GitHub Pages**.
- **Uptime Requirement:** Live URL must be operational on a real mobile phone from **2 Dec** (skeleton) and remain live until at least **14 Dec 2026** (Terms 9.1).
- **Visibility Policy (Unified Rule):**
  - Standard GitHub Free accounts require a **public repository** to publish GitHub Pages.
  - If the team uses a plan that permits private GitHub Pages during early development, the judging account **must** be explicitly identified and granted access (or the repo switched to public) before the **7 Dec** verification gate in [`verifier.md`](verifier.md).
  - **Regardless of visibility, treat the repository as public from Day 1:** never commit secrets, API keys, customer phone numbers, or financial-account data.

---

**Related Artifacts:** [Intent](intent.md) · [Spec](spec.md) · [ADR 0001](docs/adr/0001-on-device-storage.md) · [Week Plan](plan.md) · [Skills](skills.md)
