# Pool Tonic M1B | Backend security, infrastructure and reliability

**December 20, 2026 | Developer implementation planning**

Developer work order based on PoolPal-main (1).zip, commit e4293e363e127c6b62fba236144f4018b8547964, app manifest 1.0.0. M1B prepares a secure, reproducible consumer backend for M1A corrections, M1C billing and M2 customer support. All proposed changes require validation against the actual database. The project itself remains untouched.

**Verification limits** — Source inspection and the included offline inventory were run. No live Supabase project, database rows, production configuration, provider settings, keys or deployed function state were accessed. The schema collector was statically reviewed only; no PostgreSQL server/client is available here. Native builds, SQL execution, RLS tests and post-fix results are outstanding.

## 1. Source findings and proposed backend architecture

| ID | Source finding | Evidence / impact |
| --- | --- | --- |
| S01 | The repo uses Expo 54, React Native 0.81, TypeScript, Supabase JS, pnpm; four Deno Edge Functions. | Confirmed by package.json and function folders. |
| S02 | Nine literal relations in 42 source call sites across 307 files scanned. | Static inventory only; indirect calls and deployed schema may differ. |
| S03 | Zero checked-in SQL migrations/tests, zero GitHub workflow files and no Deno lock found in functions. | The live database cannot be reconstructed from this ZIP alone. |
| S04 | premium-function enabled, verify_jwt=false, missing local entrypoint/import map. | Confirmed config gap; hosted endpoint presence unknown. |
| S05 | Profile preference updates and profile select * coexist with privileged billing writes. | Potential write-to-entitlement exposure requires grants and role tests; no exploit observed. |
| S06 | AI persists assistant message via caller-bound client; chat and message inserts separate. | Authorization and retry/transaction risks to verify; no production incident observed. |
| S07 | Image handler checks target and presence but no explicit decoded byte/dimension caps in source. | Input and expense control gap; deployed platform limits unknown. |
| S08 | Current image identification uses base64; no direct Storage API use found in examined app paths. | Do not assume no hosted buckets; verify storage inventory privately. |

- **Schema / version** — Existing backend first; versioned timestamped app migrations after reconciliation. Use a separate local and staging project.

- **Identity** — Every private row has a verified owner relationship; RLS and effective column grants govern API access.

- **Persistence** — Client captures request scope; server validates ownership; database commits atomic/idempotent intent; app advances on acknowledged result.

- **AI and media** — Validate identity, entitlement, input and budget before provider calls; authorized server controls generated records; no human expert chat yet.

- **Testing** — Local schema replay, pgTAP under intended roles, real API synthetic sessions, mocked providers, separate native and function builds.

- **Future reuse** — Keep existing Expo/Supabase project and data; use shared contracts later for support, consultation and Pro. Avoid new platform services in this milestone.

## 2. Work sequence and estimate

| Batch | Area | Hours | Work items |
| --- | --- | --- | --- |
| B1 | Recover database baseline | 8–14 | MB-01, MB-02 |
| B2 | Database access and ownership | 14–24 | MB-03, MB-04, MB-05 |
| B3 | Reliable transactional saves | 12–22 | MB-06, MB-07 |
| B4 | Edge Function and media hardening | 12–20 | MB-08, MB-09 |
| B5 | Environment, authentication and secrets | 8–16 | MB-10, MB-11 |
| B6 | Build and automated verification | 10–18 | MB-12, MB-13 |
| B7 | Performance, monitoring and recovery | 8–14 | MB-14 |
| B8 | Combined acceptance and handoff | 8–14 | MB-15 |

**80–142 engineering hours (10–18 eight-hour working days, rounded).** This is a proposed planning range for one experienced engineer with actual schema and staging access. Includes policy tests, build verification and recovery rehearsal. Excludes M1A client fixes, M1C receipt/store implementation, M2+ feature work, external review/waiting and production rollout. Server schema drift or confirmed exposure may change effort materially. B1 first, B2 next, B3 and B4 in coordination with A2/A4/A5. B5 and B6 can overlap after baseline. B7 and B8 after the relevant controls.

## 3. Developer discovery commands and evidence return

- [ ] From the new kit directory, run python3 scan_backend.py /path/to/PoolPal-main > backend-source-current.json (Python 3.11+). It reads source files and emits identifiers, flags, names and line references. Review differences from the included JSON before preparing tickets. It does not query Supabase.
- [ ] For a developer-approved local/staging target, configure a private PostgreSQL service entry pooltonic_staging in the developer environment. Verify database identity out of band. Use the following command without recording secrets: PGSERVICE=pooltonic_staging psql -X --set ON_ERROR_STOP=1 --file schema_inventory.sql > schema-inventory.txt. The SQL uses a read-only transaction with timeouts, catalog metadata only and ROLLBACK. Check execution result; do not use the output as proof of actual RLS enforcement. The tool script was not run here because no psql/PostgreSQL runtime is available.
- [ ] If obtaining the source of truth through pg_dump, use the same explicitly approved connection with schema-only, e.g. PGSERVICE=pooltonic_staging pg_dump --schema-only --schema=public --file=app-schema-private.sql. The public schema dump alone is insufficient. Securely review any additional exposed schemas, custom auth/storage policies/triggers, permissions and defaults. Keep secrets out of the schema candidate. Never share raw DB dump, credentials or actual customer rows. A read-only dump itself is discovery, not baseline approval.
- [ ] Record supabase --version and the deployed Postgres major version. Verify CLI help for target flags. Current v3 and older v2 differ; avoid relying on defaults for hosted commands. The suggested local-only workflow is a fresh disposable unlinked checkout after reviewed migrations: supabase start, supabase test db. A local reset can destroy local state, so create a separate disposable stack for clean replay and never reset shared/linked/production targets. Do not run db push, migration repair, functions deploy, config push or secrets set as part of discovery.
- [ ] For app checks after dev fixes, use pnpm install --frozen-lockfile, pnpm exec tsc --noEmit (then reviewed separate native config as required), pnpm run lint and approved test scripts. Verify Deno config and locks per actual function. Build staging previews using approved credentials. Use synthetic local/hosted test accounts. Preserve complete redacted exit codes, toolchain and test results.

## 4. Access control matrix

Expected direct-client policy contract, subject to actual schema verification. All private resources deny unrelated owners and signed-out visitors. Trusted writer paths may perform specific operations after verifying caller, parent and entitlement. No existing deployed policy status is inferred. The matrix CSV and tests distinguish current direct queries and proposed narrower writes.

