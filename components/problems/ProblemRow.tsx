import { colors } from '@/constants/colors';
import { Ionicons } from '@expo/vector-icons';
import { Image, ImageSourcePropType, Text, TouchableOpacity, View } from 'react-native';

type ProblemRowProps = {
    title: string;
    subtitle?: string;
    image?: ImageSourcePropType;
    onPress: () => void;
};

/** Tappable card row used for the category list and the problem list. */
export default function ProblemRow({ title, subtitle, image, onPress }: ProblemRowProps) {
    return (
        <TouchableOpacity onPress={onPress} activeOpacity={0.8} className="card flex-row items-center gap-3 px-4 py-3.5">
            {image ? <Image source={image} className="w-18 h-12 rounded-lg" resizeMode="contain" /> : null}

            <View className="flex-1">
                <Text className="text-body-lg font-jakarta-bold text-charcoal">{title}</Text>
                {subtitle ? <Text className="mt-0.5 text-body font-jakarta text-sub">{subtitle}</Text> : null}
            </View>

            <Ionicons name="chevron-forward" size={16} color={colors.text.faint} />
        </TouchableOpacity>
    );
}
