# Improvements: minute review of Buku555 Digital

### Background

The core loop works. Guards, tests, and the build pass today. The gaps are deployment evidence, doc drift after the cost and ROI tabs landed, and missing record controls such as edit, delete for orders, and export. Five were read in depth. The rest were screened and are listed at the end with a transfer note or a reason nothing transfers. This single list grows by appending the next number to Progress and Scope over time. Never a new section. Build order sits in the Depends on column.

### Progress

| No  | ID      | Title                                                                   | Priority | Effort | Owner          | Depends on     | Status |
| --- | ------- | ----------------------------------------------------------------------- | -------- | ------ | -------------- | -------------- | ------ |
| 1   | DEP-01  | Live URL is not recorded and could not be reached from checked accounts | P0       | S      | Task A         | —              |        |
| 2   | DEP-02  | No reproducible deploy path in the repo                                 | P0       | S      | Task A         | —              |        |
| 3   | DOC-01  | Submission deadline is still TBD in the verifier header                 | P0       | S      | Task E         | —              |        |
| 4   | DOC-02  | All verifier gates are unchecked on submission morning                  | P0       | M      | Task C, Task E | DEP-01         |        |
| 5   | WF-01   | Export and import are decided in ADR 0002 and spec T9, but not built    | P1       | L      | Task A         | —              | Done   |
| 6   | UI-01   | Sample data mixes into the real ledger and its takings                  | P1       | M      | Task B         | —              |        |
| 7   | UI-02   | Orders cannot be edited or deleted                                      | P1       | L      | Task A, Task B | —              |        |
| 8   | UI-03   | Mark paid is one-way, and success messages are screen-reader only       | P1       | M      | Task B         | —              |        |
| 9   | UI-04   | Quantity steppers exist on the `dev` branch only                        | P1       | M      | Task B         | WF-02          |        |
| 10  | DOC-03  | Design doc shows two screens. The app ships three tabs                  | P1       | S      | Task C         | —              |        |
| 11  | PWA-01  | Adaptive PWA icons: PNG 192/512, separate maskable, apple touch icon    | P1       | S      | Task A         | DEP-02         |        |
| 12  | PWA-02  | Service worker cache version is a hand-edited constant                  | P1       | S      | Task A         | PWA-01         |        |
| 13  | CODE-01 | Tests cover domain logic only, in one file, node environment            | P1       | M      | Task A         | —              |        |
| 14  | UI-05   | Inline BM and EN strings bypass the copy dictionary                     | P2       | S      | Task B         | —              |        |
| 15  | UI-06   | Form error clears on any keystroke, for all fields at once              | P2       | S      | Task B         | UI-02          |        |
| 16  | UI-07   | No search or filter once a week of orders piles up                      | P2       | M      | Task B         | WF-01          | Done   |
| 17  | PWA-03  | "Today" is frozen when the app loads                                    | P2       | S      | Task A         | —              |        |
| 18  | WF-02   | `dev` branch forked before the `app/` and `docs/` restructure           | P1       | S      | Task A         | —              |        |
| 19  | SET-00  | Settings contract: one stored settings object, defaults, apply helper   | P1       | S      | Task A         | —              | Done   |
| 20  | ADB-01  | Guide: wireless debugging, pair, connect, reverse, `localhost:5173`     | P1       | S      | Task A         | —              | Done   |
| 21  | HOME-01 | Add to Home guide: first-run card, permanent hide, gone when installed  | P1       | M      | Task B         | —              | Done   |
| 22  | SET-01  | Settings tab shell with six sections in order                           | P1       | M      | Task B         | SET-00         | Done   |
| 23  | SET-02  | Language toggle moves from header into Settings                         | P1       | S      | Task B         | SET-01         | Done   |
| 24  | SET-03  | Appearance: Light, Dark, System                                         | P1       | L      | Task B         | SET-00, SET-01 | Done   |
| 25  | SET-04  | Accessibility: text size, font, display and motion                      | P1       | M      | Task B         | SET-01         | Done   |
| 26  | SET-05  | Import and export data section ui (logic in WF-01)                      | P1       | S      | Task B         | SET-01         | Done   |
| 27  | SET-06  | Privacy Notice and About with GitHub repo link, last section            | P1       | S      | Task C, Task B | SET-01         | Done   |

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
    - **Suggested fix:** Export `icon-192.png` and `icon-512.png` from the SVG as `any` icons. Export `icon-maskable-512.png` full-bleed with no rounded corners, background `#8B261D` to match the SVG tile, and the centred 555 badge kept inside the central safe zone. Add `apple-touch-icon` as a 180 PNG and split manifest entries so `any` and `maskable` are separate. Add the PNG files to `APP_SHELL` in `sw.js` and bump `CACHE_NAME` to `bukuos-shell-v2` in the same commit, which also settles PWA-02.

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