| Table | Owner relationship | Permitted | Restricted | Additional checks |
| --- | --- | --- | --- | --- |
| profiles | Auth subject matches profiles.id | Read explicit own fields; update ordinary preferences only. Server bootstrap on signup. | Deny direct insert/role/plan/provider ID/server fields and direct delete unless approved lifecycle exists. | One owner profile per identity; verify auth bootstrap. |
| pools | owner_user_id = verified owner; parent child same owner | Own read, verified create/edit of allowed fields. Controlled attachment operation. | Deny owner change, cross-owner parent link, derived fields and unapproved deletes. | Validate parent uniqueness, avoid cycles, preserve history. |
| test_reading | pool_id joins to owned pool | Read own history; validated create/edit with original pool and idempotent key. | Deny moving rows to other pool/owner, fabricated protected metadata or unapproved delete. | A1/A4 reading payload rules; immutable source metadata where needed. |
| test_strips | user_id matches verified owner | Read own custom strip records; bundled public catalog remains local. | No direct client mutation was found. Deny until verified create/edit UI exists. | Validate actual catalog ownership, product model constraints. |
| problem_cases | pool_id joins to owned pool | Read own cases; controlled create and allowed treatment/verification updates. | Deny re-parent, forged server timestamps, arbitrary status, quota bypass and unapproved delete. | Confirmed case transitions; backend authoritative quotas and revisions. |
| checklists | pool_id joins to owned pool | Read/update own allowed checklist tasks with acknowledgement. | Deny foreign body, duplicate initialization, arbitrary ownership/derived fields and unapproved delete. | Exactly one checklist per intended body; server initializes under verified ownership. |
| ask_chats | user_id and pool_id both match verified owner | Read/list/search own threads; owner delete per existing flow. Trusted server creates. | Deny cross-owner/thread changes, direct forged server records, arbitrary reassignment. | Verify owner delete affects only its own messages under approved retention. |
| ask_messages | chat_id joins to owned chat and user_id is consistent | Read own thread messages, including search. Trusted function saves verified turn. | Deny direct client inserts/updates/deletes and forged assistant role, foreign chat and server metadata. | Atomic acknowledged turns; approved chat deletion lifecycle. |
| lesson_progress | user_id matches verified owner | Read/upsert own allowed completion/bookmark fields. Guest local-only. | Deny cross-owner mutation, identity changes and unsupported delete. | Unique user_id+lesson_id; preserve independent progress fields. |

**Execution method** — Set up isolated synthetic owners A and B, with different pools, readings, cases, checklists, messages and progress, plus a guest. Use actual authenticated and signed-out API clients. Validate positive controls, negative broad/direct requests, wrong parent, immutable columns and no-op row count. Privileged verification is only used for fixture seeding and checking unchanged rows afterward. No real customer records. Use local role/pgTAP tests plus API integration tests. Every table has four additional role tests R-xx-01 through R-xx-04 in the acceptance CSV.

## 5. Work instructions by batch

### B1 — Recover database baseline (8–14 h)

#### MB-01 — Capture the actual database contract (P0)

**Observation (Evidence gap)** — The source refers to nine tables. There are no checked-in SQL migrations or SQL policy tests. TypeScript types and configuration do not establish actual constraints, policies, trigger behavior or production settings.

