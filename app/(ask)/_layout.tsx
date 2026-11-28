import { Stack } from 'expo-router';

/** Ask PoolTonic: home (opened from the dashboard), the full chat list, and one screen per chat. */
export default function AskLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen name="ask" />
      <Stack.Screen name="chats" />
      <Stack.Screen name="chat/[chatId]" />
    </Stack>
  );
}
