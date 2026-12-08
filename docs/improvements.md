# Improvements: minute review of Buku555 Digital

### Background

The core loop works. Guards, tests, and the build pass today. The gaps are deployment evidence, doc drift after the cost and ROI tabs landed, and missing record controls such as edit, delete for orders, and export.. Five were read in depth. The rest were screened and are listed at the end with a transfer note or a reason nothing transfers.

### Progress

| No  | ID      | Title                                                                   | Priority | Effort | Owner          | Status |
| --- | ------- | ----------------------------------------------------------------------- | -------- | ------ | -------------- | ------ |
| 1   | DEP-01  | Live URL is not recorded and could not be reached from checked accounts | P0       | S      | Task A         |        |
| 2   | DEP-02  | No reproducible deploy path in the repo                                 | P0       | S      | Task A         |        |
| 3   | DOC-01  | Submission deadline is still TBD in the verifier header                 | P0       | S      | Task E         |        |
| 4   | DOC-02  | All verifier gates are unchecked on submission morning                  | P0       | M      | Task C, Task E |        |
| 5   | WF-01   | Export and import are decided in ADR 0002 and spec T9, but not built    | P1       | L      | Task A         |        |
| 6   | UI-01   | Sample data mixes into the real ledger and its takings                  | P1       | M      | Task B         |        |
| 7   | UI-02   | Orders cannot be edited or deleted                                      | P1       | L      | Task A, Task B |        |
| 8   | UI-03   | Mark paid is one-way, and success messages are screen-reader only       | P1       | M      | Task B         |        |
| 9   | UI-04   | Quantity steppers exist on the `dev` branch only                        | P1       | M      | Task B         |        |
| 10  | DOC-03  | Design doc shows two screens. The app ships three tabs                  | P1       | S      | Task C         |        |
| 11  | PWA-01  | Manifest has one SVG icon entry for 192 and 512                         | P1       | S      | Task A         |        |
| 12  | PWA-02  | Service worker cache version is a hand-edited constant                  | P1       | S      | Task A         |        |
| 13  | CODE-01 | Tests cover domain logic only, in one file, node environment            | P1       | M      | Task A         |        |
| 14  | UI-05   | Inline BM and EN strings bypass the copy dictionary                     | P2       | S      | Task B         |        |
| 15  | UI-06   | Form error clears on any keystroke, for all fields at once              | P2       | S      | Task B         |        |
| 16  | UI-07   | No search or filter once a week of orders piles up                      | P2       | M      | Task B         |        |
| 17  | PWA-03  | "Today" is frozen when the app loads                                    | P2       | S      | Task A         |        |
| 18  | WF-02   | `dev` branch forked before the `app/` and `docs/` restructure           | P1       | S      | Task A         |        |

### Scope of work

1. **DEP-01: Live URL is not recorded and could not be reached from checked accounts** (P0, S, Task A)

   - **Files:**
     - `README.md:7-8`
     - `docs/verifier.md:15`
   - **Expected:** A live GitHub Pages URL that opens on a real phone and stays up until 14 Dec 2026. The URL is written in `README.md` so judges find it in seconds.
   - **Actual:** No live URL exists anywhere in the repo. The derived address failed from a signed-out browser and from the signed-in `ilhan-sols-energy` account, which also cannot resolve the remote repo. Visibility on GitHub is therefore unverified from here. A peer repo with a near-identical name, `wengua326/ILMUcodeHackathon`, is public and live, so an unrecorded URL also risks judges landing on the wrong project.
   - **Suggested fix:** The owner of the `AdamDuke1956` account confirms Pages state on a real phone today. Put the confirmed live URL in the `README.md` header as a badge link and tick Gate 1 in `verifier.md` with the check date. If the repo is private, make it public or record the judging account name in `verifier.md`.
   - **Reference:** ResitKu, Scan2Cal, and why-later all carry a live app badge at the top of the README.

2. **DEP-02: No reproducible deploy path in the repo** (P0, S, Task A)

   - **Files:**
     - `.gitignore:22`
     - `app/package.json:9`
   - **Expected:** One command or one workflow file rebuilds and publishes the app from a clean clone.
   - **Actual:** There is no `.github/workflows` folder. `dist/` is gitignored. The app lives in the `app/` folder, so Pages serving the repo root or `docs/` cannot serve the built app. Deployment today depends on steps held outside the repo. None of the 15 peer repos use a Pages workflow either. They rely on platform builds on push at Vercel, Railway, Amplify, or Render.
   - **Suggested fix:** Add one Pages workflow file. It runs `npm ci` and `npm run build` in `app/`, then uploads the artifact. Run `npm test` in the same workflow before deploy. If the team chooses a platform host instead, record the host, build command, and output folder in `design.md` section 6 and downgrade this item.
   - **Reference:** Scan2Cal ships `railway.json` with a health check. ResitKu documents its Amplify build in a deployment table.

