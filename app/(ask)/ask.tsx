import AskComposer from '@/components/ask/AskComposer';
import AskTopBar from '@/components/ask/AskTopBar';
import AskWelcome from '@/components/ask/AskWelcome';
import { colors } from '@/constants/theme';
import { getFirstName } from '@/lib/user';
import { useAsk } from '@/providers/AskProvider';
import { useAuth } from '@/providers/AuthProvider';
import { usePool } from '@/providers/PoolProvider';
import { useTestStrips } from '@/providers/TestStripProvider';
import { useRouter, type Href } from 'expo-router';
import { useState } from 'react';
import { KeyboardAvoidingView, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

/**
 * Ask PoolTonic home, opened from the dashboard.
 * Shows the pool answers are based on, this session's chats and starter questions.
 * Asking anything here starts a new chat and opens it (app/(ask)/chat/[chatId].tsx).
 */
export default function AskHomeScreen() {
  const router = useRouter();
  const { name } = useAuth();
  const { pools } = usePool();
  const { latestReading } = useTestStrips();
  const { chats, sendingIds, startChat } = useAsk();
  const [draft, setDraft] = useState('');

  const openChat = (chatId: string) => router.push(`/chat/${chatId}` as Href);

  const ask = (text: string) => {
    const question = text.trim();
    if (!question) return;
    const chatId = startChat(question);
    setDraft('');
    openChat(chatId);
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.surface.white }} edges={['top', 'left', 'right', 'bottom']}>
      <KeyboardAvoidingView style={{ flex: 1, backgroundColor: colors.surface.bg }} behavior="padding">
        <AskTopBar fallback={'/(tabs)/dashboard' as Href} />

        <ScrollView
          style={{ flex: 1 }}
          contentContainerStyle={{ paddingHorizontal: 20, paddingTop: 20, paddingBottom: 24 }}
          keyboardShouldPersistTaps="handled"
          keyboardDismissMode="interactive"
          showsVerticalScrollIndicator={false}
        >
          <AskWelcome
            firstName={getFirstName(name)}
            pool={pools}
            latestReading={latestReading}
            chats={chats}
            sendingIds={sendingIds}
            onOpenChat={openChat}
            onAsk={ask}
          />
        </ScrollView>

        <AskComposer value={draft} onChangeText={setDraft} onSend={() => ask(draft)} sending={false} />
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
