import ChatListItem from '@/components/ask/ChatListItem';
import { colors } from '@/constants/theme';
import type { ChatSummary } from '@/data/askPoolTonic';
import { Ionicons } from '@expo/vector-icons';
import { useTranslation } from 'react-i18next';
import { Text, TouchableOpacity, View } from 'react-native';

type RecentChatsProps = {
  /** The newest few chats, or null while they load. */
  chats: ChatSummary[] | null;
  /** How many chats the user has in total. */
  total: number;
  /** True when loading failed. */
  failed: boolean;
  onRetry: () => void;
  onOpen: (chatId: string) => void;
  onDelete: (chat: ChatSummary) => void;
  /** Opens the full list ("See all"). */
  onSeeAll: () => void;
  /** Opens the full list with the search field ready to type in. */
  onSearch: () => void;
};

/**
 * "Your chats" on the Ask home screen: the newest few chats, a search button and "See all".
 * However many chats there are, home only ever shows a few; the rest live on the chats screen.
 * With no chats yet, it says where they will appear.
 */
export default function RecentChats({
  chats,
  total,
  failed,
  onRetry,
  onOpen,
  onDelete,
  onSeeAll,
  onSearch,
}: RecentChatsProps) {
  const { t } = useTranslation();
  const hasMore = total > (chats?.length ?? 0);

  return (
    <View>
      <View className="mb-2 min-h-11 flex-row items-center justify-between gap-3">
        <Text accessibilityRole="header" className="text-[15px] leading-[21px] font-jakarta-bold text-brand-navy">
          {t('ask.yourChats')}
        </Text>
        {hasMore ? (
          <TouchableOpacity
            className="ask-search-btn"
            activeOpacity={0.7}
            onPress={onSearch}
            accessibilityRole="button"
            accessibilityLabel={t('ask.searchChats')}
          >
            <Ionicons name="search" size={16} color={colors.brand.navy} />
            <Text className="ask-search-btn__label">{t('ask.search')}</Text>
          </TouchableOpacity>
        ) : null}
      </View>

      <View className="card px-4">
        {chats === null ? (
          failed ? (
            /* Couldn't load: say so, and offer the one fix */
            <View className="flex-row items-center gap-3 py-4">
              <Text className="min-w-0 flex-1 text-[13.5px] leading-[19px] font-jakarta-semibold text-charcoal">
                {t('ask.loadError')}
              </Text>
              <TouchableOpacity
                className="btn btn--secondary btn--sm min-h-11"
                activeOpacity={0.8}
                onPress={onRetry}
                accessibilityRole="button"
              >
                <Text className="btn__label btn__label--secondary text-body">{t('ask.tryAgain')}</Text>
              </TouchableOpacity>
            </View>
          ) : (
            /* Loading: grey placeholder rows the same height as real ones */
            <View accessible accessibilityLabel={t('ask.loadingChats')}>
              {[0, 1, 2].map((index) => (
                <View
                  key={index}
                  className={`ask-chat-row ${index > 0 ? 'border-t border-border-default' : ''}`}
                  importantForAccessibility="no-hide-descendants"
                >
                  <View className="flex-1 gap-2">
                    <View className="ask-skeleton h-3.5 w-3/4" />
                    <View className="ask-skeleton h-3 w-1/2" />
                  </View>
                </View>
              ))}
            </View>
          )
        ) : chats.length === 0 ? (
          /* No chats yet: say where they'll appear */
          <View className="ask-chat-row" accessible>
            <View className="ask-starter__icon">
              <Ionicons name="chatbubbles-outline" size={18} color={colors.brand.blueDark} />
            </View>
            <View className="min-w-0 flex-1">
              <Text className="ask-chat-row__title">{t('ask.noChatsTitle')}</Text>
              <Text className="ask-chat-row__preview">{t('ask.noChats')}</Text>
            </View>
          </View>
        ) : (
          <>
            {chats.map((chat, index) => (
              <ChatListItem
                key={chat.id}
                chat={chat}
                showDivider={index > 0}
                onPress={() => onOpen(chat.id)}
                onLongPress={() => onDelete(chat)}
              />
            ))}
            {hasMore ? (
              <TouchableOpacity
                className="ask-see-all"
                activeOpacity={0.7}
                onPress={onSeeAll}
                accessibilityRole="button"
              >
                <Text className="ask-see-all__label">{t('ask.seeAll', { number: total })}</Text>
                <Ionicons name="chevron-forward" size={18} color="#285C66" />
              </TouchableOpacity>
            ) : null}
          </>
        )}
      </View>
    </View>
  );
}
