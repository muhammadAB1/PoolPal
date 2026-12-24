import AnswerProducts from '@/components/ask/AnswerProducts';
import PoolTonicLogo from '@/components/PoolTonicLogo';
import { graphics, icons } from '@/constants/images';
import { colors, shadow } from '@/constants/theme';
import { HAVE_RESULTS_FIELDS, readingUnit } from '@/data/chooseTestMethod';
import type { ReadingStatus } from '@/data/readingBands';
import { usePool } from '@/providers/PoolProvider';
import { useTestStrips } from '@/providers/TestStripProvider';
import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter, type Href } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { ActivityIndicator, Image, ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  getReadingsThatNeedTreatment,
  productIdsForActiveCase,
  statusesForReading,
  stepsForActiveCase,
  type TreatmentAlert,
} from './_data';

/** "8.4" for pH, "300 ppb" for phosphate, "140 ppm" for the rest. Text values (water replacement) stay as they are. */
function formatValue(alert: TreatmentAlert): string {
  if (Number.isNaN(Number(alert.value)) || alert.testName === 'pH') return alert.value;
  // Same unit the reading was entered in (Readings tab uses this too).
  const field = HAVE_RESULTS_FIELDS.find((item) => item.testName === alert.testName);
  const unit = field ? readingUnit(field.unitKey) : 'ppm';
  return unit ? `${alert.value} ${unit}` : alert.value;
}

