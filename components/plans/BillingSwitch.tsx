import { yearlySavingsPercent } from '@/data/subscriptionPlans';
import { useTranslation } from 'react-i18next';
import { Text, TouchableOpacity, View } from 'react-native';

type PlusPlanId = 'yearly' | 'monthly';

type BillingSwitchProps = {
  value: PlusPlanId;
  onChange: (value: PlusPlanId) => void;
  /** False while another plan (Premium) is picked: the switch still shows Plus's period, but nothing here is chosen. */
  planSelected: boolean;
};

/** Yearly / Monthly choice for PoolTonic Plus. Yearly comes first and shows how much it saves. */
export default function BillingSwitch({ value, onChange, planSelected }: BillingSwitchProps) {
  const { t } = useTranslation();

  const options: { id: PlusPlanId; label: string; save?: string }[] = [
    { id: 'yearly', label: t('plans.yearly'), save: t('plans.save', { percent: yearlySavingsPercent() }) },
    { id: 'monthly', label: t('plans.monthly') },
  ];

  return (
    <View className="billing-switch" accessibilityRole="radiogroup">
      {options.map((option) => {
        const active = option.id === value;
        return (
          <TouchableOpacity
            key={option.id}
            className={`billing-switch__option ${active ? 'billing-switch__option--active' : ''}`}
            activeOpacity={0.8}
            onPress={() => onChange(option.id)}
            accessibilityRole="radio"
            accessibilityState={{ checked: active && planSelected }}
            accessibilityLabel={option.save ? `${option.label}, ${option.save}` : option.label}
          >
            <Text className={`mt-3 billing-switch__label ${active ? 'billing-switch__label--active' : ''}`}>
              {option.label}
            </Text>
            {option.save ? (
              <Text className={`billing-switch__save ${active ? 'billing-switch__save--active' : ''}`}>
                {option.save}
              </Text>
            ) : null}
          </TouchableOpacity>
        );
      })}
    </View>
  );
}
