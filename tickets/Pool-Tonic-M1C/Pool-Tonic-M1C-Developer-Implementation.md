# Pool Tonic M1C — Subscription, billing and premium entitlements

**Developer work order · December 20, 2026**

M1C covers consumer billing, subscriptions, entitlements, paid capacity, household roles and lifecycle. Based on source archive PoolPal-main (1).zip, commit e4293e363e127c6b62fba236144f4018b8547964, app manifest 1.0.0, and latest founder decision register R2 version 13 (20 December 2026), R3 E05–E07/E21. No code edits, provider access, database execution, real receipts, native builds, purchases or release actions. Source probe executed; proposed tests are not run.

## Executive recommendations

- [ ] Identity: Supabase auth UUID -> verified consumer billing account and separate future Pro tenancy. Owner is payer; property roles and household memberships do not imply billing authority.
- [ ] Channels: US direct authenticated website -> Stripe checkout. US/approved Europe native -> store SDK/RevenueCat. No in-app alternative billing in this launch; European direct Stripe deferred. Provider-specific account management only through reviewed permissible route. All approved store prices/eligibility confirmed before action.
- [ ] Events: verified webhook / server refresh -> private durable dedupe inbox -> normalized subscriptions/items with verified binding and timestamps -> transactional resolver -> read-only entitlement projection and quota/capacity/permission checks -> app UI. Client price/tier/success redirect not authoritative.
- [ ] Capacity: billable groups across one account independent of water-body/circulation. Explicit purchased extras only. Scope safety, authorized records, data rights and free support to actual permissions independent of payer status; Pro contracts not reused for consumer.
- [ ] Rollout: reconcile real schema and provider contracts, then additive tables and shadow projection, switch guarded reads/write routes, verify every active and pending source, release flags only for approved products and territories.

148–252 engineering hours (19–32 eight-hour days, rounded) for recommended hybrid, including server/client integrations, basic household invitations, quota enforcement, staging and regression evidence. Not a quote. Assumes one experienced engineer and existing authenticated website purchase surface or minimal landing integration; website source not supplied. Excludes M1A/M1B corrections, new website build beyond minimal integration, M2 support, M3 chat operations, M4 diagnosis development, Pro, counsel/CPA approval, provider waiting and production rollout. Re-estimate after C1 and native add-on prototype. No native add-on SKU is assumed possible.


| Batch | Scope | Hours | Tickets |
| --- | --- | --- | --- |
| C1 | Product rules and release evidence | 10–18 | MC-01, MC-02 |
| C2 | Authoritative catalog and entitlement ledger | 18–30 | MC-03, MC-04, MC-05 |
| C3 | Stripe US website checkout and lifecycle | 18–32 | MC-06, MC-07, MC-08 |
| C4 | Native Apple/Google billing and restore | 32–52 | MC-09, MC-10, MC-11 |
| C5 | Billing units, household access and quota enforcement | 36–62 | MC-12, MC-13, MC-14, MC-15 |
| C6 | Manage subscription, localization and rights | 18–30 | MC-16, MC-17, MC-18 |
| C7 | Reconciliation, migration and release validation | 16–28 | MC-19, MC-20 |

## Product and platform options

| Approach | Effort | Benefit | Tradeoff |
| --- | --- | --- | --- |
| Recommended: RevenueCat native + current Stripe web | 148–252 h total M1C estimate | Native verification/lifecycle abstraction, fewer custom provider integrations; keep Supabase enforcement | Third-party dependency, review DPA/settings and cost, webhook/API mapping; approve new SDK first |
| Direct Apple + Google SDK/server + Stripe | Approx. 190–330 h total; refine after prototype | Control of receipt/notifications; no subscription aggregator charge | Own JWS/RTDN/account linking/ack/platform changes and support; higher maintenance |
| Stripe only, no native purchases | Not viable for approved multi-market mobile plan | Existing web backend simpler | Does not deliver approved European store billing; not recommended. |

Published RevenueCat terms checked 20 Dec 2026: free up to stated $2,500 monthly tracked revenue threshold, then 1% of tracked revenue before tax/store commission (e.g. $5,000 tracked -> about $50 vendor fee based on stated pricing); verify actual billing thresholds/contract at approval. Plus provider store/Stripe fees, existing Supabase usage, email and tax/receipt costs; do not infer rates without account/territory. No new message/support vendor in M1C. Direct integration trades fee for more maintenance.

## Founder-approved commercial rules and discrepancies

Source: Pool-Tonic-R2-Founder-Decisions-and-Counsel-Review.md, current version 13 §§15–16/D68–76. R3 E05 partial; E06/E07/E21 no implementation approval. The original source code’s $229 annual Premium, Free add-on, Premium inherits Plus, and case quotas do not supersede approved catalog. Store and Stripe console settings were not inspected. Reported IDs are private engineering configuration identifiers, not secrets.

| Offer | Channel | Specification | Limits | Evidence |
| --- | --- | --- | --- | --- |
| Free | None | USD 0 | 1 unit / 1 named seat | Approved; no paid base |
| Plus monthly | US web Stripe | 1299 USD cents/month | 3 units / 3 named seats incl owner | Reported price_1UXlycAOt3AFwO9fIeMLgYRi; verify |
| Plus annual | US web Stripe | 9999 USD cents/year | Same limits; full Learn library | Reported price_1UXmFKAOt3AFwO9f0lrtY44D; verify |
| Plus extra unit monthly | US web Stripe | 499 cents/month per unit | Explicit matching-cadence add-on | Reported price_1UXmUkAOt3AFwO9f5DNFJmet; verify |
| Plus extra unit annual | US web Stripe | 3000 cents/year per unit | Explicit matching-cadence add-on | Reported price_1UXmWiAOt3AFwO9fbHQHGbmF; verify |
| Plus monthly/annual | Apple/Google US + approved EU | Actual localized store prices pending | Mapped verified base, 3 units/3 seats | Store IDs, terms, products, approvals pending; no fallback USD |
| Native extra unit | Apple/Google | Unconfirmed | Explicit eligible paid matching-cadence capacity | Disabled until store SKU/replacement/receipt validated; capacity tiers candidate |
| Homeowner Premium | All | UNAPPROVED (source $229/year NOT approved) | Expert chat scope A confirmed; inheritance and quotas TBD | Not sellable until approved catalog plus M3 readiness |
| Pro | Separate professional workspace | Unconfirmed | Business roles/limits separate | Future milestone; no consumer entitlement inferred |

| Code | Reported promo ID | Discount | Base first payment | Availability |
| --- | --- | --- | --- | --- |
| FRIENDS20 | promo_1UXmJOAOt3AFwO9fNBaKGWGE | 2000 cents | 7999 cents | Availability, eligibility and dates unverified |
| SPLASH30 | promo_1UXmOPAOt3AFwO9f6gOPnYu1 | 3000 cents | 6999 cents | Reported Nov 30 23:59 UTC; if 2026 expired; verify year/active |
| POOL20 | promo_1UXmMSAOt3AFwO9fPT5DUSO0 | Unknown | 8999 if $10; 7999 if $20 | Do not infer amount from code; verify link to sale |

All promos single initial paid annual base only when verified, no stacking, extras full price. Figures below are illustrative USD subtotals (not tax or receipt proof), with synthetic eligibility.

| Units | Extras | Period | Offer | Base ¢ | Extra ¢ | Discount ¢ | First ¢ | Renew ¢ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 3 | 0 | month | NONE | 1299 | 499 | 0 | 1299 | 1299 |
| 3 | 0 | year | NONE | 9999 | 3000 | 0 | 9999 | 9999 |
| 3 | 0 | year | FRIENDS20_IF_ELIGIBLE | 9999 | 3000 | 2000 | 7999 | 9999 |
| 3 | 0 | year | SPLASH30_IF_ELIGIBLE | 9999 | 3000 | 3000 | 6999 | 9999 |
| 3 | 0 | year | OCCASIONAL_10_IF_VERIFIED | 9999 | 3000 | 1000 | 8999 | 9999 |
| 4 | 1 | month | NONE | 1299 | 499 | 0 | 1798 | 1798 |
| 4 | 1 | year | NONE | 9999 | 3000 | 0 | 12999 | 12999 |
| 4 | 1 | year | FRIENDS20_IF_ELIGIBLE | 9999 | 3000 | 2000 | 10999 | 12999 |
| 4 | 1 | year | SPLASH30_IF_ELIGIBLE | 9999 | 3000 | 3000 | 9999 | 12999 |
| 4 | 1 | year | OCCASIONAL_10_IF_VERIFIED | 9999 | 3000 | 1000 | 11999 | 12999 |
| 5 | 2 | month | NONE | 1299 | 499 | 0 | 2297 | 2297 |
| 5 | 2 | year | NONE | 9999 | 3000 | 0 | 15999 | 15999 |
| 5 | 2 | year | FRIENDS20_IF_ELIGIBLE | 9999 | 3000 | 2000 | 13999 | 15999 |
| 5 | 2 | year | SPLASH30_IF_ELIGIBLE | 9999 | 3000 | 3000 | 12999 | 15999 |
| 5 | 2 | year | OCCASIONAL_10_IF_VERIFIED | 9999 | 3000 | 1000 | 14999 | 15999 |