19. **SET-00: Settings contract** (P1, S, Task A). Depends on nothing. Land this first.

    - **Contract.** One optional `settings` object on `BukuOsStore`. Old v1 data without the field loads unchanged. Sanitize in `storage.ts` with defaults, same style as `sanitizeOrder` at `storage.ts:35-66`.
    - **Fields.** `theme`: `system`, `light`, `dark`, default `system`. `textSize`: `standard`, `large`, `xlarge`, default `standard`. `font`: `sans`, `serif`, default `sans`. `reduceMotion`: boolean, default false. `highContrast`: boolean, default false.
    - **Not in the contract.** Language stays in the existing `store.language` field. No duplicate source of truth.
    - **Helper.** New `lib/settings.ts` exports `DEFAULT_SETTINGS`, `sanitizeSettings`, and `applySettings(settings)`. `applySettings` sets `data-theme`, `data-textsize`, `data-font`, `data-motion`, and `data-contrast` on `document.documentElement`. CSS in later tasks reads those attributes.
    - **Done check.** Existing saved stores load with defaults. A unit test covers sanitize defaults and invalid values falling back.

20. **ADB-01: Wireless ADB reverse guide** (P1, S, Task A). Depends on nothing. Docs only, so it can land any time.

    - **Deliverable.** New `docs/adb-wireless.md`, plus one link row in `README.md` Artifacts by Task C in the same commit or a follow-up.
    - **Sections in order.**
      1. Developer options on the phone. Tap build number seven times to enable Developer options. Turn on Wireless debugging. Keep phone and PC on the same Wi-Fi. Open Pair device and note the IP, pairing port, and pairing code.
      2. Local machine. Run `adb devices` first. Then `adb pair <ip>:<pairPort> <code>`. Then `adb connect <ip>:<connectPort>`. Note the pair port and connect port are different numbers. Then `adb reverse tcp:5173 tcp:5173`. Confirm with `adb devices` that the phone shows as `device`, not `unauthorized` or `offline`.
      3. Run the dev server from `app/` with `npm run dev`. Vite already binds `127.0.0.1`, set for reverse forwarding in commit `9c11b10`, at `app/vite.config.ts:8`.
      4. Phone browser. Open Chrome (Android) or Safari at `http://localhost:5173`. The reverse rule forwards phone `localhost` to the PC dev server. Add a note that `adb reverse` is Android only, and iPhone Safari needs the PC LAN address instead, which the current `127.0.0.1` host will refuse.
    - **Troubleshooting.** Four short entries: port moved to 5174 in the terminal, so rerun `adb reverse` for that port. Phone reboot or Wi-Fi change, so rerun connect and reverse. `unauthorized`, so accept the prompt on the phone. Blank page, so check the dev server terminal is still running.
    - **Done check.** A second person follows the doc on a fresh phone and reaches the app in a mobile browser without extra help.

21. **HOME-01: Add to Home guide** (P1, M, Task B). Depends on nothing. Own storage key, so it never waits on SET-00.

    - **Files.** New `app/src/components/AddToHomeGuide.tsx`, one mount line in `App.tsx` above the bottom nav, one new dictionary block for guide copy in BM and EN.
    - **Behaviour.** Show once on first run only. Hide forever when the X is tapped, stored under its own key `bukuos_addtohome_dismissed`, outside the main store. Never render when already installed, checked two ways: `matchMedia('(display-mode: standalone)')` and iOS `navigator.standalone`. Also hide after a `beforeinstallprompt` accept event in the same session.
    - **Content.** Android Chrome steps: browser menu, then Install app or Add to Home screen. iPhone Safari steps: Share, then Add to Home Screen. Pick the shown steps by user agent, with Android copy as default.
    - **Placement.** Card pinned above the mobile bottom nav, below `main`. Not a modal. The X is at least 44px and labelled in both languages.
    - **Done check.** Fresh browser shows the card once. X hides it across reloads. Installed PWA shows nothing.

22. **SET-01: Settings tab shell** (P1, M, Task B). Depends on SET-00.

    - **Files.** `app/src/App.tsx` tab wiring only, new `components/settings/SettingsTab.tsx`, stub section components.
    - **Work.** Add `settings` to `TabId` via SET-00's contract change, add the fourth tab to mobile and desktop nav with a settings icon, and call `applySettings(store.settings)` in one effect. Mobile nav goes from three columns to four. Labels stay short: `Tetapan` / `Settings`.
    - **Section order.** Language, Appearance, Accessibility, Import and export data, Privacy Notice, About last.
    - **Conflict rule.** One component file per settings section, named in SET-02 to SET-06. Each task adds copy keys in its own dictionary block. No task edits another task's section file.
    - **Done check.** Settings tab opens with no data loss on the other tabs, and stub sections render their headings in BM and EN.

23. **SET-02: Language section** (P1, S, Task B). Depends on SET-01.

    - **Files.** New `components/settings/LanguageSection.tsx`.
    - **Work.** Move the BM and EN toggle into the section, bound to the existing `store.language` handler. Remove the header toggle in `Header.tsx:51-56` only after the settings toggle works, so there is never a moment with no language switch.
    - **Done check.** Toggle in Settings switches all copy, and the header no longer duplicates the control.

