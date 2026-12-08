import { Collapsible } from '@/components/problems/FilterCareGuide';
import OptionBar from '@/components/problems/OptionBar';
import PlanStepRow from '@/components/problems/PlanStepRow';
import ProblemsHeader from '@/components/problems/ProblemsHeader';
import { PlanExtrasBottom, PlanExtrasTop } from '@/components/problems/PlanExtras';
import { InfoCardLinks } from '@/components/problems/QuestionExtras';
import TreatmentText from '@/components/problems/TreatmentText';
import { colors } from '@/constants/theme';
import { buildContext, text } from '@/data/problems/flow';
import { optionImages } from '@/data/problems/optionImages';
import {
    answerRequirement,
    completeStep,
    getPlan,
    saveMetalResult,
    undoStep,
    type PlanStep,
    type StepForm,
} from '@/data/problems/plan';
import type { EngineContext, ProblemCase } from '@/data/problems/types';
import { useSavedWaterTests } from '@/hooks/useSavedWaterTests';
import { usePool } from '@/providers/PoolProvider';
import { useProblems } from '@/providers/ProblemsProvider';
import { Ionicons } from '@expo/vector-icons';
import { Href, Redirect, useRouter } from 'expo-router';
import { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Linking, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-controller';
import Animated, { Easing, LinearTransition } from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';

/** Steps slide into place when one is completed or opened. */
const stepLayout = LinearTransition.duration(320).easing(Easing.out(Easing.exp));

/** The treatment checklist: the result's steps, done one at a time. */
export default function ProblemTreatmentScreen() {
    const router = useRouter();
    const { t, i18n } = useTranslation();
    const { pools } = usePool();
    const { problemCase, setProblemCase } = useProblems();
    const [expanded, setExpanded] = useState<string[]>([]);

    const tests = useSavedWaterTests();
    const context = useMemo(() => buildContext(pools, tests), [pools, tests]);
    const plan = useMemo(
        () => (problemCase ? getPlan(problemCase, context, i18n.language) : null),
        [problemCase, context, i18n.language],
    );

    if (!problemCase) return <Redirect href={'/(problems)/categories' as Href} />;
    if (!plan) return <Redirect href={'/(problems)/result' as Href} />;

    const percent = plan.total > 0 ? Math.round((plan.done / plan.total) * 100) : 0;

    function toggle(key: string) {
        setExpanded((keys) => (keys.includes(key) ? keys.filter((item) => item !== key) : [...keys, key]));
    }

    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: '#FFFFFF' }}>
            <ProblemsHeader onBack={() => router.back()} />

            <KeyboardAwareScrollView
                bottomOffset={24}
                style={{ flex: 1 }}
                contentContainerStyle={{ paddingBottom: 32 }}
                keyboardShouldPersistTaps="handled"
                showsVerticalScrollIndicator={false}
            >
                <View className="px-5 pt-4">
                    <Text className="text-h1 font-jakarta-extrabold text-brand-navy">{plan.title}</Text>
                    <Text className="text-body font-jakarta text-sub mt-1">{plan.subtitle}</Text>

                    {plan.total > 0 ? (
                        <View className="mt-5">
                            <Text className="text-small font-jakarta-bold text-sub mb-2">
                                {t('problems_plan_progress', {
                                    done: plan.done,
                                    total: plan.total,
                                })}
                            </Text>
                            <View className="progress-bar">
                                <View className="progress-bar__fill" style={{ width: `${percent}%` }} />
                            </View>
                        </View>
                    ) : null}

                    {plan.notice ? (
                        <View className="card--info flex-row items-start gap-2.5 px-3.5 py-3 mt-5">
                            <Ionicons name="information-circle" size={20} color={colors.brand.blueDark} />
                            <Text className="flex-1 text-body font-jakarta text-charcoal leading-6">{plan.notice}</Text>
                        </View>
                    ) : null}

                    {plan.wildlife ? (
                        <View className="card--success px-4 py-4 mt-5">
                            <Text className="text-h3 font-jakarta-extrabold text-success-text">{plan.wildlife.title}</Text>
                            {plan.wildlife.place ? (
                                <Text className="text-body font-jakarta text-sub mt-1">{plan.wildlife.place}</Text>
                            ) : null}
                            <Text className="text-body font-jakarta text-charcoal leading-6 mt-2">{plan.wildlife.help}</Text>
                            {plan.wildlife.hours ? (
                                <Text className="text-body font-jakarta text-charcoal leading-6 mt-1">{plan.wildlife.hours}</Text>
                            ) : null}
                            <View className="flex-row flex-wrap items-center gap-2 mt-3">
                                {plan.wildlife.tel ? (
                                    <TouchableOpacity
                                        className="btn btn--sm btn--primary gap-1.5"
                                        activeOpacity={0.85}
                                        onPress={() => Linking.openURL(`tel:${plan.wildlife?.tel}`)}
                                    >
                                        <Ionicons name="call" size={16} color={colors.surface.white} />
                                        <Text className="btn__label btn__label--primary">
                                            {t('problems_plan_call', { phone: plan.wildlife.phone })}
                                        </Text>
                                    </TouchableOpacity>
                                ) : null}
                                {plan.wildlife.url ? (
                                    <TouchableOpacity
                                        className="btn btn--sm btn--secondary"
                                        activeOpacity={0.85}
                                        onPress={() => plan.wildlife?.url && Linking.openURL(plan.wildlife.url)}
                                    >
                                        <Text className="btn__label btn__label--secondary">{t('problems_plan_find_help')}</Text>
                                    </TouchableOpacity>
                                ) : null}
                                <TouchableOpacity
                                    className="justify-center min-h-11 px-1"
                                    activeOpacity={0.7}
                                    onPress={() => router.dismiss(2)}
                                >
                                    <Text className="text-body font-jakarta-bold text-success-text underline">
                                        {t('problems_plan_change_location')}
                                    </Text>
                                </TouchableOpacity>
                            </View>
                        </View>
                    ) : null}

                    {plan.reasonNote ? (
                        <View className="card--success px-4 py-3 mt-4">
                            <Text className="text-body font-jakarta text-charcoal leading-6">{plan.reasonNote}</Text>
                        </View>
                    ) : null}

                    <PlanExtrasTop extras={plan.extras} />

                    <View className="mt-6">
                        {plan.steps.map((step, index) => {
                            // Black algae plans group their steps into numbered phases (visible-view.js blackAlgaePhases).
                            const phaseIndex = plan.phases?.findIndex((phase) => phase.start === index) ?? -1;
                            const phaseEnds = !!plan.phases?.some((phase) => phase.start === index + 1);
                            return (
                                <Animated.View key={step.key} layout={stepLayout}>
                                    {phaseIndex >= 0 && plan.phases ? (
                                        <Text
                                            className={`text-h3 font-jakarta-extrabold text-brand-navy mb-3 ${phaseIndex > 0 ? 'mt-4' : ''}`}
                                        >
                                            {phaseIndex + 1}. {plan.phases[phaseIndex].title}
                                        </Text>
                                    ) : null}
                                    <PlanStepRow
                                        step={step}
                                        lastRow={index === plan.steps.length - 1 || phaseEnds}
                                        expanded={expanded.includes(step.key)}
                                        onToggle={() => toggle(step.key)}
                                        onUndo={() => setProblemCase(undoStep(problemCase))}
                                    >
                                        {step.status === 'current' || step.form ? (
                                            <StepActions
                                                key={`${step.key}-${plan.done}`}
                                                step={step}
                                                problemCase={problemCase}
                                                context={context}
                                                onChange={setProblemCase}
                                                onChangeAnswers={() => router.dismiss(2)}
                                            />
                                        ) : null}
                                    </PlanStepRow>
                                </Animated.View>
                            );
                        })}
                    </View>

                    <PlanExtrasBottom extras={plan.extras} />

                    {/* After a fire report: the light-ash steps, each opened to read (visible-view.js fireCleanupReference). */}
                    {plan.fireCleanup ? (
                        <View className="card mt-6 px-4 pt-4">
                            <Text className="text-h3 font-jakarta-extrabold text-brand-navy">
                                {t('problems_fire_cleanup_title')}
                            </Text>
                            <Text className="text-body font-jakarta text-charcoal leading-6 mt-1.5 mb-3">
                                {t('problems_fire_cleanup_intro')}
                                {plan.fireCleanup.canUpdate ? ` ${t('problems_fire_cleanup_update')}` : ''}
                            </Text>
                            {plan.fireCleanup.items.map((item, index) => (
                                <Collapsible key={item.title} title={`${index + 1}. ${item.title}`}>
                                    <TreatmentText blocks={item.blocks} />
                                    <View>
                                        <InfoCardLinks cards={item.infoCards} />
                                    </View>
                                </Collapsible>
                            ))}
                        </View>
                    ) : null}

                    {/* While the animal is still there: a preview of the cleanup for later (visible-view.js animalCleanupPreview). */}
                    {plan.animalCleanup ? (
                        <View className="card--info mt-6 px-4 py-4 gap-2">
                            <Text className="text-h3 font-jakarta-extrabold text-brand-navy">
                                {t('problems_animal_cleanup_title')}
                            </Text>
                            <Text className="text-body font-jakarta text-charcoal leading-6">
                                {t('problems_animal_cleanup_intro')}
                            </Text>
                            <TreatmentText blocks={plan.animalCleanup} />
                        </View>
                    ) : null}
                </View>
            </KeyboardAwareScrollView>
        </SafeAreaView>
    );
}

