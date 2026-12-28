import AskTopBar from '@/components/ask/AskTopBar';
import BillingSwitch from '@/components/plans/BillingSwitch';
import ManagePlanCard from '@/components/plans/ManagePlanCard';
import PlanCard from '@/components/plans/PlanCard';
import { colors } from '@/constants/theme';
import {
  DEFAULT_PLAN,
  PAID_PLANS,
  PLAN_FEATURES,
  formatPrice,
  toPlanTier,
  type PaidPlan,
  type PaidPlanId,
} from '@/data/subscriptionPlans';
import { useStorePrices } from '@/hooks/useStorePrices';
import { buyPlan, getStorePurchases, restorePurchases, type StorePurchases } from '@/lib/purchases';
import { useAuth } from '@/providers/AuthProvider';
import { usePool } from '@/providers/PoolProvider';
import { Ionicons } from '@expo/vector-icons';
import { useRouter, type Href } from 'expo-router';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ActivityIndicator, Alert, Platform, ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

type PlusPlanId = 'yearly' | 'monthly';

/**
 * PoolTonic plans. Top to bottom: what the user pays for now (if anything), heading, the Free plan (what everyone has),
 * Plus with its Yearly / Monthly switch, Premium, promo code, and the small print.
 * The Continue button is pinned to the bottom.
 *
 * Continue and Restore purchases go through the store (lib/purchases.ts). The promo code row isn't connected yet.
 */
