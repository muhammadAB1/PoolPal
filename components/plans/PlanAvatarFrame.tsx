import { colors } from '@/constants/theme';
import { toPlanTier } from '@/data/subscriptionPlans';
import { Ionicons } from '@expo/vector-icons';
import type { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { Text, View } from 'react-native';

type PlanAvatarFrameProps = {
  /** The profile's `membership_tier` from AuthProvider. */
  plan: string | null;
  /** The avatar itself (photo or initials circle). */
  children: ReactNode;
};

/**
 * Wraps a user's avatar to show their plan: a 3px gradient ring (light water for Plus, deep water for Premium)
 * and a small "PLUS" / "◆ PREMIUM" tag on its bottom edge. Free users get the avatar unchanged.
 * The tag sits on top of the ring, so the avatar takes no extra height.
 */
export default function PlanAvatarFrame({ plan, children }: PlanAvatarFrameProps) {
  const { t } = useTranslation();
  const tier = toPlanTier(plan);

  if (tier === 'free') return <>{children}</>;
  const premium = tier === 'premium';

  return (
    <View>
      <View className={`avatar-ring ${premium ? 'avatar-ring--premium' : 'avatar-ring--plus'}`}>
        <View className="avatar-ring__gap">{children}</View>
      </View>
      {/* Wider than the avatar, so a long word like "PREMIUM" has room and never wraps. */}
      <View className="absolute -bottom-1.5 -left-4 -right-4 items-center">
        <View className={`avatar-tag ${premium ? 'avatar-tag--premium' : 'avatar-tag--plus'}`}>
          {premium ? (
            <Ionicons
              name="diamond"
              size={9}
              color={colors.brand.aqua}
              accessible={false}
              importantForAccessibility="no"
            />
          ) : null}
          <Text
            numberOfLines={1}
            maxFontSizeMultiplier={1.2}
            className={`translate-y-[-2px] avatar-tag__label ${premium ? 'avatar-tag__label--premium' : 'avatar-tag__label--plus'}`}
          >
            {t(`plans.names.${tier}`).toUpperCase()}
          </Text>
        </View>
      </View>
    </View>
  );
}
