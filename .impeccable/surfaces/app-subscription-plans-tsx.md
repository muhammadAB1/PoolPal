---
version: 1
slug: "app-subscription-plans-tsx"
primary_target: "app/(subscription)/plans.tsx"
related_targets: ["data/subscriptionPlans.ts","components/plans/PlanCard.tsx","components/plans/BillingSwitch.tsx"]
---

# PoolTonic plans (app/(subscription)/plans.tsx)

Scope: the subscription page only. UI phase: the Continue button and the promo-code row are not connected yet (store purchases and code redemption come later). No entry points yet. Mode: Persuade, inside the established PoolPal world.

Audience and job: a homeowner who already uses the free app and wants to know what paying adds for their own pool, and what it costs, without pressure.

Confirmed with the user: Free / Plus ($12.99 a month or $99.99 a year) / Premium ($229 a year, yearly only). Plus: everything in the free app, up to three pools, spas or hot tubs, photo ID for filter and pump. Premium: everything in Plus, chat with a professional pool technician when needed (we connect you with a local tech for serious problems). Free: pool profile, readings and treatment plans, checklist, Learn, shop. Plus Yearly opens selected with a "Best value" tag. No design image. Promo codes later go through Apple offer codes / Google Play promo codes, so the row is a link, not a text field.

## Direction contract

THESIS: Three tonal steps of one pool: soft-aqua Free (what you already have), white Plus (the upgrade, opens selected), deep-navy Premium (a real person on call). Refuses the category's three identical columns, the "Most popular" ribbon and a page-wide monthly/yearly toggle that only one plan uses.

OWN-WORLD: #F6FAFD page under a white Ask-style top bar with the wave mark. Free is the dashboard's #F3FBFF / #C9E8F7 pool card with white check chips. Plus is a white 22px card, 2px teal-dark ring and checkmark when chosen, soft navy shadow. Premium is #073B5C with aqua checks and an aqua ring when chosen. Navy segmented Yearly/Monthly lives inside the Plus card. Teal gradient pill CTA in a white bottom bar. Plus Jakarta Sans, Ionicons outline.

STORY: Read "Get more help for {pool}", see what Free already covers, compare Plus and Premium, switch Plus between yearly and monthly and watch the price change, tap Continue.

FIRST VIEWPORT: top bar (back, 40px mark, "PoolTonic plans", "Free · Plus · Premium"). Heading 26px + one line. Free card with chips and "Your plan". Plus card: name, Best value, check; Yearly · Save 36% | Monthly switch; $99.99 / year, "That's $8.33 a month"; three features. Premium starts below. Bottom bar pinned: Continue with Plus + price and renewal line.

FORM: own pick, the structure approved in chat before building (no concept-seed roll: precisely specified request). Signature: the billing choice sits inside the only plan that has one, and the CTA and its price line follow the selection.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
