import ChatListItem from '@/components/ask/ChatListItem';
import { dashboardImages } from '@/constants/images';
import { colors } from '@/constants/theme';
import {
  POOL_TYPE_LABEL,
  poolVolume,
  READING_DOT,
  readingChips,
  STARTERS,
  type Chat,
} from '@/data/askPoolTonic';
import { STATUS_LABEL } from '@/data/readingPoolAndSwimStatusUiLabelsColorsAndIcons';
import type { Pool } from '@/lib/types';
import type { LatestReading } from '@/providers/TestStripProvider';
import { Ionicons } from '@expo/vector-icons';
import { useTranslation } from 'react-i18next';
import { Image, Text, TouchableOpacity, View } from 'react-native';

/** How many readings fit on the pool card. */
const MAX_READING_CHIPS = 4;

type AskWelcomeProps = {
  firstName: string | null;
  pool: Pool | null;
  latestReading: LatestReading | null;
  /** This session's chats, newest first. */
  chats: Chat[];
  /** Ids of the chats waiting for an answer. */
  sendingIds: string[];
  /** Opens one of "Your chats". */
  onOpenChat: (chatId: string) => void;
  /** Starts a new chat with a starter question. */
  onAsk: (question: string) => void;
};

/**
 * Body of the Ask home screen: greeting, the pool answers are based on, this session's chats,
 * starter questions and the safety note.
 */
export default function AskWelcome({
  firstName,
  pool,
  latestReading,
  chats,
  sendingIds,
  onOpenChat,
  onAsk,
}: AskWelcomeProps) {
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

  // A reading that is off becomes the first starter: "My pH is 7.9 (high). What should I do?"
  const offReading = readings.find((reading) => reading.status !== 'ideal');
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
    <View className="gap-4">
      <View>
        <Text accessibilityRole="header" className="text-h2 font-jakarta-extrabold text-brand-navy">
          {firstName ? t('ask.greetingName', { name: firstName }) : t('ask.greeting')}
        </Text>
        <Text className="mt-1.5 text-body font-jakarta text-sub">{pool ? t('ask.intro') : t('ask.introNoPool')}</Text>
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
              <Text className="text-h3 font-jakarta-extrabold text-brand-navy" numberOfLines={1}>
                {pool.pool_name || t('ask.poolFallbackName')}
              </Text>
              {poolFacts ? (
                <Text className="mt-0.5 text-small font-jakarta-semibold text-sub" numberOfLines={1}>
                  {poolFacts}
                </Text>
              ) : null}
            </View>
          </View>

          <View className="ask-pool__divider" />

          {testDate && readings.length > 0 ? (
            <View className="gap-2">
              <Text className="text-small font-jakarta-semibold text-sub">{t('ask.lastTest', { date: testDate })}</Text>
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
            <Text className="text-small font-jakarta text-sub">{t('ask.noTest')}</Text>
          )}
        </View>
      ) : null}

      {chats.length > 0 ? (
        <View>
          <Text accessibilityRole="header" className="mb-2 text-body font-jakarta-bold text-brand-navy">
            {t('ask.yourChats')}
          </Text>
          <View className="card px-4">
            {chats.map((chat, index) => (
              <ChatListItem
                key={chat.id}
                chat={chat}
                sending={sendingIds.includes(chat.id)}
                showDivider={index > 0}
                onPress={() => onOpenChat(chat.id)}
              />
            ))}
          </View>
          <Text className="mt-2 text-small font-jakarta text-sub">{t('ask.chatsNote')}</Text>
        </View>
      ) : null}

      <View>
        <Text accessibilityRole="header" className="mb-2 text-body font-jakarta-bold text-brand-navy">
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
            >
              <View className={`ask-starter__icon ${starter.fromReading ? 'ask-starter__icon--reading' : ''}`}>
                <Ionicons
                  name={starter.icon}
                  size={18}
                  color={starter.fromReading ? '#92400E' : colors.brand.blueDark}
                />
              </View>
              <Text className="ask-starter__label">{starter.text}</Text>
              <Ionicons name="chevron-forward" size={18} color={colors.text.sub} />
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <View className="ask-safety">
        <Ionicons name="shield-checkmark-outline" size={20} color="#92400E" />
        <Text className="ask-safety__text">{t('ask.safety')}</Text>
      </View>
    </View>
  );
}