3. **DOC-01: Submission deadline is still TBD in the verifier header** (P0, S, Task E)

   - **Files:**
     - `docs/verifier.md:6`
     - `docs/AGENTS.md` (deadline note)
     - `docs/plan.md:8`
   - **Expected:** One confirmed MYT deadline string, written in the verifier header.
   - **Actual:** The header still holds a bracketed TBD. `plan.md` sets an internal target of submitting at least 60 minutes early, which lands at 10:59 AM MYT against the 11:59 AM reading.
   - **Suggested fix:** Confirm with the organiser, write the single time in `docs/verifier.md:6` today, and submit by the 10:59 AM internal target either way.

4. **DOC-02: All verifier gates are unchecked on submission morning** (P0, M, Task C and Task E)

   - **Files:**
     - `docs/verifier.md:15-45`
     - `docs/review.md:49`
   - **Expected:** Every gate item ticked with evidence, per the hard release rule at `docs/verifier.md:9`.
   - **Actual:** All four gates are unchecked. Part of Gate 2 gained fresh evidence today, since guards, tests, and build pass. Gate 1 needs the DEP-01 phone check. Gate 3 still lists the demo video as pending with a path to be filled. Gate 4 needs a Network tab check showing zero order data leaving the device. The ROI tab also shows an estimated minutes saved figure from a formula at `app/src/lib/money.ts:307-309`. The demo script should tie the SDG 8 claim to measured Real User timings in `docs/review.md`, not to that formula.
   - **Suggested fix:** Run the gate as one short session today. Tick only items with direct evidence, fill the demo path in `review.md`, and record the phone model and offline loop time.

5. **WF-01: Export and import are decided in ADR 0002 and spec T9, but not built** (P1, L, Task A)

   - **Files:**
     - `docs/adr/0002-export-import.md:14-18`
     - `docs/spec.md:107`
     - `app/src/lib/storage.ts:35-66`
   - **Expected:** User-triggered JSON and CSV export and import on the device, all-or-nothing on invalid files, per ADR 0002 dated 7 Dec 2026.
   - **Actual:** No export or import code exists in `app/src/`. The test file covers T1 to T8 only, at `app/src/__tests__/bukuos.test.ts:55`. Clearing site data still wipes the ledger, which the README limitation block warns about at `README.md:12`.
   - **Suggested fix:** Ship JSON first. Reuse `sanitizeOrder` and `sanitizeExpense` for import validation. Add CSV export second. Add a T9 test for roundtrip identity and duplicate rejection.
   - **Reference:** ResitKu exports one month of records as CSV from its records screen.

6. **UI-01: Sample data mixes into the real ledger and its takings** (P1, M, Task B)

   - **Files:**
     - `app/src/lib/sampleData.ts:203-215`
     - `app/src/components/Header.tsx:78-79`
     - `app/src/components/OrdersTab.tsx:230-276`
   - **Expected:** Demo data is visibly marked, or kept apart from real records, so takings stay honest during judging and field use.
   - **Actual:** Load Sample merges 13 sample orders and 8 sample costs into the live store. Sample rows render with no badge and count inside `Hasil Hari Ini`, the cost total, and the ROI view. Clear Sample deletes by ID prefix on one tap with no confirm step, at `Header.tsx:79`.
   - **Suggested fix:** Add a small "Contoh" stamp on sample rows and a confirm step for Clear Sample, reusing the inline confirm pattern already used for expense delete. Keep the merge logic. A separate demo mode is a bigger change and can wait.
   - **Reference:** why-later runs its judge demo in isolated client state with zero writes to real storage. ResitKu gives judges an isolated demo account.

7. **UI-02: Orders cannot be edited or deleted** (P1, L, Task A and Task B)

   - **Files:**
     - `app/src/lib/ledger.ts:22-77`
     - `app/src/components/OrdersTab.tsx:230-276`
     - `app/src/components/ExpensesTab.tsx:173-197`
   - **Expected:** A wrong name, item, or amount can be corrected, and a mistaken order can be removed.
   - **Actual:** `ledger.ts` only appends orders, marks them paid, appends expenses, and removes expenses. A mistyped order stays in the ledger and in the totals for that date. Expenses already have a two-step delete with confirm and cancel.
   - **Suggested fix:** Add ledger functions for updating and removing an order. Reuse the add-order form for edit, and copy the expense delete confirm pattern for unpaid orders first. Add tests beside the existing append and mark-paid tests.
   - **Reference:** ResitKu supports view, edit, and delete on every receipt, with a duplicate warning on save.

