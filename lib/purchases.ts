import { yearlySavingsPercent, type PaidPlanId, type PlanPrices } from '@/data/subscriptionPlans';
import { supabase } from '@/lib/Supabase';
import { Linking, Platform } from 'react-native';
import Purchases, {
  PURCHASES_ERROR_CODE,
  STORE_REPLACEMENT_MODE,
  type CustomerInfo,
  type PurchasesError,
  type PurchasesOffering,
  type StoreProductChangeInfo,
} from 'react-native-purchases';

/**
 * Buying plans and extra pools through RevenueCat.
 *
 * RevenueCat only takes the payment here. What the user can use still comes from the
 * profile's `membership_tier`, which the server sets.
 */

// A Test Store key crashes a release build, so it's only used in development.
// The real App Store and Google Play keys go here before launch.
const apiKey = __DEV__ ? process.env.EXPO_PUBLIC_REVENUECAT_TEST_KEY : undefined;

/** How a purchase ended. Each one, except `cancelled`, has a message under `plans.result`. */
export type PurchaseResult = 'done' | 'cancelled' | 'pending' | 'elsewhere' | 'unavailable' | 'failed';

/** Our plans in RevenueCat. A higher rank is a bigger plan. */
const STORE_PLANS: Record<PaidPlanId, { packageId: string; productId: string; rank: number }> = {
  monthly: { packageId: '$rc_monthly', productId: 'pooltonic_plus_monthly', rank: 1 },
  yearly: { packageId: '$rc_annual', productId: 'pooltonic_plus_annual', rank: 2 },
  premium: { packageId: 'premium', productId: 'pooltonic_premium_annual', rank: 3 },
};

let connectedUserId: string | null = null;
let connecting: Promise<void> = Promise.resolve();

/**
 * Purchases are saved under the Supabase user id, so they follow the account to any phone.
 * Two screens can ask at the same time, so each call waits for the one before it.
 */
function connect(userId: string) {
  connecting = connecting
    .catch(() => {})
    .then(async () => {
      if (!apiKey || connectedUserId === userId) return;
      if (await Purchases.isConfigured()) await Purchases.logIn(userId);
      else Purchases.configure({ apiKey, appUserID: userId });
      connectedUserId = userId;
    });
  return connecting;
}

/** The plan bought in a store (not on the website), or null. */
function getActivePlan(info: CustomerInfo) {
  const { premium, plus } = info.entitlements.active;
  const entitlement = premium ?? plus;
  if (!entitlement) return null;
  const id = (Object.keys(STORE_PLANS) as PaidPlanId[]).find(
    (planId) => STORE_PLANS[planId].productId === entitlement.productIdentifier,
  );
  return { id: id ?? null, store: entitlement.store, productId: entitlement.productIdentifier };
}

function findPackage(offering: PurchasesOffering | null | undefined, packageId: string) {
  return offering?.availablePackages.find((item) => item.identifier === packageId);
}

async function buyPackage(offering: PurchasesOffering | null, packageId: string, change?: StoreProductChangeInfo) {
  const storePackage = findPackage(offering, packageId);
  if (!storePackage) throw new Error(`Package not found: ${packageId}`);
  await Purchases.purchasePackage(storePackage, null, change);
}

function toResult(error: unknown): PurchaseResult {
  const { code, message } = error as PurchasesError;
  if (code === PURCHASES_ERROR_CODE.PURCHASE_CANCELLED_ERROR) return 'cancelled';
  if (code === PURCHASES_ERROR_CODE.PAYMENT_PENDING_ERROR) return 'pending';
  console.log('[purchases] failed', code, message);
  return 'failed';
}

/** Something the user pays for in a store. `date` is when it renews, or ends if it was cancelled. */
export type StoreSubscription = { name: 'plus' | 'premium' | 'extraPool'; date: string | null; willRenew: boolean };

export type StorePurchases = {
  planId: PaidPlanId | null;
  subscriptions: StoreSubscription[];
  /** The store can still take money: not cancelled, and active or retrying a failed payment. */
  canStillCharge: boolean;
  /** The store's own page, where people change or cancel. */
  manageUrl: string;
};

const STORE_SUBSCRIPTIONS_URL =
  Platform.OS === 'ios'
    ? 'https://apps.apple.com/account/subscriptions'
    : 'https://play.google.com/store/account/subscriptions';

