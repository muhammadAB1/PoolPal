import { colors, shadow } from '@/constants/theme';
import type { PlanFeature } from '@/data/subscriptionPlans';
import { Ionicons } from '@expo/vector-icons';
import type { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { Text, TouchableOpacity, View } from 'react-native';

type PlanCardProps = {
  /** "Plus" or "Premium" */
  name: string;
  /** Optional tag beside the name, e.g. "Best value" or "Your plan". */
  tag?: string;
  /** "$99.99" */
  price: string;
  /** "/ year" */
  period: string;
  /** One line under the price, e.g. "That's $8.33 a month". */
  note: string;
  features: PlanFeature[];
  selected: boolean;
  onSelect: () => void;
  /** Dark navy card (Premium). */
  navy?: boolean;
  /** Extra controls between the name and the price (the Yearly / Monthly switch). */
  children?: ReactNode;
};

/** One paid plan the user can pick: name, price, and what it includes. */
export default function PlanCard({
  name,
  tag,
  price,
  period,
  note,
  features,
  selected,
  onSelect,
  navy = false,
  children,
}: PlanCardProps) {
  const { t } = useTranslation();
  // Each text style has a "--navy" version for the dark card.
  const tone = (className: string) => (navy ? `${className} ${className}--navy` : className);
  const selectedClass = selected ? (navy ? 'plan-card--navy-selected' : 'plan-card--selected') : '';
  const featureText = features.map((feature) => t(`plans.features.${feature.key}`)).join(', ');

  return (
    <TouchableOpacity
      className={`plan-card ${navy ? 'plan-card--navy' : ''} ${selectedClass}`}
      style={selected ? shadow.elevated : shadow.card}
      activeOpacity={0.85}
      onPress={onSelect}
      // With a switch inside, the card can't be one element for screen readers
      // (iOS would hide the switch), so its parts are read one by one instead.
      accessible={!children}
      accessibilityRole="radio"
      accessibilityState={{ checked: selected }}
      accessibilityLabel={`${name}${tag ? `, ${tag}` : ''}. ${price} ${period}. ${note}. ${featureText}`}
    >
      <View className="flex-row items-center gap-2">
        <Text className={tone('plan-card__name')}>{name}</Text>
        {tag ? (
          <View className={tone('plan-tag')}>
            <Text className={tone('plan-tag__label')}>{tag}</Text>
          </View>
        ) : null}
        <View className="flex-1" />
        <Ionicons
          name={selected ? 'checkmark-circle' : 'ellipse-outline'}
          size={26}
          color={navy ? (selected ? colors.brand.aqua : '#6F93AB') : selected ? colors.brand.blueDark : colors.text.faint}
          accessible={false}
          importantForAccessibility="no"
        />
      </View>

      {children ? <View className="mt-3.5">{children}</View> : null}

      <View className="mt-3.5 flex-row flex-wrap items-end">
        <Text className={tone('plan-card__price')}>{price}</Text>
        <Text className={tone('plan-card__period')}>{period}</Text>
      </View>
      <Text className={tone('plan-card__note')}>{note}</Text>

      <View className={tone('plan-card__divider')} />

      <View className="gap-3">
        {features.map((feature) => (
          <View key={feature.key} className="flex-row items-start gap-2.5">
            <Ionicons
              name="checkmark-circle"
              size={20}
              color={navy ? colors.brand.aqua : colors.brand.blueDark}
              accessible={false}
              importantForAccessibility="no"
            />
            <View className="min-w-0 flex-1">
              <Text className={tone('plan-card__feature-label')}>{t(`plans.features.${feature.key}`)}</Text>
              {feature.detail ? (
                <Text className={tone('plan-card__feature-detail')}>{t(`plans.features.${feature.detail}`)}</Text>
              ) : null}
            </View>
          </View>
        ))}
      </View>
    </TouchableOpacity>
  );
}
