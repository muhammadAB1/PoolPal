import InfoModal from '@/components/InfoModal';
import OptionBar from '@/components/problems/OptionBar';
import ProblemInputs from '@/components/problems/ProblemInputs';
import ProblemsHeader from '@/components/problems/ProblemsHeader';
import { QuestionHelp, QuestionNotices, SavedPoolType } from '@/components/problems/QuestionExtras';
import { questionExtras } from '@/data/problems/questionExtras';
import { presentations } from '@/data/problems/engine';
import {
    buildContext,
    editableAnswers,
    editSelection,
    editStep,
    EQUIPMENT_HELP_KEYS,
    getStep,
    requestEquipmentHelp,
    reportTestProblem,
    requestSurfaceReview,
    savedAnswer,
    startCase,
    submitAnswer,
    submitEdit,
    symptomKey,
    text,
} from '@/data/problems/flow';
import { getStepInputs, initialValues } from '@/data/problems/inputs';
import { optionImages } from '@/data/problems/optionImages';
import type { FlowStep, ProblemCase, TypedValues } from '@/data/problems/types';
import { useSavedWaterTests } from '@/hooks/useSavedWaterTests';
import { useAuth } from '@/providers/AuthProvider';
import { usePool } from '@/providers/PoolProvider';
import { useProblems } from '@/providers/ProblemsProvider';
import { colors } from '@/constants/theme';
import { Ionicons } from '@expo/vector-icons';
import { Href, Redirect, useFocusEffect, useLocalSearchParams, useRouter } from 'expo-router';
import { supabase } from '@/lib/Supabase';
import { hasPlus } from '@/lib/user';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ActivityIndicator, BackHandler, Text, TouchableOpacity, View } from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-controller';
import { SafeAreaView } from 'react-native-safe-area-context';

/**
 * Changing an earlier answer. `key` null shows the answers list ("Update observations");
 * otherwise that question is open. `base` is the case being changed.
 */
type Editing = {
    base: ProblemCase;
    key: string | null;
    fromList: boolean;
    /** Opened by "Change my answers": leaving without a change goes back to the result. */
    fromResult?: boolean;
};

