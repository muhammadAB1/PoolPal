import LearnButton from '@/components/learn/LearnButton';
import { useLearn } from '@/providers/LearnProvider';
import type { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { ActivityIndicator, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

type LearnPageProps = {
  children: ReactNode;
  /** True for the Learn tab: the tab bar already covers the bottom edge. */
  inTabs?: boolean;
};

/**
 * Shared frame for every Learn screen: safe area, scrolling, pale background,
 * padding, the loading / "could not load" states and the "could not save" banner.
 * The screen's content is shown only once progress has loaded.
 */
export default function LearnPage({ children, inTabs = false }: LearnPageProps) {
  const { t } = useTranslation();
  const { loadStatus, saveStatus, retryLoad, retrySave } = useLearn();

  return (
    <SafeAreaView
      style={{ flex: 1, backgroundColor: '#F4F8F9' }}
      edges={inTabs ? ['top', 'left', 'right'] : ['top', 'left', 'right', 'bottom']}
    >
      <ScrollView contentContainerStyle={{ flexGrow: 1 }} keyboardShouldPersistTaps="handled">
        <View className="w-full max-w-[1150px] gap-[13px] self-center px-4 pb-[26px] pt-[10px]">
          {loadStatus === 'loading' ? (
            <View className="items-center justify-center gap-[9px] p-4">
              <ActivityIndicator color="#285C66" />
              <Text className="text-[14px] leading-[21px] text-[#48636E]">{t('learn.loading')}</Text>
            </View>
          ) : null}

          {loadStatus === 'error' ? (
            <View className="items-center justify-center gap-[9px] p-4">
              <Text className="text-[14px] leading-[21px] text-[#48636E]">{t('learn.loadError')}</Text>
              <LearnButton label={t('learn.tryAgain')} onPress={retryLoad} />
            </View>
          ) : null}

          {/* Shown only if saving progress failed; the screen keeps working underneath. */}
          {saveStatus === 'error' ? (
            <View
              accessibilityLiveRegion="polite"
              className="items-center justify-center gap-[9px] rounded-2xl border border-[#D9E7EB] bg-white p-4"
            >
              <Text className="text-[14px] leading-[21px] text-[#48636E]">{t('learn.saveError')}</Text>
              <LearnButton label={t('learn.tryAgain')} onPress={retrySave} secondary />
            </View>
          ) : null}

          {loadStatus === 'ready' ? children : null}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