## Feature matrix

| Feature | Free | Plus monthly | Plus annual | Premium | Gate |
| --- | --- | --- | --- | --- | --- |
| Billing units | 1 | 3 + eligible explicit extras | 3 + eligible explicit extras | Unknown | Detached child separately billed; physical profiles/holds separate |
| Named seats | 1 owner | 3 incl owner | 3 incl owner | Unknown | No extra seats priced; property access separate, named invite |
| Readings | 2 per month | Unlimited | Unlimited | Unknown | Reset/count/retest policy approve. Critical safe follow-up not gated |
| Visible problems | One complete guided case | Unlimited guided cases | Unlimited guided cases | Unknown | Free cadence and Plus concurrent cap clarification; no forced resolution |
| Care | Basic checklist/reminder | Personalized care/schedules/summary | Same | Unknown | Only validated safe capabilities; no promises not implemented |
| Learn | Free practical lessons | Monthly library scope TBD | Full library | Unknown | All required safety instructions accessible |
| AI | Limited sample in included case | Question/photo allowance TBD | Question/photo allowance TBD | Unknown | No unlimited provider calls or unapproved overages |
| History | Basic accessible records | Trends/comparison/insights | Same | Unknown | Archived paid expiry records/rights remain |
| Human chat | No | No | No | Confirmed scope A, limits TBD | M3 ready + verified eligible contract; no emergency help gate |
| Help, urgent warnings, rights, shop | All | All | All | All | No paid bypass, no certification, free affiliate access |

## Proposed backend contract (logical schema, not executable SQL)

Adapt these logical names to the actual M1B baseline; combine tables if existing schema supports the same invariants. Do not create parallel products or arbitrary migrations.

| Relation | Min fields | Constraints | Access |
| --- | --- | --- | --- |
| billing_accounts | id, consumer_owner_user_id, scope, state | Unique verified consumer owner; future Pro own workspace | Server writes; owner safe view |
| billing_catalog_versions | version, internal_offer, channel, territory, sku, interval, currency, price_minor, features, effective dates | Version immutable once accepted; catalog publish reviewer; native live price from store | Approved public subset; IDs/ops private |
| billing_accepted_offers | account_id, version, channel, terms_revision, locale, prices, quantity, accepted_at, provider receipt ref | Immutable contract snapshot/minimal legally required retention; not full receipt secrets | Owner receipt summary; trusted write |
| billing_provider_bindings | account_id, provider, environment, external identity/ref | Unique by provider/env/identity; encrypted private needed tokens; audit transfer | Trusted only |
| billing_subscriptions | account_id, provider, environment, external_id, price ref, raw/normalized status, paid_through, grace_until, renew, scheduled changes, verified_at, generation | Unique provider/environment/external id; checked eligibility; source-specific update | Trusted only; safe summary projected |
| billing_subscription_items | subscription_id, approved offer ref, base_or_addon, quantity, effective dates | One eligible base per contract; match cadence; quantity positive; no cross-source sum | Trusted only |
| billing_intents | account_id, intent_id, approved quote/version, channel, state, expiry, provider ref | Unique in-flight base intent reservation, idempotency and reconcile before release | Owner status only |
| billing_events | provider, env, event_id, safe object ref, state, attempts, received, last_processed | Unique event key; durable inbox; restricted access/retention | Trusted only |
| billing_entitlements | billing_account_id, effective_tier, product, channel, valid_until, capacity, seats, capabilities, verification status, revision | Single projection computed transactionally; owner/specific authorized member scope | Read only permitted projection; never client write |
| billing_units / pool linkage | billing_account_id, explicit unit_id, validated body relationship, state | Owner/property/physical relation checks; separate technical circuit; archive | Scoped view, mutate via trusted function |
| consumer_memberships / invites | account_id, named user, seat state, property roles, invite hash/expiry | Cap incl owner; single-use invites; revoke; no payer privileges | RLS+service approved grants |
| billing_usage | account_id, feature, window, request ID, status, count, timestamps | Unique operation, atomic cap, reconcile failure reservations | Read own safe counters; server write |

| API (logical) | Caller | Response/operation | Controls |
| --- | --- | --- | --- |
| GET billing-catalog | Signed-in/guest only public offer fields; runtime storefront/channel | Approved catalog and availability; native intersect with actual provider product | No secret; unknown offer unavailable |
| GET me-entitlements | Verified session; workspace scope | Safe tier, product, source, dates, capacity, usage, allowed features, version/status | No tokens or private payer IDs |
| POST billing-quote | Billing owner; selected offer/quantity/code | Versioned short-lived quote, price/renewal/tax status and terms | Reject unknown/ineligible, no automatic purchase |
| POST create-checkout-session | Verified US direct web payer, quote ref, request id | Checkout URL or pending/conflict/manage result | Idempotent, approved redirects; provider attestation |
| POST billing-refresh | Authenticated account, optional known purchase hint | Refresh server-verified state, pending or resolved | Rate-limit; never trust user-supplied price/receipt |
| POST stripe-webhook / native-billing-webhook | Provider-authenticated webhook | Durable event accepted or retry | Verify signature/secret and env; scoped reconciliation |
| POST billing-manage / withdraw | Payer or eligible requester; original channel | Allowed manage/withdraw path, request ID and confirmation | No marketplace bypass; separate authorized staff refund action |
| POST capacity / membership / usage action | Owner/member by exact role and scope | Atomic capacity/usage or typed denial | Enforce on all mutation paths; not UI only |

| Lifecycle state | Condition | Access | Rule |
| --- | --- | --- | --- |
| none / expired | No verified current base | Free + archived/history/rights/safety; no new paid use | Verify expiration server clock; no automatic deletion. |
| pending / incomplete / deferred | No confirmed paid or approved trial | Retain separately verified current access, otherwise Free; pending UI | No grant from success URL or pending SDK transaction. |
| active paid | Known base + verified paid-through | Approved tier, time/capacity/feature flags | Calculate from actual current effective product/items. |
| trialing | Provider-confirmed approved trial | Approved trial scope only until actual expiry | No trial offer configured/approved yet; no grant based on generic status. |
| cancel at period end | Valid paid-through remains | Continue accepted period; show scheduled downgrade | Cancellation not immediate expiry unless verified provider action. |
| past due / grace | Provider verified and approved bounded grace | Existing service for approved time only; else restrict paid actions after cutoff | Approval needed for policy; provider signals differ. |
| account hold / unpaid / paused | No valid paid-through/grace | Free/restricted at verified cutoff | No permanent paid access from status or stale client. |
| refunded / revoked / disputed | Verified transaction or approved review per source | Recompute affected contract; do not erase other valid source | No blanket deletion; confirmed refunds/revocation and dispute policy reviewed. |
| conflict / unknown SKU | Unmapped or overlapping active contract | Keep verified prior eligible scope; manual reconciliation; block new purchase | Never classify arbitrary active SKU as Plus. |
| provider unreachable | No fresh verification | Respect established valid time bound; no new paid grant/paid external action after cutoff | Show verification pending; continue access rights/warnings/free support. |

## Work instructions

### C1 • Product rules and release evidence (10–18 h)

#### MC-01 — Reconcile approved catalog, scope and storefronts [P0]

**Confirmed discrepancy + founder decision:** The app contains $229/year Premium, implicit Premium inheritance, monthly-only extras on every tier and USD formatting. Approved R2 v13 specifies Plus pricing, one/three base units/seats and Option A; Premium price and inheritance not yet approved. Native IDs and actual console configuration unknown.