/** One screen for every question. The sibling engine decides which question comes next. */
export default function ProblemsQuestionsScreen() {
    const router = useRouter();
    const { t, i18n } = useTranslation();
    const { id, from } = useLocalSearchParams<{ id: string; from?: string }>();
    const { pools, poolId } = usePool();
    const {
        problemCase: finishedCase,
        setProblemCase: setFinishedCase,
        setOpenCases,
        setMonthCount,
        answersRequested,
        setAnswersRequested,
    } = useProblems();
    const tests = useSavedWaterTests();
    /** The case this screen last handed to the result screen. */
    /** A saved open case reopened from "Your open problems": it starts on its answers list. */
    const resumed = finishedCase?.id === id && finishedCase.caseId ? finishedCase : null;
    const sentCase = useRef<ProblemCase | null>(resumed);
    const scrollRef = useRef<import('react').ComponentRef<typeof KeyboardAwareScrollView>>(null);
    /** The answers list went back to the result; close the list when this screen is shown again. */
    const leftForResult = useRef(false);

    // Android's back button goes back one question, like the arrow, instead of closing the screen.
    useFocusEffect(() => {
        const listener = BackHandler.addEventListener('hardwareBackPress', () => {
            handleBack();
            return true;
        });
        return () => listener.remove();
    });

    useFocusEffect(
        useCallback(() => {
            if (!leftForResult.current) return;
            leftForResult.current = false;
            setEditing(null);
            setSelected([]);
        }, []),
    );

    const isKnownProblem = Object.hasOwn(presentations, id);
    const { country, plan } = useAuth();
    const [limitShown, setLimitShown] = useState(false);
    /** Saving a finished problem before its result opens. The ref stops a double tap saving twice. */
    const [saving, setSaving] = useState(false);
    const savingRef = useRef(false);
    /** The finished problem whose save failed, kept so Try again can resend it. */
    const [saveFailed, setSaveFailed] = useState<ProblemCase | null>(null);
    const context = useMemo(() => buildContext(pools, tests, country), [pools, tests, country]);
    const [problemCase, setProblemCase] = useState<ProblemCase>(() => resumed ?? startCase(id, from));
    const [history, setHistory] = useState<ProblemCase[]>([]);
    const [selected, setSelected] = useState<string[]>([]);
    /** Typed fields on screens such as "Where is the pool?" (country, state, local area). */
    const [values, setValues] = useState<TypedValues>({});
    const [editing, setEditing] = useState<Editing | null>(() =>
        resumed ? { base: resumed, key: null, fromList: true, fromResult: true } : null,
    );
    /** The case the screen shows: the one being changed, or the current one. */
    const shownCase = editing?.base ?? problemCase;

    // The result screen can link a saved water test. If the engine then has more questions, continue from that case.
    useEffect(() => {
        const sent = sentCase.current;
        if (!finishedCase || !sent || finishedCase.id !== id) return;
        if (JSON.stringify(finishedCase.answers) === JSON.stringify(sent.answers)) return;
        sentCase.current = finishedCase;
        if (getStep(finishedCase, context).type !== 'question') return;
        setHistory((previous) => [...previous, sent]);
        setProblemCase(finishedCase);
        setSelected([]);
        setValues({});
    }, [finishedCase, id, context]);

    // Requests from the result or treatment screen: the answers list, starting over, or one question of the finished case.
    useEffect(() => {
        if (!answersRequested) return;
        setAnswersRequested(null);
        if (finishedCase?.id !== id) return;
        if (answersRequested === 'restart') {
            setHistory([]);
            setEditing(null);
            setSelected([]);
            setValues({});
            setProblemCase(startCase(id));
            return;
        }
        const opened = answersRequested === 'list' ? null : editStep(finishedCase, answersRequested, context);
        if (opened?.type === 'question') {
            setEditing({ base: finishedCase, key: answersRequested, fromList: false, fromResult: true });
            setSelected(editSelection(finishedCase, answersRequested, context));
            setValues(initialValues(opened.input, finishedCase, context));
            return;
        }
        setEditing({ base: finishedCase, key: null, fromList: true, fromResult: true });
    }, [answersRequested, setAnswersRequested, finishedCase, id, context]);

    const symptom = useMemo(
        () => (isKnownProblem && history.length === 0 ? symptomKey(problemCase, context) : null),
        [isKnownProblem, history.length, problemCase, context],
    );
    const answerList = useMemo(
        () => (editing && !editing.key ? editableAnswers(editing.base, context) : []),
        [editing, context],
    );
    const step: FlowStep = useMemo(() => {
        if (!isKnownProblem) return { type: 'done' };
        const edited = editing?.key ? editStep(editing.base, editing.key, context) : null;
        return edited ?? getStep(problemCase, context);
    }, [isKnownProblem, editing, problemCase, context]);    const images = useMemo(
        () =>
            step.type === 'question'
                ? optionImages(id, step.key, step.question.options.map((option) => option.id), shownCase.answers)
                : undefined,
        [id, step, shownCase.answers],
    );
    const extras = useMemo(
        () => (step.type === 'question' ? questionExtras(step, shownCase, context) : null),
        [step, shownCase, context],
    );
    const inputs = useMemo(
        () =>
            step.type === 'question' && step.input
                ? getStepInputs(step.input, selected, values, shownCase.answers.details ?? {}, i18n.language, t)
                : undefined,
        [step, selected, values, shownCase.answers.details, i18n.language, t],
    );

    if (!isKnownProblem) return <Redirect href={'/(problems)/categories' as Href} />;

    function openEdit(base: ProblemCase, key: string, fromList: boolean) {
        const opened = editStep(base, key, context);
        if (!opened || opened.type !== 'question') return;
        setEditing({ base, key, fromList });
        setSelected(editSelection(base, key, context));
        setValues(initialValues(opened.input, base, context));
        scrollRef.current?.scrollTo({ y: 0, animated: false });
    }

    function openAnswers() {
        setEditing({ base: problemCase, key: null, fromList: true });
        scrollRef.current?.scrollTo({ y: 0, animated: false });
    }

    /** Back to the current question, with nothing picked yet. */
    function leaveEditing() {
        if (editing?.fromResult) {
            // A reopened open problem has no question to come back to, so Back leaves for "Your open problems".
            if (getStep(problemCase, context).type !== 'question') return router.back();
            // Nothing was changed, so the result is still right. The list stays until this screen is shown again.
            leftForResult.current = true;
            router.push('/(problems)/result' as Href);
            return;
        }
        const current = getStep(problemCase, context);
        setEditing(null);
        setSelected([]);
        setValues(current.type === 'question' ? initialValues(current.input, problemCase, context) : {});
        scrollRef.current?.scrollTo({ y: 0, animated: false });
    }

    /** "Start questions over": every answer is cleared and the problem starts from its first question. */
    function handleRestart() {
        const fresh = startCase(id);
        const first = getStep(fresh, context);
        setHistory([]);
        setEditing(null);
        setSelected([]);
        setProblemCase(fresh);
        setValues(first.type === 'question' ? initialValues(first.input, fresh, context) : {});
        scrollRef.current?.scrollTo({ y: 0, animated: false });
    }

    // The answers list ("Update observations"): tap one to open that question again.
    if (editing && !editing.key) {
        const base = editing.base;
        return (
            <SafeAreaView style={{ flex: 1, backgroundColor: '#FFFFFF' }}>
                <ProblemsHeader onBack={leaveEditing} />
                <KeyboardAwareScrollView
                    ref={scrollRef}
                    style={{ flex: 1 }}
                    contentContainerStyle={{ paddingBottom: 32 }}
                    showsVerticalScrollIndicator={false}
                >
                    <View className="px-5 pt-4">
                        <Text className="text-h1 font-jakarta-extrabold text-brand-navy">{t('problems_answers_title')}</Text>
                        <Text className="text-body font-jakarta text-sub mt-1">{t('problems_answers_subtitle')}</Text>

                        <View className="card mt-6 overflow-hidden">
                            {answerList.map((item, index) => (
                                <TouchableOpacity
                                    key={item.key}
                                    onPress={() => openEdit(base, item.key, true)}
                                    activeOpacity={0.7}
                                    accessibilityRole="button"
                                    accessibilityHint={t('problems_answers_hint')}
                                    className={`flex-row items-center gap-3 px-4 py-3.5 min-h-16 ${index > 0 ? 'border-t border-border-default' : ''}`}
                                >
                                    <View className="flex-1">
                                        <Text className="text-body font-jakarta text-sub">{text(item.label, i18n.language)}</Text>
                                        <Text className="mt-1 text-body-lg font-jakarta-bold text-charcoal">
                                            {item.answers.map((answer) => text(answer, i18n.language)).join(', ')}
                                        </Text>
                                    </View>
                                    <Ionicons name="create-outline" size={20} color={colors.brand.blueDark} />
                                </TouchableOpacity>
                            ))}
                        </View>

                        <TouchableOpacity onPress={handleRestart} activeOpacity={0.7} className="btn btn--ghost mt-4">
                            <Text className="btn__label btn__label--secondary">{t('problems_restart')}</Text>
                        </TouchableOpacity>
                    </View>
                </KeyboardAwareScrollView>
            </SafeAreaView>
        );
    }

    if (step.type !== 'question') return null;
    const { question } = step;
    const canContinue = (selected.length > 0 || !!inputs?.optionalAnswer) && (inputs?.ready ?? true);

    function toggleOption(optionId: string) {
        if (!question.multiple) {
            // A different region starts the location fields again (wildlife-location-fields.js).
            if (step.type === 'question' && step.input === 'location' && selected[0] !== optionId) setValues({});
            setSelected([optionId]);
            return;
        }
        if (selected.includes(optionId)) {
            setSelected(selected.filter((item) => item !== optionId));
            return;
        }
        // An "exclusive" answer (such as "nothing unusual") cannot be combined with others.
        setSelected(
            optionId === question.exclusive
                ? [optionId]
                : [...selected.filter((item) => item !== question.exclusive), optionId],
        );
    }

    function changeValues(changes: TypedValues) {
        setValues((current) => ({ ...current, ...changes }));
        // A changed heater or salt message can change the answer, so it is picked again (sibling behaviour).
        if (step.type === 'question' && (step.input === 'heater' || step.input === 'saltAlert')) setSelected([]);
    }

    function handleBack() {
        setSaveFailed(null);
        // From a reopened question, back to the answers list (or the current question for the symptom link).
        if (editing) {
            // A question opened from the list goes back to the list; the list itself is left like its arrow.
            if (editing.fromList && editing.key) setEditing({ ...editing, key: null });
            else leaveEditing();
            return;
        }
        const previous = history[history.length - 1];
        if (!previous) {
            router.back();
            return;
        }
        const previousStep = getStep(previous, context);
        setSelected(previousStep.type === 'question' ? savedAnswer(problemCase, previousStep.key) : []);
        setValues(previousStep.type === 'question' ? initialValues(previousStep.input, problemCase, context) : {});
        setHistory(history.slice(0, -1));
        setProblemCase(previous);
        scrollRef.current?.scrollTo({ y: 0, animated: false });
    }

    function handleContinue() {
        if (!canContinue) return;
        goToNext(inputs?.hideOptions ? [] : selected);
    }

    /**
     * "Something may have entered the pool, but I'm not sure what" on "What happened before?".
     * Keeps the events already picked, drops "nothing unusual", and adds "unknown" (app.js submitVisibleFollowup).
     */
    function handleUnsureSource() {
        goToNext([...selected.filter((id) => id !== 'ordinary' && id !== 'unknown'), 'unknown']);
    }

    /** This screen keeps its answers, so Back from the result returns to the last question. */
    function openResult(done: ProblemCase) {
        setFinishedCase(done);
        sentCase.current = done;
        router.push('/(problems)/result' as Href);
    }

    /**
     * First finish: save the problem, then open the result. Waiting means the result
     * never shows a problem that wasn't saved, and a slow reply can't attach to another problem.
     */
    async function saveThenOpen(next: ProblemCase) {
        if (!poolId || savingRef.current) return;
        savingRef.current = true;
        setSaving(true);
        setSaveFailed(null);
        const { data, error } = await supabase
            .from('problem_cases')
            .insert({ pool_id: poolId, problem_id: id, answers: next.answers })
            .select('id')
            .single();
        savingRef.current = false;
        setSaving(false);
        // The database refused it: the plan limit was reached (for example from another phone).
        if (error?.message.includes('problem_limit')) {
            setLimitShown(true);
            return;
        }
        if (error || !data) {
            setSaveFailed(next);
            return;
        }
        setMonthCount((count) => count + 1);
        setOpenCases((rows) => [{ id: data.id, problem_id: id, answers: next.answers, completed_steps: [], records: {} }, ...rows]);
        openResult({ ...next, caseId: data.id });
    }

    function goToNext(answer: string[]) {
        if (step.type !== 'question') return;
        const next = editing
            ? submitEdit(editing.base, step, answer, values, context)
            : submitAnswer(problemCase, step, answer, values, context);
        if (next) showNext(next);
    }

    function showNext(next: ProblemCase) {
        const nextStep = getStep(next, context);
        if (nextStep.type === 'done') {
            // Later finishes keep the saved row, so they open the result right away.
            const caseId = finishedCase?.id === id ? finishedCase.caseId : undefined;
            if (caseId || !poolId) openResult({ ...next, caseId });
            else void saveThenOpen(next);
            return;
        }
        setEditing(null);
        setHistory([...history, problemCase]);
        setProblemCase(next);
        setSelected([]);
        setValues(initialValues(nextStep.input, next, context));
        scrollRef.current?.scrollTo({ y: 0, animated: false });
    }

    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: '#FFFFFF' }}>
            <ProblemsHeader
                onBack={handleBack}
                rightLabel={editing ? undefined : t('problems_step', { n: history.length + 1 })}
            />

            {/* Scrolls the typed field above the keyboard, like the other forms in the app. */}
            <KeyboardAwareScrollView
                ref={scrollRef}
                bottomOffset={24}
                style={{ flex: 1 }}
                contentContainerStyle={{ flexGrow: 1, paddingBottom: 24 }}
                keyboardShouldPersistTaps="handled"
                showsVerticalScrollIndicator={false}
            >
                <View className="flex-1 px-5 pt-4">
                    {extras ? <QuestionNotices notice={step.notice} extras={extras} /> : null}

                    <Text className="text-h1 font-jakarta-extrabold text-brand-navy">
                        {text(question.label, i18n.language)}
                    </Text>
                    {question.tip ? (
                        <Text className="text-body font-jakarta text-sub mt-1">{text(question.tip, i18n.language)}</Text>
                    ) : null}

                    {/* Earlier answers can be changed: the filled-in symptom on the first screen, any answer after that. */}
                    {!editing && (symptom || history.length > 0) ? (
                        <View className="flex-row flex-wrap items-center gap-x-5 mt-1">
                            <TouchableOpacity
                                onPress={symptom ? () => openEdit(problemCase, symptom, false) : openAnswers}
                                activeOpacity={0.7}
                                className="flex-row items-center gap-2 min-h-11"
                            >
                                <Ionicons name="create-outline" size={18} color={colors.brand.blueDark} />
                                <Text className="text-body font-jakarta-bold text-brand-navy underline">
                                    {t(symptom ? 'problems_change_symptom' : 'problems_update_answers')}
                                </Text>
                            </TouchableOpacity>

                            {history.length > 0 ? (
                                <TouchableOpacity
                                    onPress={handleRestart}
                                    activeOpacity={0.7}
                                    className="flex-row items-center gap-2 min-h-11"
                                >
                                    <Ionicons name="refresh" size={18} color={colors.brand.blueDark} />
                                    <Text className="text-body font-jakarta-bold text-brand-navy underline">
                                        {t('problems_restart')}
                                    </Text>
                                </TouchableOpacity>
                            ) : null}
                        </View>
                    ) : null}

                    {extras ? <SavedPoolType extras={extras} /> : null}

                    {/* Heater and salt details come before the answers, location fields after (as in the sibling). */}
                    {inputs && step.input !== 'location' ? (
                        <View className="mt-6">
                            <ProblemInputs inputs={inputs} values={values} onChange={changeValues} />
                        </View>
                    ) : null}

                    {inputs?.hideOptions ? null : (
                        <View className="mt-6 gap-3">
                            {question.options.map((option) => (
                                <OptionBar
                                    key={option.id}
                                    image={images?.[option.id]}
                                    label={text(option.label, i18n.language)}
                                    selected={selected.includes(option.id)}
                                    multiple={question.multiple}
                                    onPress={() => toggleOption(option.id)}
                                />
                            ))}
                        </View>
                    )}

                    {step.needsWaterTest ? (
                        <TouchableOpacity
                            onPress={() => router.push('/(readings)/choose-test-method' as Href)}
                            activeOpacity={0.7}
                            className="flex-row items-center gap-2 self-start min-h-11 mt-3"
                        >
                            <Ionicons name="water" size={18} color={colors.brand.blueDark} />
                            <Text className="text-body font-jakarta-bold text-brand-navy underline">
                                {t('problems_result_test_water')}
                            </Text>
                        </TouchableOpacity>
                    ) : null}

                    {inputs && step.input === 'location' ? (
                        <View className="mt-6">
                            <ProblemInputs inputs={inputs} values={values} onChange={changeValues} />
                        </View>
                    ) : null}

                    {/* "Learn more" cards, chlorine chart meanings and the fire equipment note. */}
                    {extras ? (
                        <QuestionHelp
                            key={step.key}
                            extras={extras}
                            onReportTest={(issue) => showNext(reportTestProblem(shownCase, issue))}
                        />
                    ) : null}
                </View>
            </KeyboardAwareScrollView>

            <View className="px-5 pb-7">
                {saveFailed ? (
                    <View className="card--warning flex-row items-center gap-3 px-4 py-3 mb-3">
                        <Text className="flex-1 text-small font-jakarta-bold text-[#92400E]">{t('problems_save_error')}</Text>
                        <TouchableOpacity onPress={() => void saveThenOpen(saveFailed)} activeOpacity={0.7} className="min-h-11 justify-center">
                            <Text className="text-small font-jakarta-bold text-brand-blue">{t('problems_load_retry')}</Text>
                        </TouchableOpacity>
                    </View>
                ) : null}

                <TouchableOpacity
                    disabled={!canContinue || saving}
                    onPress={handleContinue}
                    activeOpacity={0.85}
                    className={`rounded-full py-4.25 items-center justify-center ${canContinue && !saving ? 'btn--primary' : 'btn--disabled'}`}
                >
                    {saving ? (
                        <ActivityIndicator color={colors.surface.white} accessibilityLabel={t('problems_saving')} />
                    ) : (
                        <Text className="text-button font-jakarta-bold btn__label--primary">{t('problems_continue')}</Text>
                    )}
                </TouchableOpacity>

                {step.key === 'ffSource' ? (
                    <TouchableOpacity onPress={handleUnsureSource} activeOpacity={0.85} className="btn btn--secondary mt-2">
                        <Text className="btn__label btn__label--secondary text-center">{t('problems_unsure_source')}</Text>
                    </TouchableOpacity>
                ) : null}

                {EQUIPMENT_HELP_KEYS.includes(step.key) ? (
                    <TouchableOpacity
                        onPress={() => showNext(requestEquipmentHelp(shownCase))}
                        activeOpacity={0.85}
                        className="btn btn--secondary mt-2"
                    >
                        <Text className="btn__label btn__label--secondary text-center">{t('problems_equipment_help')}</Text>
                    </TouchableOpacity>
                ) : null}

                {step.key === 'surfaceDeposit' ? (
                    <TouchableOpacity
                        onPress={() => showNext(requestSurfaceReview(shownCase))}
                        activeOpacity={0.85}
                        className="btn btn--secondary mt-2"
                    >
                        <Text className="btn__label btn__label--secondary text-center">{t('problems_identify_help')}</Text>
                    </TouchableOpacity>
                ) : null}
            </View>

            <InfoModal
                visible={limitShown}
                title={t('problems_limit_title')}
                message={t(hasPlus(plan) ? 'problems_limit_plus' : 'problems_limit_free')}
                onClose={() => setLimitShown(false)}
            />
        </SafeAreaView>
    );
}
