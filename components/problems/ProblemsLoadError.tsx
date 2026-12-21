import { colors } from '@/constants/colors';
import { useProblems } from '@/providers/ProblemsProvider';
import { Ionicons } from '@expo/vector-icons';
import { useTranslation } from 'react-i18next';
import { Text, TouchableOpacity, View } from 'react-native';

/** Shown when the saved problems could not be read, so a failed read never looks like "no problems". */
export default function ProblemsLoadError() {
    const { t } = useTranslation();
    const { reload } = useProblems();
    return (
        <View className="card flex-row items-center gap-3 px-4 py-3.5" accessibilityRole="alert">
            <Ionicons name="cloud-offline-outline" size={20} color={colors.text.faint} />
            <Text className="flex-1 text-body font-jakarta text-sub">{t('problems_load_error')}</Text>
            <TouchableOpacity onPress={reload} hitSlop={12} accessibilityRole="button">
                <Text className="text-body font-jakarta-bold text-brand-blue-dark">{t('problems_load_retry')}</Text>
            </TouchableOpacity>
        </View>
    );
}