/** What the user pays for in a store (not on the website), or null when it can't be checked. */
export async function getStorePurchases(userId: string): Promise<StorePurchases | null> {
  if (!apiKey) return null;
  try {
    await connect(userId);
    const info = await Purchases.getCustomerInfo();
    if (__DEV__) console.log('[purchases] RevenueCat says', JSON.stringify(info.entitlements.all, null, 2));
    const { premium, plus, extra_pool } = info.entitlements.active;
    const plan = premium ?? plus;
    const subscriptions: StoreSubscription[] = [];
    if (plan) {
      subscriptions.push({ name: premium ? 'premium' : 'plus', date: plan.expirationDate, willRenew: plan.willRenew });
    }
    if (extra_pool) {
      subscriptions.push({ name: 'extraPool', date: extra_pool.expirationDate, willRenew: extra_pool.willRenew });
    }
    return {
      planId: getActivePlan(info)?.id ?? null,
      subscriptions,
      canStillCharge: Object.values(info.entitlements.all).some(
        (item) => !item.unsubscribeDetectedAt && (item.isActive || item.billingIssueDetectedAt),
      ),
      manageUrl: info.managementURL ?? STORE_SUBSCRIPTIONS_URL,
    };
  } catch (error) {
    toResult(error);
    return null;
  }
}

/** The store's own prices, in the user's currency. Any price the store doesn't have is left out. */
export async function getStorePrices(userId: string): Promise<Partial<PlanPrices>> {
  if (!apiKey) return {};
  try {
    await connect(userId);
    const { current, all } = await Purchases.getOfferings();
    const monthly = findPackage(current, STORE_PLANS.monthly.packageId)?.product;
    const yearly = findPackage(current, STORE_PLANS.yearly.packageId)?.product;
    const premium = findPackage(current, STORE_PLANS.premium.packageId)?.product;
    const extraPool = findPackage(all.extra_pool, '$rc_monthly')?.product;
    return {
      ...(monthly && { monthly: monthly.priceString }),
      ...(yearly && { yearly: yearly.priceString }),
      ...(yearly?.pricePerMonthString && { yearlyPerMonth: yearly.pricePerMonthString }),
      ...(monthly && yearly && { yearlySavings: yearlySavingsPercent(monthly.price, yearly.price) }),
      ...(premium && { premium: premium.priceString }),
      ...(extraPool && { extraPool: extraPool.priceString }),
    };
  } catch (error) {
    toResult(error);
    return {};
  }
}

/** Opens the Stripe page where a plan bought on the website is changed or cancelled. */
export async function openWebsitePlan(): Promise<void> {
  // The server knows the user from their login. With `manage` it never opens a payment page, so `plan` isn't used.
  const { data, error } = await supabase.functions.invoke<{ url: string }>('create-checkout-session', {
    body: { plan: 'premium', manage: true },
  });
  if (error || !data) throw error ?? new Error('No manage page');
  await Linking.openURL(data.url);
}

export async function buyPlan(userId: string, planId: PaidPlanId): Promise<PurchaseResult> {
  if (!apiKey) return 'unavailable';
  try {
    await connect(userId);
    const [info, profile] = await Promise.all([
      Purchases.getCustomerInfo(),
      supabase.from('profiles').select('membership_tier').eq('id', userId).single(),
    ]);
    if (profile.error) throw profile.error;

    // Never charge twice: a plan from the website or the other phone's store must be managed there.
    const active = getActivePlan(info);
    const tier = profile.data.membership_tier;
    const paidOnWebsite = !active && (tier === 'plus' || tier === 'premium');
    const otherStore = Platform.OS === 'ios' ? 'PLAY_STORE' : 'APP_STORE';
    if (paidOnWebsite || active?.store === otherStore) return 'elsewhere';

    // Google Play needs to know which plan is replaced. Apple works it out by itself.
    let change: StoreProductChangeInfo | undefined;
    if (active?.store === 'PLAY_STORE') {
      const isUpgrade = !active.id || STORE_PLANS[planId].rank > STORE_PLANS[active.id].rank;
      change = {
        oldProductIdentifier: active.productId,
        // Upgrade: starts now and the unused time is added. Downgrade: starts when the old plan ends.
        replacementMode: isUpgrade ? STORE_REPLACEMENT_MODE.CHARGE_FULL_PRICE : STORE_REPLACEMENT_MODE.DEFERRED,
      };
    }

    const offerings = await Purchases.getOfferings();
    await buyPackage(offerings.current, STORE_PLANS[planId].packageId, change);
    return 'done';
  } catch (error) {
    return toResult(error);
  }
}

/** Buys the extra pool. `owned` means the user already pays for it, so nothing was charged. */
export async function buyExtraPool(userId: string): Promise<PurchaseResult | 'owned'> {
  if (!apiKey) return 'unavailable';
  try {
    await connect(userId);
    const info = await Purchases.getCustomerInfo();
    if (info.entitlements.active.extra_pool) return 'owned';

    const offerings = await Purchases.getOfferings();
    await buyPackage(offerings.all.extra_pool ?? null, '$rc_monthly');
    return 'done';
  } catch (error) {
    return toResult(error);
  }
}

/** Finds purchases this store account made before, e.g. on an old phone. */
export async function restorePurchases(userId: string): Promise<'restored' | 'nothing' | PurchaseResult> {
  if (!apiKey) return 'unavailable';
  try {
    await connect(userId);
    const info = await Purchases.restorePurchases();
    return Object.keys(info.entitlements.active).length > 0 ? 'restored' : 'nothing';
  } catch (error) {
    return toResult(error);
  }
}
