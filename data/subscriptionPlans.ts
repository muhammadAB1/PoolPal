/**
 * PoolTonic plans shown on the subscription page (app/(subscription)/plans.tsx).
 *
 * Plans go free → plus → premium, and each one includes everything in the plan before it.
 * Prices are in US dollars. Screens show the store's real (local) price when it's available
 * (hooks/useStorePrices.ts), and these numbers when it isn't.
 */

/** A user's plan, the same values as the profile's `membership_tier` (see lib/user.ts). */
export type PlanTier = 'free' | 'plus' | 'premium';

/**
 * What can be bought. Same keys the `create-checkout-session` function accepts:
 * Plus monthly, Plus yearly, and Premium (yearly only).
 */
export type PaidPlanId = 'monthly' | 'yearly' | 'premium';

/** How often a paid plan renews. */
export type BillingPeriod = 'month' | 'year';

export type PaidPlan = {
  id: PaidPlanId;
  tier: Exclude<PlanTier, 'free'>;
  /** Price in US dollars, e.g. 99.99 */
  price: number;
  period: BillingPeriod;
};

export const PAID_PLANS: Record<PaidPlanId, PaidPlan> = {
  monthly: { id: 'monthly', tier: 'plus', price: 12.99, period: 'month' },
  yearly: { id: 'yearly', tier: 'plus', price: 99.99, period: 'year' },
  premium: { id: 'premium', tier: 'premium', price: 229, period: 'year' },
};

/** Prices ready to show, e.g. "$99.99" or "99,99 €". */
export type PlanPrices = Record<PaidPlanId | 'extraPool' | 'yearlyPerMonth', string> & {
  /** How much cheaper Plus yearly is, in percent. */
  yearlySavings: number;
};

/** The plan that opens selected. */
export const DEFAULT_PLAN: PaidPlanId = 'yearly';

/**
 * What each plan includes. Values are translation keys under `plans.features`.
 * A feature with a `detail` key shows one more line of explanation under it.
 */
export type PlanFeature = { key: string; detail?: string };

export const PLAN_FEATURES: Record<PlanTier, PlanFeature[]> = {
  free: [
    { key: 'free.profile' },
    { key: 'free.readings' },
    { key: 'free.checklist' },
    { key: 'free.problems' },
    { key: 'free.learn' },
    { key: 'free.shop' },
  ],
  plus: [
    { key: 'plus.everythingFree' },
    { key: 'plus.askPoolTonic' },
    { key: 'plus.problems' },
    { key: 'plus.threePools' },
    { key: 'plus.photoId' },
  ],
  premium: [{ key: 'premium.everythingPlus' }, { key: 'premium.proChat', detail: 'premium.proChatDetail' }],
};

/** How many pools each plan includes. Every pool after that is an extra pool. */
export const INCLUDED_POOLS: Record<PlanTier, number> = { free: 1, plus: 3, premium: 3 };

/** Monthly price of each extra pool, the same on every plan. */
export const EXTRA_POOL_PRICE = 4.99;

/** Pools that count toward the plan. A spa attached to a pool comes with that pool, so it doesn't count. */
export function countPlanPools(pools: { parent_pool_id?: string | null }[]): number {
  return pools.filter((pool) => !pool.parent_pool_id).length;
}

/** The profile's `membership_tier` (from AuthProvider) as a plan. Anything unknown counts as Free. */
export function toPlanTier(plan: string | null): PlanTier {
  return plan === 'plus' || plan === 'premium' ? plan : 'free';
}

/** "$99.99", or "$229" for whole numbers. */
export function formatPrice(price: number): string {
  return Number.isInteger(price) ? `$${price}` : `$${price.toFixed(2)}`;
}

/** Plus yearly as a monthly price: $99.99 / 12 → "$8.33". */
export function yearlyPerMonth(): string {
  return formatPrice(Math.floor((PAID_PLANS.yearly.price / 12) * 100) / 100);
}

/** How much cheaper Plus yearly is than 12 months of Plus monthly, rounded: 36. */
export function yearlySavingsPercent(monthly = PAID_PLANS.monthly.price, yearly = PAID_PLANS.yearly.price): number {
  return Math.round((1 - yearly / (monthly * 12)) * 100);
}
