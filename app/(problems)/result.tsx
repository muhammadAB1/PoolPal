import ProblemsHeader from '@/components/problems/ProblemsHeader';
import SavedTestButton from '@/components/problems/SavedTestButton';
import { colors } from '@/constants/theme';
import { presentations } from '@/data/problems/engine';
import { buildContext, getStep, linkSavedTest, savedTestToUse, testNote, text } from '@/data/problems/flow';
import { problemImage } from '@/data/problems/optionImages';
import { getResult, SWIM_STATUS_UI, type ProblemResult } from '@/data/problems/results';
import type { Bilingual, EngineTest } from '@/data/problems/types';
import { useNewSavedTest, useSavedWaterTests } from '@/hooks/useSavedWaterTests';
import { useAuth } from '@/providers/AuthProvider';
import { usePool } from '@/providers/PoolProvider';
import { useProblems } from '@/providers/ProblemsProvider';
import { Ionicons } from '@expo/vector-icons';
import { Href, Redirect, useRouter } from 'expo-router';
import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { Image, ScrollView, Text, TouchableOpacity, View } from 'react-native';
import Animated, { Easing, FadeInDown } from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';

/** The summary card rises in once when the result opens. */
const summaryEntrance = FadeInDown.duration(420).easing(Easing.out(Easing.exp));

