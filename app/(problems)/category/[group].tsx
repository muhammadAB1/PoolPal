import ProblemRow from '@/components/problems/ProblemRow';
import ProblemsHeader from '@/components/problems/ProblemsHeader';
import { PROBLEM_CATEGORIES, problemsInCategory } from '@/data/problems/categories';
import { presentations } from '@/data/problems/engine';
import { text } from '@/data/problems/flow';
import { problemImage } from '@/data/problems/optionImages';
import { Href, useLocalSearchParams, useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

/** The problems inside one category. Tapping one starts its questions. */
export default function ProblemListScreen() {
    const router = useRouter();
    const { t, i18n } = useTranslation();
    const { group } = useLocalSearchParams<{ group: string }>();
    const category = PROBLEM_CATEGORIES.find((item) => item.id === group);

    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: '#FFFFFF' }}>
            <ProblemsHeader onBack={() => router.back()} />

            <ScrollView contentContainerStyle={{ paddingBottom: 24 }} showsVerticalScrollIndicator={false}>
                <View className="px-5 pt-4">
                    <Text className="text-h1 font-jakarta-extrabold text-brand-navy">
                        {category ? t(category.labelKey) : ''}
                    </Text>
                    <Text className="text-body font-jakarta text-sub mt-1">{t('problems_list_subtitle')}</Text>

                    <View className="mt-6 gap-3">
                        {problemsInCategory(group).map((id) => (
                            <ProblemRow
                                key={id}
                                title={text(presentations[id].title, i18n.language)}
                                image={problemImage(id)}
                                onPress={() => router.push(`/(problems)/questions?id=${id}` as Href)}
                            />
                        ))}
                    </View>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
}
