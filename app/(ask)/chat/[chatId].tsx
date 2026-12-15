import AskComposer from '@/components/ask/AskComposer';
import AskPlusPanel from '@/components/ask/AskPlusPanel';
import AskTopBar from '@/components/ask/AskTopBar';
import ChatMessageRow from '@/components/ask/ChatMessageRow';
import ThinkingBubbles from '@/components/ask/ThinkingBubbles';
import { colors } from '@/constants/theme';
import { askContext, NEW_CHAT_ID, newMessageId, type ChatMessage } from '@/data/askPoolTonic';
import { askPoolTonic, fetchChat } from '@/data/askPoolTonicChats';
import { hasPlus } from '@/lib/user';
import { useAuth } from '@/providers/AuthProvider';
import { usePool } from '@/providers/PoolProvider';
import { useTestStrips } from '@/providers/TestStripProvider';
import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter, type Href } from 'expo-router';
import { useCallback, useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ActivityIndicator, FlatList, Text, TouchableOpacity, View } from 'react-native';
import { KeyboardAvoidingView } from 'react-native-keyboard-controller';
import { SafeAreaView } from 'react-native-safe-area-context';

type LoadStatus = 'loading' | 'ready' | 'missing' | 'error';

/**
 * One Ask PoolTonic chat.
 * - /chat/<id> opens a saved chat.
 * - /chat/new?question=... starts a new chat with that question (from Ask home).
 */
