# Product

<!-- impeccable:product-schema 1 -->

## Platform

android

## Users

Homeowners (not pool professionals) who look after their own pool. They open the app in short sessions to check their water, follow care steps and learn. The Learn tab is used a few minutes at a time. The app is used in English and Spanish.

## Product Purpose

PoolPal is a homeowner-first pool-care app. It turns pool profile information, water readings, photos, equipment details and a curated scenario library into calm, step-by-step guidance. New users answer a short pool-profile questionnaire before they reach the dashboard. Success means a homeowner keeps their pool clear and safe with confidence, without needing a professional.

The codebase is also a teaching project: it is used to teach developers how to build a modern AI-powered Expo app feature by feature, so implementations must stay simple, readable and explainable.

## Positioning

Guidance grounded in the user's own pool. The profile, readings, equipment and photos shape the advice, instead of generic pool tips.

## Operating Context

- Bottom tabs: Dashboard, Pool, Shop, Checklist, Readings. Learn and Profile are hidden tab routes, opened from the dashboard.
- Learn: 12 chapters, 114 lessons, 4 short cards per lesson, an optional one-question quiz per lesson, bookmarks, search, and per-user progress saved on the device.
- Other daily tools: weekly care checklist, test-strip readings with treatment plans, problem solver, shop.

## Capabilities and Constraints

- Expo SDK 54, React Native 0.81, Expo Router, NativeWind 5 (preview), TypeScript. Supabase for auth and backend. AsyncStorage for device-only state.
- One custom PoolPal design ships on both Android and iPhone (same look on both). Android is the primary test device. The Android navigation bar is hidden (swipe to reveal), so every follow-up screen needs an on-screen back control.
- All screen text goes through i18n (`data/translations.ts`, English and Spanish). Images are imported through `constants/images.ts`.
- No new libraries without the owner's approval.
- Learn content is curated text cards with diagram illustrations. There is no video yet.
- Planned but not built yet: AI diagnostics, AI chat, video lessons, subscriptions. Never present these as available.

## Brand Commitments

- Product name: PoolPal. Some older design files and asset names say PoolWise or Pool Tonic.
- Voice: calm, friendly, step-by-step. Reassuring, never alarming. The error colour is reserved for serious warnings.
- Design tokens of record: `global.css` (`@theme` tokens and BEM utilities), `constants/theme.ts`, `assets/colors.json`, `assets/typography.json`. Font: Plus Jakarta Sans.

## Evidence on Hand

- Learn curriculum: `data/learnCurriculum.ts` (12 chapters, 114 lessons, 456 cards, in English and Spanish).
- Illustrations: 12 chapter illustrations in `assets/graphics/learn/chapters/` and 86 lesson diagrams in `assets/graphics/learn/diagrams/`.
- Screen design references: `assets/screen_*.png`. `screen_18_learn.png` was drawn for an earlier video/PDF + Pro concept that does not match the current curriculum.
- There are no testimonials, ratings, user counts or outcome metrics. Do not invent any.

## Product Principles

1. Calm over alarm: every screen reads as a reassuring next step.
2. The user's own pool first: personalise from real profile and reading data, never fake personalisation.
3. One clear next action per screen.
4. Simple, teachable code: readable over clever, the smallest useful version first.

## Accessibility & Inclusion

- From `assets/colors.json`: charcoal on white is AAA; sub `#667085` on white is AA; white text on teal only at 16px bold or larger; faint `#98A2B3` is decorative only, never for essential text.
- Touch targets of at least 44px.
- Layouts must survive large system text sizes.
