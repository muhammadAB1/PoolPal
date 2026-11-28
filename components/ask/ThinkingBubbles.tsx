import { askImages } from '@/constants/images';
import { colors, shadow } from '@/constants/theme';
import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { AccessibilityInfo, Animated, Easing, Image, View } from 'react-native';

/** Time for one bubble to rise and settle. */
const RISE_MS = 380;
/** Gap between one bubble starting and the next. */
const STAGGER_MS = 150;

/**
 * Shown while PoolTonic is answering: three small bubbles rising one after another,
 * like the bubbles in the PoolTonic logo. Stays still when the phone's "remove animations" is on.
 */
export default function ThinkingBubbles() {
  const { t } = useTranslation();
  const [reduceMotion, setReduceMotion] = useState(false);
  const bubbles = useRef([new Animated.Value(0), new Animated.Value(0), new Animated.Value(0)]).current;

  useEffect(() => {
    void AccessibilityInfo.isReduceMotionEnabled().then(setReduceMotion);
  }, []);

  useEffect(() => {
    if (reduceMotion) return;

    // Every loop lasts the same time, so the three bubbles stay in step.
    const loops = bubbles.map((bubble, index) =>
      Animated.loop(
        Animated.sequence([
          Animated.delay(index * STAGGER_MS),
          Animated.timing(bubble, { toValue: 1, duration: RISE_MS, easing: Easing.out(Easing.cubic), useNativeDriver: true }),
          Animated.timing(bubble, { toValue: 0, duration: RISE_MS, easing: Easing.in(Easing.cubic), useNativeDriver: true }),
          Animated.delay((bubbles.length - 1 - index) * STAGGER_MS + 200),
        ]),
      ),
    );
    loops.forEach((loop) => loop.start());
    return () => loops.forEach((loop) => loop.stop());
  }, [bubbles, reduceMotion]);

  return (
    <View
      className="flex-row items-start gap-2.5"
      accessible
      accessibilityLabel={t('ask.thinking')}
      accessibilityLiveRegion="polite"
    >
      <Image source={askImages.mark} className="ask-avatar" resizeMode="contain" accessible={false} />
      <View
        className="h-11 flex-row items-center gap-1.5 rounded-[20px] rounded-tl-md border border-border-default bg-surface-white px-4"
        style={shadow.card}
      >
        {bubbles.map((bubble, index) => (
          <Animated.View
            key={index}
            style={{
              width: 8,
              height: 8,
              borderRadius: 4,
              backgroundColor: colors.brand.blueDark,
              opacity: reduceMotion ? 0.6 : bubble.interpolate({ inputRange: [0, 1], outputRange: [0.3, 1] }),
              transform: [{ translateY: reduceMotion ? 0 : bubble.interpolate({ inputRange: [0, 1], outputRange: [2, -4] }) }],
            }}
          />
        ))}
      </View>
    </View>
  );
}