**Source anchors** — [lib/types.ts:83-128](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/lib/types.ts#L83-L128) · [lib/types.ts:168-207](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/lib/types.ts#L168-L207) · [supabase/config.toml:1-20](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/supabase/config.toml#L1-L20)

- [ ] Confirm the intended checkout and actual deployed version, database project, role and Postgres major release privately. Record which projects are disposable local, isolated staging and production. Use production only for approved read-only schema evidence by the backend owner, never synthetic mutation tests.
- [ ] Run schema_inventory.sql in a local/staging database with authorized catalog access. It captures columns, policies and effective privileges without app data. Use the hosted dashboard or an explicitly targeted schema-only dump to reconcile objects with the authorized schema baseline. Include trigger functions, custom roles/grants/defaults, API-exposed schemas, views, RPCs, relevant auth bootstrap and Storage policies; inspect full definitions privately. Never export customer data, auth records, object paths or credentials to this kit.
- [ ] Build a table/column/type/NULL/default/PK/FK/unique/check/index/trigger and policy diff. Verify migration history separately. Ask why any deployed object is missing from source, and whether it is needed. Redact and approve the migration candidate before committing. Do not run db pull/repair against a live project merely to create a baseline.

**Proposed files**

- `docs/backend/schema-inventory.md`
- `docs/backend/environment-register.md`
- `docs/backend/migration-reconciliation.md`

**Dependencies** — Requires backend owner with authorized schema access. Absence of evidence is not evidence of exposure.

**Acceptance**
- [ ] B-01-01 (schema). Compare source table references, catalog inventory, migration history and approved schema-only export. Expected — All nine tables mapped to actual schema or documented equivalent; unknown objects and discrepancies recorded.
- [ ] B-01-02 (schema). Inspect policies, routine definitions, triggers and permissions including auth bootstrap and storage. Expected — No missing control evidence; all applicable policy bodies and grants reviewed privately.
- [ ] B-01-03 (ops). Capture environment/version IDs, toolchain, approved schema snapshot date and checksum without secrets. Expected — Unambiguous target and reproducible baseline record.
- [ ] Attach actual revision, migration/test result and evidence to tracker.

#### MB-02 — Version a restorable, additive migration baseline (P0)

**Observation (Evidence gap)** — No versioned SQL baseline is present. The archive includes a Supabase configuration and edge files; it cannot independently recreate the actual application database.

**Source anchors** — [supabase/config.toml:1-20](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/supabase/config.toml#L1-L20) · [package.json:5-13](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/package.json#L5-L13)

- [ ] Recover existing migration sources from the developer or reconcile an audited schema-only export. Put app-owned DDL, grants, RLS and custom hooks/policies under supabase/migrations using timestamped filenames agreed with existing history. The M0 numeric migration labels are logical sequence names. Preserve managed auth/storage internals; capture custom changes only.
- [ ] Review the target default-privilege rules before restore. Recreate only intended roles, grants, functions, policies and indexes. Redact literal secrets from definitions and store actual secret values in approved platform settings. Use deterministic synthetic seed data in tests/fixtures, never copied user data.
- [ ] Compare fresh local build with the expected baseline. Then clone a disposable database with synthetic previous-version fixtures and apply forward migrations. Verify legacy client compatibility, relationships, IDs and protected fields. Label migration history alignment and any schema repair as separately reviewed operations. Never reset a linked/shared or production database.

**Proposed files**

- `supabase/migrations/<timestamp>_baseline.sql`
- `supabase/migrations/<timestamp>_m1b_controls.sql`
- `supabase/seed.sql (synthetic local only)`
- `docs/backend/migration-reconciliation.md`

**Dependencies** — MB-01. No executable migration can be delivered until the schema is verified.

**Acceptance**
- [ ] B-02-01 (schema). Build fresh isolated local DB from clean migrations and seed. Expected — App-owned schema and policy definitions match approved baseline; every needed object exists.
- [ ] B-02-02 (schema). Upgrade disposable prior-version DB with synthetic owner, pool, reading and case records. Expected — All fixture IDs, relationships and raw evidence retained. No destructive changes to unrelated objects.
- [ ] B-02-03 (schema). Diff schema after replay and inspect migration history against the target plan. Expected — Only intended differences; no default-grant drift; repeated fresh build produces same schema.
- [ ] Attach actual revision, migration/test result and evidence to tracker.

### B2 — Database access and ownership (14–24 h)

#### MB-03 — Prove row ownership for all application data (P0)

**Observation (Evidence gap)** — Several client queries and the problem usage read rely on backend policy filtering. Reads and mutations can be issued directly to the API. No deployed policy or role test is included.

**Source anchors** — [providers/PoolProvider.tsx:72-85](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/providers/PoolProvider.tsx#L72-L85) · [providers/ProblemsProvider.tsx:65-88](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/providers/ProblemsProvider.tsx#L65-L88) · [providers/TestStripProvider.tsx:107-164](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/providers/TestStripProvider.tsx#L107-L164) · [providers/LearnProvider.tsx:10-37](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/providers/LearnProvider.tsx#L10-L37)

- [ ] Use the access matrix in this package as expected policy contract. Establish RLS and minimum grants for each exposed app relation. Use trusted authenticated owner identity (auth.uid()) and server-verified parent joins, never client-supplied owner or membership metadata as authority. Signed-out callers and anonymous Auth identities, if enabled, receive no private consumer rows.
- [ ] For inserts guard the new record with WITH CHECK; for updates verify both existing and proposed row ownership. Restrict parent and owner fields from ordinary mutation. Handle access through embedded selects, views, RPCs and Realtime publications if enabled. Review permissive policy overlap and defaults so another grant/policy cannot negate intended restrictions.
- [ ] Use pgTAP for true local-role tests and real API sessions with signed-in synthetic A, B and unrelated/guest callers. Confirm positive reads/writes before using negatives. Check returned row count or absence, then verify unchanged storage via privileged test harness. Denied reads may return empty; no-row updates may return HTTP success but must change zero rows. Never use an admin key for adversarial client tests.

**Proposed files**

- `supabase/tests/database/ownership_test.sql`
- `tests/backend/owner-isolation.test.ts`
- `docs/backend/access-matrix.md`

**Dependencies** — MB-01/02. PT-26 release gate. Future organization tests belong to M5.

**Acceptance**
- [ ] B-03-01 (policy). Use A and B real synthetic sessions plus guest for every row in the access matrix. Expected — Owner sees exactly own records. B and guest cannot read A data or modify it; privileged fixture verification confirms no mutation.
- [ ] B-03-02 (policy). Try embedded message reads, arbitrary ID lookups, broad list/count, and re-parent insert/update. Expected — No cross-owner metadata, content or relation leakage; invalid parent rejected.
- [ ] B-03-03 (policy). Review every view, RPC, role grant and Realtime publication reachable by the app. Expected — Only intended authority permitted. Role tests include alternate endpoints and an allowed control.
- [ ] Attach actual revision, migration/test result and evidence to tracker.

#### MB-04 — Protect entitlement and derived columns (P0)

**Observation (Unverified control)** — Client updates its own profile and loads profile with select *. Billing functions write membership_tier, subscription_status and stripe_customer_id with privileged context. Owner-only row policies alone do not establish column restrictions. Deployed grants are unknown.

**Source anchors** — [hooks/supabaseHooks.ts:200-239](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/hooks/supabaseHooks.ts#L200-L239) · [providers/AuthProvider.tsx:43-68](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/providers/AuthProvider.tsx#L43-L68) · [supabase/functions/create-checkout-session/index.ts:47-76](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/supabase/functions/create-checkout-session/index.ts#L47-L76) · [supabase/functions/stripe-webhook/index.ts:38-59](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/supabase/functions/stripe-webhook/index.ts#L38-L59)

- [ ] Audit effective table and column INSERT/UPDATE grants, including PUBLIC and inherited grants. Permit only verified owner-editable preferences (country, language, measurement and the two city fields, plus name only after confirming its editor). Reject direct client changes to id, membership_tier, subscription_status, stripe_customer_id, administrative flags, calculated scores, ownership links and server-managed dates. Protect both update and insert/upsert paths.
- [ ] Keep signup/profile bootstrap server-owned and grant default Free only through trusted database logic. If narrowing profile SELECT, change AuthProvider from select * to explicit safe read list after checking client needs. Do not break current legitimate reads. Keep payment-provider identifiers available only to appropriate server code.
- [ ] Keep M1C responsible for product mapping, offer terms and entitlement reconciliation. M1B must prevent clients from granting themselves a paid tier immediately, irrespective of pricing. Verify a mock signed provider event can still update the intended test profile.

**Proposed files**

- `supabase/tests/database/protected_columns_test.sql`
- `providers/AuthProvider.tsx (modify)`
- `supabase/migrations/<timestamp>_protected_columns.sql`

**Dependencies** — MB-02/03. Coordinate compatibility with M1C; server-only entitlement writing is a security requirement.

**Acceptance**
- [ ] B-04-01 (policy). As Free test owner, attempt ordinary API insert, update and upsert with synthetic forged paid tier, provider ID and admin fields on own record. Expected — All protected fields unchanged; no paid access granted. Legitimate preferences still update.
- [ ] B-04-02 (policy). As A try B profile and ownership changes, derived fields and server timestamps; use no privileged credentials. Expected — No unauthorized reads/writes. Allowed explicit preference projection still loads on login.
- [ ] B-04-03 (edge). With sandbox provider stub and approved signature, exercise trusted subscription-status write. Expected — Only verified target profile changes. Unknown or invalid identity fails; M1C handles product mapping.
- [ ] Attach actual revision, migration/test result and evidence to tracker.

#### MB-05 — Enforce referential integrity and safe access paths (P0)

**Observation (Schema dependency)** — The code expects parent_pool_id, pool_id, chat_id and per-pool checklist and lesson rows. Client scope and several updates depend on IDs. Actual FK, uniqueness and delete rules are unverified.

**Source anchors** — [hooks/supabaseHooks.ts:24-70](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/hooks/supabaseHooks.ts#L24-L70) · [hooks/supabaseHooks.ts:291-374](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/hooks/supabaseHooks.ts#L291-L374) · [hooks/supabaseHooks.ts:496-522](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/hooks/supabaseHooks.ts#L496-L522) · [providers/ChecklistProvider.tsx:23-44](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/providers/ChecklistProvider.tsx#L23-L44) · [data/askPoolTonicChats.ts:45-112](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/data/askPoolTonicChats.ts#L45-L112)

- [ ] Inspect pools.owner_user_id and parent_pool_id. A child and parent must belong to the same verified owner, and child relationships cannot create cycles or orphan bodies. Use a constraint or controlled transactional operation appropriate to existing schema. Prevent reassigning an existing reading/case/checklist/chat to a different owner or body via ordinary update. Verify actual physical attached/detached representation with M1A PT-10.
- [ ] Require valid existing owner/pool/chat for every child and consistent user_id if duplicated on child. Audit on-delete behavior and retention for pools and cases; preserve histories. For the current owner chat-delete action, verify intended message removal or approved archive semantics, and never delete another owner’s data. No broad history deletion.
- [ ] Inspect routine execution and view access, grants and security definer functions. Prefer invoker; if a privileged routine is necessary, check authenticated identity and ownership internally, use a pinned safe search path and fully qualified relations, revoke broad EXECUTE (including PUBLIC) and grant only intended roles. Enforce protected fields at the database.

**Proposed files**

- `supabase/tests/database/relationships_test.sql`
- `supabase/tests/database/routine_access_test.sql`
- `supabase/migrations/<timestamp>_relationship_guards.sql`

**Dependencies** — MB-01/03. Destructive cleanup is out of scope.

**Acceptance**
- [ ] B-05-01 (policy). Attempt invalid and cross-owner pool, reading, case, checklist and chat relationships with synthetic records. Expected — All rejected without partial mutation; valid same-owner initial relations accepted.
- [ ] B-05-02 (schema). Test missing parents, duplicate natural keys, owner-changing update and two-body attach/detach. Expected — Constraints or scoped transaction protect integrity; historical readings cannot move or disappear.
- [ ] B-05-03 (policy). Test restricted privileged functions and views as guest/B, including direct callable route. Expected — Unauthorized operations blocked. Valid owner workflow passes.
- [ ] Attach actual revision, migration/test result and evidence to tracker.

### B3 — Reliable transactional saves (12–22 h)

#### MB-06 — Make creates idempotent and save targets immutable (P0)

**Observation (M1A dependency)** — Reading creation/update use a mutable active pool reference. A saved case ID is not acknowledged before result navigation. Pool plus detached spa writes are separate. The archive contains no database guarantee against duplicate creates or stale target mutation.

**Source anchors** — [hooks/supabaseHooks.ts:496-522](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/hooks/supabaseHooks.ts#L496-L522) · [app/(problems)/questions.tsx:340-365](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/app/%28problems%29/questions.tsx#L340-L365) · [app/(readings)/water-results.tsx:91-111](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/app/%28readings%29/water-results.tsx#L91-L111) · [hooks/supabaseHooks.ts:316-374](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/hooks/supabaseHooks.ts#L316-L374)

- [ ] Coordinate with M1A PT-07, PT-10 and PT-13. Resolve one stable client request key per intended create before sending. In the verified schema add an optional unique request identity scoped to owner/body and entity, as appropriate. Keep old rows compatible and do not copy invented keys into them. Derive owner from authenticated session. A different payload under the same key must be rejected or require explicit edit, never silently replace history.
- [ ] Use one short transaction for related parent/child creation where required. For readings and case insert return canonical saved ID, scope and acknowledged version. Ordinary edits match id plus original pool and have no owner/pool reassignment. If insert response is lost, retry or read by key and return same ID; equality must be enforced in database, not only button state.
- [ ] Preserve quota trigger behavior until M1C confirms new limits. Count create once within atomic operation. Handle unique collision deliberately. On legacy duplicate/orphan evidence, record a redacted synthetic repair case; do not perform automated deletion. Align app repository calls from M1A with verified contracts.

**Proposed files**

- `supabase/migrations/<timestamp>_write_contracts.sql`
- `supabase/tests/database/idempotency_test.sql`
- `tests/backend/write-retries.test.ts`
- `lib/caseRepository.ts (coordinate M1A)`

**Dependencies** — MB-05; verify trigger and schema support before changing live contracts. M1A owns UI and client draft handling.

**Acceptance**
- [ ] B-06-01 (integration). Send identical authorized create key twice concurrently, repeat after simulated lost response; compare persisted row count and ID. Expected — Exactly one intended reading/case with one quota effect; both successful acknowledgements reconcile same row.
- [ ] B-06-02 (integration). Reuse key with different payload; edit previous reading while another pool is active. Expected — Conflicting create rejected; intended edit only; parent scope immutable.
- [ ] B-06-03 (integration). Fail child creation, retry parent/spa operation and simulate existing child. Expected — No partial or duplicate body creation after designed transaction/reconciliation; histories unchanged.
- [ ] Attach actual revision, migration/test result and evidence to tracker.

#### MB-07 — Make checklist and case updates conflict-aware (P1)

**Observation (M1A dependency)** — Checklist writes discard errors and assume an existing per-pool row. Case verification currently does not await acknowledgement. Lesson upsert relies on a unique pair.

**Source anchors** — [providers/ChecklistProvider.tsx:23-59](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/providers/ChecklistProvider.tsx#L23-L59) · [app/(problems)/treatment.tsx:83-103](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/app/%28problems%29/treatment.tsx#L83-L103) · [app/(problems)/verify.tsx:39-57](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/app/%28problems%29/verify.tsx#L39-L57) · [providers/LearnProvider.tsx:30-37](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/providers/LearnProvider.tsx#L30-L37)

- [ ] Check checklist bootstrap trigger/uniqueness and lesson_progress composite unique key. Support idempotent initialization for missing checklist only under verified ownership. For app mutations return one scoped row with version; zero rows are not confirmed success.
- [ ] If schema lacks appropriate version checking, propose an additive revision bigint or existing verified updated_at compare-and-swap. Make updates conditional on expected version and valid transition. On conflict return current version and explicit recoverable refetch/merge choice. Limit merge to reviewed field/task semantics. Keep one device queue locally and protect against a second device in DB rather than client-only.
- [ ] For case verification enforce supported transitions and server completion time. Retry of acknowledged resolve returns existing state without double count. Do not lose completed steps or raw diagnosis evidence. Keep unresolved state on write failure. Recheck lesson completion/bookmark upsert does not overwrite unrelated fields.

**Proposed files**

- `supabase/tests/database/update_conflict_test.sql`
- `tests/backend/concurrent-writes.test.ts`
- `supabase/migrations/<timestamp>_revisions.sql (only if needed)`

**Dependencies** — MB-05/06; M1A PT-14, PT-15. QA-05/06.

**Acceptance**
- [ ] B-07-01 (integration). Two devices update same synthetic pool checklist with same expected revision; fail one acknowledgement. Expected — No silent overwrite; conflicting version surfaced with actual current state; retry retains latest intended data.
- [ ] B-07-02 (integration). Fail case update before commit and after commit; verify twice. Expected — Failed write stays recoverable; acknowledged resolve happens once; timestamps and steps consistent.
- [ ] B-07-03 (schema). Check duplicate checklist row and lesson_progress upsert for same user/lesson. Expected — Exactly intended row; bookmark and completion fields preserved and scoped.
- [ ] Attach actual revision, migration/test result and evidence to tracker.

### B4 — Edge Function and media hardening (12–20 h)

#### MB-08 — Harden AI chat authorization and persistence (P0)

**Observation (New source risk / evidence gap)** — User-scoped function checks plan, pool and chat via RLS and writes chat and messages through the caller context. Caller-provided context/history are accepted. Chat creation precedes message insertion. If database grants allow direct writes, client-authored assistant roles may be possible. No deployed proof or atomic turn contract is present.

**Source anchors** — [supabase/functions/ask-pool-tonic/index.ts:209-254](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/supabase/functions/ask-pool-tonic/index.ts#L209-L254) · [supabase/functions/ask-pool-tonic/index.ts:258-280](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/supabase/functions/ask-pool-tonic/index.ts#L258-L280) · [supabase/functions/ask-pool-tonic/index.ts:320-360](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/supabase/functions/ask-pool-tonic/index.ts#L320-L360) · [data/askPoolTonicChats.ts:122-146](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/data/askPoolTonicChats.ts#L122-L146)

- [ ] Keep user JWT validation and explicit authenticated identity. Validate method, JSON structure, ID format and supported language; bound question, history, image/context sizes and reject malformed requests before provider calls. Use authorized server-fetched history for persisted chats. Treat client-provided readings or context as unverified until validated against M1A. Gate on authoritative entitlement and pool/chat ownership; no external spend on rejected requests.
- [ ] Prevent direct client writes of assistant role, message authorship/suggestions/product metadata, provider status and timestamps. Narrow direct message writes and route generated turns through a server-only transactional writer (or trusted restricted routine). Recheck verified owner, pool/chat relationship and entitlement when persisting; admin privileges must be inside the trusted path and cannot accept client-supplied owner as authority. Preserve owner chat list/search/delete UI. Server-only insert change and old function/app compatibility must be staged together.
- [ ] Add stable turn request key reservation with explicit pending/completed/failed state, atomically save chat + intended messages after verified generation, and reconcile retry after stream disconnect. Avoid long DB transactions across AI network work. A retry of completed turn returns its acknowledgement; do not promise zero provider duplicate charge after uncertain provider failure. Limit retries, concurrency and cost server-side; align commercial quotas in M1C.
- [ ] Return sanitized typed error codes and correlation reference, never raw provider exception, system prompt or request/response body. Coordinate existing PT-17 redaction. Mock external AI calls for tests; do not send actual user context.

**Proposed files**

- `supabase/functions/ask-pool-tonic/index.ts (modify)`
- `supabase/functions/_shared/request-validation.ts (proposed)`
- `supabase/migrations/<timestamp>_ai_turn_contract.sql`
- `tests/backend/ask-turn.test.ts`

**Dependencies** — MB-03/04/05/06. PT-17 and M1C PT-25. Existing AI chat is not premium human chat.

**Acceptance**
- [ ] B-08-01 (edge). Guest, invalid/expired JWT, Free (current rule), A with B pool/chat, bad JSON and unsupported IDs. Expected — No provider calls, no private data, no persisted turn; sanitized auth/validation failure.
- [ ] B-08-02 (policy). As A, try direct assistant role write, forged authorship or B chat relation; verify legitimate existing chat read. Expected — Untrusted client cannot impersonate assistant or persist server-controlled fields. Owner history still readable.
- [ ] B-08-03 (edge). Stub success, delayed response, failure after chat creation, disconnect and retry of same turn. Expected — No orphan successful chat or partial acknowledged pair. Completed turn replays ID; pending/failed clearly represented.
- [ ] B-08-04 (edge). Two concurrent requests, provider timeout and oversized context; capture redacted logs and mock call count. Expected — Bounded server work, no uncontrolled duplicate completed turns, generic client errors, no private markers.
- [ ] Attach actual revision, migration/test result and evidence to tracker.

#### MB-09 — Secure image handling and future private storage (P1)

**Observation (Source gap / evidence gap)** — Equipment identification sends an image as base64 to a paid Edge Function. Source validates target and presence, but does not show explicit byte/dimension limits or file-type verification. No direct Storage API use was found in the examined app paths; deployed buckets are unknown.

**Source anchors** — [supabase/functions/identify-equipment/index.ts:11-45](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/supabase/functions/identify-equipment/index.ts#L11-L45) · [app/(onboarding)/equipment-basics.tsx:291-315](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/app/%28onboarding%29/equipment-basics.tsx#L291-L315) · [hooks/supabaseHooks.ts:73-87](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/hooks/supabaseHooks.ts#L73-L87)

- [ ] Keep the existing image assessment route. Propose a small maximum payload (e.g. 5 MiB decoded still image, adjusted after device and provider testing), decoded dimension/pixel cap and approved image types. Validate encoded length before decode, actual bytes and type, reject malformed/unsupported media and avoid logging base64. Ensure UI compresses/resizes per reviewed limits and user knows image is sent for identification. Strip unnecessary metadata through a verified existing transform or choose minimal retention; avoid an unapproved new library.
- [ ] Verify JWT, paid eligibility and rate/concurrency caps before AI call. For any existing Storage bucket, capture privacy and operation-specific policy, size/type limits and object ownership locally without object listings or paths in the report. Public marketing assets may be intentionally public. Customer images and any future consultation photos should use private buckets, authorized parent link and short-lived URLs. Existing signed URLs may remain valid until expiry; revocation blocks new issuance and access via normal token path.
- [ ] No new bucket required merely for current transient identification. If current hosted storage or media is in use, test its real policy against synthetic objects. Otherwise document N/A and carry private media contract into M2/M3/M4.

**Proposed files**

- `supabase/functions/identify-equipment/index.ts (modify)`
- `app/(onboarding)/equipment-basics.tsx (coordinate M1A)`
- `tests/backend/image-validation.test.ts`
- `docs/backend/media-policy.md`

**Dependencies** — MB-03, MB-08. No persistent upload platform added in M1B.

**Acceptance**
- [ ] B-09-01 (edge). Pass missing, malformed, oversized, wrong type, unsupported target, no JWT, Free and valid tiny image with mock AI. Expected — Rejected inputs do not call provider. Valid eligible fixture works; no raw image or output in logs.
- [ ] B-09-02 (storage). If existing private bucket: A uploads synthetic image, B/guest attempt list/read/sign/overwrite/move/delete; verify after denial. Expected — Private object stays A-scoped. A valid access works. No public URL; signed URL expiry behavior verified. If absent, record N/A and evidence.
- [ ] B-09-03 (device). Test camera denial, file cancellation, offline failure and allowed image in both locales. Expected — Clear recoverable feedback, no unsent image leakage on account change.
- [ ] Attach actual revision, migration/test result and evidence to tracker.

### B5 — Environment, authentication and secrets (8–16 h)

#### MB-10 — Separate environments and secure configuration (P0)

**Observation (Build/security configuration gap)** — Native client expects EXPO_PUBLIC_SUPABASE_URL and EXPO_PUBLIC_SUPABASE_KEY; public client bundle must contain no privileged secrets. Four real functions exist. Config also enables premium-function with verify_jwt=false and missing entrypoint/import map. Deployment and actual secrets are unverified.

**Source anchors** — [lib/Supabase.ts:25-37](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/lib/Supabase.ts#L25-L37) · [supabase/config.toml:417-467](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/supabase/config.toml#L417-L467) · [supabase/functions/create-checkout-session/index.ts:30-45](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/supabase/functions/create-checkout-session/index.ts#L30-L45) · [supabase/functions/stripe-webhook/index.ts:17-35](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/supabase/functions/stripe-webhook/index.ts#L17-L35)

- [ ] Inventory project targets by environment, config flags and secret variable names only. Local stack, shared staging and production use separate database, auth callback, AI sandbox/quota, provider test/live keys and webhook secrets. Fail startup/build with a readable configuration error if expected public values missing; validate kind locally without printing contents. Public app variables may carry project URL and publishable/legacy anon key only. Never embed service role, Stripe secret, signing secret or AI key in app or CI output.
- [ ] Check .temp and .branches tracking, dotenv and build artifacts; commit sanitized .env.example with names/placeholders only. Run approved secret scanner on source and history; return only counts/location/type for findings. If confirmed exposed secret, privately notify owner and plan safe rotation. No live rotation performed here.
- [ ] Reconcile enabled premium-function in config with actual deployed function inventory. If unused, remove/disable stale local config in reviewed PR; separately review actual hosted endpoint before retiring it. Keep JWT enabled and auth:user for signed-in functions. Stripe webhook must verify signature before any privileged call; its intentional no-JWT entry is not precedent for user endpoints. Verify all endpoints accept only intended caller modes.

**Proposed files**

- `.env.example`
- `supabase/config.toml (modify)`
- `eas.json (environment mapping if needed)`
- `docs/backend/environment-register.md`
- `tests/backend/function-auth.test.ts`

**Dependencies** — MB-01. M1C later changes billing rules; here verify auth boundary.

**Acceptance**
- [ ] B-10-01 (config). Scan source, compiled mobile bundle and CI logs with approved secret scanner (redacted result). Expected — No privileged keys or private DSNs in client files/artifacts. Public client config matches correct environment.
- [ ] B-10-02 (config). Validate enabled config and actual hosted inventory; build local stack with all intended entrypoints. Expected — No dangling enabled local function. Every hosted endpoint has reviewed caller contract.
- [ ] B-10-03 (edge). Call user endpoints with missing/invalid/expired JWT and webhook with bad signature, sandbox valid signature control. Expected — All unauthenticated user calls denied. Invalid webhook cannot write. Valid test provider reaches only expected handler.
- [ ] Attach actual revision, migration/test result and evidence to tracker.

#### MB-11 — Verify authentication lifecycle and protected local state (P1)

**Observation (Configuration / client risk)** — Native session persistence uses AsyncStorage and web uses localStorage; app has PKCE. Local config uses localhost redirects and email confirmations disabled. Actual hosted auth settings, device security and recovery are not established.

**Source anchors** — [lib/Supabase.ts:7-37](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/lib/Supabase.ts#L7-L37) · [hooks/supabaseHooks.ts:95-197](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/hooks/supabaseHooks.ts#L95-L197) · [supabase/config.toml:150-180](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/supabase/config.toml#L150-L180) · [supabase/config.toml:218-232](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/supabase/config.toml#L218-L232) · [providers/AuthProvider.tsx:70-115](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/providers/AuthProvider.tsx#L70-L115)

- [ ] Review supported mobile callback scheme and allowlisted staging/production destinations, email confirmation/reset flow, expiry/replay, password and rate settings, OAuth provider setup and sign-out semantics. Record approved hosted config independently from local defaults. Keep no wildcard callbacks without documented need. Verify intended app builds and test mailboxes only.
- [ ] Audit local auth/session storage with platform threat model. Prefer platform-protected credential storage after verifying Expo compatibility, token size, migration and user approval for any new dependency. Do not store auth tokens with drafts, expose tokens in logs or reuse prior-owner cache. Coordinate identity generation/cleanup with M1A PT-18. No forced mass logout or session migration before test.
- [ ] Verify profile bootstrap and recovery are consistent with protected-column rules. Test new email signup, pending confirmation, login, provider cancellation, refresh, expired session, valid/invalid recovery and sign-out. Review anonymous Auth mode separately from signed-out guest UI; deny private data absent verified owner role.

**Proposed files**

- `lib/Supabase.ts (review, modify only if validated)`
- `hooks/supabaseHooks.ts (coordinate M1A)`
- `docs/backend/auth-config.md`
- `tests/backend/auth-lifecycle.test.ts`

**Dependencies** — MB-04/10; M1A PT-18 and PT-28. No real password reset emails.

**Acceptance**
- [ ] B-11-01 (device). New synthetic sign-up and confirm, email login, OAuth cancel/valid callback, valid and expired reset on actual previews. Expected — Correct app destination, valid session, neutral recovery message and no token exposure.
- [ ] B-11-02 (device). Same-user refresh, failed sign-out, account switch and cold start/offline with previous data. Expected — Valid session persists securely; no stale owner data or token in debug output.
- [ ] B-11-03 (policy). Check profile bootstrap and anonymous-mode private API using allowed staging config. Expected — Free server-owned default, correct identity, signed-out/anonymous private rows denied.
- [ ] Attach actual revision, migration/test result and evidence to tracker.

### B6 — Build and automated verification (10–18 h)

#### MB-12 — Make application and Edge builds reproducible (P1)

**Observation (Build gap)** — pnpm-lock.yaml is present. There is no typecheck/test script, Deno lock found in function folders, or GitHub workflow. reset-project references missing script. sync:problems expects external sibling source and may generate files. The ZIP did not provide Expo dependencies or an executable native build.

**Source anchors** — [package.json:5-13](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/package.json#L5-L13) · [tsconfig.json:1-14](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/tsconfig.json#L1-L14) · [scripts/sync-problems-engine.mjs:1-14](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/scripts/sync-problems-engine.mjs#L1-L14) · [eas.json:1-20](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/eas.json#L1-L20) · [supabase/config.toml:417-434](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/supabase/config.toml#L417-L434)

- [ ] Pin verified Node/pnpm/Expo SDK 54, EAS, Supabase CLI and Deno versions based on actual developer build compatibility. Use pnpm install --frozen-lockfile on developer branch. Do not silently update SDK, native IDs or lockfile. Add packageManager/toolchain declaration and safe .env.example. Fix/remove unused reset-project target after confirming teaching workflow; do not run a destructive reset.
- [ ] Add native typecheck for application and tests with explicit tsconfig scope/excludes for Deno Edge Functions. Check Deno separately with each function import map; commit resolved Deno locks if supported by verified runtime. Keep all applicable files checked. Verify native ESLint, Expo config and both preview builds. Do not suppress type errors merely to obtain a green check.
- [ ] Do not run sync:problems in ordinary validation; it expects the separate sibling engine and can overwrite generated files. Record source engine revision and hashes of bundled data. Add read-only parity/inventory check against approved engine artifacts when available. M4 owns the new visual chooser integration.

**Proposed files**

- `package.json`
- `tsconfig.app.json (proposed)`
- `supabase/functions/*/deno.lock (if supported)`
- `docs/backend/build-runbook.md`
- `tests/fixtures/engine-manifest.json`

**Dependencies** — MB-10. PT-27. Build evidence was not available here.

**Acceptance**
- [ ] B-12-01 (build). Clean developer checkout with compatible pinned toolchain, frozen lock install, native typecheck and lint. Expected — Same dependencies, scripts exist and return exit 0. Actual errors tracked.
- [ ] B-12-02 (build). Check all four Deno handlers with verified config and lock; compare enabled declarations. Expected — Every intended handler builds, no missing import/entrypoint.
- [ ] B-12-03 (build). Generate iOS and Android preview builds for staging and verify Expo identifiers and callbacks. Expected — Both builds install and reach intended staging without production values.
- [ ] B-12-04 (build). Run read-only bundled problem-engine inventory/parity against approved fixture. Expected — No regenerated source, engine version and expected catalog recorded; separate visual feature remains pending.
- [ ] Attach actual revision, migration/test result and evidence to tracker.

#### MB-13 — Add continuous verification without automatic deployment (P1)

**Observation (Build gap)** — No .github/workflows or tracked SQL tests were found in the archive. A single mobile lint command is insufficient for policy, migration, Edge and regression coverage.

**Source anchors** — [package.json:5-13](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/package.json#L5-L13) · [tsconfig.json:1-14](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/tsconfig.json#L1-L14) · [supabase/config.toml:417-467](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/supabase/config.toml#L417-L467)

- [ ] Add PR verification workflow with least GitHub permissions and pinned trusted actions/tool versions. Split app checks, Deno checks, local database policy/transaction tests. Start isolated local Supabase using verified migrations, synthetic seed and test stubs; no remote flags, no production secrets and no production deployments on PR. Explicitly verify target is disposable before any reset or initialization.
- [ ] Add test scripts using existing approved tools, including M1A quality/persistence regressions and M1B pgTAP plus application/API tests. Make known failures visible; report missing prerequisites as blocked; tests must fail when expected control is intentionally broken only in disposable fixture. Use mock AI/Stripe, no real purchase or provider call. Use least privilege for PR workflows.
- [ ] Store redacted logs and counts, not secret/env dumps, auth session, private data or raw provider payload. Native preview identifiers and release stage review remain separate. Once verified, enforce checks before merge through owner-reviewed branch settings; no automatic push/deploy in this phase.

**Proposed files**

- `.github/workflows/verify.yml`
- `tests/backend/`
- `supabase/tests/database/`
- `package.json (scripts)`

**Dependencies** — MB-02/03/06/07/12. Test runner changes need developer agreement.

**Acceptance**
- [ ] B-13-01 (ci). Open synthetic PR branch running native app, Deno and disposable local database checks. Expected — All required jobs report real result, exit nonzero on failure; no remote deployment or secrets.
- [ ] B-13-02 (ci). Introduce deliberately broken test-only owner policy in disposable DB or known assertion failure; revert fixture. Expected — Test suite detects failure; restored baseline passes. No live policy mutated.
- [ ] B-13-03 (ci). Re-run with no production secrets and failed mock external provider. Expected — Build/test suite works without privileged external credentials; logs redact markers.
- [ ] Attach actual revision, migration/test result and evidence to tracker.

### B7 — Performance, monitoring and recovery (8–14 h)

#### MB-14 — Verify performance, logging and recoverability (P1)

**Observation (Operational evidence gap)** — History can load all readings, problem list loads broad unresolved/month scope, chat search reads text matches then chats. Current deployed data volume, indexes, latency, logging and backup restore capability are unknown.

**Source anchors** — [providers/TestStripProvider.tsx:107-164](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/providers/TestStripProvider.tsx#L107-L164) · [providers/ProblemsProvider.tsx:65-88](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/providers/ProblemsProvider.tsx#L65-L88) · [data/askPoolTonicChats.ts:45-83](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/data/askPoolTonicChats.ts#L45-L83) · [supabase/functions/ask-pool-tonic/index.ts:280-360](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/supabase/functions/ask-pool-tonic/index.ts#L280-L360)

- [ ] Use seeded synthetic scale (proposed 100 owners, 3 bodies each, 50 readings/body, representative cases/chats) in isolated staging. Capture baseline response times and p95 under low controlled load; agree budgets with owner. Inspect explain plans only on synthetic data. Candidate indexes based on actual queries: pools(owner_user_id, created_at), test_reading(pool_id, created_at), problem_cases(pool_id, verification, created_at), ask_chats(user_id, pool_id, updated_at), ask_messages(chat_id, created_at), lesson_progress(user_id, lesson_id), test_strips(user_id). Verify existing/duplicate indexes and RLS join paths before adding. Consider keyset pagination for long histories and scoped search only as needed.
- [ ] Add sanitized correlation IDs, error classes, timing, rejected request counts and retry/backlog metrics. Remove content logging with M1A PT-17. Alerts at agreed baseline thresholds (function errors, DB availability/latency, AI request spend) and named owner. Do not collect raw medical/personal or pool content in telemetry. No new monitoring vendor required initially.
- [ ] Verify actual backup plan, retention, restoration responsibilities and storage objects backup separately. Start with managed backup capability if available, document actual RPO/RTO goal and test isolated synthetic restore/migration recovery. Production restoration is a separate approved operation. Keep pricing and paid services as explicit owner decisions. Roll forward to corrective guards if rollback would reintroduce P0 access or misleading guidance.

**Proposed files**

- `docs/backend/ops-runbook.md`
- `docs/backend/performance-baseline.md`
- `supabase/migrations/<timestamp>_indexes.sql (if justified)`

**Dependencies** — MB-02/03/08/12. Baseline before any index or resource upgrade.

**Acceptance**
- [ ] B-14-01 (ops). Synthetic scale and query plan tests (owner reads and scoped chat/history) before/after proposed index/pagination. Expected — Measured p50/p95 and errors recorded; agreed budget, no unbounded regression; no cross-owner rows.
- [ ] B-14-02 (ops). Exercise failing function and retry with marker-only fixtures; review alerts/logs. Expected — One actionable sanitized alert with redacted correlation data; private markers absent.
- [ ] B-14-03 (ops). Restore isolated schema and synthetic dataset from approved backup/fixture process; include object backup policy if applicable. Expected — Relationships and counts verified, recovery timing and responsible owner documented; no production restore.
- [ ] Attach actual revision, migration/test result and evidence to tracker.

### B8 — Combined acceptance and handoff (8–14 h)

#### MB-15 — Combined release gate and handoff to M1C/M2 (P0)

**Observation (Acceptance gate)** — M1.0 has unresolved runtime/staging QA, M1A is specified and no deployed schema is present. M1B cannot be marked complete without actual evidence and coordinated fixed app/build.

**Source anchors** — [app/(readings)/water-results.tsx:91-111](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/app/%28readings%29/water-results.tsx#L91-L111) · [app/(problems)/questions.tsx:340-365](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/app/%28problems%29/questions.tsx#L340-L365) · [providers/AuthProvider.tsx:43-68](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/providers/AuthProvider.tsx#L43-L68) · [supabase/config.toml:417-467](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/supabase/config.toml#L417-L467)

- [ ] Run all applicable M1B policy tests under real A/B/guest roles plus M1A cross-scope, idempotency, measurement and case regressions on exact candidate commits. Check complete legacy/new compatibility and iOS/Android English/Spanish previews. Record passing controls and denied-path unchanged rows, not screenshots alone. Keep blockers and decisions explicit.
- [ ] Require approved schema migration diff, policy results, configuration register, redacted CI output, backup/recovery plan, source/build revision and rollback procedures. Recommend no affected external release while P0 unresolved. If a newly secured backend requires a coordinated client update, plan compatible rollout or temporarily disable affected action and preserve data.
- [ ] Close PT-26 and PT-27 only with evidence. Hand M1C verified profile/entitlement protection, verified function auth, idempotency and sandbox configuration; hand M2 verified support insert/auth, delivery worker boundaries and storage policy pattern for future evidence. Do not add Pro multi-tenant tables until M5.

**Proposed files**

- `docs/backend/M1B-acceptance.md`
- `docs/backend/release-checklist.md`
- `tests/backend/regression-manifest.json`

**Dependencies** — All preceding M1B work and applicable M1A fixes. Store tests and billing decisions remain M1C.

**Acceptance**
- [ ] B-15-01 (qa). Run full 50 M1A acceptance scenarios plus M1B test matrix on intended candidate, record platform/locale and versions. Expected — All P0 tests pass; all remaining fails or blocked items explicitly resolved/deferred with mitigation; no unsupported path exposed.
- [ ] B-15-02 (qa). Simulate upgrade and non-destructive rollback/forward fix in isolated environment. Expected — Old evidence remains readable, scoped writes protected, no data reset; remediation verified.
- [ ] B-15-03 (qa). Review signed-off outputs for M1C/M2 prerequisites. Expected — Evidence maps to exact revisions and endpoints; provider and owner decisions outstanding listed. No live changes claimed.
- [ ] Attach actual revision, migration/test result and evidence to tracker.

## 6. Required decisions and returning the evidence

- [ ] Confirm private staging access owner, approved separate database/project, current schema and deployed function versions. No credentials in chat.
- [ ] Confirm actual profile editable fields, verified plan-only fields, parent/child relationships, existing triggers, allowed case transitions and rules on deleting/archiving histories.
- [ ] Confirm supported image sizes/format, storage use, data retention and access, auth callback and account recovery setup. Maintain current product policy until founder decides M1C terms.
- [ ] Confirm chosen dependency versions, preview builds and test tooling, allowed monitoring/backup scope and recovery timing. Share redacted evidence only.

Acceptance CSV has **83 scenarios**, including 36 per-resource role tests. All new results are Not run. Record baseline and fixed result separately; use Not run, Pass, Fail, Blocked or N/A with reasons. Device rows have four platform/language columns. Modify coverage where required and record actual environment and revision.

- [ ] PT-26 and PT-27 remain open until actual evidence verifies policies and builds. Any exposed customer data, writable paid entitlement, cross-owner relationship, privileged endpoint or misleading acknowledged result is a critical release concern. Escalate actual confirmed production findings privately.
- [ ] No M1A or M1B release while critical path defects remain exposed. Mitigate by disabling affected unverified actions/guidance, preserving data and applying reviewed forward fixes. Do not revert to a policy or result known to be unsafe.
- [ ] Return schema-only reconciliation, scoped permissions and transaction test results, function contract and config register, build/CI evidence, synthetic upgrade and restore evidence, all signed-off critical tests, explicit remaining decisions and rollback plan.
- [ ] Use only authorized local/disposable and approved staging for mutation, synthetic data, provider stubs and no actual transactions. Production release/deployment remains a separate decision.

## 7. Roadmap boundaries

| Milestone | Scope | M1B handoff |
| --- | --- | --- |
| M1A | Client-side quality, treatment, profile, reading, case and session fixes | M1B implements only required verified server contracts and tests. Cross-link PT-04/05/07/08/09/10/11/13/14/15/16/17/18/24/28. |
| M1C | Billing product mapping, store purchase and restore, paid plan and quota terms | Enforce protected entitlement fields and trusted function entry here. Final pricing, receipt reconciliation and plan rules remain M1C. |
| M2 | General support form and delivery | Reuse verified environment and worker identity, scoped submissions, server-only delivery, rate limit pattern and sanitized logs. No support tables created in M1B. |
| M3/M4 | Premium human consultation and visual diagnostic expansion | Reuse verified owner boundaries, transaction and storage contracts. No chat/visual feature added now. |
| M5/M6 | Separate Pro app and organization model | Preserve consumer schema and explicitly add tested organization/member access later. No premature multi-tenant migration or sharing grants. |

## 8. Official reference links

Verified December 20, 2026. Apply documentation to the actual pinned Supabase / Postgres runtime, and reconcile installed CLI flags before commands.

- [RLS and table grants](https://supabase.com/docs/guides/database/postgres/row-level-security) — Policy per operation and actual row-level role tests.

- [Column privileges](https://supabase.com/docs/guides/database/postgres/column-level-security) — Owner row access does not authorize every column; effective update/insert privileges must be narrowed.

- [Function auth](https://supabase.com/docs/guides/functions/auth) — User JWT or trusted external signature; distinguish caller-scoped and admin clients.

- [Database functions](https://supabase.com/docs/guides/database/functions) — Invoker preferred; restricted definer routines require secure path, explicit ownership and execute grants.

- [Database migration workflow](https://supabase.com/docs/guides/deployment/database-migrations) — Versioned migrations and schema reconciliation.

- [CLI version and targeting](https://supabase.com/docs/guides/local-development/cli/migrating-to-v3) — Verify version; v2 and v3 remote selectors and defaults differ.

- [Database policy tests](https://supabase.com/docs/guides/database/postgres/testing-row-level-security) — Prove positive and negative cases with pgTAP and real API tests.

- [Storage access control](https://supabase.com/docs/guides/storage/security/access-control) — Private bucket access and short-lived signed URLs.

- [PostgreSQL privilege inquiry](https://www.postgresql.org/docs/current/functions-info.html) — Catalog script uses built-in effective privilege functions; verify Postgres major version.

- [Database backups](https://supabase.com/docs/guides/platform/backups) — Verify actual backup retention and restore capability.

- [Production checklist](https://supabase.com/docs/guides/deployment/going-into-prod) — Baseline performance and operational readiness.

**Status** — M1B plan and read-only evidence collection tools prepared. Implementation, native and deployed staging QA, schema verification, and policy tests are outstanding. No code changes, migrations, secrets, production configuration or deployments performed.
