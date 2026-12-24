import AskTopBar from '@/components/ask/AskTopBar';
import { colors } from '@/constants/theme';
import { LEGAL_CONTACT_EMAIL, LEGAL_SECTIONS, isLegalDoc } from '@/data/legal';
import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, type Href } from 'expo-router';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Clipboard, Linking, ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

/**
 * Terms of Use (/legal/terms) and Privacy Policy (/legal/privacy).
 * Both pages share this layout: the short version, then each section, then a contact row.
 */
export default function LegalScreen() {
  const { t } = useTranslation();
  const params = useLocalSearchParams<{ doc: string }>();
  // Anything unexpected in the link falls back to the Terms page.
  const doc = isLegalDoc(params.doc) ? params.doc : 'terms';

  const emailUs = () => {
    void Linking.openURL(`mailto:${LEGAL_CONTACT_EMAIL}`);
  };

  // Holding the row only copies the address (for phones without a mail app). A long press never runs onPress.
  // React Native's own Clipboard is deprecated but needs no new native build; expo-clipboard can replace it later.
  const [copied, setCopied] = useState(false);
  const copyEmail = () => {
    Clipboard.setString(LEGAL_CONTACT_EMAIL);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.surface.white }} edges={['top', 'left', 'right', 'bottom']}>
      <View className="flex-1 bg-surface-bg">
        <AskTopBar
          fallback={'/(subscription)/plans' as Href}
          title={t(`legal.${doc}.title`)}
          subtitle={t('legal.updated')}
        />

        <ScrollView
          style={{ flex: 1 }}
          contentContainerStyle={{ paddingHorizontal: 20, paddingTop: 22, paddingBottom: 32 }}
          showsVerticalScrollIndicator={false}
        >
          <View className="legal-summary">
            <View className="legal-summary__icon">
              <Ionicons
                name={doc === 'terms' ? 'document-text-outline' : 'shield-checkmark-outline'}
                size={20}
                color={colors.brand.blueDark}
              />
            </View>
            <View className="min-w-0 flex-1">
              <Text className="legal-summary__title">{t('legal.shortVersion')}</Text>
              <Text className="legal-summary__text">{t(`legal.${doc}.summary`)}</Text>
            </View>
          </View>

          <Text className="legal-intro">{t(`legal.${doc}.intro`)}</Text>

          {LEGAL_SECTIONS[doc].map((key) => (
            <View key={key} className="legal-section">
              <Text accessibilityRole="header" className="legal-section__heading">
                {t(`legal.${doc}.sections.${key}.heading`)}
              </Text>
              <Text className="legal-section__body">
                {t(`legal.${doc}.sections.${key}.body`, { email: LEGAL_CONTACT_EMAIL })}
              </Text>
            </View>
          ))}

          <TouchableOpacity
            className="plans-code mt-8"
            activeOpacity={0.7}
            onPress={emailUs}
            onLongPress={copyEmail}
            accessibilityRole="link"
            accessibilityLabel={t('legal.emailUs', { email: LEGAL_CONTACT_EMAIL })}
          >
            <View className="plans-code__icon">
              <Ionicons name="mail-outline" size={18} color={colors.brand.blueDark} />
            </View>
            <View className="min-w-0 flex-1">
              <Text className="plans-code__label">{t(copied ? 'legal.emailCopied' : 'legal.questions')}</Text>
              <Text className="legal-contact__email" numberOfLines={1}>
                {LEGAL_CONTACT_EMAIL}
              </Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color="#74819A" />
          </TouchableOpacity>
        </ScrollView>
      </View>
    </SafeAreaView>
  );
}
