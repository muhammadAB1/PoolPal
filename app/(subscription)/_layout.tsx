import { Stack } from 'expo-router';

/** Subscriptions: the plans page. Checkout and "you're subscribed" screens will join it later. */
export default function SubscriptionLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen name="plans" />
    </Stack>
  );
}
