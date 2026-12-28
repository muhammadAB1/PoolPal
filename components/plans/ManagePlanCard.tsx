import { colors, shadow } from '@/constants/theme';
import type { PlanTier } from '@/data/subscriptionPlans';
import { openWebsitePlan, type StorePurchases } from '@/lib/purchases';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ActivityIndicator, Alert, Linking, Text, TouchableOpacity, View } from 'react-native';

type ManagePlanCardProps = {
  purchases: StorePurchases;
  tier: PlanTier;
};

/**
 * What the user pays for now, at the top of the plans page. Hidden for people who pay for nothing.
 * Each one has its own button: the store's page for things bought in the app, Stripe's page for the website.
 */
export default function ManagePlanCard({ purchases, tier }: ManagePlanCardProps) {
  const { t, i18n } = useTranslation();
  const { subscriptions, manageUrl } = purchases;
  /** The name of the plan whose page is opening. */
  const [opening, setOpening] = useState<string | null>(null);

  const planName = (name: PlanTier) => t('plans.manage.plan', { plan: t(`plans.names.${name}`) });
  const dateText = (date: string | null, willRenew: boolean) =>
    date &&
    t(willRenew ? 'plans.manage.renews' : 'plans.manage.ends', {
      date: new Date(date).toLocaleDateString(i18n.language, { month: 'long', day: 'numeric', year: 'numeric' }),
    });

  const items = subscriptions.map(({ name, date, willRenew }) => ({
    name: name === 'extraPool' ? t('plans.manage.extraPool') : planName(name),
    note: dateText(date, willRenew),
    open: () => Linking.openURL(manageUrl),
  }));

  // A paid plan the stores don't know about was bought on the website.
  if (tier !== 'free' && !subscriptions.some((item) => item.name !== 'extraPool')) {
    items.unshift({ name: planName(tier), note: t('plans.manage.website'), open: openWebsitePlan });
  }
  if (items.length === 0) return null;

  const manage = async (name: string, open: () => Promise<void>) => {
    setOpening(name);
    try {
      await open();
    } catch {
      Alert.alert(t('plans.result.failed.title'), t('plans.result.failed.body'));
    }
    setOpening(null);
  };

  return (
    <View className="card mb-6 gap-6 p-4" style={shadow.card}>
      {items.map(({ name, note, open }) => (
        <View key={name}>
          <Text className="plan-card__name">{name}</Text>
          {note && <Text className="mt-1 text-body font-jakarta text-sub">{note}</Text>}
          <TouchableOpacity
            className="btn btn--outline mt-3 min-h-12"
            activeOpacity={0.7}
            disabled={opening !== null}
            onPress={() => manage(name, open)}
            accessibilityRole="button"
            accessibilityLabel={`${t('plans.manage.button')}, ${name}`}
            accessibilityState={{ disabled: opening !== null, busy: opening === name }}
          >
            {opening === name ? (
              <ActivityIndicator color={colors.brand.blue} />
            ) : (
              <Text className="btn__label btn__label--outline">{t('plans.manage.button')}</Text>
            )}
          </TouchableOpacity>
        </View>
      ))}
    </View>
  );
}
