import InfoModal from '@/components/InfoModal';
import ProblemRow from '@/components/problems/ProblemRow';
import ProblemsHeader from '@/components/problems/ProblemsHeader';
import ProblemsLoadError from '@/components/problems/ProblemsLoadError';
import ProblemsLoadingBar from '@/components/problems/ProblemsLoadingBar';
import { presentations, problemEntryScreens, unsureEntryChoice, type EntryOption } from '@/data/problems/engine';
import { text } from '@/data/problems/flow';
import { colors } from '@/constants/colors';
import { pictureImage, problemImage } from '@/data/problems/optionImages';
import { hasPlus } from '@/lib/user';
import { useAuth } from '@/providers/AuthProvider';
import { useProblems } from '@/providers/ProblemsProvider';
import { Ionicons } from '@expo/vector-icons';
import { Href, useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

/** "What are you noticing in your pool?" and its follow-up screens (sibling problem-entry.js). */
export default function ProblemEntryScreen() {
    const router = useRouter();
    const { t, i18n } = useTranslation();
    // Not named `screen`: React Navigation reserves that param and drops it.
    const { entry: screen = 'start' } = useLocalSearchParams<{ entry?: string }>();
    const page = problemEntryScreens[screen] ?? problemEntryScreens.start;
    const isStart = screen === 'start';
    const { plan } = useAuth();
    const { limitReached, openCases, loadState, resume } = useProblems();
    const openCase = (id?: string) => openCases.find((row) => row.problem_id === id);
    /** This pool's open problems, newest first, offered as "Continue where you left off" (at most 5 on any plan). */
    const continuing = isStart && loadState === 'ready' ? openCases : [];
    const [modal, setModal] = useState<'limit' | 'credits' | null>(null);
    const unsure = { ...unsureEntryChoice, visual: page.unsureVisual ?? unsureEntryChoice.visual };

    function open({ id, route = '' }: EntryOption) {
        if (id) {
            // A problem already open on this pool reopens (one open case per problem); a new one needs room in the plan.
            const saved = openCase(id);
            if (saved) return resume(saved);
            if (limitReached) return setModal('limit');
            return router.push(`/(problems)/questions?id=${id}&from=${screen}` as Href);
        }
        // 'problems/green' → next screen, 'problems/browse' → all categories, 'problems/browse/salt' → one category.
        const [, next, group] = route.split('/');
        if (next !== 'browse') router.push(`/(problems)/notice?entry=${next}` as Href);
        else router.push((group ? `/(problems)/category/${group}` : '/(problems)/categories') as Href);
    }

    const row = (option: EntryOption) => (
        <ProblemRow
            key={option.label.en}
            title={text(option.label, i18n.language)}
            subtitle={openCase(option.id) ? t('problems_resume_check') : undefined}
            image={pictureImage({ src: option.visual.src, art: option.visual.diagram })}
            onPress={() => open(option)}
        />
    );

    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: '#FFFFFF' }}>
            <ProblemsHeader onBack={() => router.back()} />
            {isStart && loadState === 'loading' ? <ProblemsLoadingBar /> : null}

            <ScrollView contentContainerStyle={{ paddingBottom: 24 }} showsVerticalScrollIndicator={false}>
                <View className="px-5 pt-4">
                    <Text className="text-h1 font-jakarta-extrabold text-brand-navy">{text(page.title, i18n.language)}</Text>

                    {isStart && (
                        <TouchableOpacity
                            onPress={() => router.push('/(problems)/categories' as Href)}
                            activeOpacity={0.8}
                            accessibilityRole="button"
                            className="btn btn--outline mt-4 gap-2"
                        >
                            <Ionicons name="grid-outline" size={18} color={colors.brand.blue} />
                            <Text className="btn__label btn__label--outline">{t('problems_entry_browse')}</Text>
                        </TouchableOpacity>
                    )}

                    {isStart && loadState === 'error' ? (
                        <View className="mt-6">
                            <ProblemsLoadError />
                        </View>
                    ) : null}

                    {continuing.length > 0 ? (
                        <View className="mt-6 gap-2">
                            <Text className="text-body font-jakarta-bold text-sub">{t('problems_continue_title')}</Text>
                            {continuing.map((row) => (
                                <ProblemRow
                                    key={row.id}
                                    title={text(presentations[row.problem_id].title, i18n.language)}
                                    subtitle={t('problems_continue_steps', { count: row.completed_steps.length })}
                                    image={problemImage(row.problem_id)}
                                    onPress={() => resume(row)}
                                />
                            ))}
                        </View>
                    ) : null}

                    {page.options && <View className="mt-6 gap-3">{[...page.options, ...(isStart ? [unsure] : [])].map(row)}</View>}

                    {page.groups?.map((group) => (
                        <View key={group.title.en} className="mt-6 gap-3">
                            <Text className="text-h3 font-jakarta-extrabold text-brand-navy">{text(group.title, i18n.language)}</Text>
                            {group.options.map(row)}
                        </View>
                    ))}

                    {!isStart && <View className="mt-6">{row(unsure)}</View>}

                    {isStart && (
                        <TouchableOpacity onPress={() => setModal('credits')} hitSlop={12} accessibilityRole="button" className="mt-6 self-center">
                            <Text className="text-body font-jakarta text-sub underline">{t('problems_entry_credits')}</Text>
                        </TouchableOpacity>
                    )}
                </View>
            </ScrollView>

            <InfoModal
                visible={modal !== null}
                title={t(modal === 'credits' ? 'problems_entry_credits' : 'problems_limit_title')}
                message={t(modal === 'credits' ? 'problems_entry_credits_text' : hasPlus(plan) ? 'problems_limit_plus' : 'problems_limit_free')}
                onClose={() => setModal(null)}
            />
        </SafeAreaView>
    );
}