8. **UI-03: Mark paid is one-way, and success messages are screen-reader only** (P1, M, Task B)

   - **Files:**
     - `app/src/components/OrdersTab.tsx:244-248`
     - `app/src/lib/ledger.ts:42-58`
     - `app/src/App.tsx:200-202`
   - **Expected:** A wrong tap on `Tanda Sudah Bayar` can be undone. A sighted user sees confirmation that the tap worked.
   - **Actual:** Payment state only moves from `BelumBayar` to `SudahBayar`. There is no unmark path. Success text goes to an `sr-only` live region, so sighted users get no visible feedback beyond the row moving between lists. The button itself is a full-width 48px target with a specific aria-label, which is good and should stay.
   - **Suggested fix:** Show a visible status line near the lists using the same live region text. Add an Undo action that restores `BelumBayar` through a new ledger function, keeping the current idempotent behaviour for repeat taps.
   - **Reference:** This matches the DEV-07 pattern this file is based on. One-tap actions need confirm or undo on a phone.

9. **UI-04: Quantity steppers exist on the `dev` branch only** (P1, M, Task B)

   - **Files:**
     - `app/src/components/OrdersTab.tsx:174-177`
     - `dev` branch commit `9025044`
   - **Expected:** Quantity entry is fast and hard to mistype, for example "Nasi Lemak Ayam x2" from a stepper instead of typed text.
   - **Actual:** The item field is free text with placeholder `cth. Nasi Lemak Ayam x2`. The `dev` branch adds a `QuantityStepperList` component and date-aware headings in commit `9025044`, but that branch forked before the `app/` restructure, so the work is not on `main`.
   - **Suggested fix:** Port only the stepper component and its copy keys onto `main`, keeping free text as fallback. See WF-02 for the branch tidy-up.
   - **Reference:** The `dev` commit itself. No peer repo needed for this pattern.

10. **DOC-03: Design doc shows two screens. The app ships three tabs** (P1, S, Task C)

    - **Files:**
      - `docs/design.md:31,77,117-138`
      - `app/src/App.tsx:137-153`
    - **Expected:** `design.md` wireframes and the copy table match the submitted build that judges see.
    - **Actual:** The design doc describes `Hari Ini` and `Tambah Pesanan` only, with no cost or ROI copy keys. The app ships Pesanan, Kos & Belanja, and Untung & ROI tabs. ADR 0003 places costs in v1.1 after the v1 core loop, yet the tabs are in the submitted build.
    - **Suggested fix:** Add one wireframe block and the missing copy rows for the two extra tabs, or mark the screens as v1.1 in the design doc with a date note. Align the demo run-of-show in `review.md` with the three-tab reality.
    - **Reference:** ResitKu keeps a user flow diagram that matches its shipped screens.

11. **PWA-01: Manifest has one SVG icon entry for 192 and 512** (P1, S, Task A)

    - **Files:**
      - `app/public/manifest.webmanifest:12-19`
      - `app/public/icons/bukuos-icon.svg`
    - **Expected:** Installable PWA icons that Android launchers accept, normally PNG at 192 and 512, with `any` and `maskable` purposes kept separate.
    - **Actual:** A single SVG entry declares sizes "192x192 512x512" with purpose "any maskable". Some Android browsers ignore SVG-only entries, so the install prompt and home screen icon can fail even though offline caching works.
    - **Suggested fix:** Export PNG icons at 192 and 512 from the SVG. List `any` and `maskable` as separate entries. Add the PNG files to the service worker shell list in the same change.

12. **PWA-02: Service worker cache version is a hand-edited constant** (P1, S, Task A)

    - **Files:**
      - `app/public/sw.js:1-7,61-74`
    - **Expected:** A rebuilt deploy reaches phones promptly, or the runbook states the one line to bump per deploy.
    - **Actual:** `CACHE_NAME` is `bukuos-shell-v1` and assets are cache-first. Without a bump, a returning phone can keep the old JS and CSS after a fix deploy. No runbook mentions the bump.
    - **Suggested fix:** Add the cache bump to DEP-02's deploy steps, or serve `index.html` network-first and keep cache-first only for icons and manifest. The navigation handler at `sw.js:44-59` already prefers network and updates the cached page.

13. **CODE-01: Tests cover domain logic only, in one file, node environment** (P1, M, Task A)

    - **Files:**
      - `app/vite.config.ts:10-13`
      - `app/src/__tests__/bukuos.test.ts:55`
    - **Expected:** At least one rendered UI test for the core loop, such as adding an order and marking it paid.
    - **Actual:** Eight tests pass, all at lib level, in a node environment with no DOM. Form handling, the expense delete confirm, and the language toggle have no rendered coverage. Peer suites cited in their READMEs run 66 to 345 tests, including component tests.
    - **Suggested fix:** Phone evidence in `review.md` carries Gate 3 today. After submission, add jsdom and Testing Library for two flows only: mark paid from the unpaid list, and delete expense through its confirm step.

