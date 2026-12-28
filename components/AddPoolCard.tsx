import { colors, shadow } from '@/constants/theme';
import { INCLUDED_POOLS, countPlanPools, toPlanTier } from '@/data/subscriptionPlans';
import { useStorePrices } from '@/hooks/useStorePrices';
import { buyExtraPool, getStorePurchases } from '@/lib/purchases';
import { useAuth } from '@/providers/AuthProvider';
import { usePool } from '@/providers/PoolProvider';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useFocusEffect, useRouter, type Href } from 'expo-router';
import { useCallback, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ActivityIndicator, Alert, Modal, Pressable, Text, TouchableOpacity, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

type AddPoolCardProps = {
  /** Spacing around the card, which differs per screen. */
  className?: string;
  /** Slightly smaller plus icon, used on the pool basics review. */
  compact?: boolean;
};

/**
 * "Add another pool", on the Pool tab and the pool basics review.
 *
 * Each plan includes some pools (Free 1, Plus and Premium 3). While the next pool is
 * included, the card starts a new pool. After that, every pool is $4.99 a month and the
 * card shows the price. A Free user first gets a choice: upgrade to Plus, or add one pool.
 * The store sells one extra pool per account for now.
 *
 * If it's paid for but the pool was never created, the card says so and nothing is charged again.
 *
 * When the plan got smaller and some pools are locked, the same card unlocks a pool instead.
 */
export default function AddPoolCard({ className = '', compact = false }: AddPoolCardProps) {
  const { t } = useTranslation();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { plan, user } = useAuth();
  const { allPools, refreshPools } = usePool();
  const [choiceOpen, setChoiceOpen] = useState(false);
  const [buying, setBuying] = useState(false);
  /** The user pays for the extra pool now. Checked each time the screen opens, because it can end. Undefined: not known. */
  const [hasExtra, setHasExtra] = useState<boolean>();
  const userId = user?.id;

  useFocusEffect(
    useCallback(() => {
      if (!userId) return;
      void getStorePurchases(userId).then((found) =>
        setHasExtra(found?.subscriptions.some((item) => item.name === 'extraPool')),
      );
    }, [userId]),
  );

  const tier = toPlanTier(plan);
  const included = INCLUDED_POOLS[tier];
  const used = countPlanPools(allPools);
  // If the extra pool ended while the app was open, the list doesn't show the lock yet.
  const hasLocked = allPools.some((pool) => pool.locked) || (hasExtra === false && used > included);
  const nextIsIncluded = used < included;
  const total = included + (hasExtra ? 1 : 0);
  // Paid for, but the pool wasn't created yet.
  const extraReady = hasExtra && !hasLocked && used === included;
  const { extraPool: extraPrice, yearlyPerMonth } = useStorePrices();
  const price = t('pool_basics_review_add_pool_price', { price: extraPrice });

  // Plus and Premium see how many of their included pools they've used. Free only has one, so no note.
  const usage = tier === 'free' ? null : t('add_pool_used', { used: Math.min(used, total), total });
  // The price only shows when it can really be charged.
  const priceChip = extraReady ? t('add_pool_paid_note') : nextIsIncluded || hasExtra ? null : price;

  const startNewPool = () =>
    router.push({ pathname: '/(onboarding)/pool-basics', params: { newPool: '1' } } as Href);

  const addExtraPool = async () => {
    if (!user || buying) return;
    setBuying(true);
    const result = await buyExtraPool(user.id);
    setBuying(false);
    if (result === 'cancelled') return;
    if (result === 'done' || result === 'owned') setHasExtra(true);
    // The webhook saves the extra pool while this message is open, so closing it unlocks the pool.
    if (hasLocked && (result === 'done' || result === 'owned')) {
      const onPress = () => void refreshPools({ silent: true });
      return Alert.alert(t(`plans.result.${result}.title`), t(`plans.result.${result}.body`), [{ text: t('common_ok'), onPress }]);
    }
    // Already paid for, but the pool wasn't added yet (e.g. the setup was closed).
    if (result === 'done' || (result === 'owned' && used <= included)) return startNewPool();
    Alert.alert(t(`plans.result.${result}.title`), t(`plans.result.${result}.body`));
  };

  const onPress = () => {
    if (nextIsIncluded) return startNewPool();
    if (tier === 'free' && !extraReady) return setChoiceOpen(true);
    void addExtraPool();
  };

  const closeChoice = () => setChoiceOpen(false);

  const choosePlus = () => {
    setChoiceOpen(false);
    router.push('/plans' as Href);
  };

  const chooseExtraPool = () => {
    setChoiceOpen(false);
    void addExtraPool();
  };

  const title = t(hasLocked ? 'add_pool_unlock' : extraReady ? 'add_pool_paid' : 'pool_basics_review_add_pool');
  const plusTitle = t('add_pool_choice_plus_title');
  const plusDesc = t('add_pool_choice_plus_desc');
  const plusPrice = t('add_pool_choice_plus_price', { price: yearlyPerMonth });
  const extraTitle = t(hasLocked ? 'add_pool_unlock_extra_title' : 'add_pool_choice_extra_title');
  const extraDesc = t('add_pool_choice_extra_desc', { price: extraPrice });

  return (
    <>
      <TouchableOpacity
        className={`card flex-row items-center ${className}`}
        style={shadow.card}
        activeOpacity={0.7}
        disabled={buying}
        onPress={onPress}
        accessibilityRole="button"
        accessibilityLabel={
          priceChip ? `${title}, ${priceChip}` : title
        }
      >
        <View
          className={`${compact ? 'w-10 h-10' : 'w-11 h-11'} rounded-full bg-brand-blue items-center justify-center`}
        >
          <MaterialCommunityIcons name={hasLocked ? 'lock-open-variant' : 'plus'} size={22} color={colors.surface.white} />
        </View>
        <View className="flex-1 ml-3 mr-2">
          <Text className="text-body-lg font-jakarta-bold text-brand-navy">{title}</Text>
          <Text className="text-small font-jakarta text-sub mt-0.5">
            {t(hasLocked ? 'add_pool_unlock_desc' : 'pool_basics_review_add_pool_desc')}
          </Text>

          {/* Price and usage sit under the text as chips, so they never squeeze the title. */}
          {priceChip || usage ? (
            <View className="add-pool__chips">
              {priceChip ? (
                <View className="add-pool__chip add-pool__chip--price">
                  <Text className="add-pool__chip-label add-pool__chip-label--price">{priceChip}</Text>
                </View>
              ) : null}
              {usage ? (
                <View className="add-pool__chip">
                  <Text className="add-pool__chip-label">{usage}</Text>
                </View>
              ) : null}
            </View>
          ) : null}
        </View>
        {buying ? (
          <ActivityIndicator color={colors.brand.blue} />
        ) : (
          <MaterialCommunityIcons name="chevron-right" size={22} color={colors.text.faint} />
        )}
      </TouchableOpacity>

      {/* Free users only: upgrade to Plus, or add a single pool and stay on Free. */}
      <Modal visible={choiceOpen} transparent animationType="slide" onRequestClose={closeChoice}>
        <Pressable className="flex-1 justify-end" style={{ backgroundColor: 'rgba(11,46,74,0.4)' }} onPress={closeChoice}>
          <Pressable
            onPress={() => {}}
            className="bg-surface-white rounded-t-3xl px-5 pt-3"
            style={{ paddingBottom: insets.bottom + 12 }}
          >
            <View className="w-10 h-1.5 rounded-full bg-border-default self-center mb-4" />
            <Text className="text-h2 font-jakarta-extrabold text-brand-navy">{hasLocked ? title : t('add_pool_choice_title')}</Text>
            <Text className="text-body font-jakarta text-sub mt-1 mb-5">{t(hasLocked ? 'add_pool_unlock_subtitle' : 'add_pool_choice_subtitle')}</Text>

            <View className="gap-3">
              <Pressable
                className="add-pool-sheet__option add-pool-sheet__option--plus"
                onPress={choosePlus}
                accessibilityRole="button"
                accessibilityLabel={`${plusTitle}, ${t('plans.bestValue')}. ${plusDesc} ${plusPrice}`}
              >
                <View className="add-pool-sheet__icon add-pool-sheet__icon--plus">
                  <MaterialCommunityIcons name="star-four-points" size={20} color={colors.surface.white} />
                </View>
                <View className="flex-1">
                  <View className="flex-row flex-wrap items-center gap-2">
                    <Text className="add-pool-sheet__option-title">{plusTitle}</Text>
                    <View className="add-pool-sheet__badge">
                      <Text className="add-pool-sheet__badge-label">{t('plans.bestValue')}</Text>
                    </View>
                  </View>
                  <Text className="add-pool-sheet__option-text">{plusDesc}</Text>
                  <Text className="add-pool-sheet__option-price">{plusPrice}</Text>
                </View>
                <MaterialCommunityIcons name="chevron-right" size={22} color={colors.brand.navy} />
              </Pressable>

              <Pressable
                className="add-pool-sheet__option"
                onPress={chooseExtraPool}
                accessibilityRole="button"
                accessibilityLabel={`${extraTitle}. ${extraDesc}`}
              >
                <View className="add-pool-sheet__icon">
                  <MaterialCommunityIcons name={hasLocked ? 'lock-open-variant' : 'plus'} size={20} color={colors.brand.blue} />
                </View>
                <View className="flex-1">
                  <Text className="add-pool-sheet__option-title">{extraTitle}</Text>
                  <Text className="add-pool-sheet__option-text">{extraDesc}</Text>
                </View>
                <MaterialCommunityIcons name="chevron-right" size={22} color={colors.text.faint} />
              </Pressable>
            </View>

            <Pressable className="add-pool-sheet__dismiss" onPress={closeChoice} accessibilityRole="button">
              <Text className="add-pool-sheet__dismiss-label">{t('add_pool_choice_not_now')}</Text>
            </Pressable>
          </Pressable>
        </Pressable>
      </Modal>
    </>
  );
}
