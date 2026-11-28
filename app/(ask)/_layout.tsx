import { Stack } from 'expo-router';

/** Ask PoolTonic: the home screen (opened from the dashboard) and one screen per chat. */
export default function AskLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen name="ask" />
      <Stack.Screen name="chat/[chatId]" />
    </Stack>
  );
}