24. **SET-03: Appearance, Light, Dark, System** (P1, L, Task B). Depends on SET-00 and SET-01.

    - **Files.** `app/src/index.css` tokens first, then new `components/settings/AppearanceSection.tsx`, then one effect addition in `App.tsx`.
    - **Work.** Define semantic variables for paper, card, ink, muted text, borders, and button surfaces under `:root` and `[data-theme="dark"]`. Map System to `prefers-color-scheme` in `applySettings`. Replace arbitrary hex card and input colours in tab components with the existing `buku-ledger-card` and `buku-input` classes, tokens first and components second, so each commit stays deployable. The maroon header stays maroon in both themes.
    - **Done check.** At 390px, all tabs plus Settings show no light card surfaces in Dark, and System follows the phone setting. Body text contrast holds at 4.5 to 1 in both themes.

25. **SET-04: Accessibility section** (P1, M, Task B). Depends on SET-01.

    - **Files.** New `components/settings/AccessibilitySection.tsx`, `index.css` attribute rules, one effect addition in `App.tsx`.
    - **Text size.** `standard`, `large`, `xlarge` map to root font-size 100, 115, and 130 percent. Tailwind sizes are rem based, so the root change scales the app. Check bottom nav labels and stamps at xlarge for wrapping.
    - **Font.** `sans` is the current system stack at `index.css:28`. `serif` switches the body stack to Georgia and Times New Roman, matching `.buku-serif` at `index.css:34`.
    - **Display and motion.** `reduceMotion` adds a `data-motion="reduce"` rule that stops transitions, extending the existing `prefers-reduced-motion` block at `index.css:97-100`. `highContrast` switches muted text and border variables to darker values in both themes.
    - **Done check.** Each control changes the app live on all tabs, survives reload, and returns to defaults when reset.

26. **SET-05: Import and export data section** (P1, S, Task B). Depends on SET-01. Logic is WF-01, not this task.

    - **Files.** New `components/settings/DataSection.tsx` only.
    - **Work.** Render the section with Export and Import buttons in a visibly pending state, plus one honest line in BM and EN that the feature lands with WF-01. No dead buttons that look functional.
    - **Done check.** Section sits between Accessibility and Privacy Notice. When WF-01 lands, Task A wires the handlers in this file only, with no shell changes.

27. **SET-06: Privacy Notice and About** (P1, S, Task C copy, Task B mount). Depends on SET-01.

    - **Files.** New `components/settings/AboutSection.tsx`, copy keys in dictionary.
    - **Privacy Notice content.** Based on ILMUcode Hackathon Terms 16.1 and 16.2, in plain words: records stay on this phone in browser storage, no bank, e-wallet, or customer contact fields exist, export is by the user's own action only, and clearing browser data deletes the ledger. State that sample data is fake. No legal claim beyond the hackathon terms.
    - **About content.** App name Buku555 Digital, the offline purpose line, and an open-source row: GitHub icon plus text link to `https://github.com/AdamDuke1956/IlmuCode-Hackathon`. About is the bottom-most section.
    - **Done check.** Both sections render in BM and EN from dictionary keys owned by this task, and the GitHub link opens the repo.

### How to test

- Run `npm test` and `npm run check` from `app/` before any commit, per `docs/AGENTS.md`.
- On a real phone at 360px and 390px width, run the offline loop: open the PWA, go offline, add an order, tap `Tanda Sudah Bayar`, confirm `Hasil Hari Ini` updates in under 60 seconds.
- Toggle BM and EN across all three tabs. Confirm no order data changes and no layout breaks.
- In DevTools Network, add and pay an order. Confirm zero requests carry user data.
- For DEP-01, open the live URL in a private browser window on the phone. Confirm the app loads with empty storage.

- Settings: change theme, text size, font, and motion in Settings. Reload and confirm each persists. Render Settings in BM and EN.
- Add to Home: fresh browser shows the card once, the X hides it after reload, and the installed PWA shows nothing.
- Icons: install to the home screen on Android. Confirm the unmasked and masked icons look right.
- Wireless ADB: follow ADB-01 on a second phone through localhost:5173.

### Done when

- P0 items 1 to 4 are ticked in `verifier.md` with evidence, and the deadline string at `verifier.md:6` is filled.
- The live URL in `README.md` opens on a real phone and stays up until 14 Dec 2026.
- The demo video is at most 2:00, shows the live URL, and ties the SDG 8 claim to measured timings in `review.md`.

### Delivery

Work P0 items in order today. Owners follow `plan.md`: Task A owns core and deployment, Task B owns UI and copy, Task C owns docs and the verifier, Task D owns real user evidence and demo, Task E owns sign-off. Coordinate before editing another owner's files. Use conventional commit prefixes, and keep every commit deployable. Settings build order: SET-00 contract first, then ADB-01, PWA-01, and HOME-01 in parallel lanes with separate files. SET-03 and SET-04 add their App.tsx effect lines one at a time.

**Related artifacts:** [Verifier](verifier.md) · [Plan](plan.md) · [Design](design.md) · [ADR 0002](adr/0002-export-import.md) · [README](../README.md)
