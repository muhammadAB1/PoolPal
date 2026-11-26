import { Stack } from 'expo-router';

/** Learn screens opened from the Learn tab (chapter, lesson, lesson complete). */
export default function LearnLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen name="chapter/[chapterId]" />
      <Stack.Screen name="lesson/[lessonId]" />
      <Stack.Screen name="complete/[lessonId]" />
    </Stack>
  );
}