/** Treatment Plan screen: fix one reading first, with its steps and Shop products. */
export default function TreatmentPlanScreen() {
  const router = useRouter();
  const { t } = useTranslation();
  const { 'after-reading': afterReading } = useLocalSearchParams<{ 'after-reading'?: string }>();
  const fromReading = afterReading === '1';

  const { latestReading, latestLoading, readingStatus, selections, selectedBrand } = useTestStrips();
  const { pools } = usePool();
  const statuses = statusesForReading(latestReading, readingStatus, selectedBrand, selections, pools);
  const alerts = getReadingsThatNeedTreatment(latestReading, statuses);
  const steps = stepsForActiveCase(alerts);
  const productIds = productIdsForActiveCase(alerts);

  // The first alert is the one to fix now; the rest wait for it.
  const [active, ...later] = alerts;

  // "Safe" needs a saved reading where every tested value is ideal.
  const hasReading = !!latestReading && Object.keys(latestReading.selections).length > 0;
  const offRange = Object.keys(statuses).filter((testName) => statuses[testName] !== 'ideal');

  /** "High", "Very Low"… Nothing when the reading has no status (e.g. water replacement). */
  function statusLabel(testName: string): string | null {
    const status: ReadingStatus | undefined = statuses[testName];
    return status && status !== 'ideal' ? t(`water_results_status_${status}`) : null;
  }

  const activeStatus = active ? statuses[active.testName] : undefined;
  const activeIsLow = activeStatus === 'low' || activeStatus === 'very_low';

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.surface.bg }} edges={['top', 'left', 'right']}>
      {/* Header */}
      <View className="flex-row items-center justify-between px-5 pt-2 pb-1">
        <TouchableOpacity
          className="w-10 h-10 rounded-full bg-surface-white border border-border-default items-center justify-center"
          onPress={() => router.back()}
          activeOpacity={0.7}
        >
          <Image source={icons.backArrow} className="w-5 h-5" resizeMode="contain" />
        </TouchableOpacity>

        <PoolTonicLogo width={152} height={43} />

        {/* Same width as the back button, so the logo stays centered. */}
        <View className="w-10" />
      </View>

      {latestLoading ? (
        // Wait for the saved reading, so "Test your water first" never flashes after a test.
        <View className="flex-1 items-center justify-center pb-24">
          <ActivityIndicator size="large" color={colors.brand.blue} accessibilityLabel={t('treatment_plan_loading')} />
          <Text className="text-body font-jakarta text-sub mt-3">{t('treatment_plan_loading')}</Text>
        </View>
      ) : !hasReading ? (
        <View className="flex-1 items-center px-8 pt-10">
          <Image source={graphics.emptyStatePool} className="w-36 h-36" resizeMode="contain" />
          <Text className="text-h1 font-jakarta-extrabold text-brand-navy text-center mt-3">
            {t('treatment_plan_no_reading_title')}
          </Text>
          <Text className="text-body font-jakarta text-sub text-center mt-2 leading-relaxed">
            {t('treatment_plan_no_reading_body')}
          </Text>
        </View>
      ) : !active && offRange.length > 0 ? (
        // Out of range, but no treatment rule covers it yet: never call this safe.
        <View className="flex-1 px-5 pt-3">
          <Text className="text-h1 font-jakarta-extrabold text-brand-navy" accessibilityRole="header">
            {t('treatment_plan_check_title')}
          </Text>
          <Text className="text-body font-jakarta text-sub mt-1">{t('treatment_plan_check_body')}</Text>
          <View className="treatment-later" style={shadow.card}>
            {offRange.map((testName, index) => (
              <View
                key={testName}
                className={`treatment-later__row ${index > 0 ? 'border-t border-border-default' : ''}`}
              >
                <Ionicons name="alert-circle-outline" size={18} color={colors.brand.blueDark} />
                <Text className="treatment-later__name">{testName}</Text>
                <Text className="treatment-later__value">{statusLabel(testName)}</Text>
              </View>
            ))}
          </View>
        </View>
      ) : !active ? (
        <View className="flex-1 items-center px-8 pt-10">
          <Image source={graphics.checklistSuccess} className="w-36 h-36" resizeMode="contain" />
          <Text className="text-h1 font-jakarta-extrabold text-brand-navy text-center mt-3">
            {t('treatment_plan_safe_title')}
          </Text>
          <Text className="text-body font-jakarta text-sub text-center mt-2 leading-relaxed">
            {t('treatment_plan_safe_body')}
          </Text>

          <View className="card--success flex-row items-center gap-2.5 px-4 py-3 mt-6 self-stretch">
            <Ionicons name="checkmark-circle" size={16} color={colors.status.successText} />
            <Text className="flex-1 text-small font-jakarta-bold text-success-text">
              {t('treatment_plan_safe_tip')}
            </Text>
          </View>
        </View>
      ) : (
        <ScrollView contentContainerStyle={{ paddingBottom: 130 }} showsVerticalScrollIndicator={false}>
          <View className="px-5 pt-3">
            <Text className="text-h1 font-jakarta-extrabold text-brand-navy" accessibilityRole="header">
              {t('treatment_plan_title')}
            </Text>
            <Text className="text-body font-jakarta text-sub mt-1">
              {later.length > 0
                ? t('treatment_plan_subtitle_more', { test: active.testName, count: later.length })
                : t('treatment_plan_subtitle', { test: active.testName })}
            </Text>

            {/* The reading to fix now */}
            <View className="treatment-focus" style={shadow.elevated}>
              <View className="flex-row items-start gap-3">
                <Text className="treatment-focus__reading flex-1">
                  {active.testName} <Text className="treatment-focus__value">{formatValue(active)}</Text>
                </Text>
                {statusLabel(active.testName) ? (
                  <View className="treatment-focus__pill">
                    <Ionicons name={activeIsLow ? 'arrow-down' : 'arrow-up'} size={13} color={colors.brand.navy} />
                    <Text className="treatment-focus__pill-label">{statusLabel(active.testName)}</Text>
                  </View>
                ) : null}
              </View>
              <Text className="treatment-focus__message">{active.message}</Text>
            </View>

            {/* Readings that wait until this one is fixed */}
            {later.length > 0 ? (
              <>
                <Text className="text-h3 font-jakarta-extrabold text-brand-navy mt-7" accessibilityRole="header">
                  {t('treatment_plan_up_next_title')}
                </Text>
                <Text className="text-body font-jakarta text-sub mt-1">
                  {t('treatment_plan_up_next_body', { test: active.testName })}
                </Text>
                <View className="treatment-later" style={shadow.card}>
                  {later.map((alert, index) => {
                    const status = statusLabel(alert.testName);
                    return (
                      <View
                        key={alert.caseId}
                        className={`treatment-later__row ${index > 0 ? 'border-t border-border-default' : ''}`}
                      >
                        <Ionicons name="time-outline" size={18} color={colors.text.sub} />
                        <Text className="treatment-later__name">{alert.testName}</Text>
                        <Text className="treatment-later__value">
                          {status ? `${formatValue(alert)} · ${status}` : formatValue(alert)}
                        </Text>
                      </View>
                    );
                  })}
                </View>
              </>
            ) : null}

            {/* What to do: numbered steps on one line */}
            <Text className="text-h3 font-jakarta-extrabold text-brand-navy mt-7" accessibilityRole="header">
              {t('treatment_plan_steps_title')}
            </Text>
            {steps.length === 0 ? (
              <Text className="text-body font-jakarta text-sub mt-2">{t('treatment_plan_no_steps')}</Text>
            ) : (
              <View className="mt-3">
                {steps.map((step, index) => {
                  const first = index === 0;
                  const last = index === steps.length - 1;
                  return (
                    <View key={step.id} className="flex-row gap-3">
                      <View className="items-center w-8">
                        <View className={`treatment-step__dot ${first ? 'treatment-step__dot--first' : ''}`}>
                          <Text className={`treatment-step__number ${first ? 'treatment-step__number--first' : ''}`}>
                            {index + 1}
                          </Text>
                        </View>
                        {last ? null : <View className="treatment-step__line" />}
                      </View>

                      <View className={`flex-1 pt-1 gap-1 ${last ? '' : 'pb-5'}`}>
                        <Text className="treatment-step__title">{step.title}</Text>
                        {step.body ? <Text className="treatment-step__body">{step.body}</Text> : null}
                        {step.substeps?.map((item) => (
                          <View key={item} className="flex-row items-start gap-2.5">
                            <View className="treatment-step__bullet" />
                            <Text className="treatment-step__body flex-1">{item}</Text>
                          </View>
                        ))}
                      </View>
                    </View>
                  );
                })}
              </View>
            )}

            {/* Shop products for this reading */}
            <View className="mt-3">
              <AnswerProducts productIds={productIds} title={t('treatment_plan_products_title')} />
            </View>
          </View>
        </ScrollView>
      )}

      {/* Sticky footer (hidden while loading, so it can't point to the wrong place) */}
      {latestLoading ? null : (
      <View className="absolute bottom-0 left-0 right-0 bg-surface-white px-5 pt-3 pb-7 border-t border-border-default">
        <TouchableOpacity
          className="btn--primary rounded-full py-4 items-center"
          activeOpacity={0.85}
          onPress={() =>
            router.push(
              !hasReading
                ? ('/(readings)/choose-test-method' as Href)
                : fromReading
                  ? '/(tabs)/dashboard'
                  : '/(tabs)/readings',
            )
          }
        >
          <Text className="text-button font-jakarta-bold btn__label--primary">
            {!hasReading
              ? t('treatment_plan_no_reading_cta')
              : fromReading
                ? t('go_to_dashboard')
                : t('complete_treatment')}
          </Text>
        </TouchableOpacity>
      </View>
      )}
    </SafeAreaView>
  );
}
