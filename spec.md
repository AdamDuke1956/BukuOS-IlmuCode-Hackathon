# Spec

## Order
Fields: customerName (string, required), item (string, required), amount (number >= 0, required), paymentState (enum), date (local MYT date).

## Payment State
Only two values: BelumBayar | SudahBayar. Default BelumBayar. No partial, refunded or cancelled state in v1.

## Takings / Hasil Hari Ini
Sum of amount for all SudahBayar orders whose date equals the selected date. Not revenue, not profit. UI narration must say this.

## Rules
- Adding an order never overwrites an existing one.
- Marking paid is idempotent; tapping twice changes nothing.
- Pending count = number of BelumBayar orders on the selected date.
- Data stays on device; no network calls with user data.

## Acceptance
A new user can add an order, mark it paid, and see Hasil Hari Ini update, offline, on a phone, in under 60 seconds.
