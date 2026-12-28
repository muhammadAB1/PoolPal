import {
  EXTRA_POOL_PRICE,
  PAID_PLANS,
  formatPrice,
  yearlyPerMonth,
  yearlySavingsPercent,
  type PlanPrices,
} from '@/data/subscriptionPlans';
import { getStorePrices } from '@/lib/purchases';
import { useAuth } from '@/providers/AuthProvider';
import { useEffect, useState } from 'react';

/** Shown until the store answers, and when it can't be reached (e.g. no internet). */
const APP_PRICES: PlanPrices = {
  monthly: formatPrice(PAID_PLANS.monthly.price),
  yearly: formatPrice(PAID_PLANS.yearly.price),
  premium: formatPrice(PAID_PLANS.premium.price),
  extraPool: formatPrice(EXTRA_POOL_PRICE),
  yearlyPerMonth: yearlyPerMonth(),
  yearlySavings: yearlySavingsPercent(),
};

/** The store's own prices, in the user's currency. */
export function useStorePrices(): PlanPrices {
  const { user } = useAuth();
  const userId = user?.id;
  const [prices, setPrices] = useState(APP_PRICES);

  useEffect(() => {
    if (userId) void getStorePrices(userId).then((found) => setPrices({ ...APP_PRICES, ...found }));
  }, [userId]);

  return prices;
}
