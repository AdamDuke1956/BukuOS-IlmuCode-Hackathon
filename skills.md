# Team & Agent Working Agreements (`skills.md`)

| Field | Value |
| :--- | :--- |
| **Applies To** | Any AI coding assistants working in this repository |
| **Rule Authority** | Enforces [`intent.md`](intent.md), [`spec.md`](spec.md), [`GLOSSARY.md`](GLOSSARY.md), and [`ADR 0001`](docs/adr/0001-on-device-storage.md) |

---

## 1. Privacy & Security Non-Negotiables

> [!CAUTION]
> **Hard Prohibition (Terms 16.2):** Never write, log, hardcode, or commit any of the following anywhere in the repository, test fixtures, screenshots, or demo recordings:
> - Secrets, tokens, or API keys
> - Financial-account data (bank names, account numbers, e-wallet IDs, imported balances)
> - Customer phone numbers or home addresses

---

## 2. Ownership & Async Collaboration

- **One Owner per Area:** Respect the ownership matrix in [`plan.md`](plan.md). Do not edit files outside your assigned area without coordinating with that owner first.
- **Small, Self-Contained Changes:** Keep edits focused and leave clear notes in your commit body if another teammate depends on your change in the next shift.

---

**Related Artifacts:** [Plan](plan.md) · [Glossary](GLOSSARY.md) · [Spec](spec.md) · [Verifier](verifier.md)
