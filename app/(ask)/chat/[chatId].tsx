import AskComposer from '@/components/ask/AskComposer';
import AskTopBar from '@/components/ask/AskTopBar';
import ChatMessageRow from '@/components/ask/ChatMessageRow';
import ThinkingBubbles from '@/components/ask/ThinkingBubbles';
import { colors } from '@/constants/theme';
import { useAsk } from '@/providers/AskProvider';
import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter, type Href } from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Keyboard, KeyboardAvoidingView, ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

/** One Ask PoolTonic chat. Opened from the Ask home screen (app/(ask)/ask.tsx). */
export default function ChatScreen() {
  const { t } = useTranslation();
  const router = useRouter();
  const { chatId } = useLocalSearchParams<{ chatId: string }>();
  const { chats, sendingIds, ask, retry } = useAsk();
  const [draft, setDraft] = useState('');
  const scrollRef = useRef<ScrollView>(null);

  const chat = chats.find((item) => item.id === chatId);
  const sending = chat ? sendingIds.includes(chat.id) : false;

  // Follow-up chips show only under the latest answer, and not while a new one is on its way.
  const lastMessage = chat?.messages[chat.messages.length - 1];
  const suggestionsFor = !sending && lastMessage?.role === 'assistant' ? lastMessage.id : null;

  // Keep the latest message in view when the keyboard opens.
  useEffect(() => {
    const subscription = Keyboard.addListener('keyboardDidShow', () => {
      scrollRef.current?.scrollToEnd({ animated: true });
    });
    return () => subscription.remove();
  }, []);

  const send = (text: string) => {
    if (!chat || !text.trim() || sending) return;
    ask(chat.id, text);
    setDraft('');
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.surface.white }} edges={['top', 'left', 'right', 'bottom']}>
      <KeyboardAvoidingView style={{ flex: 1, backgroundColor: colors.surface.bg }} behavior="padding">
        <AskTopBar fallback={'/ask' as Href} />

        {chat ? (
          <>
            <ScrollView
              ref={scrollRef}
              style={{ flex: 1 }}
              contentContainerStyle={{ paddingHorizontal: 20, paddingTop: 20, paddingBottom: 24, gap: 16 }}
              keyboardShouldPersistTaps="handled"
              keyboardDismissMode="interactive"
              showsVerticalScrollIndicator={false}
              onContentSizeChange={() => scrollRef.current?.scrollToEnd({ animated: true })}
            >
              {chat.messages.map((message) => (
                <ChatMessageRow
                  key={message.id}
                  message={message}
                  showSuggestions={message.id === suggestionsFor}
                  onAsk={send}
                  onRetry={(failed) => retry(chat.id, failed)}
                />
              ))}
              {sending ? <ThinkingBubbles /> : null}
            </ScrollView>

            <AskComposer value={draft} onChangeText={setDraft} onSend={() => send(draft)} sending={sending} />
          </>
        ) : (
          /* The chat is gone, e.g. the app was restarted or the user signed out. */
          <View className="flex-1 items-center justify-center px-8">
            <View className="search-empty__icon">
              <Ionicons name="chatbubbles-outline" size={28} color={colors.brand.blueDark} />
            </View>
            <Text className="search-empty__body mt-4">{t('ask.chatMissing')}</Text>
            <TouchableOpacity
              className="btn btn--secondary btn--sm mt-5 min-h-12"
              activeOpacity={0.8}
              onPress={() => router.replace('/ask' as Href)}
              accessibilityRole="button"
            >
              <Text className="btn__label btn__label--secondary text-body">{t('ask.backToAsk')}</Text>
            </TouchableOpacity>
          </View>
        )}
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