/** What the answers point to: the likely cause, swim status and the next step. */
export default function ProblemResultScreen() {
    const router = useRouter();
    const { t, i18n } = useTranslation();
    const { pools } = usePool();
    const { problemCase, setProblemCase, setAnswersRequested } = useProblems();
    const tests = useSavedWaterTests();
    const { country } = useAuth();
    const context = useMemo(() => buildContext(pools, tests, country), [pools, tests, country]);

    const result = useMemo<ProblemResult | null>(
        () => (problemCase ? getResult(problemCase, context) : null),
        [problemCase, context],
    );
    const savedTest = useMemo(
        () => (problemCase && result?.type === 'finding' && result.needsReading ? savedTestToUse(problemCase, context) : null),
        [problemCase, result, context],
    );
    const note = problemCase && !savedTest ? testNote(problemCase, context) : null;
    /** The newest test is already linked (e.g. it had no stabilizer): say why as a line, not a grey button. */
    const linked = !!note && problemCase?.answers.savedTestId === context.savedTests[0]?.id;
    const lastTest = savedTest ?? (note && !linked ? context.savedTests[0] : null);

    /** Links a test and shows its new result here; if the engine now has more questions, the questions screen picks them up. */
    function linkTest(test: EngineTest) {
        if (!problemCase || problemCase.answers.savedTestId === test.id) return;
        const next = linkSavedTest(problemCase, context, test);
        setProblemCase(next);
        if (getStep(next, context).type === 'question') router.back();
    }
    // A reading saved from "Test my water" here links to the problem.
    useNewSavedTest(linkTest);

    if (!problemCase || !result) return <Redirect href={'/(problems)/categories' as Href} />;

    const say = (value: Bilingual) => text(value, i18n.language);

    function handleUseLatestTest() {
        if (savedTest) linkTest(savedTest);
    }

    function handleChangeAnswers() {
        setAnswersRequested('list');
        router.back();
    }

    const reported = t('problems_result_reported', { problem: say(presentations[problemCase.id].title) });

    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: '#FFFFFF' }}>
            <ProblemsHeader onBack={() => router.back()} closable />

            <ScrollView contentContainerStyle={{ paddingBottom: 24 }} showsVerticalScrollIndicator={false}>
                <View className="px-5 pt-4">
                    {result.type === 'finding' ? (
                        <>
                            <Text className="text-h1 font-jakarta-extrabold text-brand-navy">{say(result.title)}</Text>
                            <Text className="text-body font-jakarta text-sub mt-1">{reported}</Text>

                            {/* Summary: why this is likely, then whether it is safe to swim. */}
                            <Animated.View entering={summaryEntrance}>
                                <View className="card--info px-4 py-4 mt-5">
                                    <View className="flex-row items-start gap-3">
                                        <Image
                                            source={problemImage(problemCase.id)}
                                            className="w-16 h-11 rounded-lg"
                                            resizeMode="contain"
                                        />
                                        <Text className="flex-1 text-body font-jakarta text-charcoal leading-6">
                                            {say(result.reason)}
                                        </Text>
                                    </View>

                                    <View className="divider mt-4" />

                                    <SwimStatusRow status={result.status} />
                                </View>
                            </Animated.View>

                            {result.clues.length > 0 ? (
                                <ResultList
                                    title={t('problems_result_clues')}
                                    items={result.clues.map(say)}
                                    icon="checkmark-circle"
                                    iconColor={colors.brand.blueDark}
                                />
                            ) : null}

                            {result.needsReading ? (
                                <View className="card mt-5 px-4 py-4">
                                    <View className="flex-row items-start gap-3">
                                        <Ionicons name="water" size={22} color={colors.brand.blueDark} />
                                        <View className="flex-1">
                                            <Text className="text-body-lg font-jakarta-bold text-charcoal">
                                                {t(savedTest ? 'problems_result_saved_test_title' : 'problems_result_reading_needed')}
                                            </Text>
                                            {savedTest ? (
                                                <Text className="text-body font-jakarta text-sub leading-6 mt-0.5">
                                                    {t('problems_result_saved_test_taken', {
                                                        time: new Date(savedTest.sampleAt).toLocaleString(i18n.language),
                                                    })}
                                                    {savedTest.readings.fc != null && savedTest.readings.ph != null
                                                        ? `\n${t('problems_result_saved_test_values', { fc: savedTest.readings.fc, ph: savedTest.readings.ph })}`
                                                        : ''}
                                                </Text>
                                            ) : linked ? (
                                                <Text className="text-body font-jakarta text-sub leading-6 mt-0.5">{t(`problems_test_note_${note}`)}</Text>
                                            ) : null}
                                        </View>
                                    </View>
                                    <View className="flex-row flex-wrap gap-2 mt-3">
                                        {lastTest ? <SavedTestButton test={lastTest} note={note} onUse={handleUseLatestTest} small /> : null}
                                        <TouchableOpacity
                                            className="btn btn--sm btn--secondary"
                                            activeOpacity={0.85}
                                            onPress={() => router.push('/(readings)/choose-test-method' as Href)}
                                        >
                                            <Text className="btn__label btn__label--secondary">{t('problems_result_test_water')}</Text>
                                        </TouchableOpacity>
                                    </View>
                                </View>
                            ) : null}

                            {result.alternatives.length > 0 ? (
                                <ResultList
                                    title={t('problems_result_alternatives')}
                                    items={result.alternatives.map(say)}
                                    icon="help-circle-outline"
                                    iconColor={colors.text.sub}
                                />
                            ) : null}
                        </>
                    ) : (
                        <>
                            <Text className="text-h1 font-jakarta-extrabold text-brand-navy">
                                {t(`problems_action_${result.action}_title`)}
                            </Text>
                            <Text className="text-body font-jakarta text-sub mt-1">{reported}</Text>

                            {result.notice ? (
                                <View className="card--error flex-row items-start gap-3 px-4 py-3 mt-5">
                                    <Ionicons name="alert-circle" size={22} color={colors.status.error} />
                                    <Text className="flex-1 text-body font-jakarta-bold text-charcoal leading-6">
                                        {say(result.notice)}
                                    </Text>
                                </View>
                            ) : null}

                            <Animated.View entering={summaryEntrance}>
                                <View className="card--info flex-row items-start gap-3 px-4 py-4 mt-5">
                                    <View className="w-10 h-10 rounded-full items-center justify-center bg-surface-white">
                                        <Ionicons name="search" size={20} color={colors.brand.blueDark} />
                                    </View>
                                    <Text className="flex-1 text-body font-jakarta text-charcoal leading-6">
                                        {t(`problems_action_${result.action}_body`)}
                                    </Text>
                                </View>
                            </Animated.View>
                        </>
                    )}
                </View>
            </ScrollView>

            <View className="px-5 pt-2 pb-7 gap-1">
                {/* Chlorine in range: Swim Status and verification instead of a plan (visible-view.js assessment). */}
                {result.type === 'finding' && result.chlorineInRange ? (
                    <TouchableOpacity
                        className="btn btn--primary"
                        activeOpacity={0.85}
                        onPress={() => router.navigate('/(tabs)/dashboard' as Href)}
                    >
                        <Text className="btn__label btn__label--primary">{t('problems_result_check_swim')}</Text>
                    </TouchableOpacity>
                ) : result.type === 'finding' ? (
                    <TouchableOpacity
                        className="btn btn--primary"
                        activeOpacity={0.85}
                        onPress={() => router.push('/(problems)/treatment' as Href)}
                    >
                        <Text className="btn__label btn__label--primary">
                            {t(result.safety ? 'problems_result_view_actions' : 'problems_result_view_plan')}
                        </Text>
                    </TouchableOpacity>
                ) : result.canTestWater ? (
                    <TouchableOpacity
                        className="btn btn--primary"
                        activeOpacity={0.85}
                        onPress={() => router.push('/(readings)/choose-test-method' as Href)}
                    >
                        <Text className="btn__label btn__label--primary">{t('problems_result_test_water')}</Text>
                    </TouchableOpacity>
                ) : null}

                {result.type === 'finding' && (result.chlorineInRange || result.needsReading) ? (
                    <TouchableOpacity
                        className="btn btn--secondary"
                        activeOpacity={0.6}
                        onPress={() => router.push('/(problems)/verify?from=result' as Href)}
                    >
                        <Text className="btn__label btn__label--secondary">{t('problems_verify_go')}</Text>
                    </TouchableOpacity>
                ) : null}

                {/* Opens the list of answers on the questions screen, so one can be changed without starting over. */}
                <TouchableOpacity
                    className={`btn ${result.type === 'action' && !result.canTestWater ? 'btn--primary' : 'btn--ghost'}`}
                    activeOpacity={0.7}
                    onPress={handleChangeAnswers}
                >
                    <Text
                        className={`btn__label ${result.type === 'action' && !result.canTestWater ? 'btn__label--primary' : 'btn__label--secondary'}`}
                    >
                        {t('problems_result_change_answers')}
                    </Text>
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    );
}

