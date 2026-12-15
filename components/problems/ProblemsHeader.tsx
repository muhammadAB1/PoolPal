import PoolTonicLogo from '@/components/PoolTonicLogo';
import { icons } from '@/constants/images';
import { colors } from '@/constants/theme';
import { Ionicons } from '@expo/vector-icons';
import { Href, useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { Image, Text, TouchableOpacity, View } from 'react-native';

type ProblemsHeaderProps = {
    onBack: () => void;
    /** Optional text on the right, such as the step number. */
    rightLabel?: string;
    /** Shows ✕ on the right: straight to the dashboard (the case is already saved). */
    closable?: boolean;
};

/** Back button, logo and optional step label shared by the Solve Visible Problems screens. */
export default function ProblemsHeader({ onBack, rightLabel, closable = false }: ProblemsHeaderProps) {
    const router = useRouter();
    const { t } = useTranslation();
    return (
        <View className="flex-row items-center px-5 pt-2">
            <View className="w-16">
                <TouchableOpacity
                    className="w-10 h-10 rounded-full bg-surface-white border border-border-default items-center justify-center"
                    onPress={onBack}
                    activeOpacity={0.7}
                >
                    <Image source={icons.backArrow} className="w-5 h-5" resizeMode="contain" />
                </TouchableOpacity>
            </View>

            <View className="flex-1 items-center">
                <PoolTonicLogo width={152} height={43} />
            </View>

            {closable ? (
                <View className="w-16 items-end">
                    <TouchableOpacity
                        className="w-10 h-10 rounded-full bg-surface-white border border-border-default items-center justify-center"
                        onPress={() => router.navigate('/(tabs)/dashboard' as Href)}
                        activeOpacity={0.7}
                        accessibilityRole="button"
                        accessibilityLabel={t('common_close')}
                    >
                        <Ionicons name="close" size={20} color={colors.brand.navy} />
                    </TouchableOpacity>
                </View>
            ) : (
                <Text className="w-16 text-right text-small font-jakarta text-sub">{rightLabel}</Text>
            )}
        </View>
    );
}
