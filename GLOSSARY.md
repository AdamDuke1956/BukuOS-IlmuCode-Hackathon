# Glossary — Shared Vocabulary

| Field | Value |
| :--- | :--- |
| **Rule** | Single source of truth for code, UI, and documentation (see [`skills.md`](skills.md)). Do not invent synonyms. |

---

## Core Domain Terms

| Term | BM Label | EN Label | Definition & Scope Boundary |
| :--- | :--- | :--- | :--- |
| **Real User** | Pengguna Sebenar | Real User | **Ali**, owner of a home food seller shop, **outside the team**, for whom the Build is made and who uses it on his phone. Never a teammate. |
| **Customer** | Pelanggan | Customer | A person placing a food order with the Real User. Not the Real User. |
| **Order** | Pesanan | Order | A single customer food request containing 5 user-facing fields (`customerName`, `item`, `amount`, `paymentState`, `date`) plus a system-generated `id`. |
| **Payment State** | Status Bayaran | Payment State | Strict two-value status of an Order: `Belum Bayar` (`BelumBayar`) or `Sudah Bayar` (`SudahBayar`). No other states exist in v1. |
| **Payment Unpaid** | Belum Bayar | Unpaid | Default `Payment State` (`BelumBayar`) for a newly recorded Order whose payment has not yet been received. |
| **Payment Paid** | Sudah Bayar | Paid | Terminal v1 `Payment State` (`SudahBayar`) indicating payment has been received for an Order. |
| **Takings** | Hasil Hari Ini | Today's Takings | Sum of `amount` (in RM) across all `Sudah Bayar` orders matching the selected local MYT date. **Not revenue, not profit.** |
| **Pending Count** | Bilangan Belum Bayar | Unpaid Count | Number of `Belum Bayar` orders matching the selected local MYT date. |
| **Three Core Actions** | Tiga Tindakan Utama | Three Core Actions | The entire v1 user loop: (1) Add an Order (`Tambah Pesanan`), (2) Mark an Order Paid (`Tanda Sudah Bayar`), and (3) View Today's Summary (`Hari Ini`). |
| **Proof of Use** | Bukti Penggunaan | Proof of Use | The compliance evidence bundle required by **Terms 9.1.4** (dated screenshots + screen recording + Real User consent statement). Not an analytics log. |
| **Build** | Aplikasi / Binaan | Build | The static offline-first Progressive Web App (PWA) submitted to the IlmuCode Hackathon. |

---

## Vocabulary Guardrails ("Do Not Use")

To prevent ambiguity between teammates, code, UI copy, and the demo script, avoid these common drift terms:

| Avoid Saying / Writing | Use Instead | Why |
| :--- | :--- | :--- |
| Revenue / Income / Sales (`Jualan Bersih`) | **Takings / `Hasil Hari Ini`** | The ledger does not track refunds, receivables, or net sales; claiming revenue, income, or sales is inaccurate. |

**Tracked, not avoided:** `Profit` / `Margin` (`Untung`) are allowed for the cost-aware summary because cooking costs are recorded on-device. Takings alone are still **not profit** — only takings minus recorded costs may be labelled margin/profit.
| User / Buyer (when referring to the food buyer) | **Customer (`Pelanggan`)** | Prevents confusion with the **Real User** (Ali, the home food shop owner). |
| Trader / Seller / Merchant (mixed across screens) | **Real User** (docs) / direct second-person copy (UI) | Keeps docs consistent while keeping UI natural for the seller. |
| Pending / Partial / Cancelled / Refunded (as payment states) | **`Belum Bayar` / `Unpaid`, `Sudah Bayar` / `Paid` ** | v1 strictly supports only two payment states. |
| Analytics / Telemetry / Usage Logs | **Proof of Use** | Compliance requires human-verifiable evidence (Terms 9.1.4), and no user data leaves the device. |

---

**Related Artifacts:** [Intent](intent.md) · [Spec](spec.md) · [Design](design.md) · [Agent & Team Skills](skills.md)
