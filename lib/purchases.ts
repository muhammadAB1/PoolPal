import type { PaidPlanId } from '@/data/subscriptionPlans';
import { supabase } from '@/lib/Supabase';
import { Platform } from 'react-native';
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

/** Purchases are saved under the Supabase user id, so they follow the account to any phone. */
async function connect(userId: string) {
  if (!apiKey || connectedUserId === userId) return;
  if (await Purchases.isConfigured()) await Purchases.logIn(userId);
  else Purchases.configure({ apiKey, appUserID: userId });
  connectedUserId = userId;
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

async function buyPackage(offering: PurchasesOffering | null, packageId: string, change?: StoreProductChangeInfo) {
  const storePackage = offering?.availablePackages.find((item) => item.identifier === packageId);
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

/** Which plan the user has from a store, or null (also when it can't be checked). */
export async function getStorePlan(userId: string): Promise<PaidPlanId | null> {
  if (!apiKey) return null;
  try {
    await connect(userId);
    return getActivePlan(await Purchases.getCustomerInfo())?.id ?? null;
  } catch (error) {
    toResult(error);
    return null;
  }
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
