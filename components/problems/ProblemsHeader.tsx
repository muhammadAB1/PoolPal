import PoolTonicLogo from '@/components/PoolTonicLogo';
import { icons } from '@/constants/images';
import { Image, Text, TouchableOpacity, View } from 'react-native';

type ProblemsHeaderProps = {
    onBack: () => void;
    /** Optional text on the right, such as the step number. */
    rightLabel?: string;
};

/** Back button, logo and optional step label shared by the Solve Visible Problems screens. */
export default function ProblemsHeader({ onBack, rightLabel }: ProblemsHeaderProps) {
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

            <Text className="w-16 text-right text-small font-jakarta text-sub">{rightLabel}</Text>
        </View>
    );
}
