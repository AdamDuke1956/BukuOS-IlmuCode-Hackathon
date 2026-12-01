# ADR 0001 — On-device storage for order data

Status: Accepted

## Context
Four fresh graduates, 1-2h/day each, 7 days. No backend experience assumed. Terms 16.2 bans collecting sensitive personal data including financial-account information. Real User uses one phone.

## Decision
Store Order records on device (IndexedDB/localStorage). Static PWA on GitHub Pages.

## Consequences
- No backend, no auth, no server monitoring; fits the hour budget.
- No account data leaves the device.
- No cross-device view; phone reset loses data.
- Demo must use one device; export is out of scope for v1.
- Reversing this needs a data migration and a backend; real but not impossible.
