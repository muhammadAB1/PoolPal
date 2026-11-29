import { colors } from '@/constants/theme';
import { Ionicons } from '@expo/vector-icons';
import { useTranslation } from 'react-i18next';
import { Text, View } from 'react-native';

/**
 * Pinned to the bottom of the Ask screens in place of the question field when the user
 * doesn't have PoolTonic Plus. They can still look around and read their chats.
 */
export default function AskPlusPanel() {
  const { t } = useTranslation();

  return (
    <View className="ask-plus" accessible accessibilityLabel={`${t('ask.plusTitle')}. ${t('ask.plusBody')}`}>
      <View className="ask-plus__icon">
        <Ionicons name="lock-closed-outline" size={18} color={colors.brand.blueDark} />
      </View>
      <View className="min-w-0 flex-1">
        <Text className="ask-plus__title">{t('ask.plusTitle')}</Text>
        <Text className="ask-plus__body">{t('ask.plusBody')}</Text>
      </View>
    </View>
  );
}
