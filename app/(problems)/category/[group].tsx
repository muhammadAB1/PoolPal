import InfoModal from '@/components/InfoModal';
import ProblemRow from '@/components/problems/ProblemRow';
import ProblemsHeader from '@/components/problems/ProblemsHeader';
import { PROBLEM_CATEGORIES, problemsInCategory } from '@/data/problems/categories';
import { presentations } from '@/data/problems/engine';
import { text } from '@/data/problems/flow';
import { problemImage } from '@/data/problems/optionImages';
import { hasPlus } from '@/lib/user';
import { useAuth } from '@/providers/AuthProvider';
import { useProblems } from '@/providers/ProblemsProvider';
import { Href, useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

/** The problems inside one category. Tapping one starts its questions, if the plan allows a new problem. */
export default function ProblemListScreen() {
    const router = useRouter();
    const { t, i18n } = useTranslation();
    const { group } = useLocalSearchParams<{ group: string }>();
    const category = PROBLEM_CATEGORIES.find((item) => item.id === group);
    const { plan } = useAuth();
    const { limitReached, openCases, resume } = useProblems();
    const openCase = (id: string) => openCases.find((row) => row.problem_id === id);
    const [limitShown, setLimitShown] = useState(false);

    function openProblem(id: string) {
        // A problem already open on this pool reopens (one open case per problem); a new one needs room in the plan.
        const saved = openCase(id);
        if (saved) return resume(saved);
        if (limitReached) return setLimitShown(true);
        router.push(`/(problems)/questions?id=${id}` as Href);
    }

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
                                subtitle={openCase(id) ? t('problems_resume_check') : undefined}
                                image={problemImage(id)}
                                onPress={() => openProblem(id)}
                            />
                        ))}
                    </View>
                </View>
            </ScrollView>

            <InfoModal
                visible={limitShown}
                title={t('problems_limit_title')}
                message={t(hasPlus(plan) ? 'problems_limit_plus' : 'problems_limit_free')}
                onClose={() => setLimitShown(false)}
            />
        </SafeAreaView>
    );
}
