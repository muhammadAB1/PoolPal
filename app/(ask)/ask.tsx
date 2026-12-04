import AskComposer from '@/components/ask/AskComposer';
import AskGreeting from '@/components/ask/AskGreeting';
import AskPlusPanel from '@/components/ask/AskPlusPanel';
import AskTopBar from '@/components/ask/AskTopBar';
import RecentChats from '@/components/ask/RecentChats';
import StarterQuestions from '@/components/ask/StarterQuestions';
import { colors } from '@/constants/theme';
import { NEW_CHAT_ID, RECENT_CHATS_ON_HOME, type ChatSummary } from '@/data/askPoolTonic';
import { fetchChats } from '@/data/askPoolTonicChats';
import { useDeleteChat } from '@/hooks/useDeleteChat';
import { getFirstName, hasPlus } from '@/lib/user';
import { useAuth } from '@/providers/AuthProvider';
import { usePool } from '@/providers/PoolProvider';
import { useTestStrips } from '@/providers/TestStripProvider';
import { Ionicons } from '@expo/vector-icons';
import { useFocusEffect, useRouter, type Href } from 'expo-router';
import { useCallback, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Alert, ScrollView, Text, View } from 'react-native';
import { KeyboardAvoidingView } from 'react-native-keyboard-controller';
import { SafeAreaView } from 'react-native-safe-area-context';

/**
 * Ask PoolTonic home, opened from the dashboard. Top to bottom:
 * greeting and pool details, your newest chats, starter questions, safety note,
 * and the question field that starts a new chat.
 */
export default function AskHomeScreen() {
  const { t } = useTranslation();
  const router = useRouter();
  const { name, plan } = useAuth();
  // Without Plus, the page is a preview: no new chats, but old chats still open.
  const isPlus = hasPlus(plan);
  const { pools, poolId } = usePool();
  const { latestReading } = useTestStrips();

  const [recentChats, setRecentChats] = useState<ChatSummary[] | null>(null);
  const [totalChats, setTotalChats] = useState(0);
  const [loadFailed, setLoadFailed] = useState(false);

  // Chats belong to a pool, so only the selected pool's chats are listed.
  const loadChats = useCallback(async () => {
    if (!poolId) return;
    setLoadFailed(false);
    try {
      const { chats, total } = await fetchChats({ poolId, limit: RECENT_CHATS_ON_HOME });
      setRecentChats(chats);
      setTotalChats(total);
    } catch {
      setLoadFailed(true);
    }
  }, [poolId]);

  // Reload every time this screen shows, so a chat you just had is at the top.
  useFocusEffect(
    useCallback(() => {
      void loadChats();
    }, [loadChats]),
  );

  const confirmDelete = useDeleteChat(() => void loadChats());

  const openChat = (chatId: string) => router.push(`/chat/${chatId}` as Href);

  const startChat = (text: string) => {
    const question = text.trim();
    if (!question) return;
    if (!isPlus) {
      Alert.alert(t('ask.plusTitle'), t('ask.plusBody'), [
        { text: t('ask.notNow'), style: 'cancel' },
        { text: t('ask.seePlans'), onPress: () => router.push('/plans' as Href) },
      ]);
      return;
    }
    router.push(`/chat/${NEW_CHAT_ID}?question=${encodeURIComponent(question)}` as Href);
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.surface.white }} edges={['top', 'left', 'right', 'bottom']}>
      {/* Shrinks the screen to the space above the keyboard, so the input bar rides on top of it. */}
      <KeyboardAvoidingView behavior="padding" style={{ flex: 1, backgroundColor: colors.surface.bg }}>
        <AskTopBar fallback={'/(tabs)/dashboard' as Href} />

        <ScrollView
          style={{ flex: 1 }}
          contentContainerStyle={{ paddingHorizontal: 20, paddingTop: 20, paddingBottom: 24 }}
          keyboardShouldPersistTaps="handled"
          keyboardDismissMode="interactive"
          showsVerticalScrollIndicator={false}
        >
          <View className="gap-5">
            <AskGreeting firstName={getFirstName(name)} pool={pools} latestReading={latestReading} />

            <RecentChats
              chats={recentChats}
              total={totalChats}
              failed={loadFailed}
              onRetry={() => void loadChats()}
              onOpen={openChat}
              onDelete={confirmDelete}
              onSeeAll={() => router.push('/chats' as Href)}
              onSearch={() => router.push('/chats?search=1' as Href)}
            />

            <StarterQuestions pool={pools} latestReading={latestReading} onAsk={startChat} locked={!isPlus} />

            <View className="ask-safety">
              <Ionicons name="shield-checkmark-outline" size={20} color="#92400E" />
              <Text className="ask-safety__text">{t('ask.safety')}</Text>
            </View>
          </View>
        </ScrollView>

        {isPlus ? <AskComposer onSend={startChat} sending={false} /> : <AskPlusPanel />}
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
