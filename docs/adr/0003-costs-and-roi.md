# ADR 0003 — Cooking Costs and ROI in v1.1

| Field | Value |
| :--- | :--- |
| **ADR ID** | 0003 |
| **Status** | Accepted |
| **Date** | 2026-12-07 |
| **Related Docs** | [`intent.md`](../../intent.md) · [`spec.md`](../../spec.md) · [`ADR 0001`](0001-on-device-storage.md) · [`ADR 0002`](0002-export-import.md) |

---

## 1. Context

- **v1 excluded cost and profit accounting on purpose.** [`intent.md`](../../intent.md) lists "Revenue, cost, or profit accounting / analytics" as a non-goal, and [`spec.md`](../../spec.md) §3 mandates that `Hasil Hari Ini` is narrated as cash collected — **not revenue, not profit**. A profit figure placed beside it could weaken that claim.
- **Field use changed the question.** The Real User already sees his takings; what he cannot answer is whether the day covered the cost of cooking. A takings figure alone does not settle that.
- **The compliance boundary is unchanged.** Cost data stays on-device only, inside Terms 16.2 — no bank accounts, e-wallets, or customer identifiers.

---

## 2. Decision

1. **Separate record type:** a cost entry is its own on-device record (`amount`, `category`, `date`, optional `label`). It is **never merged into an `Order`**, and an order never carries cost fields.
2. **Derived views only:** net profit and ROI are computed from paid takings minus logged costs for the selected range. Nothing is stored as a second source of truth.
3. **Takings narration unchanged:** the `Hari Ini` disclaimer still states the takings figure is not revenue and not profit. The new views sit beside it, not on top of it.
4. **v1.1 scope:** the cost log and ROI view ship after the v1 core loop, per the team rule that scope additions require an ADR.

---

## 3. Consequences

### Positive

- One screen answers the question the Real User actually asks: did the day cover the cooking cost.
- No change to the `Order` schema, the payment state machine, or the takings calculation.

### Negative & Trade-Offs

- More surface area: extra tabs, copy in both languages, and more tests inside a fixed time budget.
- Users may read ROI as accounting. It is labelled an estimate, not a bookkeeping statement.
- Costs are typed manually, so a forgotten entry overstates profit with no warning.
