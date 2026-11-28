import { askImages } from '@/constants/images';
import { colors } from '@/constants/theme';
import { usePool } from '@/providers/PoolProvider';
import { Ionicons } from '@expo/vector-icons';
import { useRouter, type Href } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { Image, Text, TouchableOpacity, View } from 'react-native';

type AskTopBarProps = {
  /** Where Back goes if there is no screen to go back to (for example, opened from a link). */
  fallback: Href;
  /** Replaces "Ask PoolTonic", e.g. "Your chats". */
  title?: string;
  /** Replaces "For Backyard Pool". */
  subtitle?: string;
};

/** Top bar of the Ask screens: back, PoolTonic's mark, title and (by default) the pool it answers for. */
export default function AskTopBar({ fallback, title, subtitle }: AskTopBarProps) {
  const { t } = useTranslation();
  const router = useRouter();
  const { pools } = usePool();

  const goBack = () => {
    if (router.canGoBack()) router.back();
    else router.replace(fallback);
  };

  return (
    <View className="ask-bar">
      <TouchableOpacity
        className="ask-bar__back"
        activeOpacity={0.6}
        onPress={goBack}
        accessibilityRole="button"
        accessibilityLabel={t('ask.back')}
      >
        <Ionicons name="chevron-back" size={24} color={colors.brand.navy} />
      </TouchableOpacity>
      <Image source={askImages.mark} className="h-10 w-10" resizeMode="contain" accessible={false} />
      <View className="min-w-0 flex-1">
        <Text accessibilityRole="header" className="ask-bar__title" numberOfLines={1}>
          {title ?? t('ask.title')}
        </Text>
        <Text className="ask-bar__subtitle" numberOfLines={1}>
          {subtitle ?? (pools?.pool_name ? t('ask.subtitlePool', { name: pools.pool_name }) : t('ask.subtitle'))}
        </Text>
      </View>
    </View>
  );
}
