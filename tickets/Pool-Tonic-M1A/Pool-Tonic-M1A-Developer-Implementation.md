# Pool Tonic M1A | Existing application corrections

**December 20, 2026 | Ready for developer review and implementation planning**

Developer implementation specification. Source baseline: PoolPal-main (1).zip, commit e4293e363e127c6b62fba236144f4018b8547964, app manifest 1.0.0. Prepared from the M0 blueprint and M1.0 audit. The source review is complete. Native/device, staging and store evidence is still outstanding. This document proposes implementation steps and acceptance tests. It records no implemented fixes and no passing post-fix tests.

**Recommendation** — P0 PT-01 to PT-06 are the recommended first release blockers. Start by suppressing unsupported guidance and incorrect unit and volume claims if the affected paths are exposed. Confirm PT-26 database isolation in M1B in parallel. Source and mock evidence do not establish a production data breach or device reproduction.

## 1. Scope and delivery sequence

| PR | Workstream | Proposed hours | Tickets | Acceptance target |
|---|---|---:|---|---|
|A1|Water assessment and treatment integrity|24–40|PT-01, PT-02, PT-03, PT-06, PT-22|No unsafe default, mismatched treatment section or mislabeled measurement. Approved rule fixtures and all consumers agree.|
|A2|Account, pool context and reminders|16–28|PT-18, PT-08, PT-24, PT-17|Late responses cannot cross identities or pool contexts. Refresh errors cannot appear as empty lists. Logs contain no test content.|
|A3|Pool profile and volume accuracy|18–32|PT-04, PT-05, PT-10, PT-11|Physical volume and profile choices round-trip. Attached and detached billing units follow the approved definitions.|
|A4|Reading capture and saved history|20–34|PT-07, PT-09, PT-12, PT-30|Recording is bound to the initiating owner/pool and intended session. Strip source and uncertainty survive the flow.|
|A5|Recoverable case and checklist writes|20–34|PT-13, PT-14, PT-15|Acknowledged storage is the source of truth. Failed and interrupted saves remain recoverable without duplicate records or silent loss.|
|A6|Profile, recovery and help polish|10–18|PT-16, PT-23, PT-28, PT-29|Location fields round-trip, recovery and contact paths work, and no unverified availability claim remains.|
| QA | Baseline and combined regression | 12–22 | All in-scope | Reproduce, capture evidence, run combined regression |

**Estimated effort** — 120–208 engineering hours (approximately 15–26 eight-hour engineering days). One experienced developer familiar with the project; focused fixes, automated tests and combined QA. This is a planning range, not a quote or schedule. Excludes M1B schema/policy/CI implementation, M1C, separate features, reviewer waiting time, and production rollout. Update after baseline reproduction. A1 guards first. A2 before scoped integration in A4/A5. A3 can overlap A2. Finish A1 domain integration after A3/A4. A6 may proceed in parallel.

## 2. Baseline setup and shared contracts

- [ ] Confirm actual current branch SHA, native build numbers, OS/device, environment, locale, measurement preference and lawfully authorized staging/test accounts. If newer than the ZIP, record which tickets still reproduce and attach changed paths. Keep original issue evidence.
- [ ] Use the previous M1.0 audit kit (included separately in this package). Re-run its read-only probe against the extracted baseline if available. The observed JSON is defect evidence, never a passing target for the corrected app.
- [ ] On the developer checkout, use the compatible Node/pnpm/Expo toolchain and checked-in pnpm-lock.yaml. From the intended branch run pnpm install --frozen-lockfile; record tool versions and output. Run pnpm exec tsc --noEmit and pnpm run lint. The ZIP has no typecheck or test script; failures here become evidence. Keep Edge Function Deno checks distinct from native TypeScript checking if the shared config includes both.
- [ ] Open six proposed PRs or equivalent focused branches, preserving consumer Expo identity and existing routes, API calls and data. Add tests alongside each fix using the developer’s approved tooling and existing dependencies. No new major package or monorepo conversion in M1A. CI/build plumbing and migration verification belong to M1B.
- [ ] Use synthetic records, sandbox services and authorized test mailboxes. Do not perform real purchases, send customer-facing messages, scan production records or copy credentials into artifacts.

**Input and rule contract**

A single validated domain result should drive current cards, treatment, diagnostic evidence and AI context. Preserve raw data. Add a small typed quality result with reasons rather than treating missing values as ideal. Source, body/sanitizer, unit, sample time and rule applicability govern whether positive assurance can be shown. A known reviewed severe finding remains visible alongside missing data. Do not derive new pool-care thresholds or dosage guidance in this milestone.

**Identity contract**

Snapshot owner, pool and request generation at the start of asynchronous work. Before applying a reply or cache entry compare that identity to its target. On identity or pool change immediately mask incompatible rendered state. Same-user token refresh does not invalidate correct private data. Never infer the write target from the current active pool after await.

**Save contract**

A write result is acknowledged only if the expected authenticated scope and returned row match. Separate draft, saving, confirmed, failed and ambiguous response. On failure preserve the private draft and last confirmed state. Capture a stable client key before create. If a response is lost, reconcile using a verified server unique identity before retry; a local ID alone does not guarantee idempotency.

**History and compatibility**

Keep existing raw readings and cases readable. Treat legacy metadata and timestamps as uncertain when not known. Prefer additive schema changes through M1B with a tested old-client path; no broad migration that recategorizes unknown sanitizer, old environments, volumes or legacy diagnoses by guess.

**Example engineering interfaces (proposal only)**

```ts
type Scope = { ownerId: string; poolId: string; generation: number };
type Quality = 'valid' | 'missing' | 'malformed' | 'unsupported' | 'stale' | 'ambiguous';
type AssessmentState = 'loading' | 'fetch_error' | 'no_reading' | 'unverified' | 'abnormal' | 'reviewed_complete';
// A typed quality result is independent of the existing chemistry band.
type ReadingEvidence = {
  param: ParamKey; raw: string | number | null; unit: string;
  value?: number; interval?: [number, number]; quality: Quality;
};
// Include method, sampleAt, profile and owner/pool at the enclosing assessment.
// When incomplete: retain known reviewed warnings, suppress positive assurance.
// Save result must match the original scope and draft before advancing.
type WriteResult =
  | { state: 'confirmed'; id: string; revision?: number }
  | { state: 'failed' | 'ambiguous'; retryReference: string; reason: string };
```

## 3. Implementation checklist by pull request

### A1 — Water assessment and treatment integrity

**Estimated 24–40 hours.** Start now with suppression of unsupported reassurance and mismatched guidance. Complete the reviewed rule integration after A3 and A4 supply correct profile and measurement data.

#### PT-01 — High pH still shows low-pH products (P0)

**M1.0 evidence (Probe + source)** — With the other control values unchanged, pH 8.4 selected ph_high and 6.9 selected ph_low. Steps change, but both paths render the same low-pH subtitle, products, causes, dosage reference and retest note.