/** Swim status label, badge and what it means. */
function SwimStatusRow({ status }: { status: keyof typeof SWIM_STATUS_UI }) {
    const { t } = useTranslation();
    const ui = SWIM_STATUS_UI[status];

    return (
        <View className="mt-4">
            <View className="flex-row items-center justify-between gap-3">
                <Text className="text-body font-jakarta-bold text-charcoal">{t('problems_result_swim_label')}</Text>
                <View className={`flex-row items-center gap-1.5 rounded-full px-3 py-1.5 ${ui.badge}`}>
                    <Ionicons name={ui.icon} size={16} color={ui.iconColor} />
                    <Text className={`text-small font-jakarta-extrabold ${ui.badgeText}`}>{t(ui.labelKey)}</Text>
                </View>
            </View>
            <Text className="text-body font-jakarta text-charcoal leading-6 mt-2">{t(ui.infoKey)}</Text>
        </View>
    );
}

/** A short titled list, such as the other possible causes. */
function ResultList({
    title,
    items,
    icon,
    iconColor,
}: {
    title: string;
    items: string[];
    icon: keyof typeof Ionicons.glyphMap;
    iconColor: string;
}) {
    return (
        <View className="mt-7">
            <Text className="text-h3 font-jakarta-extrabold text-brand-navy mb-3">{title}</Text>
            <View className="card px-4">
                {items.map((item, index) => (
                    <View
                        key={item}
                        className={`flex-row items-start gap-3 py-3.5 ${index > 0 ? 'border-t border-border-default' : ''}`}
                    >
                        <Ionicons name={icon} size={20} color={iconColor} />
                        <Text className="flex-1 text-body font-jakarta text-charcoal leading-6">{item}</Text>
                    </View>
                ))}
            </View>
        </View>
    );
}