type StepActionsProps = {
    step: PlanStep;
    problemCase: ProblemCase;
    context: EngineContext;
    onChange: (problemCase: ProblemCase) => void;
    /** Back to the questions, which still hold every answer. */
    onChangeAnswers: () => void;
};

/** The current step's form, hint and button. Keyed by step, so typed values reset for each new step. */
function StepActions({ step, problemCase, context, onChange, onChangeAnswers }: StepActionsProps) {
    const { t, i18n } = useTranslation();
    const [product, setProduct] = useState('');
    const [confirmed, setConfirmed] = useState(false);
    const [choice, setChoice] = useState<string | null>(null);
    const { form, hint } = step;
    const productReady = product.trim().length > 0 && confirmed;

    function saveChoice(stepForm: Extract<StepForm, { type: 'requirement' | 'metal' }>) {
        if (!choice) return;
        onChange(
            stepForm.type === 'metal'
                ? saveMetalResult(problemCase, context, choice)
                : answerRequirement(problemCase, context, stepForm.question, choice),
        );
    }

    if (!form && !hint && !step.canComplete) return null;

    return (
        <View className="mt-4 gap-3">
            {form?.type === 'product' ? (
                <>
                    <View>
                        <Text className="text-body-lg font-jakarta-bold text-charcoal">{t('problems_plan_product_label')}</Text>
                        <TextInput
                            value={product}
                            onChangeText={setProduct}
                            maxLength={120}
                            autoCorrect={false}
                            placeholderTextColor="#A0A9B7"
                            placeholder={t('problems_plan_product_placeholder')}
                            className="mt-2 form-input"
                        />
                    </View>
                    <TouchableOpacity
                        onPress={() => setConfirmed(!confirmed)}
                        activeOpacity={0.7}
                        accessibilityRole="checkbox"
                        accessibilityState={{ checked: confirmed }}
                        className="flex-row items-start gap-3 py-1"
                    >
                        <Ionicons name={confirmed ? 'checkbox' : 'square-outline'} size={24} color={colors.brand.blueDark} />
                        <Text className="flex-1 text-body font-jakarta text-charcoal leading-6">
                            {t('problems_plan_product_confirm')}
                        </Text>
                    </TouchableOpacity>
                    <PrimaryButton
                        label={t('problems_plan_mark_complete')}
                        disabled={!productReady}
                        onPress={() =>
                            onChange(
                                completeStep(problemCase, context, {
                                    product: product.trim(),
                                    confirmed: true,
                                }),
                            )
                        }
                    />
                </>
            ) : null}

            {form?.type === 'requirement' || form?.type === 'metal' ? (
                <>
                    <Text className="text-body-lg font-jakarta-bold text-charcoal">
                        {form.type === 'metal' ? t('problems_plan_metal_question') : text(form.label, i18n.language)}
                    </Text>
                    <ChoiceList form={form} problemCase={problemCase} selected={choice} onSelect={setChoice} />
                    <PrimaryButton
                        label={t(form.type === 'metal' ? 'problems_plan_metal_save' : 'problems_plan_save_answer')}
                        disabled={!choice}
                        onPress={() => saveChoice(form)}
                    />
                </>
            ) : null}

            {hint ? (
                <View className="flex-row items-start gap-2.5 rounded-xl bg-warning-bg px-3 py-3">
                    <Ionicons name="pause-circle" size={18} color={colors.status.warning} />
                    <View className="flex-1">
                        <Text className="text-body font-jakarta text-charcoal leading-6">{t(`problems_plan_hint_${hint}`)}</Text>
                        {hint === 'metal' || hint === 'answers' || hint === 'flow' || hint === 'circulation' ? (
                            <TouchableOpacity
                                onPress={onChangeAnswers}
                                activeOpacity={0.7}
                                className="self-start justify-center min-h-11"
                            >
                                <Text className="text-body font-jakarta-bold text-brand-navy underline">
                                    {t('problems_result_change_answers')}
                                </Text>
                            </TouchableOpacity>
                        ) : null}
                    </View>
                </View>
            ) : null}

            {step.canComplete ? (
                <PrimaryButton
                    label={t(step.continueLabel ? 'problems_plan_continue_options' : 'problems_plan_mark_complete')}
                    icon={step.continueLabel ? undefined : 'checkmark'}
                    onPress={() => onChange(completeStep(problemCase, context))}
                />
            ) : null}
        </View>
    );
}