**Existing source anchors** — [app/(treatment)/reading/plan.tsx:62-74](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/app/%28treatment%29/reading/plan.tsx#L62-L74), [app/(treatment)/reading/plan.tsx:118-119](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/app/%28treatment%29/reading/plan.tsx#L118-L119), [app/(treatment)/reading/plan.tsx:182-255](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/app/%28treatment%29/reading/plan.tsx#L182-L255), [app/(treatment)/reading/_data.ts:104-185](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/app/%28treatment%29/reading/_data.ts#L104-L185)

- [ ] In plan.tsx remove the unconditional const plan = TREATMENT_PLAN. In _data.ts keep the existing alert case keys and resolve a single reviewed content object for the selected case. Include title, subtitle, steps, products, causes, dosage and retest together; localize keys in the two dictionaries.
- [ ] Render alerts for every detected abnormal reading. If several are present, make the active case explicit and suppress combined actionable directions until reviewed. Hide absent or unapproved sections and their headings. Never fall back to the low-pH object. Remove the unconditional green note; keep the footer navigation functional.
- [ ] Only resolve guidance from the acknowledged reading passed by A4 or a verified scoped current reading. Keep the current low-pH content disabled until its case mapping and wording are reviewed.

**Dependency / approval** — A1 can suppress immediately. Final re-enable requires A3, A4 and the pool-care reviewer.

**Regression checks**
- [ ] A-01-01 (logic). Compare the synthetic ph_high and ph_low probe fixtures; then chlorine, phosphate and two simultaneous alerts. Expected — Active case owns every rendered section. No content from another case and no unreviewed combined plan.
- [ ] A-01-02 (device). Open from new results and from the Readings tab. Switch case, switch pool and use Back. Repeat EN/ES. Expected — Header, sections, warning and footer match the active reading or a neutral unavailable state.
- [ ] Attach the fixed revision and evidence to the tracker.

#### PT-02 — No matching alert becomes an all-clear (P0)

**M1.0 evidence (Probe + source)** — The alert function returned an empty list for no latest reading, pH alone and a control with Total Hardness 1000 marked very_high. The screen maps an empty list to “Your pool is safe!” and says all levels are ideal.

**Existing source anchors** — [app/(treatment)/reading/plan.tsx:64-74](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/app/%28treatment%29/reading/plan.tsx#L64-L74), [app/(treatment)/reading/plan.tsx:98-114](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/app/%28treatment%29/reading/plan.tsx#L98-L114), [app/(treatment)/reading/_data.ts:95-102](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/app/%28treatment%29/reading/_data.ts#L95-L102), [app/(treatment)/reading/_data.ts:1441-1445](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/app/%28treatment%29/reading/_data.ts#L1441-L1445)

- [ ] Replace alerts.length === 0 as a success condition. Return evaluation state separately from alerts. Represent loading, request error, no reading, incomplete/unverified, abnormal and reviewed-complete. Do not conflate an empty list with a successful evaluation.
- [ ] In _data.ts distinguish unmapped abnormal parameters from parameters with no abnormality. Display the unresolved measurement and a review/retest path. A loaded valid set may say no flagged issue among the assessed measurements; remove the blanket safe claim.
- [ ] Pass evaluation state from the reading domain into the treatment screen and suppress stale or unknown scope data during a transition. Use the same state in dashboard and readings summaries.

**Dependency / approval** — A1 rule-quality state; A2 context; A4 acknowledged reading.

**Regression checks**
- [ ] A-02-01 (logic). No row, pH-only row, probe Total Hardness 1000 tagged very_high, complete reviewer-approved control. Expected — No missing or unmapped case reaches the success branch; warning is retained; the reviewed control shows only the approved result.
- [ ] A-02-02 (device). Throttle or fail the latest fetch; retry while switching pool. Expected — Loading, error, empty and reviewed states are distinguishable. No flash of the all-clear card.
- [ ] Attach the fixed revision and evidence to the tracker.

#### PT-03 — Invalid or incomplete readings score safe (P0)

**M1.0 evidence (Probe + source)** — Blank, spaces and abc produced ideal and safe. The parser accepted 7.4x as 7.4. A pH-only value of 7.4 also returned safe. The manual form requires main fields, so these are engine results, not a device reproduction.

**Existing source anchors** — [data/readingBands.ts:193-200](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/data/readingBands.ts#L193-L200), [data/readingBands.ts:1077-1112](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/data/readingBands.ts#L1077-L1112), [app/(readings)/enter-test-results.tsx:108-141](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/app/%28readings%29/enter-test-results.tsx#L108-L141), [app/(readings)/water-results.tsx:55-84](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/app/%28readings%29/water-results.tsx#L55-L84), [data/askPoolTonic.ts:168-177](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/data/askPoolTonic.ts#L168-L177), [app/(readings)/reading-history.tsx:68-86](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/app/%28readings%29/reading-history.tsx#L68-L86), [app/(tabs)/readings.tsx:75-95](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/app/%28tabs%29/readings.tsx#L75-L95)

- [ ] Separate strict manual number parsing from the catalog chart parser in readingBands.ts (or small pure readingQuality.ts). Accept the entire trimmed decimal string with one configured decimal separator, preserve numeric zero, reject malformed, nonfinite, empty and mixed separators. Band/range labels require an explicit interval path; do not feed their first number to the scalar classifier.
- [ ] Introduce a typed quality result (valid, missing, malformed, unsupported, stale or ambiguous) separate from the existing band union. If an invalid field must be rendered, display unavailable rather than constructing ideal. Make overall and swim derivation accept validated, scoped measurements and completeness metadata. Existing unable_to_determine can be reused; a known severe condition must remain visible even if other fields are missing.
- [ ] Have the reviewer specify required fields, freshness and validity for each body/sanitizer/source combination. Gate positive reassurance until those rules are defined, inputs are valid and current, and contradictions are resolved. Update every current-status consumer, including the AI context, UI badge map and history distinction. Do not rewrite historical raw values or silently certify stored legacy status.

**Dependency / approval** — Pool-care reviewer to approve applicability, thresholds, freshness and safety wording. A3/A4 supply correct inputs.

**Regression checks**
- [ ] A-03-01 (logic). Fixtures with missing key, null, empty, spaces, abc, 7.4x, nonfinite, mixed separators, numeric zero and equivalent 7.4 / 7,4. Expected — Only valid numeric inputs reach scalar rules. Missing/invalid inputs never map to ideal. Zero is preserved.
- [ ] A-03-02 (logic). pH-only; unknown sanitizer; stale set; complete approved fixture; incomplete set with reviewer-known severe finding. Expected — Incomplete and stale inputs cannot receive positive reassurance. Confirmed warning remains visible. Approved complete set follows approved reference.
- [ ] A-03-03 (device). Enter a test, open results, dashboard, Readings, history and AI context. Check EN/ES. Expected — Same validated assessment; dated history can remain readable without being represented as current.
- [ ] Attach the fixed revision and evidence to the tracker.

#### PT-06 — Treatment changes the phosphate unit (P0)

**M1.0 evidence (Probe + source)** — The phosphate input uses ppb. A 1000 fixture produced a phosphate alert with value 1000. The screen appends ppm to every numeric alert except pH, changing the displayed unit without conversion.

**Existing source anchors** — [data/chooseTestMethod.ts:172-178](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/data/chooseTestMethod.ts#L172-L178), [app/(treatment)/reading/_data.ts:1416-1421](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/app/%28treatment%29/reading/_data.ts#L1416-L1421), [app/(treatment)/reading/plan.tsx:140-145](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/app/%28treatment%29/reading/plan.tsx#L140-L145)

- [ ] Create shared field metadata keyed by ParamKey (existing field metadata in chooseTestMethod.ts is the starting point). Add param key and unit to TreatmentAlert. Replace the numeric-text ppm suffix in plan.tsx with the declared unit and locale-formatted value.
- [ ] Reuse metadata for manual/strip input, results, history, treatment and AI context. Keep phosphate in its declared ppb where stored as ppb; if a reviewed adapter converts units, convert value and unit together and preserve source. pH has no concentration suffix.

**Dependency / approval** — A4 normalization / persistence adapter; no schema change solely for display.

**Regression checks**
- [ ] A-06-01 (logic). Pass existing phosphate 1000 fixture and pH plus concentration fields through formatting. Expected — Phosphate is 1000 ppb or equivalent with documented conversion. pH has no ppm label. Value and unit remain consistent.
- [ ] A-06-02 (device). Save and reopen the phosphate test in both languages; inspect alert, history, results and test AI context. Expected — Each uses the same parameter identity and unit. No unconverted relabeling.
- [ ] Attach the fixed revision and evidence to the tracker.

#### PT-22 — Fiberglass range and badge disagree (P1)

**M1.0 evidence (Probe)** — For Fiberglass the app returns a calcium hardness range of 80–120. The classifier still labels 121, 180 and 220 ideal. It returns high at 221. This is an internal contradiction, with no judgment about the correct threshold.

**Existing source anchors** — [data/readingBands.ts:250-271](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/data/readingBands.ts#L250-L271), [data/readingBands.ts:499-504](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/data/readingBands.ts#L499-L504)

- [ ] Consolidate the calcium hardness range selection and status classification into one reviewer-approved per-surface rule. Keep the existing getIdealStatusRange/band entry points as adapters if useful; avoid independent duplicate thresholds and status overrides that contradict the chosen range.
- [ ] Compare all surface branches and both overall summaries against one fixture table. Preserve rule version or raw historical evidence; suppress positive claims for unsupported rule/profile combinations while review is pending.

**Dependency / approval** — Reviewer resolves conflicting range and classifier values. Do not pick either observed range as authoritative.

**Regression checks**
- [ ] A-22-01 (logic). Baseline fiberglass samples 80, 120, 121, 180, 220, 221; then below/on/above every approved boundary. Expected — Range, individual band and aggregate badge use one approved table. Exact correct values require reviewer sign-off.
- [ ] A-22-02 (device). Change surface type; revisit an old result and a new result. Expected — Historical raw measurement stays unchanged. Current classification uses the approved profile; unapproved/stale context is identified.
- [ ] Attach the fixed revision and evidence to the tracker.

**Batch exit** — No unsafe default, mismatched treatment section or mislabeled measurement. Approved rule fixtures and all consumers agree.

### A2 — Account, pool context and reminders

**Estimated 16–28 hours.** Introduce a shared owner/pool request guard before A4 and A5. Treat account isolation and reminder changes as cross-cutting regression areas.

#### PT-18 — Account changes can leave old state behind (P1)

**M1.0 evidence (Source risk)** — My List is shared in root memory without an owner key. A profile load writes results after an await without checking the active identity. Logout proceeds to Welcome without checking the returned error. Cross-account exposure needs testing.

**Existing source anchors** — [app/_layout.tsx:55-67](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/app/_layout.tsx#L55-L67), [providers/ShopListProvider.tsx:19-44](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/providers/ShopListProvider.tsx#L19-L44), [providers/AuthProvider.tsx:43-67](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/providers/AuthProvider.tsx#L43-L67), [app/(tabs)/profile.tsx:81-91](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/app/%28tabs%29/profile.tsx#L81-L91), [providers/AuthProvider.tsx:70-104](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/providers/AuthProvider.tsx#L70-L104), [providers/TestStripProvider.tsx:88-107](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/providers/TestStripProvider.tsx#L88-L107), [lib/Supabase.ts:1-10](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/lib/Supabase.ts#L1-L10)

- [ ] In AuthProvider assign a monotonically increasing identity generation to genuine user changes. Clear previous profile and plan before exposing the next identity. Capture generation and owner on loadProfile and refreshProfile; discard stale replies. Track signed-out, loading, ready and profile error separately. Do not reset on an ordinary same-user token refresh.
- [ ] In the root provider composition reset/rekey personal state when owner changes. Audit all pool, TestStrip, Problem, Checklist, Shop List, Learn and Ask/equipment states plus cached media. Scope activePoolId persistence by owner; read existing unscoped value only if it belongs to the verified current owner. Clear private rendered state and pending work on confirmed sign-out; keep any retained draft private to its owner.
- [ ] Handle returned logout errors in profile.tsx. Do not navigate as logged out while stale authenticated data remains available. Use one safe signed-out navigation reset after valid sign-out. Review session persistence in lib/Supabase.ts with M1B before changing storage mechanisms.

**Dependency / approval** — M1B owns authoritative RLS proof. Client scope guards are defense in depth.

**Regression checks**
- [ ] A-18-01 (integration). Use two synthetic owners. Delay A profile/pool/list/reading/case replies; sign out and sign in as B; release A replies; repeat A→B→A. Expected — Only responses for the active owner and generation can affect UI or cache. A belongings never appear to B.
- [ ] A-18-02 (device). Populate A list and pool, switch to B, use Back and relaunch offline. Simulate sign-out failure and same-user token refresh. Expected — No prior-owner visuals or unauthorized draft. Failure surfaces explicitly. Token refresh preserves valid current state.
- [ ] Attach the fixed revision and evidence to the tracker.

#### PT-08 — A pool switch can show the previous result (P1)

**M1.0 evidence (Source risk)** — An uncached switch starts a fetch without clearing the prior latestReading. The response guard prevents some late updates, but old state can remain while waiting. Both screens reuse stored swim status without a freshness gate.

**Existing source anchors** — [providers/PoolProvider.tsx:116-122](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/providers/PoolProvider.tsx#L116-L122), [providers/TestStripProvider.tsx:139-170](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/providers/TestStripProvider.tsx#L139-L170), [app/(tabs)/dashboard.tsx:210-224](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/app/%28tabs%29/dashboard.tsx#L210-L224), [app/(tabs)/readings.tsx:64-100](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/app/%28tabs%29/readings.tsx#L64-L100), [providers/TestStripProvider.tsx:107-164](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/providers/TestStripProvider.tsx#L107-L164), [hooks/useSavedWaterTests.ts:1-25](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/hooks/useSavedWaterTests.ts#L1-L25)

- [ ] In TestStripProvider and PoolProvider return tagged results for the active owner, pool and request generation. On selector change, mask previous result synchronously if scope differs. Do not wait for an effect to clear already-rendered previous-pool data.
- [ ] Cache by owner/pool and generation. Check scope before writing both visible state and cache, including custom strips and loadAllReadings. Separate empty result from fetch error; preserve dated verified same-pool history rather than treating it as a current result. Invalidate the exact saved pool after A4 writes.
- [ ] Dashboard, Readings, treatment, saved tests and AI consumers must use scoped evidence. Gate current status by validated sample time and profile applicability; legacy created_at is recorded time unless semantically verified.

**Dependency / approval** — A2 identity generation + A1 assessment contract.

**Regression checks**
- [ ] A-08-01 (integration). Fast A→B→A switch with throttled B reply; repeat with a missing row and a network error. Expected — No A card while B is selected, no late overwrite, no error incorrectly cached as empty.
- [ ] A-08-02 (device). Open dated/stale result, then start another test and return. Expected — Historical record stays available with date; current summary cannot claim freshness or safety on stale data.
- [ ] Attach the fixed revision and evidence to the tracker.

#### PT-24 — A failed pool fetch can cancel reminders (P1)

**M1.0 evidence (Source risk)** — On fetch error the provider clears its pool list and finishes loading. Sync can then cancel all existing pool reminders before finding no replacements. The sign-in guard also treats a missing active pool like incomplete setup.

**Existing source anchors** — [providers/PoolProvider.tsx:72-85](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/providers/PoolProvider.tsx#L72-L85), [providers/PoolProvider.tsx:128-136](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/providers/PoolProvider.tsx#L128-L136), [lib/weeklyReminderNotification.ts:92-108](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/lib/weeklyReminderNotification.ts#L92-L108), [hooks/useAuthScreenGuard.ts:6-14](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/hooks/useAuthScreenGuard.ts#L6-L14)

- [ ] Represent successful authoritative pool list, loading and failure distinctly in PoolProvider. On refresh error retain last confirmed data for the same owner, visibly mark stale state and expose retry. On identity change clear prior list first. useAuthScreenGuard should route to onboarding only after verified empty successful list, not after an error.
- [ ] Reconcile reminders only from a confirmed owner/list or confirmed sign-out. In weeklyReminderNotification avoid cancel-all-before-replace for refresh; diff desired identifiers against scheduled ones, retain unchanged reminders and handle denied permission or failed scheduling without presenting success. Keep notification permissions voluntary.
- [ ] Ensure reminder reconciliation is ordered by generation or serialized. Handle a genuine delete, sign-out and account switch narrowly so the previous owner does not receive private reminder content.

**Dependency / approval** — A2 identity boundary and correct authoritative-list state.

**Regression checks**
- [ ] A-24-01 (integration). Schedule a test reminder; fail list refresh and separately fail reminder scheduling. Then retry twice. Expected — Error does not clear confirmed schedule; retry leaves one reminder per intended active body.
- [ ] A-24-02 (device). Offline relaunch, no-pool success and genuine pool deletion; repeat sign-out and permission denial. Expected — Only confirmed empty list can start setup. Real removed/old-owner reminders clear; permission denial remains explicit.
- [ ] Attach the fixed revision and evidence to the tracker.

#### PT-17 — AI and checkout logs include private content (P1)

**M1.0 evidence (Source)** — The AI handler logs its assembled system prompt. Equipment identification logs model output. Checkout logs a user ID. A client error path logs the response body. This establishes logging behavior in source, not exposure in production.

**Existing source anchors** — [supabase/functions/ask-pool-tonic/index.ts:253-264](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/supabase/functions/ask-pool-tonic/index.ts#L253-L264), [supabase/functions/identify-equipment/index.ts:38-45](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/supabase/functions/identify-equipment/index.ts#L38-L45), [supabase/functions/create-checkout-session/index.ts:14-18](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/supabase/functions/create-checkout-session/index.ts#L14-L18), [hooks/supabaseHooks.ts:73-86](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/hooks/supabaseHooks.ts#L73-L86)

- [ ] Remove prompt/system context logging, raw model output, checkout user IDs and raw response body logging in the cited files. Inventory all console calls across functions and native hooks. Use a small allowlisted operational event envelope (event code, request correlation ID, status class, duration); avoid arbitrary provider error objects, stable account IDs and full URLs.
- [ ] Use the existing error handling to surface a localized generic failure and correlation reference. Review logs for synthetic success, failure, cancellation, image and checkout paths. Any suspected past exposure goes to the service owner for retention/review; do not collect real customer payloads in the ticket.

**Dependency / approval** — M1C may later change checkout flow. This batch only removes leaking logs.

**Regression checks**
- [ ] A-17-01 (integration). Include unique fake markers in pool name, AI question, test image output, request and provider error. Capture success and error logs locally/staging. Expected — No marker, prompt, secret, private URL or raw response body is logged. Sanitized event remains useful.
- [ ] A-17-02 (integration). Run a synthetic checkout cancellation/failure without a real charge. Expected — Public error copy works and log payload contains only permitted metadata.
- [ ] Attach the fixed revision and evidence to the tracker.

**Batch exit** — Late responses cannot cross identities or pool contexts. Refresh errors cannot appear as empty lists. Logs contain no test content.

### A3 — Pool profile and volume accuracy

**Estimated 18–32 hours.** Work on the existing onboarding and edit routes. Coordinate schema enum and detached-child constraints with M1B. Coordinate pool counting with M1C.

#### PT-04 — Decimal commas and unit changes alter volume (P0)

**M1.0 evidence (Probe + source)** — An 8 × 4 m rectangle with both depths entered as 1,5 yielded 32,000 L instead of 48,000 L for 1.5. The parser accepted 12abc. The unit selector changes labels without converting existing dimensions. Estimates use unitless defaults.

**Existing source anchors** — [app/(onboarding)/pool-size-gallons.tsx:82-107](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/app/%28onboarding%29/pool-size-gallons.tsx#L82-L107), [app/(onboarding)/pool-size-gallons.tsx:197-219](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/app/%28onboarding%29/pool-size-gallons.tsx#L197-L219), [app/(onboarding)/pool-size-gallons.tsx:369-381](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/app/%28onboarding%29/pool-size-gallons.tsx#L369-L381), [data/poolShapes.ts:32-43](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/data/poolShapes.ts#L32-L43)

- [ ] Replace numeric() in the pool size screen with the shared strict decimal helper from A1. Parse only finite positive physical dimensions, rejecting partial strings. Keep empty or invalid fields explicit and reject incomplete freeform sections; a blank optional section may be removed deliberately.
- [ ] Keep one physical canonical model for all shapes and freeform sections, including estimated defaults. Convert displayed lengths and volumes using existing conversion constants, or explicitly ask for re-entry if conversion of an ambiguous field is impossible. A unit toggle must not reinterpret a raw number. Round only display values.
- [ ] Persist length/width/depth, unit, volume_us_gallons, volume_liters, volume_source and section data coherently through existing size-save hook and review/edit routes. For historical contradictory values preserve the record and offer confirmation before using it for recommendations.

**Dependency / approval** — Existing column constraints and size/section schema to be verified in M1B. Shared numeric helper from A1.

**Regression checks**
- [ ] A-04-01 (logic). 8 × 4 rectangle, both depths 1.5 versus 1,5; also blank, 12abc, negative, mixed separators and missing one freeform dimension. Expected — Both accepted decimal forms produce 48,000 L. Invalid/incomplete dimensions cannot commit a volume.
- [ ] A-04-02 (logic). Round-trip metric→US→metric for rectangle, round, oval, kidney and multi-section freeform, with measured and estimate inputs. Expected — Physical volume unchanged except approved display rounding; no reinterpretation of defaults.
- [ ] A-04-03 (device). Onboard, edit from Pool tab, switch unit and reopen after save. Expected — All fields and persisted volume agree; failed write leaves confirmed old volume and recoverable edit.
- [ ] Attach the fixed revision and evidence to the tracker.

#### PT-05 — Unknown sanitizer is saved as chlorine (P0)

**M1.0 evidence (Mock + source)** — The “I don’t know” pool choice sends Other. In the captured insert, pool_type became Chlorine and the detached spa choice unknown became chlorine. A separate unknown-profile fixture produced safe without a sanitizer result.

**Existing source anchors** — [app/(onboarding)/pool-basics.tsx:300-311](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/app/%28onboarding%29/pool-basics.tsx#L300-L311), [hooks/supabaseHooks.ts:291-307](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/hooks/supabaseHooks.ts#L291-L307), [lib/pool.ts:16-20](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/lib/pool.ts#L16-L20), [data/chooseTestMethod.ts:232-257](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/data/chooseTestMethod.ts#L232-L257)

- [ ] Use existing PoolType Other and SpaSanitizer unknown as explicit unknown values throughout the form, poolBasicInsert, spaSanitizerToPoolType and profile decoder where schema permits. Remove Other→Chlorine and unknown→chlorine coercions. If database rejects either value, block ambiguous sanitizer-specific output and coordinate an additive enum/constraint change in M1B.
- [ ] Check every mapping that selects a sanitizer-specific reading field or diagnostic context. Keep unknown unknown until the owner explicitly confirms it. Do not migrate old chlorine records based solely on the historical default.

**Dependency / approval** — A1 review rules; M1B verifies supported enum / nullable representation.

**Regression checks**
- [ ] A-05-01 (integration). Capture create and update payload for unknown pool and unknown standalone/ detached spa, then reload. Expected — Unknown remains unknown across input, persisted representation and decode; no chlorine default.
- [ ] A-05-02 (device). Change unknown to each supported type and back; reopen editing and enter a test. Expected — Only confirmed profile selects sanitizer-specific UI. Unknown profile cannot trigger positive sanitizer guidance.
- [ ] Attach the fixed revision and evidence to the tracker.

#### PT-10 — Detached spa creation and counting disagree (P1)

**M1.0 evidence (Mock + source)** — The only poolBasicInsert caller omits detachedSpaName, which gates the child write. The simulated onboarding insert wrote only the parent. For a detached child with parent_pool_id, countPlanPools returned one unit for the pair.

**Existing source anchors** — [app/(onboarding)/pool-basics.tsx:239-257](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/app/%28onboarding%29/pool-basics.tsx#L239-L257), [hooks/supabaseHooks.ts:316-329](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/hooks/supabaseHooks.ts#L316-L329), [hooks/supabaseHooks.ts:358-366](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/hooks/supabaseHooks.ts#L358-L366), [data/subscriptionPlans.ts:67-70](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/data/subscriptionPlans.ts#L67-L70), [components/AddPoolCard.tsx:43-51](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/components/AddPoolCard.tsx#L43-L51)

- [ ] Read parent and child schema, creation triggers and uniqueness rules before altering poolBasicInsert. On pool-basics create or edit a detached spa with confirmed or localized default name, explicit relation and body_type; reuse existing child when editing. Attach/detach transition must never delete existing readings or silently create duplicate bodies.
- [ ] Draw physical relationship from the explicit spa attachment field, not merely parent_pool_id. Review whether attachment lives on parent, child or both on the deployed schema. Update countPlanPools and AddPoolCard to count attached pair as one and detached pair as two; ambiguity requires review. Do not charge based on changed count.
- [ ] If an existing duplicate or orphan is found, collect a synthetic reproduction and agree a non-destructive repair in M1B. Keep checkout and plan additions in M1C.

**Dependency / approval** — M1B trigger/constraint verification; M1C capacity policy and purchase UI. If relationship cannot be represented, leave ambiguous conversion blocked.

**Regression checks**
- [ ] A-10-01 (integration). Create one attached pair, one detached pair, retry after a simulated ambiguous create response, edit detached name. Expected — Expected one/two billing units respectively, exactly the intended bodies, correct ownership and relationship, unchanged histories.
- [ ] A-10-02 (device). Select pool and spa, save independent readings and inspect capacity at three and four total units. Expected — Readings remain separate. Fourth unit shows approved capacity handling, with no automatic checkout.
- [ ] Attach the fixed revision and evidence to the tracker.

#### PT-11 — Indoor and covered pools reopen as outdoor (P1)

**M1.0 evidence (Mock + source)** — The form offers four environments. Both indoor and covered serialized to Unscreened and decoded as Outdoor. Edit initialization only recognizes Screened and Unscreened.

**Existing source anchors** — [app/(onboarding)/pool-basics.tsx:90-96](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/app/%28onboarding%29/pool-basics.tsx#L90-L96), [app/(onboarding)/pool-basics.tsx:239-244](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/app/%28onboarding%29/pool-basics.tsx#L239-L244), [app/(onboarding)/pool-basics.tsx:423-430](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/app/%28onboarding%29/pool-basics.tsx#L423-L430), [lib/pool.ts:8-13](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/lib/pool.ts#L8-L13)

- [ ] Use toPoolEnvironment for edit initialization and display in every route. Remove the screen mapping that folds Covered and Indoor into Unscreened. Persist explicit Outdoor, Screened, Covered and Indoor where supported. Update lib/types.ts and hook types only if required by verified schema.
- [ ] Keep legacy Unscreened readable as the existing legacy mapping with an owner confirmation option. Avoid inferring covered or indoor from an old value. Localize choices and preserve existing selected value on save failure.

**Dependency / approval** — M1B checks accepted DB values and existing schema compatibility.

**Regression checks**
- [ ] A-11-01 (integration). Table-test all four UI/storage round-trips and legacy Unscreened plus null/unrecognized values. Expected — Modern values round-trip separately. Legacy ambiguous value stays readable without invented detail.
- [ ] A-11-02 (device). Create/edit each choice, cold launch, change unrelated field; simulate rejected save. Expected — Each confirmed choice persists; error does not silently overwrite stored environment.
- [ ] Attach the fixed revision and evidence to the tracker.

**Batch exit** — Physical volume and profile choices round-trip. Attached and detached billing units follow the approved definitions.

### A4 — Reading capture and saved history

**Estimated 20–34 hours.** Integrate A1 normalization, A2 request guard and A3 profile metadata. Preserve history when a reading is edited or a new test starts.

#### PT-07 — New strip test can target a previous row (P1)

**M1.0 evidence (Mock + risk)** — Only manual entry resets savedReadingId. After an insert, reusing R1 made the hook request an update to R1, even with a different active pool in the payload. A real overwrite depends on device state and database rules.

**Existing source anchors** — [providers/TestStripProvider.tsx:77-95](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/providers/TestStripProvider.tsx#L77-L95), [app/(readings)/select-strip-results.tsx:124-131](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/app/%28readings%29/select-strip-results.tsx#L124-L131), [app/(readings)/water-results.tsx:91-108](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/app/%28readings%29/water-results.tsx#L91-L108), [hooks/supabaseHooks.ts:496-522](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/hooks/supabaseHooks.ts#L496-L522), [app/(readings)/choose-strip-brand.tsx:24-29](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/app/%28readings%29/choose-strip-brand.tsx#L24-L29), [app/(readings)/water-results.tsx:91-111](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/app/%28readings%29/water-results.tsx#L91-L111)

- [ ] Create explicit startNewTest and resumeEditTest actions in TestStripProvider. Mint a stable session key, owner and pool at entry; reset savedReadingId, selections and statuses only for a new test. Back to edit the same draft must preserve its key. Inspect all entry points including problem follow-up. On owner/pool switch require explicit discard or return to original scope.
- [ ] Change testReadingsInsert signature to require captured pool ID and intent (create versus update), with expected owner checked against actual session. Stop choosing the write target from mutable activePoolId after await. Update queries must match original row ID AND original pool ID and require exactly one acknowledged ID. Never change pool_id in an edit. RLS still enforces ownership.
- [ ] Handle returned error or missing acknowledgement in water-results; preserve draft, display retry, no bumpSaveCount/navigation until success. Bind treatment route to the returned reading ID; if readback fails show pending/error. Serialize taps. For lost insert response use a stable client key with verified server uniqueness or reconcile explicitly before retry (M1B).

**Dependency / approval** — A2 identity guard; A1 validation; M1B uniqueness and owner policy before enabling ambiguous retry.

**Regression checks**
- [ ] A-07-01 (integration). Save strip A, new strip B, new test on pool B, then Back-edit R2; compare synthetic table before and after. Expected — Three distinct intended rows. R1/R3 unchanged. Edit only R2 under original pool; no reassignment.
- [ ] A-07-02 (integration). Double tap; return no row, explicit denied update and lost create response. Expected — Never advance as saved until row is confirmed. No duplicate row on ambiguous retry.
- [ ] A-07-03 (device). Start test on A, switch pool before submit or resume from problem follow-up. Expected — Prompt preserves scope or discards safely. Treatment uses exactly the acknowledged test and correct pool.
- [ ] Attach the fixed revision and evidence to the tracker.

#### PT-09 — Strip results lose measurement meaning (P1)

**M1.0 evidence (Probe + source)** — Two dual-label pads wrote one selection into both chlorine and bromine fields. A synthetic saved bromine result disappeared during diagnostic conversion. A 30–50 interval became 30. The adapter assigns strip and hazard none to every record.

**Existing source anchors** — [data/readingBands.ts:61-82](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/data/readingBands.ts#L61-L82), [data/readingBands.ts:132-166](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/data/readingBands.ts#L132-L166), [data/problems/savedTests.ts:10-37](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/data/problems/savedTests.ts#L10-L37), [hooks/useSavedWaterTests.ts:11-14](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/hooks/useSavedWaterTests.ts#L11-L14)

- [ ] Replace broad multi-key label matching as a measurement parser with reviewed catalog model/pad metadata and actual sanitizer selection. A dual-purpose chlorine/bromine pad resolves only the verified parameter and scale. Unsupported/ambiguous scale stays unavailable. Preserve raw chart label, canonical unit, exact vs interval and provenance rather than deriving an exact number from an interval.
- [ ] Use the same normalized record in toCanonical, databaseKeysTestReading, toTestReadingsProps and saved test adapter. Map supported bromine and other fields the diagnostic engine actually consumes. Neither method nor hazard may be asserted for legacy rows without evidence. If the engine cannot represent uncertain evidence, omit it with a visible reason and request an appropriate verified measurement.
- [ ] Inspect actual test_reading schema before adding source, sample time, raw values and interval metadata. Existing raw values and old rows stay intact. Do not simulate a valid diagnostic test merely to fit the old shape.

**Dependency / approval** — A1 domain quality; A3 profile; M1B optional additive provenance columns/metadata contract.

**Regression checks**
- [ ] A-09-01 (logic). Dual-label pad fixtures and model metadata for chlorine and bromine; chart interval 30–50; unknown model. Expected — One verified measurement only, correct scale; interval never silently becomes 30 exact; unsupported stays unavailable.
- [ ] A-09-02 (integration). Save and reopen manual and catalog strip results, including bromine and dated legacy row without method or hazard. Expected — Round-trip supported measurements and source uncertainty. No fabricated method or hazard state in diagnostic/AI context.
- [ ] A-09-03 (device). Run a diagnostic that consumes saved tests; show ambiguous and unsupported samples. Expected — No phantom measurement or misleading evidence readiness. User has a retest/confirm path.
- [ ] Attach the fixed revision and evidence to the tracker.

#### PT-12 — Other strip brand leads to a dead end (P1)

**M1.0 evidence (Probe + source)** — Other is a selectable brand. getPads("Other") returned zero. The picker always goes to the chart page, where Continue requires a nonempty pad list. The bundled catalog contains nine supported models.

**Existing source anchors** — [app/(readings)/choose-strip-brand.tsx:126-132](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/app/%28readings%29/choose-strip-brand.tsx#L126-L132), [app/(readings)/choose-strip-brand.tsx:154-160](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/app/%28readings%29/choose-strip-brand.tsx#L154-L160), [app/(readings)/select-strip-results.tsx:19-21](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/app/%28readings%29/select-strip-results.tsx#L19-L21), [data/testStripBrands.ts:71-78](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/data/testStripBrands.ts#L71-L78)

- [ ] Check getPads before entering the strip chart. If Other or a chartless custom model has no supported pads, route to enter-test-results or choose-test-method with localized explanation and a fresh test session. The user can go Back without losing unrelated profile data.
- [ ] Keep supported chart route unchanged. Re-evaluate after custom model selection; never enable a dead Continue button with a zero-pad catalog.

**Dependency / approval** — A4 session and catalog parsing.

**Regression checks**
- [ ] A-12-01 (device). Select Other, a chartless custom model and one supported brand in EN/ES. Expected — Manual alternative reachable and functional; Back restores choice; supported brand has its own pad chart.
- [ ] A-12-02 (logic). Loop all bundled catalog models and assert chart route only for nonempty usable pads, otherwise fallback. Expected — No zero-pad dead end. New test session does not carry a previous saved ID.
- [ ] Attach the fixed revision and evidence to the tracker.

#### PT-30 — Check the unused onboarding test route (P2)

**M1.0 evidence (Source risk)** — The test-readings file remains under app, but the declared onboarding sequence omits it. Its handler attempts a test insert for every selected method, including None, and the hook drops testing_preference. Normal reachability is unverified.

**Existing source anchors** — [app/(onboarding)/_layout.tsx:9](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/app/%28onboarding%29/_layout.tsx#L9), [app/(onboarding)/_layout.tsx:110](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/app/%28onboarding%29/_layout.tsx#L110), [app/(onboarding)/test-readings.tsx:46-71](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/app/%28onboarding%29/test-readings.tsx#L46-L71), [hooks/supabaseHooks.ts:496-521](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/hooks/supabaseHooks.ts#L496-L521)

- [ ] Inspect generated route manifest, normal onboarding route sequence and supported deep links. If test-readings.tsx is retired, remove it from the active route tree or guard legacy links to a valid destination (after verifying no active consumer). Keep onboarding progress aligned.
- [ ] If the route is retained, separate testing preference from reading creation. None and Photo without an actual verified measurement must never insert empty test_reading. Use the A1/A4 capture and validation pipeline for a real reading instead of a parallel flow.

**Dependency / approval** — Developer confirms reachability in generated native build. Use A4 save contract.

**Regression checks**
- [ ] A-30-01 (device). Normal onboarding plus authorized deep links to prior route; compare progress indicator and Back. Expected — Retired route safely redirects, or retained route works without duplicate progression.
- [ ] A-30-02 (integration). If retained, choose None, Photo, blank and valid reviewed reading; compare synthetic row count. Expected — No empty row for preference-only choice. Exactly intended acknowledged measurement saved.
- [ ] Attach the fixed revision and evidence to the tracker.

**Batch exit** — Recording is bound to the initiating owner/pool and intended session. Strip source and uncertainty survive the flow.

### A5 — Recoverable case and checklist writes

**Estimated 20–34 hours.** Reuse A2 scope and A4 saved readings. Confirm schema uniqueness and version semantics in M1B before retrying ambiguous writes.

#### PT-13 — Result opens before a case has an ID (P1)

**M1.0 evidence (Source risk)** — The screen pushes the result before inserting the case. Only problem_limit gets specific handling. Missing data returns silently. A late insert patches whichever case is current. Reads turn a missing response into an empty list.

**Existing source anchors** — [app/(problems)/questions.tsx:340-365](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/app/%28problems%29/questions.tsx#L340-L365), [providers/ProblemsProvider.tsx:65-88](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/providers/ProblemsProvider.tsx#L65-L88)

- [ ] In questions.tsx separate local draft and confirmed server case. Create a stable client key scoped to owner/pool for the draft; use one in-flight create. In a small caseRepository.ts wrap create/read/update, returning explicit acknowledgement or error. Require matching scope and case key before applying returned ID.
- [ ] Await create acknowledgement before claiming a saved case or enabling dependent writes. If an unsaved result preview is needed, label it as draft and disable persistence-dependent actions. Keep answers recoverable across Back/restart in private owner-scoped storage. On lost acknowledgement, reconcile by stable key before retry using M1B uniqueness. Separate fetch errors from empty case list.
- [ ] Retain approved limit behavior and surface limit/expiry responses separately from network errors. Do not decide new quotas in M1A.

**Dependency / approval** — A2/A4 scope; M1B server uniqueness and policy; M1C quota rules remain separate.

**Regression checks**
- [ ] A-13-01 (integration). Drop create response after storage success, retry; start case B while A reply delayed. Expected — Exactly one case per draft key; correct case ID and answers; quota consumption occurs only once.
- [ ] A-13-02 (device). Interrupt save offline, navigate away, restart and reopen; fail open-case fetch. Expected — Draft remains recoverable. Saved result and open-case list reflect acknowledged scope; fetch error never clears genuine cases.
- [ ] Attach the fixed revision and evidence to the tracker.

#### PT-14 — Case can close locally after a failed update (P1)

**M1.0 evidence (Source risk)** — Treatment marks a snapshot sent before the database confirms it. Verification fires an unchecked update and can mark a case resolved locally even when caseId is absent.

**Existing source anchors** — [app/(problems)/treatment.tsx:83-103](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/app/%28problems%29/treatment.tsx#L83-L103), [app/(problems)/verify.tsx:39-57](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/app/%28problems%29/verify.tsx#L39-L57)

- [ ] In treatment.tsx separate pending payload hash/version from acknowledged payload. Do not set sent until successful returned row for the same case. Capture immutable pending owner/pool/case data before navigating or backgrounding, persist it before attempting upload.
- [ ] In verify.tsx require a confirmed case ID; await update scoped to case ID and original pool, require returned row, and update open/resolved arrays only from confirmed server transition. Preserve last confirmed status on failures and make Retry visible. Protect against repeat resolve and stale responses.

**Dependency / approval** — A5 case repository; M1B proof of row update scope and safe transition behavior.

**Regression checks**
- [ ] A-14-01 (integration). Fail treatment save, then fail verify write independently; repeat network timeout after response loss. Expected — Pending changes remain recoverable; failed resolve cannot appear resolved; acknowledged transition occurs only once.
- [ ] A-14-02 (device). Tick steps, exit to background, reopen, retry then refresh case list. Also exercise limit/expiry reply. Expected — Stored completed steps and case state match confirmed work. Specific error with recovery action.
- [ ] Attach the fixed revision and evidence to the tracker.

#### PT-15 — Checklist drops its pending flag too early (P1)

**M1.0 evidence (Source risk)** — The five-second timer clears dirty immediately after starting the write. The callback ignores errors. A slow initial read may replace edits, and a failed read defaults to an empty checklist.

**Existing source anchors** — [providers/ChecklistProvider.tsx:23-47](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/providers/ChecklistProvider.tsx#L23-L47), [providers/ChecklistProvider.tsx:51-59](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/providers/ChecklistProvider.tsx#L51-L59)

- [ ] Replace global timer/dirty flags with per-owner/pool pending snapshot and revision. Capture scope and revision at edit time, persist pending edits before scheduling a write. Use existing storage only for owner-isolated minimal task drafts, never tokens or private media. Keep a visible pending/error state.
- [ ] Serialize saves per scope. Acknowledgement must match the sent revision, and only then may it clear that version; if a newer edit arrived, keep it queued. Initial hydration must not overwrite pending local edits. Ensure cleanup cancels old timers without writing to the new pool. On server missing checklist row, handle explicit create/reconcile only according to verified M1B constraints.
- [ ] Review multi-device conflicts. For v1 serialize one device locally and detect external conflict if revision or updated_at is available. Do not silently overwrite newer server data or introduce a full offline sync platform in M1A.

**Dependency / approval** — A2 owner boundary; M1B checklist row existence/uniqueness and multi-device semantics.

**Regression checks**
- [ ] A-15-01 (integration). Fake clock: two toggles, exit at 4 seconds, failed write, out-of-order hydration, change pool, then retry. Expected — Latest intended edit stays pending until ack; scope correct; earlier hydration/reply cannot overwrite newer edit.
- [ ] A-15-02 (device). Force quit after edit, reopen same owner, then switch accounts. Expected — Pending edit recoverable for same owner; no leakage to other owner; final task state matches expected stored record.
- [ ] Attach the fixed revision and evidence to the tracker.

**Batch exit** — Acknowledged storage is the source of truth. Failed and interrupted saves remain recoverable without duplicate records or silent loss.

### A6 — Profile, recovery and help polish

**Estimated 10–18 hours.** Finish smaller UX gaps. Coordinate recovery callback URLs with the backend owner. No new support form or paid functionality in this batch.

#### PT-16 — Profile save omits both city fields (P2)

**M1.0 evidence (Mock + source)** — The screen exposes the city and ID. The actual caller passes country, language and measurement only. The mock captured three fields. Passing both city fields to the existing hook produced all five.

**Existing source anchors** — [app/(tabs)/profile.tsx:45-72](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/app/%28tabs%29/profile.tsx#L45-L72), [app/(tabs)/profile.tsx:168-181](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/app/%28tabs%29/profile.tsx#L168-L181), [hooks/supabaseHooks.ts:200-229](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/hooks/supabaseHooks.ts#L200-L229)

- [ ] In profile.tsx submit cityOrTown and cityOrTownId together through existing update hook (review exact signature). Undefined means no mutation; explicit null means clear. If country changes and city is no longer valid, clear both or ask for replacement.
- [ ] Reconcile from confirmed profile response and await refresh. Retain form edit on error; show save failure. Protect response with A2 generation guard.

**Dependency / approval** — A2 scoped profile responses.

**Regression checks**
- [ ] A-16-01 (integration). Capture set, replace, explicit clear, language-only and country-change payloads. Expected — Both city fields agree, no mutation of untouched fields, invalid country/city pair cleared.
- [ ] A-16-02 (device). Save and restart after each case, plus rejected write. Expected — UI and stored values match; failed draft stays available.
- [ ] Attach the fixed revision and evidence to the tracker.

#### PT-23 — Help email still uses a placeholder (P1)

**M1.0 evidence (Source gap)** — The Terms and Privacy views render and launch support@example.com. The founder’s contact decision lists hello@pooltonic.com and the planned support page at pooltonic.com/support.

**Existing source anchors** — [data/legal.ts:8-9](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/data/legal.ts#L8-L9), [app/legal/[doc].tsx:19-22](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/app/legal/%5Bdoc%5D.tsx#L19-L22), [app/legal/[doc].tsx:60-78](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/app/legal/%5Bdoc%5D.tsx#L60-L78)

- [ ] Replace support@example.com in data/legal.ts with the approved owner contact hello@pooltonic.com. Read both legal documents from the shared constant and keep translations consistent. Verify the planned pooltonic.com/support destination with owner before enabling it.
- [ ] Keep existing legal page content otherwise unchanged. Implement copy-address fallback if a mail client cannot open. This is contact-path repair; M2 builds the full contact form and delivery backend.

**Dependency / approval** — Owner verifies functioning mailbox and published support URL; no new legal policy claims.

**Regression checks**
- [ ] A-23-01 (device). Open Terms and Privacy in EN/ES; inspect mail draft destination without sending. Simulate unavailable mail handler. Expected — Approved recipient; no example.com; visible copy fallback.
- [ ] Attach the fixed revision and evidence to the tracker.

#### PT-28 — Account recovery has no visible entry (P2)

**M1.0 evidence (Source gap)** — Sign-in supports email and Google. No forgot-password control or reset handler was found in the reviewed mobile flows. External recovery, if available, was outside this test.

**Existing source anchors** — [app/(auth)/signin.tsx:95-103](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/app/%28auth%29/signin.tsx#L95-L103), [app/(auth)/signin.tsx:129-169](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/app/%28auth%29/signin.tsx#L129-L169)

- [ ] Add a bilingual Forgot password? entry to email sign-in and a small recovery flow using the existing auth provider. Confirm configured Supabase redirect and allowlisted app callback in actual developer environment. Google-only users get a neutral route to supported provider recovery.
- [ ] If recovery is available, complete verified email link handling, password entry, expired/replayed link recovery and sign-in return. Use neutral request feedback to avoid revealing account existence; never log tokens or link parameters. If backend callback is not ready, keep a clearly labeled support fallback until configured.

**Dependency / approval** — M1B auth callback configuration and approved staging mailbox. No production email sent in review.

**Regression checks**
- [ ] A-28-01 (integration). Test existing and nonexistent synthetic email, malformed or expired callback, valid and already-used link via approved test mailbox. Expected — Neutral request message; usable valid flow; invalid links recover without revealing account status or logging secret.
- [ ] A-28-02 (device). Open from signed-out sign-in, use Back and relaunch, then verify sign-in with test user. Expected — Discoverable recovery path and correct navigation on both platforms.
- [ ] Attach the fixed revision and evidence to the tracker.

#### PT-29 — Product availability is hard-coded (P2)

**M1.0 evidence (Source)** — The product page always renders the translated In Stock label. A failed affiliate link is silently ignored. Placeholder prices and specifications are commented out on this screen.

**Existing source anchors** — [app/(shop)/product/[productId].tsx:107-129](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/app/%28shop%29/product/%5BproductId%5D.tsx#L107-L129), [data/shop.ts:62-75](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/data/shop.ts#L62-L75)

- [ ] Remove unconditional In Stock chip from product detail. Keep unavailable prices/specification placeholders hidden; only show them if backed by verified data later. Preserve product imagery and affiliate destination.
- [ ] Handle absent or invalid configured destination and rejected Linking call with localized feedback and retry/back. Use only known approved product destinations; do not invent inventory or add an external inventory service.

**Dependency / approval** — No new integration. Confirm approved destination catalog with owner.

**Regression checks**
- [ ] A-29-01 (device). Existing valid product, missing destination and simulated link-open rejection in EN/ES. Expected — No unverified inventory label. User receives recoverable feedback; no purchase required.
- [ ] Attach the fixed revision and evidence to the tracker.

**Batch exit** — Location fields round-trip, recovery and contact paths work, and no unverified availability claim remains.

## 4. M1B schema handoff (conditional proposals)

No SQL migration has been generated because the supplied project does not contain an authoritative schema baseline. Coordinate additive changes and policy verification with M1B. Names suggested below are implementation candidates.

| Existing table | Observed fields or concepts | Verification / possible change | Tickets |
|---|---|---|---|
|pools|pool_type, pool_screen, body_type, parent_pool_id, spa_attachment, standalone_spa_sanitizer; existing size/volume fields|Inspect actual constraints and triggers. Preserve unknown and four modern environment choices. Ensure safe detached relationship and volume round-trip. No destructive child cleanup.|PT-04,05,10,11|
|test_reading|id, pool_id, created_at; parameter values and stored statuses|Validate parent ownership and prohibit reassignment from edit. If needed add client_key, sample_at, method and a versioned evidence payload for raw chart/units/intervals. These names are proposals. Do not backfill made-up sample time, method or hazard.|PT-03,06,07,08,09|
|problem_cases|id, pool_id, problem_id, answers, completed_steps, records, verification, created_at, completed_at|Confirm uniqueness by stable create key scoped to owner/body, allowed transitions and quota trigger. Verify one-row update and deterministic reconciliation after response loss. Add a revision only where needed.|PT-13,14|
|checklists|pool_id, checklist_tasks|Confirm per-pool row existence/uniqueness, ownership and conflict controls. Review optional revision/updated_at before allowing writes from two devices.|PT-15|
|profiles / auth|id, city_or_town, city_or_town_id, measurement, country, language; auth session|Confirm null semantics, owner-only changes and auth reset callback configuration. Client state changes do not prove policy enforcement.|PT-16,18,28|

## 5. Decisions and dependencies

- [ ] **D01 · Pool-care review** (Product/pool-care reviewer) — Required measurements by body, sanitizer and method; freshness and timestamp semantics; quality/uncertainty; approved band tables incl. fiberglass; every treatment case and wording. Until resolved: Suppress unapproved treatment/positive safety claims; preserve verified alerts.

- [ ] **D02 · Schema and policy** (Backend developer / M1B) — Schema-only baseline, RLS and storage policies; pool environment/sanitizer enums; spa relationship and triggers; reading provenance; uniqueness keys and case/checklist concurrency. Until resolved: Safe local error states and scoped writes may proceed; block any new server contract until verified.

- [ ] **D03 · Account recoverability** (Owner + backend developer) — Approved test callback/deep-link route, mailbox and supported provider recovery; retention of owner-isolated drafts/list and sign-out semantics. Until resolved: Neutral recovery help; do not put reset tokens into logs.

- [ ] **D04 · Profile and billing seam** (Owner + M1C) — Attached pair counts one, detached pair counts two (existing founder rule); confirm legacy ambiguous body handling and capacity enforcement; separate plan offers, credits and charged actions. Until resolved: No automatic billing or entitlement grant; do not change plan terms in M1A.

- [ ] **D05 · Contact and catalog** (Owner) — Confirm hello@pooltonic.com is operational, support URL when live, valid affiliate destinations. Until resolved: Show approved contact; keep an unavailable URL or inventory claim hidden.

## 6. Verification and acceptance checklist

The acceptance CSV contains 50 specific checks. Start with status Not run; record baseline reproduction separately. Use Pass / Fail / Blocked / N/A per applicable layer, with a reason for Blocked and N/A. The iOS/Android columns are prefilled Not run for device scenarios; logic/integration device columns are N/A by default. If a scenario requires additional devices, expand the coverage and test in the actual build. The tracker must record all four language/platform runs for each affected user flow.

- [ ] All six M1A P0 tickets verified against applicable regression tests and device flows with reviewed chemistry/measurement rules. PT-26 in M1B verified before external release; no pending unsupported guidance reachable.
- [ ] Each M1A P1/P2 ticket closed with evidence or explicitly deferred by the owner with named scope, impact and disabled/limited behavior if relevant. No quiet pass of an unavailable test.
- [ ] Run EN and ES on iOS and Android including small screen, large text, keyboard, safe area, disabled/saving state, errors, retry, Back and cold launch. Every changed control is labeled and readable. Recheck unrelated dashboard, pool and onboarding flows.
- [ ] Regression runner and build output recorded (native preview, types, lint, automated logic and integration). Record separate Deno function checks when applicable. Re-run tests after combining PRs.
- [ ] Verify historical data, read/write owner isolation, end-to-end saved reading/case IDs, previous-version compatibility if schema changed and supported account recovery. Test billing-related counting without actual charge.
- [ ] Include before/after screenshots or short redacted recordings, affected paths, PR/commit, test IDs, fixtures, row-count or synthetic request traces, failure handling, review decisions and reversible rollout/rollback notes.
- [ ] If a corrected path is not ready, disable unsupported recommendations or affected unverified action without deleting records. Preserve owner drafts. Avoid rollback to unsafe prior behavior. Use a safer guard/forward fix if reverting would restore a P0; never drop tables as operational rollback.

## 7. Milestone boundaries

| Milestone | References | Deferred or parallel work |
|---|---|---|
|M1B|PT-26, PT-27|Database schema and ownership evidence, reproducible verification, migrations. Begin required staging checks alongside M1A.|
|M1C|PT-19, PT-20, PT-21, PT-25|Inactive purchase controls, product mapping, plan promises, usage quotas. Keep payment actions unready until separately tested; no charge during M1A.|
|M2|Support form and delivery|M1A repairs existing legal contact entry. Form and email delivery remain M2.|
|M3–M6|Premium professional chat, visual feature expansion, Pro|M3 staff and entitlement readiness; M4 uses the native problem case lifecycle corrected here; M5 and M6 share validated rules and scoped persistence. No new features built in this milestone.|

**Status** — M1A work order prepared. Implementation is pending in the developer checkout. M1.0 source audit is complete; M1.0 native/backend discovery has not been recorded as passed. M1B may begin prerequisite verification in parallel. M1A closure and any production release require applicable test evidence and owner decision. No app source, commit, live settings or deployment changed here.
