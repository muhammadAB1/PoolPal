import { colors } from '@/constants/theme';
import { Ionicons } from '@expo/vector-icons';
import { useRouter, type Href } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { Text, TouchableOpacity, View } from 'react-native';

/**
 * Pinned to the bottom of the Ask screens in place of the question field when the user
 * doesn't have PoolTonic Plus. They can still look around and read their chats.
 * Tapping it opens the plans page.
 */
export default function AskPlusPanel() {
  const { t } = useTranslation();
  const router = useRouter();

  return (
    <TouchableOpacity
      className="ask-plus"
      activeOpacity={0.8}
      onPress={() => router.push('/plans' as Href)}
      accessibilityRole="button"
      accessibilityLabel={`${t('ask.plusTitle')}. ${t('ask.plusBody')}`}
      accessibilityHint={t('ask.seePlans')}
    >
      <View className="ask-plus__icon">
        <Ionicons name="lock-closed-outline" size={18} color={colors.brand.blueDark} />
      </View>
      <View className="min-w-0 flex-1">
        <Text className="ask-plus__title">{t('ask.plusTitle')}</Text>
        <Text className="ask-plus__body">{t('ask.plusBody')}</Text>
      </View>
      <View className="ask-plus__cta">
        <Text className="ask-plus__cta-label mb-1">{t('ask.seePlans')}</Text>
      </View>
    </TouchableOpacity>
  );
}
