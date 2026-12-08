# AGENTS.md

- Repo is a static offline PWA, zero backend, on-device storage only (ADR 0001).
- App lives in `app/`, docs in `docs/`. Run `npm test && npm run check` from `app/` before committing. `npm run check` enforces banned vocab, PII field names, network calls, and UTC date usage.
- Never commit secrets, bank/e-wallet data, or customer contact data — in code, fixtures, screenshots, or recordings (Terms 16.2).
- Respect the ownership matrix in `plan.md`; coordinate before editing another owner's area.
- UNRESOLVED judgment call: submission deadline conflict between Terms 7 (`12:00 PM`) and Terms 9.1 (`11:59 AM`) on 8 Dec. Do not silently pick one.
- Specs: `spec.md` (domain), `design.md` (UI), `GLOSSARY.md` (vocabulary), `verifier.md` (release gate).
