---
version: 1
slug: "app-ask-ask-tsx"
primary_target: "app/(ask)/ask.tsx"
related_targets: []
---

# Ask PoolTonic chat (app/(ask)/ask.tsx)

Scope: one chat screen opened from the dashboard's "Ask PoolTonic" row. UI phase only: replies come from sample data until the Supabase function exists. Mode: Operate.

Audience and job: a homeowner with a pool question, often mid-problem (cloudy, green, odd reading). They want a calm, specific answer for their own pool, fast.

Confirmed with the user: no reference image (screen_19 is out), designer's own call on layout; the PoolTonic wave mark is the assistant's avatar; first open shows a greeting, the user's pool with its latest test, starter questions and a safety note. Session-only chat, no storage yet.

## Direction contract

THESIS: A calm pool expert who already knows your pool. The thread opens on the homeowner's own pool (illustration, size, sanitizer, last test with status dots) instead of the category's blank centred "How can I help?" with a sparkle orb, grey bubbles and gradient blobs.

OWN-WORLD: PoolPal's light world. #F6FAFD thread framed by a white top bar and white composer, hairline #E5EAF0. Navy #073B5C is the user's voice (bubbles, send button). White hairline cards, 20px radius with a tucked 6px corner, soft navy shadow, are PoolTonic's voice, with teal-dark #078B8F bullets and step numbers. The logo's wave mark as avatar. The dashboard's soft-aqua pool card (#F3FBFF, #C9E8F7 border) returns as the context card. Sunny warning-bg safety note. Plus Jakarta Sans, Ionicons outline.

STORY: Open Ask, see your pool and last test, tap a starter (one about an off reading comes first) or type; three teal bubbles rise while PoolTonic thinks; read a step list; tap a follow-up chip.

FIRST VIEWPORT: white top bar: back, 40px mark, "Ask PoolTonic" with "For {pool}". Then greeting h2, intro line, pool card (56px illustration, name, size · sanitizer, divider, last test date + up to 4 reading chips), "Try asking" list card of 4 starters, safety note. Composer pinned bottom: pill field + 48px navy send.

FORM: own pick at the user's request (no concept-seed roll): a familiar thread whose opening is grounded in the user's pool. Signature interaction: rising-bubble thinking indicator next to the wave mark.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
