import OptionBar from '@/components/problems/OptionBar';
import ProblemsHeader from '@/components/problems/ProblemsHeader';
import { colors } from '@/constants/theme';
import { presentations } from '@/data/problems/engine';
import { text } from '@/data/problems/flow';
import { supabase } from '@/lib/Supabase';
import { useProblems } from '@/providers/ProblemsProvider';
import { Ionicons } from '@expo/vector-icons';
import { Href, Redirect, useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ActivityIndicator, ScrollView, Text, TouchableOpacity, View } from 'react-native';
import Animated, { Easing, FadeInDown, ZoomIn } from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';

/** The sibling's three outcomes (issue-management.js issueConfirmation). */
const OUTCOMES = ['resolved', 'still', 'working'] as const;
type Outcome = (typeof OUTCOMES)[number];

const easeOut = Easing.out(Easing.exp);

/**
 * "Has the problem been resolved?" (visible-view.js verify / closed).
 * Saves the answer on the case row; "resolved" also sets completed_at and closes it.
 */
export default function ProblemVerifyScreen() {
    const router = useRouter();
    /** Opened from the result page (one screen less behind it than from the plan). */
    const { from } = useLocalSearchParams<{ from?: string }>();
    const { t, i18n } = useTranslation();
    const { problemCase, setProblemCase, setAnswersRequested, setOpenCases, setResolvedCases } = useProblems();
    const [outcome, setOutcome] = useState<Outcome | null>(null);
    const [closed, setClosed] = useState(false);
    const [saving, setSaving] = useState(false);
    /** The last save failed: the problem stays open and Save can be tapped again. */
    const [saveError, setSaveError] = useState(false);

    if (!problemCase) return <Redirect href={'/(problems)/categories' as Href} />;

    const problem = text(presentations[problemCase.id].title, i18n.language);

    async function handleSave() {
        const caseId = problemCase?.caseId;
        if (!outcome || saving) return;
        const completed_at = outcome === 'resolved' ? new Date().toISOString() : null;
        if (caseId) {
            // Wait for the database: the problem only closes here once its row really changed.
            setSaving(true);
            setSaveError(false);
            const { data, error } = await supabase
                .from('problem_cases')
                .update({ verification: outcome, completed_at })
                .eq('id', caseId)
                .select('id');
            setSaving(false);
            if (error || !data?.length) {
                setSaveError(true);
                return;
            }
        }
        if (outcome === 'resolved') {
            // A resolved case is finished: a new check of this problem creates a new row.
            setProblemCase((current) => current && { ...current, caseId: undefined });
            setOpenCases((rows) => rows.filter((row) => row.id !== caseId));
            if (caseId && completed_at && problemCase) {
                setResolvedCases((rows) => [{ id: caseId, problem_id: problemCase.id, completed_at }, ...rows]);
            }
            return setClosed(true);
        }
        // Still a problem: back to the plan. Still working on it: come back later from the dashboard.
        if (outcome === 'still') return router.back();
        router.navigate('/(tabs)/dashboard' as Href);
    }

    function handleStartAgain() {
        // Back to the questions: three screens from the plan, two from the result.
        setAnswersRequested('restart');
        router.dismiss(from === 'result' ? 2 : 3);
    }

    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: '#FFFFFF' }}>
            <ProblemsHeader onBack={() => router.back()} closable />

            {closed ? (
                <>
                    <View className="flex-1 items-center justify-center px-8">
                        <Animated.View
                            entering={ZoomIn.duration(420).easing(easeOut)}
                            className="w-24 h-24 rounded-full items-center justify-center bg-surface-mint border border-surface-mint-border"
                        >
                            <Ionicons name="checkmark" size={48} color={colors.status.success} />
                        </Animated.View>
                        <Animated.View entering={FadeInDown.delay(120).duration(420).easing(easeOut)} className="items-center">
                            <Text className="text-h1 font-jakarta-extrabold text-brand-navy text-center mt-6">
                                {t('problems_verify_closed')}
                            </Text>
                            <Text className="text-body font-jakarta text-sub text-center mt-2">{problem}</Text>
                        </Animated.View>
                    </View>

                    <View className="px-5 pt-2 pb-7 gap-3">
                        <TouchableOpacity
                            className="btn btn--primary"
                            activeOpacity={0.85}
                            onPress={() => router.navigate('/(tabs)/dashboard' as Href)}
                        >
                            <Text className="btn__label btn__label--primary">{t('problems_verify_dashboard')}</Text>
                        </TouchableOpacity>
                        <TouchableOpacity className="btn btn--secondary" activeOpacity={0.6} onPress={handleStartAgain}>
                            <Text className="btn__label btn__label--secondary">{t('problems_verify_again')}</Text>
                        </TouchableOpacity>
                    </View>
                </>
            ) : (
                <>
                    <ScrollView contentContainerStyle={{ paddingBottom: 24 }} showsVerticalScrollIndicator={false}>
                        <View className="px-5 pt-4">
                            <Text className="text-h1 font-jakarta-extrabold text-brand-navy">{t('problems_verify_title')}</Text>
                            <Text className="text-body font-jakarta text-sub mt-1">
                                {t('problems_result_reported', { problem })}
                            </Text>

                            <View className="gap-3 mt-6" accessibilityRole="radiogroup">
                                {OUTCOMES.map((value) => (
                                    <OptionBar
                                        key={value}
                                        label={t(`problems_verify_${value}`)}
                                        selected={outcome === value}
                                        onPress={() => setOutcome(value)}
                                    />
                                ))}
                            </View>
                        </View>
                    </ScrollView>

                    <View className="px-5 pt-2 pb-7 gap-1">
                        {saveError ? (
                            <Text className="text-small font-jakarta-bold text-[#92400E] text-center mb-2" accessibilityRole="alert">
                                {t('problems_verify_save_error')}
                            </Text>
                        ) : null}
                        <TouchableOpacity
                            className={`btn ${outcome && !saving ? 'btn--primary' : 'btn--disabled'}`}
                            activeOpacity={0.85}
                            disabled={!outcome || saving}
                            onPress={handleSave}
                        >
                            {saving ? (
                                <ActivityIndicator color={colors.surface.white} accessibilityLabel={t('problems_saving')} />
                            ) : (
                                <Text className="btn__label btn__label--primary">{t('problems_verify_save')}</Text>
                            )}
                        </TouchableOpacity>
                        <TouchableOpacity className="btn btn--ghost" activeOpacity={0.7} onPress={() => router.back()}>
                            <Text className="btn__label btn__label--secondary">{t('problems_verify_back')}</Text>
                        </TouchableOpacity>
                    </View>
                </>
            )}
        </SafeAreaView>
    );
}
