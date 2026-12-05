import { icons } from '@/constants/images';
import { colors } from '@/constants/theme';
import {
  HAVE_RESULTS_FIELD_COLUMNS,
  HAVE_RESULTS_FIELDS,
  readingUnit,
  testReadingRowToSelections,
  type HaveResultsFieldKey,
} from '@/data/chooseTestMethod';
import {
  getIdealStatusRange,
  getReadingStatus,
  type ReadingStatus,
} from '@/data/readingBands';
import { STATUS_BADGE } from '@/data/readingPoolAndSwimStatusUiLabelsColorsAndIcons';
import type { TestReadingRow } from '@/lib/types';
import { usePool } from '@/providers/PoolProvider';
import { useTestStrips } from '@/providers/TestStripProvider';
import { useRouter } from 'expo-router';
import { useEffect, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  ActivityIndicator,
  FlatList,
  Image,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

function formatHistoryDateTime(iso: string) {
  const date = new Date(iso);
  const weekday = date.toLocaleDateString(undefined, { weekday: 'long' });
  const monthDay = date.toLocaleDateString(undefined, { month: 'long', day: 'numeric' });
  const time = date.toLocaleTimeString(undefined, { hour: 'numeric', minute: '2-digit' });
  return `${weekday}, ${monthDay}, ${time}`;
}

function getFieldValue(row: TestReadingRow, fieldKey: HaveResultsFieldKey): string | null {
  const column = HAVE_RESULTS_FIELD_COLUMNS[fieldKey];
  const raw = row[column];
  if (raw == null || raw === '') return null;
  return String(raw);
}

function valueTextClass(status: ReadingStatus | null): string {
  if (status == null) return 'text-faint';
  return STATUS_BADGE[status].text;
}

type HistoryItem = {
  row: TestReadingRow;
  idealRanges: ReturnType<typeof getIdealStatusRange>;
};

function HistoryCard({ row, idealRanges }: HistoryItem) {
  const createdAt = row.created_at ?? '';

  return (
    <View className="card p-4">
      <Text className="text-body-lg font-jakarta-bold text-brand-navy">
        {createdAt ? formatHistoryDateTime(createdAt) : '—'}
      </Text>

      <View className="divider my-4" />

      <View className="flex-row flex-wrap">
        {HAVE_RESULTS_FIELDS.filter(
          (field) => getFieldValue(row, field.key) != null,
        ).map((field) => {
          const value = getFieldValue(row, field.key)!;
          const label = readingUnit(field.unitKey);
          const unit = label ? ` ${label}` : '';
          const range = idealRanges[field.testName] ?? null;
          const status = getReadingStatus(field.testName, value, range);

          return (
            <View key={field.key} className="w-1/4 mb-3">
              <Text className="text-tiny font-jakarta text-sub">
                {field.abbreviation}
              </Text>
              <Text
                className={`text-body font-jakarta-bold mt-1 ${valueTextClass(status)}`}
              >
                {`${value}${unit}`}
              </Text>
            </View>
          );
        })}
      </View>
    </View>
  );
}

function CardGap() {
  return <View className="h-3" />;
}

export default function ReadingHistoryScreen() {
  const router = useRouter();
  const { t } = useTranslation();
  const { pools } = usePool();
  const { loadAllReadings } = useTestStrips();
  // null until the history has loaded.
  const [allReadings, setAllReadings] = useState<TestReadingRow[] | null>(null);

  useEffect(() => {
    let active = true;
    loadAllReadings().then((rows) => {
      if (active) setAllReadings(rows);
    });
    return () => {
      active = false;
    };
  }, [loadAllReadings]);

  const items = useMemo<HistoryItem[]>(
    () =>
      (allReadings ?? []).map((row) => ({
        row,
        idealRanges: getIdealStatusRange(testReadingRowToSelections(row), pools),
      })),
    [allReadings, pools],
  );

  // FlatList only renders the cards near the screen, so a long history stays fast to open and scroll.
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.surface.bg }} edges={['top', 'left', 'right']}>
      <FlatList
        data={items}
        keyExtractor={(item) => item.row.id}
        renderItem={({ item }) => <HistoryCard row={item.row} idealRanges={item.idealRanges} />}
        ItemSeparatorComponent={CardGap}
        contentContainerStyle={{ paddingHorizontal: 20, paddingTop: 8, paddingBottom: 32 }}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          <>
          {/* Header */}
          <View className="flex-row items-center">
            <TouchableOpacity
              className="w-10 h-10 rounded-full bg-surface-white border border-border-default items-center justify-center"
              onPress={() => router.back()}
              activeOpacity={0.7}
            >
              <Image source={icons.backArrow} className="w-5 h-5" resizeMode="contain" />
            </TouchableOpacity>
          </View>

          <Text className="text-h1 font-jakarta-extrabold text-brand-navy mt-1">
            {t('reading_history_title')}
          </Text>
          <Text className="text-body font-jakarta text-sub mt-1">
            {t('reading_history_subtitle')}
          </Text>

          {allReadings === null ? (
            <View className="mt-10">
              <ActivityIndicator color={colors.brand.blue} />
            </View>
          ) : (
          /* Summary card */
          <View className="card mt-5 mb-4 p-4 flex-row items-center gap-3">
            <View className="w-11 h-11 rounded-full bg-surface-soft-aqua items-center justify-center">
              <Image source={icons.calendar} className="w-5 h-5" resizeMode="contain" />
            </View>
            <View className="flex-1">
              <Text className="text-body-lg font-jakarta-bold text-brand-navy">
                {t('reading_history_saved_tests', { count: items.length })}
              </Text>
              <Text className="text-small font-jakarta text-sub mt-0.5">
                {t('reading_history_summary_hint')}
              </Text>
            </View>
          </View>
          )}
          </>
        }
        ListEmptyComponent={
          allReadings === null ? null : (
            <View className="card p-6 items-center">
              <Text className="text-body-lg font-jakarta-bold text-brand-navy text-center">
                {t('reading_history_empty_title')}
              </Text>
              <Text className="text-small font-jakarta text-sub mt-2 text-center">
                {t('reading_history_empty_desc')}
              </Text>
            </View>
          )
        }
      />
    </SafeAreaView>
  );
}