export default function ChatScreen() {
  const { t, i18n } = useTranslation();
  const router = useRouter();
  const params = useLocalSearchParams<{ chatId: string; question?: string }>();
  const { pools, poolId } = usePool();
  // Without Plus, a chat opens read-only: no input bar and no follow-up chips.
  const isPlus = hasPlus(useAuth().plan);
  const { latestReading, loadAllReadings } = useTestStrips();
  const language = i18n.language.startsWith('es') ? 'es' : 'en';
  const isNew = params.chatId === NEW_CHAT_ID;

  // A new chat has no id until its first answer is saved.
  const [chatId, setChatId] = useState<string | null>(isNew ? null : params.chatId);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [status, setStatus] = useState<LoadStatus>(isNew ? 'ready' : 'loading');
  const [loadAttempt, setLoadAttempt] = useState(0);
  const [sending, setSending] = useState(false);
  /** The answer written so far while it streams in. */
  const [streamText, setStreamText] = useState('');
  /** What happens after the text is written, e.g. 'products' while shop products are found. */
  const [stage, setStage] = useState<string | null>(null);

  // Open a saved chat (and again on "Try again").
  useEffect(() => {
    if (isNew) return;
    let active = true;
    setStatus('loading');
    fetchChat(params.chatId)
      .then((chat) => {
        if (!active) return;
        if (chat) {
          setMessages(chat.messages);
          setStatus('ready');
        } else {
          setStatus('missing');
        }
      })
      .catch(() => {
        if (active) setStatus('error');
      });
    return () => {
      active = false;
    };
  }, [isNew, params.chatId, loadAttempt]);

  /** Asks PoolTonic one question and adds the answer, or marks the question "Not sent". */
  const requestAnswer = useCallback(
    async (question: ChatMessage, currentChatId: string | null) => {
      setSending(true);
      try {
        if (!poolId) throw new Error('No pool selected');
        // Cached after the first question, so later questions don't fetch again.
        const allReadings = await loadAllReadings();
        const result = await askPoolTonic({
          chatId: currentChatId,
          poolId,
          question: question.text,
          // Every message on screen, without this question or ones that never sent.
          history: messages
            .filter((message) => !message.failed && message.id !== question.id)
            .map((message) => ({ role: message.role, text: message.text })),
          language,
          // The readings, ideal ranges and treatment plan the app shows, so the answer matches them.
          context: askContext(pools, latestReading, allReadings),
        }, setStreamText, setStage);
        setChatId(result.chatId);
        setMessages((current) => [...current, result.answer]);
      } catch {
        setMessages((current) =>
          current.map((message) => (message.id === question.id ? { ...message, failed: true } : message)),
        );
      } finally {
        setSending(false);
        setStreamText('');
        setStage(null);
      }
    },
    [messages, poolId, pools, latestReading, loadAllReadings, language],
  );

  // A new chat sends the question it was opened with, once.
  const firstQuestion = isNew ? params.question?.trim() : undefined;
  const askedFirst = useRef(false);
  useEffect(() => {
    if (!firstQuestion || askedFirst.current || !isPlus) return;
    askedFirst.current = true;
    const message: ChatMessage = { id: newMessageId(), role: 'user', text: firstQuestion };
    setMessages([message]);
    void requestAnswer(message, null);
  }, [firstQuestion, isPlus, requestAnswer]);

  const ask = (text: string) => {
    const question = text.trim();
    if (!question || sending) return;
    const message: ChatMessage = { id: newMessageId(), role: 'user', text: question };
    setMessages((current) => [...current, message]);
    void requestAnswer(message, chatId);
  };

  // A failed question moves to the bottom so its answer lands right under it.
  const retry = (failed: ChatMessage) => {
    if (sending) return;
    const message: ChatMessage = { ...failed, failed: false };
    setMessages((current) => [...current.filter((item) => item.id !== failed.id), message]);
    void requestAnswer(message, chatId);
  };

  // Follow-up chips show only under the latest answer, and not while a new one is on its way.
  const lastMessage = messages[messages.length - 1];
  const suggestionsFor = isPlus && !sending && lastMessage?.role === 'assistant' ? lastMessage.id : null;

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.surface.white }} edges={['top', 'left', 'right', 'bottom']}>
      {/* Shrinks the screen to the space above the keyboard, so the input bar rides on top of it. */}
      <KeyboardAvoidingView behavior="padding" style={{ flex: 1, backgroundColor: colors.surface.bg }}>
        <AskTopBar fallback={'/ask' as Href} />

        {status === 'ready' ? (
          <>
            {/*
              Inverted: the list starts at the bottom, so the newest message is in view when the chat
              opens, when an answer arrives and when the keyboard opens. Only messages on screen are drawn,
              so long chats stay smooth. The data is reversed to match, and the top/bottom padding swap.
            */}
            <FlatList
              inverted
              data={[...messages].reverse()}
              keyExtractor={(message) => message.id}
              renderItem={({ item }) => (
                <ChatMessageRow
                  message={item}
                  showSuggestions={item.id === suggestionsFor}
                  onAsk={ask}
                  onRetry={retry}
                />
              )}
              ItemSeparatorComponent={() => <View className="h-4" />}
              // The header of an inverted list sits at the bottom, under the newest message.
              ListHeaderComponent={
                sending ? (
                  <View className={messages.length > 0 ? 'pt-4' : ''}>
                    {/* The answer as it streams in, or the thinking dots until its first words arrive. */}
                    {streamText ? (
                      <ChatMessageRow
                        message={{ id: 'streaming', role: 'assistant', text: streamText }}
                        showSuggestions={false}
                        onAsk={ask}
                        onRetry={retry}
                      />
                    ) : (
                      <ThinkingBubbles />
                    )}
                    {/* What happens after the text, e.g. matching shop products are being found. */}
                    {stage === 'products' || (stage === 'search' && !streamText) ? (
                      <View className="ask-stage" accessibilityLiveRegion="polite">
                        <ActivityIndicator size="small" color={colors.brand.blue} />
                        <Text className="ask-stage__text">
                          {t(stage === 'products' ? 'ask.findingProducts' : 'ask.searching')}
                        </Text>
                      </View>
                    ) : null}
                  </View>
                ) : null
              }
              style={{ flex: 1 }}
              contentContainerStyle={{ paddingHorizontal: 20, paddingTop: 24, paddingBottom: 20 }}
              keyboardShouldPersistTaps="handled"
              keyboardDismissMode="interactive"
              showsVerticalScrollIndicator={false}
            />

            {isPlus ? <AskComposer onSend={ask} sending={sending} /> : <AskPlusPanel />}
          </>
        ) : status === 'loading' ? (
          <View className="flex-1 items-center justify-center">
            <ActivityIndicator color={colors.brand.blue} accessibilityLabel={t('ask.loadingChat')} />
          </View>
        ) : (
          /* Deleted, or couldn't load */
          <View className="search-empty flex-1">
            <View className="search-empty__icon">
              <Ionicons
                name={status === 'error' ? 'cloud-offline-outline' : 'chatbubbles-outline'}
                size={28}
                color={colors.brand.blueDark}
              />
            </View>
            <Text className="ask-empty__body">{t(status === 'error' ? 'ask.loadChatError' : 'ask.chatMissing')}</Text>
            <TouchableOpacity
              className="btn btn--secondary btn--sm mt-5 min-h-12"
              activeOpacity={0.8}
              onPress={() => (status === 'error' ? setLoadAttempt((count) => count + 1) : router.replace('/ask' as Href))}
              accessibilityRole="button"
            >
              <Text className="btn__label btn__label--secondary">
                {t(status === 'error' ? 'ask.tryAgain' : 'ask.backToAsk')}
              </Text>
            </TouchableOpacity>
          </View>
        )}
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