/** Single-choice answers for a step's question, with the sibling's pictures where it has them. */
function ChoiceList({
    form,
    problemCase,
    selected,
    onSelect,
}: {
    form: Extract<StepForm, { type: 'requirement' | 'metal' }>;
    problemCase: ProblemCase;
    selected: string | null;
    onSelect: (id: string) => void;
}) {
    const { i18n } = useTranslation();
    const ids = form.options.map((option) => option.id);
    const images =
        form.type === 'requirement' ? optionImages(problemCase.id, form.question, ids, problemCase.answers) : undefined;

    return (
        <View className="gap-3">
            {form.options.map((option) => (
                <OptionBar
                    key={option.id}
                    image={images?.[option.id]}
                    label={text(option.label, i18n.language)}
                    selected={selected === option.id}
                    onPress={() => onSelect(option.id)}
                />
            ))}
        </View>
    );
}

function PrimaryButton({
    label,
    onPress,
    disabled = false,
    icon,
}: {
    label: string;
    onPress: () => void;
    disabled?: boolean;
    icon?: keyof typeof Ionicons.glyphMap;
}) {
    return (
        <TouchableOpacity
            className={`btn gap-2 ${disabled ? 'btn--disabled' : 'btn--primary'}`}
            activeOpacity={0.85}
            disabled={disabled}
            onPress={onPress}
        >
            {icon ? <Ionicons name={icon} size={18} color={colors.surface.white} /> : null}
            <Text className="btn__label btn__label--primary">{label}</Text>
        </TouchableOpacity>
    );
}
