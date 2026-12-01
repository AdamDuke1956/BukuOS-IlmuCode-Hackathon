# Design

## Screens (BM-first, EN toggle)
1. Tambah Pesanan — customer name, item, amount, Payment State, date.
2. Hari Ini — Hasil Hari Ini (sum of Sudah Bayar for the date), pending count, list of Belum Bayar orders with a button to mark Sudah Bayar.

## Flow
Open PWA -> add order (Belum Bayar by default) -> tap to mark Sudah Bayar -> Hari Ini updates -> trader uses same phone across the week.

## Data
Order stored on device (IndexedDB/localStorage). Five fields only. No phone numbers, no notes, no account data.

## Deployment
Static PWA from the judging repo via GitHub Pages. Live URL must work until 14 Dec. Public repo: no secrets anywhere.
