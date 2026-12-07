# ADR 0002 — User-Initiated Export/Import of Order Data

| Field | Value |
| :--- | :--- |
| **ADR ID** | 0002 |
| **Status** | Accepted |
| **Date** | 2026-12-07 |
| **Related Docs** | [`intent.md`](../../intent.md) · [`spec.md`](../../spec.md) · [`ADR 0001`](0001-on-device-storage.md) |

---

## 1. Context

- **Terms 16.2 still holds:** no order data leaves the device except by explicit user action. Export/import is a local file operation — no network calls, no Google API, no OAuth, no cloud sync.
- **Backup / portability was the only reason** export was previously listed as a non-goal. Clearing site data or a reset phone currently destroys the ledger permanently, and that risk is not acceptable for a week of field use.
- **User environment:** the Real User (a home food seller) works from one personal smartphone and needs a file he can keep, move, or open in a spreadsheet.

---

## 2. Decision

1. **Formats:** **JSON** is the fidelity format — full roundtrip of every `Order` field, including `id`, `paymentState`, and `date`. **CSV** is the interoperability format, written Sheets-compatible (header row, one order per line, ISO `YYYY-MM-DD` dates).
2. **Direction:** both formats support export and import, triggered by the user from the UI. Files are downloaded to and read from the local device only.
3. **Validation on import:** every record is validated against the `Order` schema (field presence, types, `amount` precision, `date` format). Unknown or prohibited `paymentState` values are rejected — the import is all-or-nothing and changes nothing on failure.

---

## 3. Consequences

### Positive

- The Real User owns a portable backup and can restore the ledger on the same device.
- CSV opens directly in spreadsheet software without any integration.
- No backend, auth, or third-party service is introduced; the privacy posture of ADR 0001 is unchanged.

### Negative & Trade-Offs

- Import must be strict, so partially corrupted files are rejected rather than salvaged.
- CSV cannot carry the internal `id` reliably, so CSV roundtrips may reassign identifiers.
- Users can still lose data by deleting the exported file or forgetting to export.