14. **UI-05: Inline BM and EN strings bypass the copy dictionary** (P2, S, Task B)

    - **Files:**
      - `app/src/App.tsx:73,84,98,109,117,124,156-158,184`
      - `app/src/components/RoiTab.tsx:72`
      - `docs/design.md:115`
    - **Expected:** All UI text lives in `i18n/dictionary.ts`, per `design.md` section 3, so the BM and EN parity test covers every string.
    - **Actual:** Toast texts, nav labels, the skip link, and the ROI range group label are inline ternaries outside `COPY`. The parity test at `bukuos.test.ts:304` cannot see them.
    - **Suggested fix:** Move the strings into `COPY` under `action` and `nav`, then extend the parity check to a key count assertion.

15. **UI-06: Form error clears on any keystroke, for all fields at once** (P2, S, Task B)

    - **Files:**
      - `app/src/components/OrdersTab.tsx:151-152`
      - `app/src/components/ExpensesTab.tsx:131-132`
    - **Expected:** An error stays until its field passes, and each field points at its own message.
    - **Actual:** The form `onChange` clears the single `errorKey`, so fixing the customer name also hides an amount error the user has not reached. Every field shares one `aria-describedby` target.
    - **Suggested fix:** Clear the error on submit revalidation only. Split the message ID per field when the form is next touched for UI-02.

16. **UI-07: No search or filter once a week of orders piles up** (P2, M, Task B)

    - **Files:**
      - `app/src/lib/money.ts:160-191`
      - `app/src/components/OrdersTab.tsx:221-276`
    - **Expected:** The seller can find an order by customer name across dates, as lists grow past a few days.
    - **Actual:** Lists are filtered by the selected date only. There is no search input in `app/src/`.
    - **Suggested fix:** Add a customer-name filter above the unpaid list that works on the selected date first. Cross-date search can follow with the WF-01 export work.
    - **Reference:** ResitKu offers search, category and amount filters, and sorting on its records screen.

17. **PWA-03: "Today" is frozen when the app loads** (P2, S, Task A)

    - **Files:**
      - `app/src/App.tsx:41-42`
      - `app/src/components/Header.tsx:73-74`
    - **Expected:** An app left open overnight rolls to the new MYT date on next use.
    - **Actual:** `todayMyt` and the initial selected date are captured once at mount. The `Hari Ini` button does call a fresh `getMytToday()`, so recovery exists but needs a manual tap.
    - **Suggested fix:** Refresh the today value on `visibilitychange` and window focus. Update the selected date only if it still equals the old today value.

18. **WF-02: `dev` branch forked before the `app/` and `docs/` restructure** (P1, S, Task A)

    - **Files:**
      - `dev` branch commit `9025044`
      - `main` commit `ca25cb3`
    - **Expected:** One live branch during submission week, with feature work landed on `main` by PR as the last four PRs were.
    - **Actual:** `dev` sits on the pre-restructure flat layout (44 files differ, mostly moves) plus one UI commit. Merging it now would collide across the whole tree for one component.
    - **Suggested fix:** Port the stepper commit by hand per UI-04, then delete `dev` locally and on the remote after the port lands. No other work is stranded on it.

### How to test

- Run `npm test` and `npm run check` from `app/` before any commit, per `docs/AGENTS.md`.
- On a real phone at 360px and 390px width, run the offline loop: open the PWA, go offline, add an order, tap `Tanda Sudah Bayar`, confirm `Hasil Hari Ini` updates in under 60 seconds.
- Toggle BM and EN across all three tabs. Confirm no order data changes and no layout breaks.
- In DevTools Network, add and pay an order. Confirm zero requests carry user data.
- For DEP-01, open the live URL in a private browser window on the phone. Confirm the app loads with empty storage.

### Done when

- P0 items 1 to 4 are ticked in `verifier.md` with evidence, and the deadline string at `verifier.md:6` is filled.
- The live URL in `README.md` opens on a real phone and stays up until 14 Dec 2026.
- The demo video is at most 2:00, shows the live URL, and ties the SDG 8 claim to measured timings in `review.md`.

### Delivery

Work P0 items in order today. Owners follow `plan.md`: Task A owns core and deployment, Task B owns UI and copy, Task C owns docs and the verifier, Task D owns real user evidence and demo, Task E owns sign-off. Coordinate before editing another owner's files. Use conventional commit prefixes, and keep every commit deployable.

**Related artifacts:** [Verifier](verifier.md) · [Plan](plan.md) · [Design](design.md) · [ADR 0002](adr/0002-export-import.md) · [README](../README.md)
