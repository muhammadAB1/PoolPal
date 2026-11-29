import { colors } from '@/constants/theme';
import { readingChips, STARTERS } from '@/data/askPoolTonic';
import { STATUS_LABEL } from '@/data/readingPoolAndSwimStatusUiLabelsColorsAndIcons';
import type { Pool } from '@/lib/types';
import type { LatestReading } from '@/providers/TestStripProvider';
import { Ionicons } from '@expo/vector-icons';
import { useTranslation } from 'react-i18next';
import { Text, TouchableOpacity, View } from 'react-native';

type StarterQuestionsProps = {
  pool: Pool | null;
  latestReading: LatestReading | null;
  /** Starts a new chat with the tapped question. */
  onAsk: (question: string) => void;
  /** True without PoolTonic Plus: the questions stay as a preview, with a lock instead of the arrow. */
  locked: boolean;
};

/** "Try asking": 4 questions that start a new chat. A reading that's off becomes the first one. */
export default function StarterQuestions({ pool, latestReading, onAsk, locked }: StarterQuestionsProps) {
  const { t } = useTranslation();

  // "My pH is 7.9 (high). What should I do?"
  const offReading = readingChips(latestReading, pool).find((reading) => reading.status !== 'ideal');
  const starters = [
    ...(offReading
      ? [
          {
            key: 'reading',
            icon: 'flask-outline' as const,
            text: t('ask.starterReading', {
              test: offReading.abbreviation,
              value: offReading.value,
              status: t(STATUS_LABEL[offReading.status]).toLowerCase(),
            }),
            fromReading: true,
          },
        ]
      : []),
    ...STARTERS.map((starter) => ({
      key: starter.key,
      icon: starter.icon,
      text: t(`ask.starters.${starter.key}`),
      fromReading: false,
    })),
  ].slice(0, 4);

  return (
    <View>
      <Text accessibilityRole="header" className="mb-2 text-[15px] leading-[21px] font-jakarta-bold text-brand-navy">
        {t('ask.tryAsking')}
      </Text>
      <View className="card px-4">
        {starters.map((starter, index) => (
          <TouchableOpacity
            key={starter.key}
            className={`ask-starter ${index > 0 ? 'border-t border-border-default' : ''}`}
            activeOpacity={0.7}
            onPress={() => onAsk(starter.text)}
            accessibilityRole="button"
            accessibilityHint={locked ? t('ask.plusFeature') : undefined}
          >
            <View className={`ask-starter__icon ${starter.fromReading ? 'ask-starter__icon--reading' : ''}`}>
              <Ionicons name={starter.icon} size={18} color={starter.fromReading ? '#92400E' : colors.brand.blueDark} />
            </View>
            <Text className="ask-starter__label">{starter.text}</Text>
            <Ionicons name={locked ? 'lock-closed-outline' : 'chevron-forward'} size={18} color={colors.text.sub} />
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}
