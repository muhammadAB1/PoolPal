import { useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';
import { Keyboard, LayoutAnimation, Platform, type KeyboardEvent } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

/**
 * How far to lift the bottom of a screen (e.g. its input bar) while the keyboard is open. 0 when closed.
 *
 * Used instead of React Native's KeyboardAvoidingView, which on Android can leave the input bar
 * raised after the keyboard closes, for example when the keyboard was opened on another screen
 * (the chat search) while this one was underneath.
 *
 * It only listens while its screen is the one showing, and checks the keyboard again on return.
 * Use it as the bottom padding of the screen's main View, inside a SafeAreaView that includes the bottom edge.
 */
export function useKeyboardLift() {
  const insets = useSafeAreaInsets();
  const [keyboardHeight, setKeyboardHeight] = useState(0);

  useFocusEffect(
    useCallback(() => {
      // Back on this screen: start from the keyboard as it is right now.
      setKeyboardHeight(Keyboard.isVisible() ? (Keyboard.metrics()?.height ?? 0) : 0);

      // iOS tells us just before the keyboard moves (so we can move with it); Android just after.
      const showEvent = Platform.OS === 'ios' ? 'keyboardWillShow' : 'keyboardDidShow';
      const hideEvent = Platform.OS === 'ios' ? 'keyboardWillHide' : 'keyboardDidHide';

      const animateLikeKeyboard = (event: KeyboardEvent) => {
        if (Platform.OS === 'ios' && event.duration) {
          LayoutAnimation.configureNext({ duration: event.duration, update: { type: 'keyboard' } });
        }
      };

      const show = Keyboard.addListener(showEvent, (event) => {
        animateLikeKeyboard(event);
        setKeyboardHeight(event.endCoordinates.height);
      });
      const hide = Keyboard.addListener(hideEvent, (event) => {
        animateLikeKeyboard(event);
        setKeyboardHeight(0);
      });

      return () => {
        show.remove();
        hide.remove();
      };
    }, []),
  );

  // The SafeAreaView already pads the bottom by the home-indicator / navigation-bar space,
  // so only the part of the keyboard above that is needed. (Android's height already leaves it out.)
  return Platform.OS === 'ios' ? Math.max(keyboardHeight - insets.bottom, 0) : keyboardHeight;
}
