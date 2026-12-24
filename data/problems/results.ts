import { colors } from '@/constants/theme';
import type { Ionicons } from '@expo/vector-icons';
import { assessProblem, isChemistryEntry, isSaltEntry } from './engine';
import type { Bilingual, EngineContext, ProblemCase } from './types';

/*
 * The result shown when the questions are finished, ported from the sibling
 * screen code (visible-view.js assessment() and the end of followup()).
 */

/** The sibling's swim status for a result. */
export type SwimStatus = 'ready' | 'more' | 'stop' | 'professional';

/** Short next actions the sibling shows when it needs more information before naming a cause. */
export type ActionKey =
    | 'flash_negative'
    | 'check_dry'
    | 'unknown_hazard'
    | 'identify_source'
    | 'identify_metal'
    | 'check_products'
    | 'milky_filter_check'
    | 'test_minerals'
    | 'test_metals'
    | 'get_help';

export type ProblemResult =
    | {
        type: 'finding';
        title: Bilingual;
        reason: Bilingual;
        status: SwimStatus;
        /** Safety findings lead to recommended actions instead of a treatment plan. */
        safety: boolean;
        /** A current chlorine reading is needed (the sibling's "Test result needed"). */
        needsReading: boolean;
        /** A saved test shows chlorine is in range: no plan, just Swim Status and verification. */
        chlorineInRange: boolean;
        /** "Trouble with your test?" under a chemistry result (visible-view.js reportTestProblem). */
        testTrouble: boolean;
        /** The result is checking a saved reading; reporting a test problem sets that test aside. */
        reviewing: boolean;
        clues: Bilingual[];
        alternatives: Bilingual[];
    }
    | {
        type: 'action';
        action: ActionKey;
        notice?: Bilingual;
        /** The next step is a fresh water test in the Readings tab. */
        canTestWater: boolean;
    };

/** Badge, icon and colours for each swim status. Text colours keep at least 4.5:1 contrast. */
export const SWIM_STATUS_UI: Record<
    SwimStatus,
    { labelKey: string; infoKey: string; icon: keyof typeof Ionicons.glyphMap; iconColor: string; badge: string; badgeText: string }
> = {
    ready: {
        labelKey: 'problems_result_status_ready',
        infoKey: 'problems_result_status_ready_info',
        icon: 'checkmark-circle',
        iconColor: colors.status.success,
        badge: 'bg-surface-mint',
        badgeText: 'text-success-text',
    },
    more: {
        labelKey: 'problems_result_status_more',
        infoKey: 'problems_result_status_more_info',
        icon: 'time',
        iconColor: colors.status.warning,
        badge: 'bg-warning-bg',
        badgeText: 'text-charcoal',
    },
    stop: {
        labelKey: 'problems_result_status_stop',
        infoKey: 'problems_result_status_stop_info',
        icon: 'close-circle',
        iconColor: colors.status.error,
        badge: 'bg-[#FDECEC]',
        badgeText: 'text-charcoal',
    },
    professional: {
        labelKey: 'problems_result_status_professional',
        infoKey: 'problems_result_status_professional_info',
        icon: 'construct',
        iconColor: colors.surface.white,
        badge: 'bg-brand-navy',
        badgeText: 'text-surface-white',
    },
};

const SWIM_STATUSES: SwimStatus[] = ['ready', 'more', 'stop', 'professional'];

/** The result of a finished case. */
export function getResult(problemCase: ProblemCase, context: EngineContext): ProblemResult {
    const { id, answers } = problemCase;
    const result = assessProblem(id, answers, context);
    const assessment = result.assessment;

    if (assessment) {
        return {
            type: 'finding',
            title: assessment.title,
            reason: assessment.reason,
            status: SWIM_STATUSES.find((status) => status === assessment.status) ?? 'more',
            safety: !!assessment.safety,
            needsReading: !!assessment.chlorineReadingPending && !assessment.safety && !assessment.urgentInterruption,
            chlorineInRange: !!assessment.chlorineInRange,
            testTrouble:
                !!assessment.chemistryRevision &&
                !assessment.safety &&
                !assessment.urgentInterruption &&
                !assessment.stripGuidance &&
                answers.details?.chemDpdInterference !== 'suspected' &&
                (isChemistryEntry(id) || isSaltEntry(id)),
            reviewing: !!assessment.waterTestReview,
            clues: assessment.decidingClues ?? [],
            alternatives: assessment.alternatives ?? [],
        };
    }

    // No cause yet: the same next action the sibling shows (visible-view.js followup()).
    const details = answers.details ?? {};
    let action: ActionKey = 'get_help';
    if (result.pendingFlash) action = 'flash_negative';
    else if (result.pendingHazard === 'stormEquipment') action = 'check_dry';
    else if (result.pendingHazard === 'unknown') action = 'unknown_hazard';
    else if (result.pendingHazard) action = 'identify_source';
    else if (result.pendingMetal) action = 'identify_metal';
    else if (result.pendingTreatment) action = 'check_products';
    else if (id === 'PT-002') action = details.milkyReadings === 'inRange' ? 'milky_filter_check' : 'test_minerals';
    else if (id === 'PT-006' || (id === 'PT-007' && details.stainCheck === 'tint')) action = 'test_metals';

    return {
        type: 'action',
        action,
        notice: result.immediateNotice,
        canTestWater:
            !result.pendingHazard && !result.pendingTreatment && !result.pendingMetal && action !== 'test_metals',
    };
}
