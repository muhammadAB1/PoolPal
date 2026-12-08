import ProblemRow from '@/components/problems/ProblemRow';
import ProblemsHeader from '@/components/problems/ProblemsHeader';
import { PROBLEM_CATEGORIES, problemsInCategory } from '@/data/problems/categories';
import { Href, useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

/** First page of Solve Visible Problems: the sibling's 15 categories. */
export default function ProblemCategoriesScreen() {
    const router = useRouter();
    const { t } = useTranslation();

    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: '#FFFFFF' }}>
            <ProblemsHeader onBack={() => router.back()} />

            <ScrollView contentContainerStyle={{ paddingBottom: 24 }} showsVerticalScrollIndicator={false}>
                <View className="px-5 pt-4">
                    <Text className="text-h1 font-jakarta-extrabold text-brand-navy">
                        {t('problems_categories_title')}
                    </Text>
                    <Text className="text-body font-jakarta text-sub mt-1">{t('problems_categories_subtitle')}</Text>

                    <View className="mt-6 gap-3">
                        {PROBLEM_CATEGORIES.map((category) => (
                            <ProblemRow
                                key={category.id}
                                title={t(category.labelKey)}
                                subtitle={t('problems_category_count', {
                                    count: problemsInCategory(category.id).length,
                                })}
                                onPress={() => router.push(`/(problems)/category/${category.id}` as Href)}
                            />
                        ))}
                    </View>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
}