export default function PlansScreen() {
  const { t } = useTranslation();
  const router = useRouter();
  const { plan, user } = useAuth();
  const userId = user?.id;
  const { pools } = usePool();
  const currentTier = toPlanTier(plan);
  const prices = useStorePrices();

  // Plus remembers its period, so tapping the Plus card brings back Yearly or Monthly.
  const [plusPlan, setPlusPlan] = useState<PlusPlanId>('yearly');
  // People already on Plus or Premium open on Premium.
  const [selected, setSelected] = useState<PaidPlanId>(currentTier === 'free' ? DEFAULT_PLAN : 'premium');

  // What was bought in the app. It knows Monthly from Yearly, so people can switch between them.
  const [purchases, setPurchases] = useState<StorePurchases | null>(null);
  const storePlan = purchases?.planId;
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (userId) void getStorePurchases(userId).then(setPurchases);
  }, [userId]);

  const chosen = PAID_PLANS[selected];
  const isCurrentPlan = storePlan ? selected === storePlan : chosen.tier === currentTier;
  const plus = PAID_PLANS[plusPlan];

  /** "$99.99 a year" */
  const priceLine = (paidPlan: PaidPlan) =>
    t(paidPlan.period === 'year' ? 'plans.perYear' : 'plans.perMonth', { price: prices[paidPlan.id] });

  const choosePlus = (id: PlusPlanId) => {
    setPlusPlan(id);
    setSelected(id);
  };

  const showResult = (result: string) =>
    Alert.alert(t(`plans.result.${result}.title`), t(`plans.result.${result}.body`));

  const continueToCheckout = async () => {
    if (!userId || busy) return;
    setBusy(true);
    const result = await buyPlan(userId, selected);
    if (result === 'done') setPurchases(await getStorePurchases(userId));
    setBusy(false);
    if (result !== 'cancelled') showResult(result);
  };

  const redeemCode = () => {
    // Next step: open the store's promo code screen.
  };

  const restore = async () => {
    if (!userId || busy) return;
    setBusy(true);
    const result = await restorePurchases(userId);
    if (result === 'restored') setPurchases(await getStorePurchases(userId));
    setBusy(false);
    if (result !== 'cancelled') showResult(result);
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.surface.white }} edges={['top', 'left', 'right', 'bottom']}>
      <View className="flex-1 bg-surface-bg">
        <AskTopBar fallback={'/(tabs)/dashboard' as Href} title={t('plans.title')} subtitle={t('plans.subtitle')} />

        <ScrollView
          style={{ flex: 1 }}
          contentContainerStyle={{ paddingHorizontal: 20, paddingTop: 22, paddingBottom: 28 }}
          showsVerticalScrollIndicator={false}
        >
          {purchases && <ManagePlanCard purchases={purchases} tier={currentTier} />}

          <Text accessibilityRole="header" className="plans-title">
            {pools?.pool_name ? t('plans.heading', { name: pools.pool_name }) : t('plans.headingNoPool')}
          </Text>
          <Text className="plans-intro">{t('plans.intro')}</Text>

          <View className="mt-6 gap-4">
            {/* Free: what everyone already has */}
            <View className="plans-free">
              <View className="flex-row items-center gap-2">
                <Text className="plan-card__name">{t('plans.names.free')}</Text>
                {currentTier === 'free' && (
                  <View className="plan-tag plan-tag--white">
                    <Text className="plan-tag__label">{t('plans.yourPlan')}</Text>
                  </View>
                )}
                <View className="flex-1" />
                <Text className="plan-card__name">{formatPrice(0)}</Text>
              </View>
              <View className="mt-3 flex-row flex-wrap gap-2">
                {PLAN_FEATURES.free.map((feature) => (
                  <View key={feature.key} className="plans-free__chip">
                    <Ionicons
                      name="checkmark"
                      size={15}
                      color={colors.brand.blueDark}
                      accessible={false}
                      importantForAccessibility="no"
                    />
                    <Text className="plans-free__chip-label">{t(`plans.features.${feature.key}`)}</Text>
                  </View>
                ))}
              </View>
            </View>

            <PlanCard
              name={t('plans.names.plus')}
              tag={currentTier === 'plus' ? t('plans.yourPlan') : t('plans.bestValue')}
              price={prices[plusPlan]}
              period={t(plus.period === 'year' ? 'plans.periodYear' : 'plans.periodMonth')}
              note={plusPlan === 'yearly' ? t('plans.yearlyNote', { price: prices.yearlyPerMonth }) : t('plans.monthlyNote')}
              features={PLAN_FEATURES.plus}
              selected={chosen.tier === 'plus'}
              onSelect={() => setSelected(plusPlan)}
            >
              <BillingSwitch
                value={plusPlan}
                onChange={choosePlus}
                planSelected={chosen.tier === 'plus'}
                savings={prices.yearlySavings}
              />
            </PlanCard>

            <PlanCard
              navy
              name={t('plans.names.premium')}
              tag={currentTier === 'premium' ? t('plans.yourPlan') : undefined}
              price={prices.premium}
              period={t('plans.periodYear')}
              note={t('plans.premiumNote')}
              features={PLAN_FEATURES.premium}
              selected={selected === 'premium'}
              onSelect={() => setSelected('premium')}
            />
          </View>

          <TouchableOpacity
            className="plans-code mt-5"
            activeOpacity={0.7}
            onPress={redeemCode}
            accessibilityRole="button"
            accessibilityLabel={t('plans.promoCode')}
          >
            <View className="plans-code__icon">
              <Ionicons name="pricetag-outline" size={18} color={colors.brand.blueDark} />
            </View>
            <Text className="plans-code__label">{t('plans.promoCode')}</Text>
            <Ionicons name="chevron-forward" size={20} color="#74819A" />
          </TouchableOpacity>

          <Text className="plans-fine-print mt-4">
            {t('plans.finePrint', { store: Platform.OS === 'ios' ? 'App Store' : 'Google Play' })}
          </Text>
        </ScrollView>

        <View className="plans-checkout">
          <TouchableOpacity
            className={`btn min-h-14 ${isCurrentPlan ? 'btn--disabled' : 'btn--primary'}`}
            activeOpacity={0.85}
            disabled={isCurrentPlan || busy}
            onPress={continueToCheckout}
            accessibilityRole="button"
            accessibilityState={{ disabled: isCurrentPlan || busy, busy }}
          >
            {busy ? (
              <ActivityIndicator color={colors.surface.white} />
            ) : (
              <Text className="btn__label btn__label--primary">
                {isCurrentPlan
                  ? t('plans.currentPlanButton')
                  : t('plans.continueWith', { plan: t(`plans.names.${chosen.tier}`) })}
              </Text>
            )}
          </TouchableOpacity>
          <Text className="plans-checkout__note">
            {isCurrentPlan ? t('plans.currentPlanNote') : t('plans.renewNote', { price: priceLine(chosen) })}
          </Text>

          <View className="plans-legal">
            <TouchableOpacity activeOpacity={0.7} hitSlop={8} onPress={restore} accessibilityRole="button">
              <Text className="plans-legal__link">{t('plans.restore')}</Text>
            </TouchableOpacity>
            <Text className="plans-legal__dot" accessible={false}>
              ·
            </Text>
            <TouchableOpacity
              activeOpacity={0.7}
              hitSlop={8}
              onPress={() => router.push('/legal/terms' as Href)}
              accessibilityRole="link"
            >
              <Text className="plans-legal__link">{t('plans.terms')}</Text>
            </TouchableOpacity>
            <Text className="plans-legal__dot" accessible={false}>
              ·
            </Text>
            <TouchableOpacity
              activeOpacity={0.7}
              hitSlop={8}
              onPress={() => router.push('/legal/privacy' as Href)}
              accessibilityRole="link"
            >
              <Text className="plans-legal__link">{t('plans.privacy')}</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
}
