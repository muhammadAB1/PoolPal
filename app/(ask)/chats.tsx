import AskTopBar from '@/components/ask/AskTopBar';
import ChatListItem from '@/components/ask/ChatListItem';
import { colors, fontFamily, shadow } from '@/constants/theme';
import { chatSections, type ChatSummary } from '@/data/askPoolTonic';
import { fetchChats } from '@/data/askPoolTonicChats';
import { useDeleteChat } from '@/hooks/useDeleteChat';
import { usePool } from '@/providers/PoolProvider';
import { Ionicons } from '@expo/vector-icons';
import { useFocusEffect, useLocalSearchParams, useRouter, type Href } from 'expo-router';
import { useCallback, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  ActivityIndicator,
  Keyboard,
  SectionList,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  type ScrollViewProps,
} from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-controller';
import { SafeAreaView } from 'react-native-safe-area-context';

/** Wait this long after the last keystroke before searching. */
const SEARCH_DELAY_MS = 250;

/** Lets the chat list scroll to the last chat while the keyboard is open. */
const renderKeyboardAwareScroll = (props: ScrollViewProps) => <KeyboardAwareScrollView {...props} />;

/**
 * Every Ask PoolTonic chat, newest first, grouped Today / Yesterday / This week / Older,
 * with search across questions and answers. Opened from "See all" or the search button on Ask home.
 */
export default function AllChatsScreen() {
  const { t } = useTranslation();
  const router = useRouter();
  const { search } = useLocalSearchParams<{ search?: string }>();
  const { poolId } = usePool();

  const [query, setQuery] = useState('');
  const [chats, setChats] = useState<ChatSummary[] | null>(null);
  const [loadFailed, setLoadFailed] = useState(false);
  // Bumped to load the list again: when the screen shows, after a delete, or on "Try again".
  const [reloadCount, setReloadCount] = useState(0);
  const reload = useCallback(() => setReloadCount((count) => count + 1), []);

  useFocusEffect(reload);

  const trimmedQuery = query.trim();

  useEffect(() => {
    if (!poolId) return;
    let active = true;
    const timer = setTimeout(
      async () => {
        try {
          const result = await fetchChats({ poolId, query: trimmedQuery });
          if (!active) return;
          setChats(result.chats);
          setLoadFailed(false);
        } catch {
          if (active) setLoadFailed(true);
        }
      },
      trimmedQuery ? SEARCH_DELAY_MS : 0,
    );
    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, [poolId, trimmedQuery, reloadCount]);

  const confirmDelete = useDeleteChat(reload);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.surface.white }} edges={['top', 'left', 'right', 'bottom']}>
      <View style={{ flex: 1, backgroundColor: colors.surface.bg }}>
        <AskTopBar fallback={'/ask' as Href} title={t('ask.yourChats')} subtitle={t('ask.allChatsSubtitle')} />

        {/* Search stays put above the list */}
        <View className="px-5 pb-1 pt-4">
          <View className="search-field" style={shadow.card}>
            <Ionicons name="search" size={20} color={colors.text.sub} />
            <TextInput
              value={query}
              onChangeText={setQuery}
              placeholder={t('ask.searchChats')}
              placeholderTextColor={colors.text.sub}
              selectionColor={colors.brand.blue}
              cursorColor={colors.brand.blueDark}
              accessibilityLabel={t('ask.searchChats')}
              autoFocus={search === '1'}
              autoCorrect={false}
              returnKeyType="search"
              style={{
                flex: 1,
                height: '100%',
                padding: 0,
                fontFamily: fontFamily.regular,
                fontSize: 15,
                color: colors.text.charcoal,
              }}
            />
            {query ? (
              <TouchableOpacity
                onPress={() => setQuery('')}
                hitSlop={12}
                accessibilityRole="button"
                accessibilityLabel={t('ask.clearSearch')}
              >
                <Ionicons name="close-circle" size={20} color={colors.text.faint} />
              </TouchableOpacity>
            ) : null}
          </View>
        </View>

        {chats === null ? (
          loadFailed ? (
            <View className="search-empty">
              <View className="search-empty__icon">
                <Ionicons name="cloud-offline-outline" size={28} color={colors.brand.blueDark} />
              </View>
              <Text className="ask-empty__body">{t('ask.loadError')}</Text>
              <TouchableOpacity
                className="btn btn--secondary btn--sm mt-5 min-h-12"
                activeOpacity={0.8}
                onPress={reload}
                accessibilityRole="button"
              >
                <Text className="btn__label btn__label--secondary">{t('ask.tryAgain')}</Text>
              </TouchableOpacity>
            </View>
          ) : (
            <View className="items-center pt-12">
              <ActivityIndicator color={colors.brand.blue} accessibilityLabel={t('ask.loadingChats')} />
            </View>
          )
        ) : (
          <SectionList
            sections={chatSections(chats)}
            keyExtractor={(chat) => chat.id}
            stickySectionHeadersEnabled={false}
            // Scrolling keeps the keyboard open; tapping empty space or opening a chat closes it.
            keyboardShouldPersistTaps="handled"
            renderScrollComponent={renderKeyboardAwareScroll}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 32, flexGrow: 1 }}
            renderSectionHeader={({ section }) => (
              <Text accessibilityRole="header" className="ask-section-label">
                {t(`ask.sections.${section.key}`)}
              </Text>
            )}
            renderItem={({ item, index, section }) => (
              /* Each group is one card: round the first and last rows */
              <View
                className={`ask-list-card ${index === 0 ? 'ask-list-card--first' : ''} ${
                  index === section.data.length - 1 ? 'ask-list-card--last' : ''
                }`}
              >
                <ChatListItem
                  chat={item}
                  showDivider={index > 0}
                  onPress={() => {
                    Keyboard.dismiss();
                    router.push(`/chat/${item.id}` as Href);
                  }}
                  onLongPress={() => confirmDelete(item)}
                />
              </View>
            )}
            ListEmptyComponent={
              trimmedQuery ? (
                <View className="search-empty">
                  <View className="search-empty__icon">
                    <Ionicons name="search-outline" size={28} color={colors.brand.blueDark} />
                  </View>
                  <Text className="ask-empty__title">{t('ask.noMatchesTitle', { query: trimmedQuery })}</Text>
                  <Text className="ask-empty__body">{t('ask.noMatches')}</Text>
                  <TouchableOpacity
                    className="btn btn--secondary btn--sm mt-5 min-h-12"
                    activeOpacity={0.8}
                    onPress={() => setQuery('')}
                    accessibilityRole="button"
                  >
                    <Text className="btn__label btn__label--secondary">{t('ask.clearSearch')}</Text>
                  </TouchableOpacity>
                </View>
              ) : (
                <View className="search-empty">
                  <View className="search-empty__icon">
                    <Ionicons name="chatbubbles-outline" size={28} color={colors.brand.blueDark} />
                  </View>
                  <Text className="ask-empty__title">{t('ask.noChatsTitle')}</Text>
                  <Text className="ask-empty__body">{t('ask.noChats')}</Text>
                </View>
              )
            }
            ListFooterComponent={
              chats.length > 0 ? (
                <Text className="mt-4 text-center text-[13.5px] leading-[19px] font-jakarta text-sub">{t('ask.deleteTip')}</Text>
              ) : null
            }
          />
        )}
      </View>
    </SafeAreaView>
  );
}
