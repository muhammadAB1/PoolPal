import DoseCalculator from '@/components/problems/DoseCalculator';
import FilterCareGuide, { Collapsible } from '@/components/problems/FilterCareGuide';
import { ProfessionalHelp } from '@/components/problems/PlanExtras';
import { InfoCardLinks } from '@/components/problems/QuestionExtras';
import TreatmentText from '@/components/problems/TreatmentText';
import { colors } from '@/constants/theme';
import type { PlanStep, StepWaterTest as StepWaterTestType } from '@/data/problems/plan';
import { useProblems } from '@/providers/ProblemsProvider';
import { Ionicons } from '@expo/vector-icons';
import { Href, useRouter } from 'expo-router';
import type { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { Text, TouchableOpacity, View } from 'react-native';

type PlanStepRowProps = {
    step: PlanStep;
    /** The last row has no line below its number. */
    lastRow: boolean;
    /** Done and upcoming steps open when tapped; the current step is always open. */
    expanded: boolean;
    onToggle: () => void;
    onUndo: () => void;
    /** The step's form and button (the current step, or a safety question that is always open). */
    children?: ReactNode;
};

/** One step of the treatment checklist, drawn as a point on a vertical timeline. */
export default function PlanStepRow({ step, lastRow, expanded, onToggle, onUndo, children }: PlanStepRowProps) {
    const { t } = useTranslation();
    const current = step.status === 'current';
    const complete = step.status === 'complete';
    const open = current || expanded;

    return (
        <View className="flex-row gap-3">
            {/* Timeline: step number, then a line down to the next step. */}
            <View className="items-center w-8">
                <View
                    className={`w-8 h-8 rounded-full items-center justify-center ${complete
                        ? 'bg-success'
                        : current
                            ? 'bg-brand-navy'
                            : 'bg-surface-white border border-border-default'
                        }`}
                >
                    {complete ? (
                        <Ionicons name="checkmark" size={18} color={colors.surface.white} />
                    ) : step.isLast ? (
                        <Ionicons name="flag" size={15} color={current ? colors.surface.white : colors.text.sub} />
                    ) : (
                        <Text className={`text-small font-jakarta-extrabold ${current ? 'text-surface-white' : 'text-sub'}`}>
                            {step.number}
                        </Text>
                    )}
                </View>
                {lastRow ? null : <View className={`flex-1 w-0.5 my-1 rounded-full ${complete ? 'bg-success' : 'bg-border-default'}`} />}
            </View>

            <View className={`flex-1 ${lastRow ? '' : 'pb-4'}`}>
                {current ? (
                    <View className="rounded-2xl border-[1.5px] border-brand-aqua bg-surface-white px-4 py-4">
                        <Text className="text-h3 font-jakarta-extrabold text-brand-navy">{step.title}</Text>
                        <StepDetails step={step} />
                        {children}
                    </View>
                ) : (
                    <View>
                        <TouchableOpacity
                            onPress={onToggle}
                            activeOpacity={0.7}
                            accessibilityRole="button"
                            accessibilityState={{ expanded: open }}
                            className="flex-row items-center gap-2 min-h-11"
                        >
                            <Text
                                className={`flex-1 text-body-lg font-jakarta-bold ${complete ? 'text-sub' : 'text-charcoal'}`}
                            >
                                {step.title}
                            </Text>
                            <Ionicons name={open ? 'chevron-up' : 'chevron-down'} size={18} color={colors.text.sub} />
                        </TouchableOpacity>

                        {open ? <StepDetails step={step} muted /> : null}

                        {step.canUndo ? (
                            <TouchableOpacity onPress={onUndo} activeOpacity={0.7} className="self-start justify-center min-h-11">
                                <Text className="text-body font-jakarta-bold text-brand-navy underline">{t('problems_plan_undo')}</Text>
                            </TouchableOpacity>
                        ) : null}

                        {children}
                    </View>
                )}
            </View>
        </View>
    );
}

/** The step's text, notes and the question it checks. */
function StepDetails({ step, muted = false }: { step: PlanStep; muted?: boolean }) {
    return (
        <View className="mt-2 gap-3">
            {step.professionalHelp ? <ProfessionalHelp help={step.professionalHelp} /> : null}

            <TreatmentText blocks={step.blocks} muted={muted} />

            {step.notes.map((note, index) => (
                <View key={index} className="flex-row items-start gap-2.5 rounded-xl bg-surface-bg px-3 py-3">
                    <Ionicons name="information-circle" size={18} color={colors.brand.blueDark} />
                    <View className="flex-1">
                        <TreatmentText blocks={note} muted={muted} />
                    </View>
                </View>
            ))}

            {step.infoCards.length ? (
                <View>
                    <InfoCardLinks cards={step.infoCards} />
                </View>
            ) : null}

            {step.filterGuide ? <FilterCareGuide byType={step.filterGuide.byType} kind={step.filterGuide.kind} /> : null}

            {step.calculators.map((calc, index) => (
                <DoseCalculator key={`${calc.type}-${index}`} calc={calc} />
            ))}

            {step.waterTest ? <StepWaterTest waterTest={step.waterTest} /> : null}

            {step.requirementText ? (
                <View className="rounded-xl bg-surface-soft-aqua px-3 py-3">
                    <TreatmentText blocks={step.requirementText} muted={muted} />
                </View>
            ) : null}
        </View>
    );
}

/** Water-test buttons inside a treatment step: test now, enter results, and the retest note. */
function StepWaterTest({ waterTest }: { waterTest: StepWaterTestType }) {
    const { t } = useTranslation();
    const router = useRouter();
    const { setAnswersRequested } = useProblems();

    function openAnswers() {
        // The questions screen sits two screens back (questions → result → treatment).
        setAnswersRequested('list');
        router.dismiss(2);
    }

    const buttons = (
        <View className="gap-2.5">
            {waterTest.test ? (
                <TouchableOpacity
                    className="btn btn--primary min-h-12 gap-2"
                    activeOpacity={0.85}
                    accessibilityRole="button"
                    onPress={() => router.push('/(readings)/choose-test-method' as Href)}
                >
                    <Ionicons name="water" size={18} color={colors.surface.white} />
                    <Text className="btn__label btn__label--primary">
                        {t('problems_result_test_water')}
                    </Text>
                </TouchableOpacity>
            ) : null}
            {waterTest.enter ? (
                <TouchableOpacity
                    className="btn btn--secondary min-h-12 gap-2"
                    activeOpacity={0.6}
                    accessibilityRole="button"
                    onPress={() => router.push('/(readings)/enter-test-results' as Href)}
                >
                    <Ionicons name="create-outline" size={18} color={colors.brand.navy} />
                    <Text className="btn__label btn__label--secondary">
                        {t('problems_test_enter_results')}
                    </Text>
                </TouchableOpacity>
            ) : null}
            {waterTest.settings || waterTest.observations ? (
                <View className="flex-row flex-wrap gap-x-5">
                    {waterTest.settings ? (
                        <TextLink label={t('problems_test_pool_settings')} onPress={() => router.push('/(pool)/basics' as Href)} />
                    ) : null}
                    {waterTest.observations ? <TextLink label={t('problems_update_answers')} onPress={openAnswers} /> : null}
                </View>
            ) : null}
        </View>
    );

    return (
        <View className="gap-3">
            {waterTest.retestNote ? (
                <Text className="text-body font-jakarta text-sub leading-6">{waterTest.retestNote}</Text>
            ) : null}
            {waterTest.retestPh ? <Collapsible title={t('problems_test_retest_ph')}>{buttons}</Collapsible> : buttons}
        </View>
    );
}

function TextLink({ label, onPress }: { label: string; onPress: () => void }) {
    return (
        <TouchableOpacity onPress={onPress} activeOpacity={0.7} accessibilityRole="button" className="justify-center min-h-11">
            <Text className="text-body font-jakarta-bold text-brand-navy underline">{label}</Text>
        </TouchableOpacity>
    );
}
