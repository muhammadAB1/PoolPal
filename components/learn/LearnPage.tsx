import { colors } from '@/constants/theme';
import { useLearn } from '@/providers/LearnProvider';
import { Ionicons } from '@expo/vector-icons';
import type { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { ActivityIndicator, Text, TouchableOpacity, View } from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-controller';
import { SafeAreaView } from 'react-native-safe-area-context';

type LearnPageProps = {
  children: ReactNode;
  /** True for the Learn tab: the tab bar already covers the bottom edge. */
  inTabs?: boolean;
  /** A bar fixed under the scrolling content, e.g. the lesson's Back / Next buttons. */
  footer?: ReactNode;
};

/**
 * Shared frame for every Learn screen: safe area, scrolling, app background,
 * padding, the loading / "could not load" states and the "could not save" banner.
 * The screen's content is shown only once progress has loaded.
 */
export default function LearnPage({ children, inTabs = false, footer }: LearnPageProps) {
  const { t } = useTranslation();
  const { loadStatus, saveStatus, retryLoad, retrySave } = useLearn();

  return (
    <SafeAreaView
      style={{ flex: 1, backgroundColor: colors.surface.bg }}
      edges={inTabs ? ['top', 'left', 'right'] : ['top', 'left', 'right', 'bottom']}
    >
      {/*
        Scrolls the Learn search field above the keyboard and keeps the list scrollable while typing.
        Scrolling keeps the keyboard open; tapping empty space closes it.
      */}
      <KeyboardAwareScrollView
        bottomOffset={24}
        contentContainerStyle={{ flexGrow: 1 }}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View className="w-full max-w-[1150px] gap-[13px] self-center px-5 pb-8 pt-2">
          {loadStatus === 'loading' ? (
            <View className="items-center justify-center gap-3 py-16">
              <ActivityIndicator color={colors.brand.blue} />
              <Text className="text-body font-jakarta text-sub">{t('learn.loading')}</Text>
            </View>
          ) : null}

          {loadStatus === 'error' ? (
            <View className="items-center justify-center gap-4 py-16">
              <View className="search-empty__icon">
                <Ionicons name="cloud-offline-outline" size={28} color={colors.brand.blueDark} />
              </View>
              <Text className="text-center text-body font-jakarta text-sub">{t('learn.loadError')}</Text>
              <TouchableOpacity
                className="btn btn--primary btn--sm"
                activeOpacity={0.85}
                onPress={retryLoad}
                accessibilityRole="button"
              >
                <Text className="btn__label btn__label--primary text-body">{t('learn.tryAgain')}</Text>
              </TouchableOpacity>
            </View>
          ) : null}

          {/* Shown only if saving progress failed; the screen keeps working underneath. */}
          {saveStatus === 'error' ? (
            <View accessibilityLiveRegion="polite" className="card--warning flex-row items-center gap-3 p-3.5">
              <Ionicons name="alert-circle-outline" size={22} color={colors.text.charcoal} />
              <Text className="flex-1 text-small font-jakarta-semibold text-charcoal">{t('learn.saveError')}</Text>
              <TouchableOpacity
                className="btn btn--secondary btn--sm min-h-[44px]"
                activeOpacity={0.8}
                onPress={retrySave}
                accessibilityRole="button"
              >
                <Text className="btn__label btn__label--secondary text-small">{t('learn.tryAgain')}</Text>
              </TouchableOpacity>
            </View>
          ) : null}

          {loadStatus === 'ready' ? children : null}
        </View>
      </KeyboardAwareScrollView>

      {loadStatus === 'ready' ? footer : null}
    </SafeAreaView>
  );
}
