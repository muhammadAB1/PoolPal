import { dashboardImages } from '@/constants/images';
import { POOL_TYPE_LABEL, poolVolume, READING_DOT, readingChips } from '@/data/askPoolTonic';
import { STATUS_LABEL } from '@/data/readingPoolAndSwimStatusUiLabelsColorsAndIcons';
import type { Pool } from '@/lib/types';
import type { LatestReading } from '@/providers/TestStripProvider';
import { useTranslation } from 'react-i18next';
import { Image, Text, View } from 'react-native';

/** How many readings fit on the pool card. */
const MAX_READING_CHIPS = 4;

type AskGreetingProps = {
  firstName: string | null;
  pool: Pool | null;
  latestReading: LatestReading | null;
};

/** Top of the Ask home screen: "Hi Sam", and the pool PoolTonic's answers are based on. */
export default function AskGreeting({ firstName, pool, latestReading }: AskGreetingProps) {
  const { t, i18n } = useTranslation();

  // "18,000 gal · Saltwater"
  const volume = pool ? poolVolume(pool) : null;
  const poolTypeKey = pool ? POOL_TYPE_LABEL[pool.pool_type] : null;
  const poolFacts = [
    volume
      ? t(volume.unit === 'liters' ? 'ask.liters' : 'ask.gallons', { value: volume.value.toLocaleString(i18n.language) })
      : null,
    poolTypeKey ? t(poolTypeKey) : null,
  ]
    .filter(Boolean)
    .join(' · ');

  const readings = readingChips(latestReading, pool);
  const testDate = latestReading?.createdAt
    ? new Date(latestReading.createdAt).toLocaleDateString(i18n.language, { month: 'short', day: 'numeric' })
    : null;

  return (
    <View className="gap-4">
      <View>
        <Text accessibilityRole="header" className="text-h1 font-jakarta-extrabold text-brand-navy">
          {firstName ? t('ask.greetingName', { name: firstName }) : t('ask.greeting')}
        </Text>
        <Text className="mt-1.5 text-[15px] leading-[21px] font-jakarta text-sub">{pool ? t('ask.intro') : t('ask.introNoPool')}</Text>
      </View>

      {pool ? (
        <View className="ask-pool">
          <View className="flex-row items-center gap-3">
            <Image
              source={dashboardImages.poolIllustration}
              className="h-14 w-14 rounded-full"
              resizeMode="cover"
              accessible={false}
            />
            <View className="min-w-0 flex-1">
              <Text className="text-[18px] leading-[23px] font-jakarta-extrabold text-brand-navy" numberOfLines={1}>
                {pool.pool_name || t('ask.poolFallbackName')}
              </Text>
              {poolFacts ? (
                <Text className="mt-0.5 text-[13.5px] leading-[19px] font-jakarta-semibold text-sub" numberOfLines={1}>
                  {poolFacts}
                </Text>
              ) : null}
            </View>
          </View>

          <View className="ask-pool__divider" />

          {testDate && readings.length > 0 ? (
            <View className="gap-2">
              <Text className="text-[13.5px] leading-[19px] font-jakarta-semibold text-sub">{t('ask.lastTest', { date: testDate })}</Text>
              <View className="flex-row flex-wrap gap-1.5">
                {readings.slice(0, MAX_READING_CHIPS).map((reading) => (
                  <View
                    key={reading.testName}
                    className="ask-pool__reading"
                    accessible
                    accessibilityLabel={`${reading.abbreviation} ${reading.value}, ${t(STATUS_LABEL[reading.status])}`}
                  >
                    <View className={`ask-pool__dot ${READING_DOT[reading.status]}`} />
                    <Text className="ask-pool__reading-label">{`${reading.abbreviation} ${reading.value}`}</Text>
                  </View>
                ))}
              </View>
            </View>
          ) : (
            <Text className="text-[13.5px] leading-[19px] font-jakarta text-sub">{t('ask.noTest')}</Text>
          )}
        </View>
      ) : null}
    </View>
  );
}