**Source:** [data/subscriptionPlans.ts:29-65](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/data/subscriptionPlans.ts#L29-L65) · [app.json:2-28](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/app.json#L2-L28)

**Files to modify/create (proposed):**
- `docs/billing/decision-register.md`
- `docs/billing/provider-catalog-private.md`
- `data/subscriptionPlans.ts`
- `app.json`

**Developer checklist**

- [ ] Use R2 v13 §§15–16 and D16–23/D68–76 as controlling requirements. Record every approved SKU, market, channel, price, tax behavior, seller, offer, limits and approval with revision. Treat old code values as evidence, not approvals. Inventory existing live subscribers before retiring or renaming any SKU.
- [ ] Keep free, plus and premium stable internal IDs; separate consumer Premium from future professional Pro. Do not sell Premium until commercial scope/price and M3 staffed consultation launch gates are met. Disable unknown SKUs, unknown markets and unsupported native add-ons, not existing verified paid access. Do not invent EUR prices or switch bundle IDs of a distributed app.
- [ ] Approve launch market/store matrix and signed receipt samples with finance/counsel. Store-managed billing for app purchases in US and approved Europe; only US direct website Stripe. Confirm actual app identity/project per environment before creating store products.

**Acceptance checks**
- [ ] C-01-01 (catalog) Compare code $229 Premium and old inheritance with founder decision. Expected — Premium not offered for purchase without approval; historic customers reconciled, no invented price.
- [ ] C-01-02 (market) US web, US iOS/Android, Spain iOS/Android, Spain web, unknown market. Expected — Only approved channels and enabled verified offers; Spain/unknown direct checkout denied.
- [ ] C-01-03 (ops) Compare provider product/account/environment, native package ID and currency. Expected — Signed-off catalog maps exact products; mismatches blocked.
- [ ] Record revision, verified test environment, evidence and status in tracker.

#### MC-02 — Verify payment channel rules and store setup [P0]

**Evidence gap:** No mobile IAP dependency or native receipt implementation in this ZIP; no store agreements or billing dashboards available. No website code supplied.

**Source:** [app.json:2-28](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/app.json#L2-L28) · [package.json:14-54](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/package.json#L14-L54) · [supabase/config.toml:439-459](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/supabase/config.toml#L439-L459)

**Files to modify/create (proposed):**
- `docs/billing/channel-register.md`
- `docs/billing/store-console-checklist.md`
- `eas.json`
- `app.json`

**Developer checklist**

- [ ] Record App Store Connect/Play Console production and sandbox app identities, territory availability, store contract/tax and merchant roles, native SDK policy versions, products and test accounts. Apple subscription group for mutually exclusive base tiers, levels/durations; Google base product/base plans/offers and replacement rules. Do not assume native quantity add-ons or monthly-versus-annual feature differences fit group ranking; validate prototypes and store review before offering.
- [ ] Use no in-app Stripe checkout, steering or payment links for digital app purchases at this launch, including US; cheaper web purchase marketing outside app only where approved. Native access may recognize an existing independently purchased subscription; no switch/store migration promised. Verify permitted manage-existing route per platform, never expose portal upsell or new purchase in prohibited flow.
- [ ] Hold direct European Stripe until written counsel/CPA/platform clearance; never rely on language, pool address, editable profile country or IP alone. Unknown web eligibility fails closed for sales, not login/rights/safety. Confirm Spanish full initial 14-day refund and accessible withdrawal workflow can be honored through each offered channel; block relevant offer where not verified.

**Acceptance checks**
- [ ] C-02-01 (store) Inspect App Store/Play requirements and configured products with real sandbox/test storefronts. Expected — Reviewed compatibility, products, tax/receipt roles, native feature/offer disclosure.
- [ ] C-02-02 (market) Forge locale/profile country or call Stripe checkout directly from unapproved origin. Expected — No direct European or mobile digital checkout enabled; existing access unaffected.
- [ ] C-02-03 (ops) Review legal and finance sign-off for Spain withdrawal, merchant/tax and refund authority. Expected — No sales until support can fulfill approved obligations.
- [ ] Record revision, verified test environment, evidence and status in tracker.

### C2 • Authoritative catalog and entitlement ledger (18–30 h)

#### MC-03 — Version authoritative offer and feature catalog [P0]

**Source-confirmed gap:** UI hardcodes amounts, tier labels, features and USD. Offer eligibility, dates, initial/renewal totals, quantity and actual seller/terms versions not represented.

**Source:** [data/subscriptionPlans.ts:29-91](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/data/subscriptionPlans.ts#L29-L91) · [app/(subscription)/plans.tsx:45-52](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/app/%28subscription%29/plans.tsx#L45-L52) · [data/translations.ts:1574-1628](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/data/translations.ts#L1574-L1628)

**Files to modify/create (proposed):**
- `supabase/migrations/<timestamp>_billing_catalog.sql`
- `supabase/functions/_shared/billing/catalog.ts`
- `supabase/functions/billing-catalog/index.ts`
- `data/subscriptionPlans.ts`
- `lib/billing/types.ts`

**Developer checklist**

- [ ] Use approved versioned catalog in Supabase keyed by scope/tier/period/capacity/channel/storefront/provider SKU. Store price IDs and minor-unit numeric amounts on server, never trust client amount or plan rank. Native catalog intersects approved SKUs with verified store product details and localized prices; unavailable/mismatch => purchase disabled, clear status. Store/expose immutable accepted version references, mutable catalog only prospectively; terms live separately.
- [ ] For Stripe quote use server price lookup, approved currency/period, quote expiry, tax/total from actual checkout, no false total before tax known. Return initial and renewal amounts, interval, add-on quantity, disclosure IDs; re-quote if anything changed. Maintain F13 constraints, no hardcoded discounts in perpetual legal copy.

**Acceptance checks**
- [ ] C-03-01 (catalog) Rename display label/change future price; retrieve old acceptance. Expected — Old purchase period and receipt unchanged; new version shown to new eligible customer.
- [ ] C-03-02 (catalog) Store returns EUR localized price; network unavailable/missing SKU. Expected — No USD fallbacks for purchase; unavailable state; no wrong charge.
- [ ] C-03-03 (api) Submit altered SKU, amount, currency, quantity or expired quote. Expected — Rejected or refreshed quote and new explicit assent; no charge.
- [ ] Record revision, verified test environment, evidence and status in tracker.

#### MC-04 — Introduce server-owned billing ledger and entitlement resolver [P0]

**Source-confirmed design gap:** Profile tier is the current truth for UI and functions; no checked-in migration, subscription/channel/item/expiry/event model. Actual grants remain unverified.

**Source:** [lib/types.ts:7-19](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/lib/types.ts#L7-L19) · [providers/AuthProvider.tsx:43-68](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/providers/AuthProvider.tsx#L43-L68) · [lib/user.ts:9-15](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/lib/user.ts#L9-L15) · [supabase/functions/stripe-webhook/index.ts:38-74](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/supabase/functions/stripe-webhook/index.ts#L38-L74)

**Files to modify/create (proposed):**
- `supabase/migrations/<timestamp>_billing_ledger.sql`
- `supabase/functions/_shared/billing/entitlements.ts`
- `supabase/functions/me-entitlements/index.ts`
- `lib/billing/types.ts`
- `providers/AuthProvider.tsx`

**Developer checklist**

- [ ] After M1B schema baseline, introduce billing accounts (consumer owner UUID; future Pro separate scope), catalog versions, normalized provider subscriptions and items, verified provider bindings, event inbox and current entitlement projection. Provider verified transactions are payment truth; server projection is access truth. Keep profile tier only derived compatibility output during migration, never an accepted input.
- [ ] Write private records from trusted server only, unique provider+environment+external identity bindings, owner-filtered projection; no raw purchase tokens/IDs or vendor secrets in public profile. Verify RLS/grants and owner membership. Resolve eligible base and add-ons within same valid provider subscription/period; never add duplicate cross-channel entitlements. Unknown products or unresolved binding quarantine, do not wipe verified unrelated paid access.
- [ ] Model explicit status, expires_at, grace_until, cancel_at_period_end, effective/scheduled changes, source and last_verified_at. A bounded verified grace policy is separate from any paid-through date; unknown/offline blocks new gated operations, preserves ordinary access, history and critical warnings.

**Acceptance checks**
- [ ] C-04-01 (security) Owner tries profile tier/ledger insert/update and another owner reads entitlement. Expected — Writes denied; only safe own projection exposed.
- [ ] C-04-02 (api) Unknown SKU, add-on alone and Pro-only product. Expected — No consumer paid base or expert chat granted.
- [ ] C-04-03 (api) Stripe and Apple active on same account. Expected — Conflict surfaced, no sum/extra seats; verified current service retained, remediation assisted.
- [ ] C-04-04 (api) Refund one source while other verified base remains. Expected — No unrelated cancellation/entitlement overwrite.
- [ ] Record revision, verified test environment, evidence and status in tracker.

#### MC-05 — Replace stale client plan state with verified access contract [P0]

**Source-confirmed gap:** AuthProvider ignores same-user token refresh and only loads profile on auth/prefs refresh; UI compares tiers, not period or status. No explicit entitlement loading, expired or verification state.

**Source:** [providers/AuthProvider.tsx:43-118](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/providers/AuthProvider.tsx#L43-L118) · [lib/user.ts:9-15](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/lib/user.ts#L9-L15) · [app/(subscription)/plans.tsx:36-48](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/app/%28subscription%29/plans.tsx#L36-L48) · [app/(tabs)/profile.tsx:144-163](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/app/%28tabs%29/profile.tsx#L144-L163)

**Files to modify/create (proposed):**
- `providers/AuthProvider.tsx`
- `providers/BillingProvider.tsx`
- `hooks/useEntitlements.ts`
- `lib/user.ts`
- `app/(subscription)/plans.tsx`
- `app/(tabs)/profile.tsx`

**Developer checklist**

- [ ] Separate signed-in identity/preferences from billing state. Initialize from server verified projection; refresh after login, foreground, purchase/restore/manage return, and bounded pending reconciliation. Guard requests by user/session generation, cancel stale results, clear on logout/switch. Scoped cache with expiry, offline read-only where permitted, not authority for costly operations.
- [ ] Replace tier-only comparisons with active product/period/capacity/scheduled change. Show paid-through and actual channel; distinguish fetch failed, waiting payment and free. Never select a paid plan as active from client callback, redirect or SDK-only claims.

**Acceptance checks**
- [ ] C-05-01 (device) Purchase succeeds; webhook delayed; refresh via foreground. Expected — Pending state until verified; then correct channel/interval without logout.
- [ ] C-05-02 (device) Switch accounts with delayed response; expired offline cache. Expected — No cross-account access or stale grant; records and free support accessible.
- [ ] C-05-03 (device) Plus monthly customer selects annual vs current monthly. Expected — Change path based on actual SKU, not disabled as same tier.
- [ ] Record revision, verified test environment, evidence and status in tracker.

### C3 • Stripe US website checkout and lifecycle (18–32 h)

#### MC-06 — Harden Stripe checkout and customer binding [P0]

**Source-confirmed race and missing controls:** Authenticated handler, env prices and customer reuse exist. Customer creation + CAS can orphan customers; expiry of open sessions is not atomic across concurrent requests; no idempotency key, market/authority checks, quantity or verified quote.

**Source:** [supabase/functions/create-checkout-session/index.ts:4-76](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/supabase/functions/create-checkout-session/index.ts#L4-L76) · [supabase/functions/create-checkout-session/index.ts:78-144](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/supabase/functions/create-checkout-session/index.ts#L78-L144)

**Files to modify/create (proposed):**
- `supabase/functions/create-checkout-session/index.ts`
- `supabase/functions/_shared/billing/stripe.ts`
- `supabase/functions/billing-quote/index.ts`
- `supabase/migrations/<timestamp>_billing_intents.sql`

**Developer checklist**

- [ ] Separate website-only authenticated purchase and existing-customer management. Server verifies eligible US sale and consumer billing owner, exact approved SKU/version, explicit quantity, quote expiry and no active/pending base across providers. Do not treat Origin/user agent as authentication; ensure channel is verified by controlled web flow, deny incompatible routes. Store one durable pending checkout intent under account lock/unique key; check existing provider state and reconcile rather than expire parallel sessions blindly.
- [ ] Server-controlled redirect allowlist and Stripe environment/API version, idempotency keys for customer/create/modify requests scoped to stable intent; persisted provider IDs, retry same result after timeouts; account unique binding, log orphan reconciliation. Pending session/incomplete subscription prevents duplicate charge until resolved; release stale reservations only after provider verification.
- [ ] Return typed result (checkout existing/pending, management, not_available, conflict), generic safe errors. Do not infer payment from browser return. Use verified provider result and event ledger. No raw Stripe error or personal IDs in public logs.

**Acceptance checks**
- [ ] C-06-01 (api) Simultaneous two checkout requests on first account and retry after timeout. Expected — One customer binding/intent, no two billable sessions; orphan review if external race.
- [ ] C-06-02 (security) Invited seat attempts purchase; unknown SKU, non-US direct, changed redirect. Expected — Rejected; no Stripe mutation.
- [ ] C-06-03 (api) Active native plan plus attempted Stripe; incomplete async payment. Expected — No second base; manage or pending flow with appropriate support.
- [ ] C-06-04 (web) Abort checkout, navigate to success URL without payment. Expected — No activation; retry/return is safe.
- [ ] Record revision, verified test environment, evidence and status in tracker.

#### MC-07 — Enforce promotion and add-on line-item rules in Stripe [P0]

**Source-confirmed gap:** Checkout uses one price and unrestricted allow_promotion_codes; no separate matching-cadence extras, eligibility or annual-only restriction in handler. Console coupon restrictions unknown.

**Source:** [supabase/functions/create-checkout-session/index.ts:116-134](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/supabase/functions/create-checkout-session/index.ts#L116-L134) · [data/subscriptionPlans.ts:61-91](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/data/subscriptionPlans.ts#L61-L91) · [components/AddPoolCard.tsx:43-84](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/components/AddPoolCard.tsx#L43-L84)

**Files to modify/create (proposed):**
- `supabase/functions/create-checkout-session/index.ts`
- `supabase/functions/billing-quote/index.ts`
- `supabase/functions/_shared/billing/stripe.ts`
- `docs/billing/stripe-fixtures.md`

**Developer checklist**

- [ ] Four reported Price IDs: verify real product/price/currency/active/cadence/tax and account/mode. Annual/ monthly base separate from extras; use whole integer quantity and bounded allowed capacity. In quote add-on quantity from explicitly chosen total, not merely registered pools; full extra price, same cadence, one base. If eligible capacity unchanged no charge. Do not offer Free extras or Premium extras until explicitly approved.
- [ ] Remove unrestricted entry unless fully enforceable by server + provider restrictions. Validate code/eligible first annual paid base purchase and provider promo ID, redemption limit, active/expiry UTC and non-stacking server side. Apply verified specific discount to base only; reject monthly, add-on-only and renewal. If base annual/monthly share product, product restriction alone is insufficient; enforce exact SKU, portal changes and retry. No trial until defined; first paid invoice fixture includes zero invoice and prior monthly upgrade eligibility. POOL20 amount unknown: hide until verified. SPLASH30 historical Nov 30 note: never advertise active by default.
- [ ] Show initial subtotal, verified taxes/total and full renewal; proration/credit and new effective dates from provider preview before assent. Portal changes subject to same explicit constraints; disable unsupported self-serve modification, retain cancel/update payment.

**Acceptance checks**
- [ ] C-07-01 (stripe) 3/4/5 units monthly and annual, first-year FRIENDS20 + extras. Expected — Matches price fixtures; no discounted extras, no unapproved auto-purchase.
- [ ] C-07-02 (stripe) SPLASH30 after expiry, POOL20 unknown, monthly/second promo/renewal. Expected — No redemption or misrepresented offer.
- [ ] C-07-03 (stripe) Provider timeout/retry and webhook replay for discounted purchase. Expected — Same accepted offer, no reused promotion or duplicate charge.
- [ ] C-07-04 (stripe) Upgrade/month-to-year/add extra midperiod; price changed. Expected — Actual preview/credits/renewal and second assent before change; no retroactive charge.
- [ ] Record revision, verified test environment, evidence and status in tracker.

#### MC-08 — Make Stripe webhook replay-safe and reconcile lifecycle [P0]

**Source-confirmed gap:** Signature verification and latest-state retrieval exist; but any active non-Premium subscription maps to Plus, no allowlist for base, event ledger, invoice/refund/dispute processing, bounded grace or durable ordering; unknown profile acknowledged without evidence.

**Source:** [supabase/functions/stripe-webhook/index.ts:10-36](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/supabase/functions/stripe-webhook/index.ts#L10-L36) · [supabase/functions/stripe-webhook/index.ts:40-109](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/supabase/functions/stripe-webhook/index.ts#L40-L109)

**Files to modify/create (proposed):**
- `supabase/functions/stripe-webhook/index.ts`
- `supabase/functions/_shared/billing/reconcile.ts`
- `supabase/migrations/<timestamp>_billing_events.sql`
- `docs/billing/stripe-event-register.md`

**Developer checklist**

- [ ] Keep raw-body signature verification and validate intended Stripe account/mode. Persist deduplicated event ID plus safe object reference and processing outcome in private inbox before success acknowledgement; transactionally apply current provider snapshot using account serialization and monotonic reconciliation generation. Replay safely, paginated provider reads and recovery for unmatched bindings. Retry transient failures, quarantine unsupported events; minimize payload retention.
- [ ] Subscribe verified relevant checkout completion/asynchronous success/failure, subscription changes, relevant invoice paid/payment failed/finalized, refunds/disputes and customer deletion. Do not equate invoice.created/success redirect or unknown active product with entitlement. Derive only mapped paid contract/paid-through or approved trial/grace. Customer deletion disables that source only. Scheduled reconciler for missed events/expired rows and mismatch alert.
- [ ] Store versioned offer evidence and event disposition. Preserve prior valid access until verified cutoff (bounded), inform payer of billing state. Confirm provider console event list, Stripe API version and hook signing secret access privately.

**Acceptance checks**
- [ ] C-08-01 (stripe) Bad signature, wrong mode, unknown product and unmatched customer. Expected — No grant; safe disposition/retry and alert, no secret data.
- [ ] C-08-02 (stripe) Replay same ID, out-of-order update/deletion/invoice, concurrent reconcile. Expected — Idempotent final state follows verified newest provider truth.
- [ ] C-08-03 (stripe) Payment failure/retry, refund, dispute, recovery, cancellation and expiry. Expected — State follows approved bounded rules; never grants unknown/expired paid operation.
- [ ] C-08-04 (stripe) Miss event or crash after receipt; run reconciliation. Expected — Recovery from inbox/provider; no lost event or duplicate side effect.
- [ ] Record revision, verified test environment, evidence and status in tracker.

### C4 • Native Apple/Google billing and restore (32–52 h)

#### MC-09 — Integrate native purchase adapter and catalog [P0]

**Source-confirmed missing implementation:** Three empty handlers; Expo native dev client present but no IAP SDK. No store IDs or prices in supplied project.

**Source:** [app/(subscription)/plans.tsx:59-69](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/app/%28subscription%29/plans.tsx#L59-L69) · [package.json:14-54](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/package.json#L14-L54) · [app.json:10-60](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/app.json#L10-L60)

**Files to modify/create (proposed):**
- `package.json`
- `pnpm-lock.yaml`
- `app.json`
- `lib/billing/native.ts`
- `providers/BillingProvider.tsx`
- `app/(subscription)/plans.tsx`

**Developer checklist**

- [ ] Recommended: RevenueCat react-native-purchases for Apple/Google native validation and lifecycle, keep existing Stripe server for US web; obtain dependency/vendor approval under AGENTS.md. Validate current Expo 54/RN 0.81/new architecture and compatible locked dependency with EAS development build, not Expo Go receipt tests. Use same Supabase UUID as identified App User ID; no guest purchases or anonymous auto-merge; explicitly logout/switch safely, disable purchase until identity resolved.
- [ ] Keep own UI (PlanCard/BillingSwitch); fetch store localized products specific to approved storefront; use actual store purchase sheet/offer, base replacement rules and verified selected package. No web Stripe from mobile. Test pending/Ask-to-Buy, cancel, error, restore, interrupted purchase, acknowledgement (vendor or custom SDK as applicable), native test harness and sandbox receipt. Pending never grants access.
- [ ] Start with base Plus month/year. Apple group and Google base plan replacement path validated; if base annual Learn differs, confirm group level/replacement and copy. Additional paid unit packages not assumed supported: native capacity-specific tiers within mutually exclusive base plans are candidate only; verify store configuration, actual prices/period and user approval. If missing, hide add-on purchase and allow nonbillable attached grouping, existing paid units and authorized records.

**Acceptance checks**
- [ ] C-09-01 (device) iOS/Android sandbox base purchase using authenticated same account. Expected — Correct actual screen/price and server-verified grant; no app-only grant.
- [ ] C-09-02 (device) Pending, interrupted, user cancellation and failed payment. Expected — No incorrect grant; status/restore/retry handled, no duplicate charge.
- [ ] C-09-03 (device) Store package unavailable/wrong product or native build mismatch. Expected — No purchase; actionable message; no Stripe fallback.
- [ ] C-09-04 (device) Monthly to annual and vice versa; plan change/cancel pending. Expected — Correct store replacement, effective date, no double subscription.
- [ ] Record revision, verified test environment, evidence and status in tracker.

#### MC-10 — Verify native receipts, bind identity and reconcile server state [P0]

**Design gap:** No Apple/Google receipt or native lifecycle verification code, no shared authority; current Stripe-only profile writer cannot safely aggregate channels.

**Source:** [providers/AuthProvider.tsx:84-118](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/providers/AuthProvider.tsx#L84-L118) · [supabase/functions/stripe-webhook/index.ts:38-74](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/supabase/functions/stripe-webhook/index.ts#L38-L74) · [package.json:14-54](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/package.json#L14-L54)

**Files to modify/create (proposed):**
- `supabase/functions/native-billing-webhook/index.ts`
- `supabase/functions/billing-refresh/index.ts`
- `supabase/functions/_shared/billing/reconcile.ts`
- `supabase/migrations/<timestamp>_billing_bindings.sql`

**Developer checklist**

- [ ] If RevenueCat chosen, authenticate webhook using configured secret authorization, validate project/environment/store/app/event, dedupe receipt; fetch subscriber/entitlement snapshot via secret server API, not trusting webhook fields/SDK status alone. Bind verified app user ID to UUID and original transaction/purchase token reference unique per environment/provider. Use keep-with-original identified account restore behavior subject to tested support recovery; investigate transfer/alias events and no secret token in logs. Never double ingest same Stripe transaction via RevenueCat.
- [ ] If custom selected instead, Apple signed JWS/server notifications V2 + verified bundle/app identity/environment and App Store Server API; Google RTDN authenticated delivery + subscriptionsv2.get and acknowledgement after verified provision. Verify app account token/obfuscated account where supported, original transaction and replacement token linking. No direct user-submitted unverified receipt or purchase token grant. Use one path owner for acknowledgement, failure recovery and duplication handling.
- [ ] Same event inbox and resolver as Stripe; provider refresh bounded and queued; cross-channel active/pending conflict handling. Do not transfer on email equality or grant to another app account on restore. Existing valid subscription already linked can be recognized on second device/platform after login without new charge.

**Acceptance checks**
- [ ] C-10-01 (api) Forged native event, incorrect bundle/store/env/unknown account, replay. Expected — No grant; vetted quarantine or retry; duplicate handled once.
- [ ] C-10-02 (api) Native expiration, grace, refund/revoke, Google pending/ack and replaced token. Expected — Verified state projection, no double count of replacement; bounded grace.
- [ ] C-10-03 (device) Same store receipt on different Pool Tonic account; same account on second device. Expected — Original binding protected, support-assisted correction; valid same account access restored.
- [ ] C-10-04 (api) Native notification lost, stale event after refund, RC/Apple/Google outage. Expected — Refresh eventually reconciles; no new unauthenticated paid actions.
- [ ] Record revision, verified test environment, evidence and status in tracker.

#### MC-11 — Implement restore and cross-channel duplicate prevention [P0]

**Source-confirmed missing implementation:** Restore is stub; Stripe-only portal logic cannot see store contracts. Cross-device and interrupted purchase not implemented in app.

**Source:** [app/(subscription)/plans.tsx:59-69](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/app/%28subscription%29/plans.tsx#L59-L69) · [app/(subscription)/plans.tsx:179-192](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/app/%28subscription%29/plans.tsx#L179-L192) · [supabase/functions/create-checkout-session/index.ts:92-114](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/supabase/functions/create-checkout-session/index.ts#L92-L114)

**Files to modify/create (proposed):**
- `lib/billing/native.ts`
- `providers/BillingProvider.tsx`
- `app/(subscription)/plans.tsx`
- `app/(subscription)/manage.tsx`
- `supabase/functions/billing-refresh/index.ts`

**Developer checklist**

- [ ] Visible Restore purchases on iOS/Android; invoke only after confirmed identity, display pending/success/no eligible purchases/linked elsewhere, query server verified entitlements. Stripe contracts restored by account sign-in/reconcile rather than store receipt transfer. Do not suggest new purchase if existing active/pending plan on another channel.
- [ ] Account-wide intent reservation before native sheet or web session; native provider can still complete outside app/bypass reservation, so detect duplicate from provider data, stop additional purchases and resolve with payer consent via original channels. No silent cancel/refund or sum of tiers. Provide support route, status and real channel management.

**Acceptance checks**
- [ ] C-11-01 (device) Restore after reinstall, same account with existing store contract; no purchases. Expected — Verified grant or clear no-purchase state, no charge.
- [ ] C-11-02 (device) US Stripe customer opens iOS/Android purchase screen. Expected — Recognizes active web service; no second base; actual channel route compliant.
- [ ] C-11-03 (api) Simultaneous iOS/Google or store renewal while web intent in progress. Expected — Conflict detected, no stacked grants, safe operator remediation.
- [ ] Record revision, verified test environment, evidence and status in tracker.

### C5 • Billing units, household access and quota enforcement (36–62 h)

#### MC-12 — Correct billing-unit grouping and enforce capacity on server [P0]

**Confirmed counter mismatch:** countPlanPools excludes every non-null parent_pool_id, but detached spa insertion uses parent_pool_id; thus pool+detached child displays one instead of two. App accepts direct inserts; live constraints unknown.

**Source:** [data/subscriptionPlans.ts:61-70](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/data/subscriptionPlans.ts#L61-L70) · [hooks/supabaseHooks.ts:24-70](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/hooks/supabaseHooks.ts#L24-L70) · [hooks/supabaseHooks.ts:291-370](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/hooks/supabaseHooks.ts#L291-L370) · [lib/types.ts:83-98](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/lib/types.ts#L83-L98) · [components/AddPoolCard.tsx:43-65](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/components/AddPoolCard.tsx#L43-L65)

**Files to modify/create (proposed):**
- `lib/billing/units.ts`
- `hooks/supabaseHooks.ts`
- `components/AddPoolCard.tsx`
- `providers/PoolProvider.tsx`
- `supabase/migrations/<timestamp>_billing_units.sql`

**Developer checklist**

- [ ] Implement one logical billable unit for standalone pool or spa, pool + physically attached spa = one, pool + detached child = two even when parent ID exists. Distinguish billing unit from hydraulic circuit and individual technical profiles. Use validated owner-scoped explicit relation, same property/approved physical pairing, reject foreign parent, cyclic/orphan/unknown link for new grouping; existing ambiguous data reviewed, no auto-charge/purge.
- [ ] Server transaction scoped to billing account locks active unit count, validates capacity, creates/edits pool and paired spa atomically with M1B MB-06/07; newPool route and direct API cannot bypass. Protect reclassification and parent change. Use no forced extra purchase: show requested unit(s), verified paid capacity, add-on eligibility, actual price and assent. Recompute after verified provider change, archive excess only under ticket 15.

**Acceptance checks**
- [ ] C-12-01 (schema) Pool alone, standalone spa, attached pair, detached parent+child across properties. Expected — 1,1,1,2 units; separate technical records remain.
- [ ] C-12-02 (api) Parent belongs to another account, unknown attachment, cyclic/orphan link. Expected — Reject new invalid grouping; legacy review, no auto-charge/purge.
- [ ] C-12-03 (api) Concurrent adds at last slot or reclassify attached to detached. Expected — At most approved capacity; atomic rollback/no orphan or charge.
- [ ] C-12-04 (device) Free user attempts detached second unit; Plus adds fourth. Expected — No Free extra purchase without approval; Plus offer only if channel supported and verified.
- [ ] Record revision, verified test environment, evidence and status in tracker.

#### MC-13 — Implement three named household seats and distinct authority [P0]

**New required scope:** PoolProvider queries solely owner_user_id; no observed invitation/member/billing role model. D61/D70–72 require named seats and property roles.

**Source:** [providers/PoolProvider.tsx:62-76](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/providers/PoolProvider.tsx#L62-L76) · [lib/types.ts:83-98](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/lib/types.ts#L83-L98) · [hooks/supabaseHooks.ts:346-350](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/hooks/supabaseHooks.ts#L346-L350)

**Files to modify/create (proposed):**
- `supabase/migrations/<timestamp>_consumer_membership.sql`
- `supabase/functions/household-invite/index.ts`
- `supabase/functions/household-membership/index.ts`
- `providers/PoolProvider.tsx`
- `app/(subscription)/household.tsx`

**Developer checklist**

- [ ] Consumer account owner counts as one seat; Free 1, Plus 3 including owner. No extra seats sold without separately approved price/channel. Named invitee UUID after verified acceptance, expiring single-use invite tokens hashed, revoke immediately; enforce seat reservation at acceptance (and approved pending-invite policy), atomic last-seat race. Grant property-specific roles separately from billing ownership. Scope by account/workspace and membership; no credential sharing or email domain-based authority.
- [ ] RLS for all child records and storage/exports under M1B approved access model; authorized lookup through memberships rather than only owner. User/account switching and cache scoped. Audit invite/revoke; no visibility to other property without explicit role. Invitee cannot manage purchases or export unrelated records. Preserve personal memberships independent of future Pro organization.

**Acceptance checks**
- [ ] C-13-01 (security) Owner invites two members; concurrent third member; replay token. Expected — At most 3 total named seats; replay/extra rejected.
- [ ] C-13-02 (security) Ordinary/readonly member changes bill, cross-property reads, revoked member. Expected — Denied; legitimate allowed property operations only.
- [ ] C-13-03 (device) Invitee has own consumer account and shared property; switches/logs out. Expected — No data/cache mixing; personal account unaffected by revoke.
- [ ] Record revision, verified test environment, evidence and status in tracker.

#### MC-14 — Enforce reading, case, Learn and AI allowances [P0]

**Confirmed discrepancy + unresolved quotas:** Current Free 1 open/2 new cases per UTC month, Plus 5 open per pool. Founder says one complete Free guided case, unlimited Plus cases; cadence unknown and database trigger only mentioned. Free AI sample vs Plus-only functions conflict. Reading handler inserts directly; monthly Learn split and AI amounts unresolved.

**Source:** [providers/ProblemsProvider.tsx:18-27](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/providers/ProblemsProvider.tsx#L18-L27) · [providers/ProblemsProvider.tsx:65-99](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/providers/ProblemsProvider.tsx#L65-L99) · [app/(problems)/questions.tsx:351-351](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/app/%28problems%29/questions.tsx#L351-L351) · [hooks/supabaseHooks.ts:496-523](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/hooks/supabaseHooks.ts#L496-L523) · [supabase/functions/ask-pool-tonic/index.ts:222-238](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/supabase/functions/ask-pool-tonic/index.ts#L222-L238) · [supabase/functions/identify-equipment/index.ts:20-23](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/supabase/functions/identify-equipment/index.ts#L20-L23)

**Files to modify/create (proposed):**
- `supabase/migrations/<timestamp>_usage_ledger.sql`
- `supabase/functions/_shared/billing/usage.ts`
- `hooks/supabaseHooks.ts`
- `providers/ProblemsProvider.tsx`
- `app/(problems)/questions.tsx`
- `supabase/functions/ask-pool-tonic/index.ts`
- `supabase/functions/identify-equipment/index.ts`
- `app/(tabs)/learn.tsx`
- `data/learnCurriculum.ts`

**Developer checklist**

- [ ] Use server usage counter/immutable operation receipts, unique account+feature+window+request ID, transaction on new counted action; authoritative server clock, reset policy and scope approved before launch. Free readings two/month (reset zone/edit/delete/retest policy pending); Plus unlimited readings; no deleted record reset, retry no double consumption. Safety warning and appropriate retest guidance never paywalled; preserve unresolved holds and case follow-up, distinguish ordinary counted new readings from approved critical follow-up.
- [ ] Do not silently reuse current case rules: confirm Free one-case cadence, whether concurrent cap remains for Plus despite unlimited total and closure/verification definitions. Make limit message truthful, no encouragement to mark resolved to bypass. Complete existing case regardless quota/plan expiry; M4 integrates newer materials. Annual full Learn known, monthly library TBD: actual lesson flags needed. No safety lesson/urgent help or free product directory gated.
- [ ] AI sample within included case and paid question/photo allowances require agreed exact counts/window. Server entitlement and ownership before invoking model, reserve idempotently, settle/release per approved failure policy; rate and spend limits separate from quota; no overage purchases or unlimited AI claims. Premium chat is human distinct feature and disabled pending M3; preserve history of existing chats.

**Acceptance checks**
- [ ] C-14-01 (api) Free two readings then third; edit/delete/retry/reset cases. Expected — Approved quota applied atomically, no double consume; urgent/retest guidance accessible.
- [ ] C-14-02 (api) Start/resume/close Free case, paid concurrent cases and expired plan. Expected — Approved cadence only; no forced closure or safety hold lost.
- [ ] C-14-03 (api) Free AI sample, paid quota exhaustion/timeout, direct API and concurrent last token. Expected — Authorized amounts only; no unintended spend or unsupported charge.
- [ ] C-14-04 (device) Annual/monthly Learn catalog and free shop/emergency/help links. Expected — Verified flags and truthful labels; safety/data rights always accessible.
- [ ] Record revision, verified test environment, evidence and status in tracker.

#### MC-15 — Handle downgrade/expiry without deleting data [P0]

**Design gap:** No observed archive/capacity selection, lifecycle proof or restore of chosen retained units/seats.

**Source:** [data/subscriptionPlans.ts:61-75](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/data/subscriptionPlans.ts#L61-L75) · [providers/PoolProvider.tsx:88-104](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/providers/PoolProvider.tsx#L88-L104) · [app/(tabs)/profile.tsx:144-163](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/app/%28tabs%29/profile.tsx#L144-L163)

**Files to modify/create (proposed):**
- `supabase/migrations/<timestamp>_capacity_state.sql`
- `supabase/functions/select-retained-capacity/index.ts`
- `providers/PoolProvider.tsx`
- `app/(subscription)/manage.tsx`
- `app/(subscription)/capacity.tsx`

**Developer checklist**

- [ ] Compute future effective capacity from verified provider schedule; disclose actual dates/cost/credit and owner selection of retained units and members. On current paid-through expiry, no autocharge, no purge. Archive/restrict excess with reversible state, retain lawful export access and authorized unresolved safety warnings, not active maintenance or new costly writes. For no selection: proposed conservative read-only excess state, no arbitrary hidden choice; confirm owner default and support review. Revocation/lost authority separate from archive; no warnings to revoked person.
- [ ] New paid entitlement restores eligible selected archived units after explicit selection, not all automatically if capacity insufficient. Preserve audit, history and consent. Keep user ability to cancel, seek refunds, access rights and free contact.

**Acceptance checks**
- [ ] C-15-01 (api) Cancel at period end and downgrade from 5 units/3 seats to Free. Expected — Until expiry verified paid access; chosen 1 unit/1 seat thereafter, remaining archived not deleted.
- [ ] C-15-02 (device) No selection, open safety hold on archived pool, customer requests export. Expected — Safe restriction with visible notices and rights; no auto-fee or deletion.
- [ ] C-15-03 (api) Repurchase, refund or chargeback while other source active. Expected — Restore only eligible capacity; source-specific recompute and preserved records.
- [ ] Record revision, verified test environment, evidence and status in tracker.

### C6 • Manage subscription, localization and rights (18–30 h)

#### MC-16 — Build complete paywall and manage-subscription UX [P1]

**Source-confirmed UI gaps:** Plans visual shell is reusable; selected defaults to premium for paid user, compares tier only, no purchase/manage state; profile manage links same paywall. Hardcoded annual monthly-equivalent and USD display.

**Source:** [app/(subscription)/plans.tsx:33-69](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/app/%28subscription%29/plans.tsx#L33-L69) · [app/(subscription)/plans.tsx:115-205](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/app/%28subscription%29/plans.tsx#L115-L205) · [components/plans/PlanCard.tsx:48-105](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/components/plans/PlanCard.tsx#L48-L105) · [components/plans/BillingSwitch.tsx:1-43](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/components/plans/BillingSwitch.tsx#L1-L43) · [app/(tabs)/profile.tsx:144-163](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/app/%28tabs%29/profile.tsx#L144-L163)

**Files to modify/create (proposed):**
- `app/(subscription)/plans.tsx`
- `app/(subscription)/manage.tsx`
- `app/(subscription)/capacity.tsx`
- `components/plans/PlanCard.tsx`
- `components/plans/BillingSwitch.tsx`
- `global.css`
- `data/translations.ts`

**Developer checklist**

- [ ] Retain Pool Tonic visual identity and existing card/switch. Free current plan, Plus eligible billing periods (not automatic upsell), Premium hidden or coming soon without sale. Show actual full due now, renewal incl extras,tax/promo dates, entitlements, period, provider. Monthly equivalent secondary only. Review each purchase with explicit quantity; disabled/unavailable states informative. Distinct current-plan, manage, upgrade, scheduled change, pending and retry UX.
- [ ] Profile -> Manage subscription shows tier, exact period, paid-through/renewal, auto-renew, provider, capacity, billing owner, change and cancellation, restore/support, receipt and eligible withdrawal. Native store management presented via supported API; web payer separate verified management route with no forbidden steering/purchase; help if cross-channel. No new offer route when manages an existing plan.
- [ ] Use 20px existing lateral layout, 16px section separation, 12px internal gaps, minimum 48 logical-pixel touch target as proposed design baseline, adequate contrast/large text and scroll above safe-area pinned CTA. Use screen-reader state and named controls, no nested inaccessible switch, explicit final price and focus on errors. EN/ES, localized currency/store labels, 320 logical-width and enlarged text.

**Acceptance checks**
- [ ] C-16-01 (device) Portrait 320 width, larger text, EN/ES, VoiceOver/TalkBack. Expected — No clipped totals/buttons; clear focus and accessible switch and errors.
- [ ] C-16-02 (device) Select monthly/annual; existing subscription manage, pending/failed/no Internet. Expected — Correct disclosure and state, no duplicate tap or dead control.
- [ ] C-16-03 (device) Open plan from Free, Plus, inactive, Premium-unavailable. Expected — No hardcoded upsell or misleading plan/period, channel-aware actions.
- [ ] Record revision, verified test environment, evidence and status in tracker.

#### MC-17 — Implement cancellation, refund, withdrawal and deletion coordination [P0]

**Source-confirmed and counsel gate:** Current profile only links plans and logout; legal text references store-only billing/refunds and email deletion. Approved R2 requires channel-aware cancellation, Spain full initial 14-day refund, rights and distinct deletion.

**Source:** [app/(tabs)/profile.tsx:144-208](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/app/%28tabs%29/profile.tsx#L144-L208) · [data/translations.ts:1659-1665](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/data/translations.ts#L1659-L1665) · [data/translations.ts:1713-1717](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/data/translations.ts#L1713-L1717) · [app/legal/[doc].tsx:10-21](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/app/legal/%5Bdoc%5D.tsx#L10-L21)

**Files to modify/create (proposed):**
- `app/(subscription)/manage.tsx`
- `app/(subscription)/withdraw.tsx`
- `app/(account)/privacy.tsx`
- `supabase/functions/billing-manage/index.ts`
- `docs/billing/refund-runbook.md`
- `docs/billing/legal-acceptance.md`

**Developer checklist**

- [ ] Canceled auto-renew normally retains verified paid-through access; refund/revoke and grace per provider/approved policy. US direct support Stripe cancellation/refunds and lawful remedies; native routes for store management/refund, verify actual staff handling of denied/partial refund. Spain commitment: initial contract full refund within approved 14-day withdrawal scheme; accessible withdrawal path and durable receipt/confirmation, routing and due dates counsel-verified, no assumption store approval fulfills promise. No duplicate refund, no Brazil/other territory inference. Hold launch if fulfillment cannot be demonstrated.
- [ ] Offer price/feature change notice and consent/remedies as applicable; do not retroactively revoke agreed period/discount. Implement direct channel management and authorized staff escalation with audit. Billing complaints/support accessible all plans. Account deletion distinct from store cancellation; show active subscription, route cancel without obstruction, retain only necessary lawful billing/consent records under legal policy, revoke access and avoid silent resubscription. Coordinate privacy center/M2; no false claim current policy published/approved by counsel.

**Acceptance checks**
- [ ] C-17-01 (ops) Spain initial withdrawal request at boundary, store refund denied or partial. Expected — Durable request confirmation and full commitment fulfilled via approved workflow; no double refunds.
- [ ] C-17-02 (device) Cancel via origination route; refund vs nonrenewal; payment failure/recovery. Expected — Correct actual status, dates and access; no cancellation obstruction.
- [ ] C-17-03 (device) Delete account with store subscription active; re-sign up/restore. Expected — Clearly manage billing separately, no forced retention; no unauthorized entitlement transfer.
- [ ] C-17-04 (ops) US billing dispute/price change and renewed contract. Expected — Approved notice/consent where applicable, verified record and remedy path.
- [ ] Record revision, verified test environment, evidence and status in tracker.

#### MC-18 — Update EN/ES consumer disclosures and purchase evidence [P1]

**Source-confirmed inconsistency:** Current plan text omits approved quotas/units/seats/cadence, implies local tech for serious problem; legal text not aligned with US web sales or approved catalog flexibility and Spain withdrawal.

**Source:** [data/translations.ts:1572-1665](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/data/translations.ts#L1572-L1665) · [data/translations.ts:3322-3359](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/data/translations.ts#L3322-L3359) · [app/legal/[doc].tsx:27-60](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/app/legal/%5Bdoc%5D.tsx#L27-L60)

**Files to modify/create (proposed):**
- `data/translations.ts`
- `data/legal.ts`
- `app/legal/[doc].tsx`
- `app/(subscription)/plans.tsx`
- `docs/billing/offer-copy-en-es.md`

**Developer checklist**

- [ ] Use R2 v13 §16 counsel-review text and R3 E21 BILL-00–13 patterns, not old evergreen price literals. Select seller, provider, currency/tax, quantity, initial and renewal totals/dates, actual eligible offer and cancellation/withdrawal route before consent; retain version/locale/time, contract/receipt references and terms presented (no card/receipt secret payload). Receipt on durable channel with accepted version. Verify each platform responsibility.
- [ ] Replace “local technician whenever serious” with routine human educational consultation only once M3 live, verified qualifications/availability (Mon–Fri 9am–5pm ET excluding announced holidays, target 1–2 business days, no emergency promise); do not market high-risk service before independent validation/insurance. Keep safety/help/all-plan disclosures. No plan price/promotional name promise; notice/remedies for existing subscribers. EN/ES counsel/QA review before publication.

**Acceptance checks**
- [ ] C-18-01 (device) Price, discount, renewal and terms differ by EN/ES/store/locale. Expected — Render complete actual details and matching store checkout; no raw placeholders.
- [ ] C-18-02 (ops) Read accepted agreement after catalog/terms change. Expected — Immutable version and receipt, approved disclosure provided.
- [ ] C-18-03 (device) Premium feature gated, urgent issue in free plan and unsupported market. Expected — No paid urgent-care claim or forced upgrade, appropriate accessible help.
- [ ] Record revision, verified test environment, evidence and status in tracker.

### C7 • Reconciliation, migration and release validation (16–28 h)

#### MC-19 — Migrate verified existing subscriptions and rehearse recovery [P0]

**Evidence gap:** No migration files or live records in source; hosted Premium stub unknown. Must not infer a free downgrade or active provider product from code.

**Source:** [supabase/functions/stripe-webhook/index.ts:40-74](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/supabase/functions/stripe-webhook/index.ts#L40-L74) · [providers/AuthProvider.tsx:43-68](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/providers/AuthProvider.tsx#L43-L68) · [supabase/config.toml:417-459](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/supabase/config.toml#L417-L459)

**Files to modify/create (proposed):**
- `docs/billing/migration-runbook.md`
- `supabase/migrations/<timestamp>_billing_backfill.sql`
- `supabase/functions/billing-reconcile/index.ts`
- `docs/billing/reconciliation-register.md`

**Developer checklist**

- [ ] M1B first: obtain authorized schema-only baseline, private aggregate inventory of active/pending/free profiles and mapped Stripe customers, verify provider contracts individually via trusted worker, never export customer rows/IDs/secrets into owner packet. Reconcile unmapped paid and duplicate/legacy contracts manually. Add schema and dual read/projection shadow; compare private counts and mismatch cases before client switch. Freeze incompatible new checkout, not paid access. No blanket rewrite to free or delete old price IDs.
- [ ] Run periodic bounded reconciliation using stale-account queue and provider limits. Alert on unmatched receipt, mismatch, expiry and inbox retry, duplicate contract and pending activation. Verify idempotent restart/restore, backup, rollback preserves paid record and provider truth. Never reset linked production or replay real charges. Remove legacy writer/compatibility only after verified cutover; no accidental second source of truth.

**Acceptance checks**
- [ ] C-19-01 (ops) Synthetic legacy plus/premium, old unknown SKU and unmatched customer. Expected — Existing verified terms preserved; unknown reviewed before sale/migration.
- [ ] C-19-02 (ops) Shadow mismatch, failed migration or restore. Expected — Stop rollout, preserve data/paid access and reconcile; no forced rebilling.
- [ ] C-19-03 (api) Reconcile missed event/multiple sources in sandbox. Expected — Alert and reconcile without duplicate grants or charges.
- [ ] Record revision, verified test environment, evidence and status in tracker.

#### MC-20 — Run combined billing acceptance and staged release gates [P0]

**Implementation/testing pending:** All implementation and live provider evidence outstanding; prior M1A/M1B technical tickets remain open. E05/E06/E07/E21 legal gates partial/open as recorded.

**Source:** [package.json:5-13](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/package.json#L5-L13) · [app/(subscription)/plans.tsx:59-69](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/app/%28subscription%29/plans.tsx#L59-L69) · [supabase/config.toml:439-459](https://github.com/muhammadAB1/PoolPal/blob/e4293e363e127c6b62fba236144f4018b8547964/supabase/config.toml#L439-L459)

**Files to modify/create (proposed):**
- `docs/billing/acceptance.md`
- `tests/billing/`
- `supabase/tests/billing/`
- `.github/workflows/billing-ci.yml`
- `docs/billing/release-checklist.md`

**Developer checklist**

- [ ] Run unit price/entitlement state/units quota tests, database pgTAP + real user roles, native sandbox and store test tracks, Stripe test-mode provider fixtures and event replay, EN/ES iOS/Android/US web, restore/cancel/charge/refund and conflict tests. Record app/build/provider mode, fixture, actual result, evidence, reviewer. Test no forbidden payment routes and all-plan safety rights. No production financial mutations.
- [ ] Sequence: C1 decision/staging -> C2 catalog/ledger -> C3 Stripe website and C4 native (after SDK approval) -> C5 capacity/usage -> C6 management/rights -> C7 shadow migration and QA. C5/C6 parallel after resolver. Keep features separately disabled until verified; no public commercial launch if prices/fees/merchant, counsel, native receipt, required full refund, isolation, safety or unresolved critical paths fail. Premium requires M3 scope/staff/coverage; Pro not launched here.
- [ ] Return redacted provider receipts/events, test CSV, schema diffs, explicit unresolved catalog decisions, estimate update, rollout/rollback plan and sign-off. Founder approves launch separately.

**Acceptance checks**
- [ ] C-20-01 (ops) All C1–C7 fixtures incl real isolated Stripe/store lifecycle. Expected — Every critical case Pass with evidence or offer/market disabled; no unresolved release blocker.
- [ ] C-20-02 (ops) Check M1A/M1B prerequisites, premium M3 and visible problems M4. Expected — No paid bypass, Premium unavailable until live, catalog matches actual functionality.
- [ ] C-20-03 (ops) Rehearse feature flag rollback with pending/renewing customers. Expected — New purchase paused; valid access, receipts, cancellation and support continue.
- [ ] Record revision, verified test environment, evidence and status in tracker.

## Outstanding decisions (do not re-ask approved rules)

| ID | Owner | Open | Safe default |
| --- | --- | --- | --- |
| Q1 | Founder/product | Premium exact name, amount/cadence, inheritance, expert allowance, units/seats, AI and add-ons. | Keep Premium purchase disabled; historical verified contract only. |
| Q2 | Finance/developer + counsel | EUR gross and native localized offers/IDs, territory availability/terms, actual receipt seller/tax; Spain full refund implementation. | Disable unverified territory/channel SKU. |
| Q3 | Founder/finance | Trial yes/no; promo status/expiry/eligibility; POOL20 actual amount; first annual paid purchase vs prior monthly; native offers. | No trial; no unverified promo advertised or applied. |
| Q4 | Founder/product | Free case cadence, Plus concurrent limit, Free reading reset/edits/deletes/retests, Plus monthly Learn, AI question/photo counts, reset and failure usage. | Do not publish unsupported quota claims; hold paywall for unresolved advertised features. |
| Q5 | Founder/product | Additional seat offer/pricing, whether Free extra purchase offered; native plus extra SKU/capacity maximum; proration/grace/no-selection policy. | No unsupported add-on/automatic charge. |
| Q6 | Developer/finance | Current Stripe account/mode and product/portal setup; approved native SDK, EAS package IDs, signing, store notifications, legal/operational release evidence. | Authorized console/staging only; no credentials shared. |
| Q7 | Founder/developer | Ready US customer website purchase route? Not supplied in ZIP; estimate assumes existing authenticated website or minimal purchase landing. | No direct sale without authorized website and approved checkout; estimate added site scope separately. |

## Discovery and execution

- [ ] Confirm baseline commit/active branch. No checkout changes here. Run node probe-subscription-baseline.mjs /path/to/PoolPal-main (Node 24 or compatible TS-strip runtime). Probe imports only pure subscriptionPlans.ts and scans stub patterns; no provider calls. Compare baseline result (detached child counts 1 instead of 2, 4 handlers empty). No new app changes tested.
- [ ] Finance/developer obtain redacted sandbox/test console product and event registration plus actual receipts. Keep API keys, webhook secrets, receipt tokens and personal records private. Do not run real charges or production refunds. Stripe test mode and dedicated Apple/Google store sandbox/test track; approved EAS dev build after SDK review.
- [ ] Developer use pnpm install --frozen-lockfile on current baseline; pnpm exec tsc --noEmit; pnpm run lint; after dependencies approved update lock via normal reviewed changes. Run billing unit tests, M1B disposable schema/role tests, approved native builds, provider test-mode lifecycle and signed event replay. No supabase db push, provider production changes or destructive resets. M1B script available in nested package.
- [ ] Never mark checks Pass from this source probe or synthetic price fixture; 84 rows represent proposed post-fix scenarios (69 ticket checks + 15 pricing fixtures). Mark Not run/Pass/Fail/Blocked/N/A, attach evidence and reason when not applicable. Interpret device records across EN/ES iOS and Android; web rows EN/ES; duplicate at enabled territories and store modes.

- [ ] Prerequisites: M1B schema baseline, verified RLS/column grants and replay-safe writes; M1A P0 safety blockers addressed. No deployed evidence has been provided. Reconcile existing legacy account contracts before any new billing cutover.
- [ ] Launch base products only after actual provider sandbox receipts, subscriptions/cancel/refund/restore, cross-account and duplicate tests, accurate store terms and approved commercial rules. All critical tests and enabled territory/feature gates pass with evidence. Mark unavailable if unknown; do not claim complete commercial launch.
- [ ] Approved business rules from R2 v13 §15–16/D68–76 are not legal clearance. R3 E05 partial and E06/E07/E21 open: counsel/CPA, merchant roles, tax, Spain withdrawal and existing policy publication require evidence. M3 Premium expert chat must be operational, scoped and verified before sale. M4 new Visible Problems materials not part of this source review; reconcile quotas with current problem_cases code and future version.
- [ ] Return redacted reviewer sign-off, provider sandbox/console evidence, receipt/disclosure versions, test CSV, exact revision, build, migration and safe rollback. No production config changes/deploy without explicit approval.

## Official sources checked 20 December 2026

- [Apple review guidelines](https://developer.apple.com/app-store/review/guidelines/) — 3.1.1–3.1.3; no exemption assumed for bundled Premium or Pro.
- [Apple group and levels](https://developer.apple.com/help/app-store-connect/reference/in-app-purchases-and-subscriptions/auto-renewable-subscription-information/) — Base plan options; validate replacement behavior.
- [Apple server notifications](https://developer.apple.com/documentation/appstoreservernotifications/receiving-app-store-server-notifications) — V2 signed payloads; direct option.
- [Google payments policy](https://support.google.com/googleplay/android-developer/answer/9858738) — Store billing and enrolled exceptions; no alternative in-app channel in this plan.
- [Google lifecycle](https://developer.android.com/google/play/billing/lifecycle/subscriptions) — RTDN and subscriptionsv2 verification.
- [Stripe webhooks](https://docs.stripe.com/webhooks) — Signature, retries, ordering, duplicate events.
- [Stripe idempotency](https://docs.stripe.com/api/idempotent_requests) — Safe external operation retry.
- [Stripe discounts](https://docs.stripe.com/billing/subscriptions/coupons) — Coupon/offer and subscription/item scope.
- [RevenueCat Expo](https://www.revenuecat.com/docs/getting-started/installation/expo) — Requires compatible native development/test build for real purchases.
- [RevenueCat restore](https://www.revenuecat.com/docs/projects/restore-behavior) — Account binding behavior; verify settings.
- [RevenueCat webhook](https://www.revenuecat.com/docs/integrations/webhooks) — Authenticated callback and reconciliation.
- [RevenueCat billing](https://www.revenuecat.com/docs/welcome/set-up-revenuecat/account-management) — Provider published pricing; verify contract at approval.

**Next milestone:** M2 general customer support for every user. Reuse safe billing status and provider reference only with authorization; never send payment credentials through support. M3 human consultation uses distinct verified capability. M4 reconciles the separately supplied feature. M1C planning complete; implementation not started.
