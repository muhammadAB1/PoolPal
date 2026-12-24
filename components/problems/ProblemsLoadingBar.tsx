import { colors } from '@/constants/colors';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { View } from 'react-native';
import Animated, { Easing, useAnimatedStyle, useSharedValue, withRepeat, withTiming } from 'react-native-reanimated';

/** Thin bar under the header while the saved problems load, so the screen never looks empty or stuck. */
export default function ProblemsLoadingBar() {
    const { t } = useTranslation();
    const [width, setWidth] = useState(0);
    const progress = useSharedValue(0);

    // One segment slides across the track, over and over, until the read finishes.
    useEffect(() => {
        progress.value = withRepeat(withTiming(1, { duration: 1100, easing: Easing.inOut(Easing.quad) }), -1, false);
    }, [progress]);

    const slide = useAnimatedStyle(() => ({
        transform: [{ translateX: -width * 0.4 + progress.value * width * 1.4 }],
    }));

    return (
        <View
            className="h-1 w-full overflow-hidden bg-surface-soft-aqua"
            onLayout={(event) => setWidth(event.nativeEvent.layout.width)}
            accessibilityRole="progressbar"
            accessibilityLabel={t('problems_loading')}
        >
            <Animated.View style={[{ width: width * 0.4, height: '100%', borderRadius: 2, backgroundColor: colors.brand.blue }, slide]} />
        </View>
    );
}
