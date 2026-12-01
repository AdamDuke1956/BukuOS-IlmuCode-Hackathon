# ADR 0001 — On-Device Storage for Order Data

| Field | Value |
| :--- | :--- |
| **ADR ID** | 0001 |
| **Status** | Accepted |
| **Date** | 2026-12-01 |
| **Deciders** | Team (Members A, B, C, D) |
| **Related Docs** | [`intent.md`](../../intent.md) · [`spec.md`](../../spec.md) · [`design.md`](../../design.md) |

---

## 1. Context

- **Team & Time Budget:** Four fresh graduates working **1–2 hours/day** each in non-overlapping shifts across 7 days (**~42 person-hours total**). No backend operations experience is assumed.
- **Regulatory & Compliance Boundary (Terms 16.2):** Collecting sensitive personal data — including financial-account information — is prohibited. Keeping all order data strictly on the Real User's device eliminates server-side data custody risk.
- **User Environment:** The Real User (a home food seller) operates from **one personal smartphone** throughout the week and needs the Build to work reliably **offline** in under 60 seconds.

---

## 2. Options Considered

| Option | Complexity | Offline Support | Privacy Risk | Verdict |
| :--- | :---: | :---: | :---: | :--- |
| **`localStorage` via thin storage adapter** | Low | Native, synchronous, zero dependencies | Lowest (stays on device) | **Selected (v1)** |
| **`IndexedDB` directly** | Medium | Native, async, higher storage ceiling | Lowest (stays on device) | Deferred upgrade path |
| **Backend DB / Firebase / Apps Script** | High | Requires sync & conflict handling | Higher (data leaves device, auth/secrets risk) | **Rejected** |

---

## 3. Decision

1. **Primary v1 Store:** Persist `Order` records on-device in **`localStorage`** under a versioned namespace key (e.g., `ilmucode_orders_v1`).
   - Rationale: A home food seller logging 10–50 orders/day over the hackathon week generates `< 50 KB` of JSON — well within the ~5 MB browser quota — while keeping reads/writes synchronous, dependency-free, and straightforward to test within ~42 person-hours.
2. **Adapter Boundary:** Encapsulate all read/write/migration logic inside a single `storage` module with defensive `try/catch` error handling (corrupt JSON or unavailable storage in private browsing). This makes upgrading to `IndexedDB` later a single-file swap.
3. **Deployment Model:** Serve the Build as a **static offline-first PWA** on **GitHub Pages** with a cache-first Service Worker. No backend, no login, and no external API calls carrying user data.

---

## 4. Consequences

### Positive
- Zero backend infrastructure, authentication, database hosting, or server monitoring — fits the 42 person-hour budget.
- Zero user or order data ever leaves the Real User's phone, aligning cleanly with **Terms 16.2**.
- Instantaneous local reads and writes; works seamlessly offline in airplane mode once cached.

### Negative & Trade-Offs
- No cross-device sync: records are bound to one browser on one phone.
- Clearing browser site data, using Incognito/Private mode, or resetting the phone permanently erases stored orders.
- Export / backup (CSV, JSON) is out of scope for v1.

### Mitigations (1–8 Dec)
- Instruct the Real User during onboarding (3 Dec) to open the Build in her normal mobile browser (not Private/Incognito mode) and avoid clearing browser site data during the hackathon week.
- Capture daily dated screenshots during field use so **Proof of Use** evidence is preserved independently of browser state.
- Display a clear non-crashing error banner if `localStorage` is unavailable or full.

---

## 5. Reversibility

**Medium effort (reversible post-hackathon):** Moving to `IndexedDB` requires replacing only the internal `storage` adapter module. Moving to a cloud backend later requires adding authentication, an API, and a one-time client migration from `localStorage` — real work, but clean because the domain schema (`Order`) is small and strictly typed.
