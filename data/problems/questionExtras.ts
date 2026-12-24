import {
    chemistryObservationDefaults,
    chlorineChartEvidence,
    followups,
    isChemistryEntry,
    isSaltEntry,
    testProblemLabels,
    waterReadingLabels,
    mobileCardAdditions,
    pumpFaultKeys,
    pumpFaultNotice,
    pumpQuestionVisuals,
    treatmentInfoCards,
    type InfoBlock,
    type InfoText,
} from './engine';
import { infoCardImages } from '@/constants/images';
import type { ImageSourcePropType } from 'react-native';
import type { Bilingual, EngineContext, ProblemCase } from './types';

/** The "Trouble with your test?" reasons; picking one tells the engine not to trust the reading. */
export const TEST_PROBLEM_CHOICES = Object.entries(testProblemLabels).map(([id, label]) => ({ id, label }));

/** Questions that show "Trouble with your test?" (visible-view.js reportTestProblem). */
const TEST_PROBLEM_QUESTIONS =
    /^(?:chem(?:Concern|ChlorineResult|DropResult|NumericResult|Sample|Delivery|Symptom)|bal(?:Focus|Measure|Pair|Cya|Hardness|Trend))$/;

/**
 * Extras the sibling shows with a question (visible-view.js followup):
 * "Learn more" info cards, the chlorine chart meanings and short notices.
 */

/** Info cards for questions matched by name (visible-view.js treatmentInfoButtons). */
const CARDS_BY_QUESTION: Record<string, string[]> = {
    balMeasure: ['balance-measurements'],
    balHardness: ['balance-measurements'],
    balCya: ['balance-measurements'],
    balTarget: ['balance-targets'],
    balLabel: ['balance-targets'],
    balFocus: ['water-balance'],
    balUse: ['stabilizer-care'],
    balPair: ['combined-chlorine'],
    balOxidizer: ['combined-chlorine'],
    balTrend: ['chlorine-demand'],
    balDemand: ['chlorine-demand'],
    sgFocus: ['salt-system'],
    sgProfile: ['salt-system'],
    sgManual: ['salt-system'],
    sgState: ['salt-system'],
    sgTemperature: ['salt-system'],
    sgAlert: ['salt-system'],
    sgSalt: ['salt-reading'],
    sgMixed: ['salt-reading'],
    sgControl: ['salt-control-location', 'salt-system'],
    sgCell: ['salt-cell-care'],
    saSafety: ['access-layers'],
    saFocus: ['access-layers'],
    saBarrier: ['access-layers'],
    saBarrierState: ['access-layers'],
    saContain: ['access-layers'],
    saLadder: ['access-layers'],
    saCoverType: ['cover-safety'],
    saCoverState: ['cover-safety'],
    saAlarm: ['access-alarms'],
    saEntry: ['access-entry'],
    saEntryPart: ['access-entry'],
    sfFinish: ['surface-finish'],
    sfNew: ['surface-finish'],
    sfFocus: ['surface-marks'],
    sfLoose: ['surface-marks'],
    sfStainResult: ['surface-marks'],
    sfDamage: ['surface-repair'],
    sfTile: ['surface-repair'],
    sfSafety: ['surface-repair'],
    sfFitting: ['pool-fittings'],
    sfFittingState: ['pool-fittings'],
    ctType: ['control-connection'],
    ctLocal: ['control-connection'],
    ctAccount: ['control-connection'],
    ctNetwork: ['control-connection'],
    ctMode: ['control-modes'],
    ctWork: ['control-modes'],
    ctSelection: ['control-modes'],
    ctClock: ['control-schedule'],
    ctSchedule: ['control-schedule'],
    ctLightKind: ['light-controls'],
    ctLightWater: ['light-controls'],
    ctLightState: ['light-controls'],
    ctLightSupport: ['light-controls'],
    htType: ['heating-types'],
    htControl: ['heating-controls'],
    htMode: ['heating-controls'],
    htState: ['heating-pauses'],
    htAir: ['heating-pauses'],
    htSolar: ['heating-pauses'],
    htTemperature: ['heating-temperature'],
    clType: ['cleaner-types'],
    clBooster: ['cleaner-booster'],
    clCatch: ['cleaner-collector'],
    clHose: ['cleaner-collector'],
    clCoverage: ['cleaner-coverage'],
    lossCompare: ['bucket-test'],
    lossCompareValid: ['bucket-test'],
    lossRefill: ['autofill'],
    lossFillType: ['autofill'],
    lossSpaLayout: ['spa-transfer'],
    lossSpaPool: ['spa-transfer'],
    eqPressure: ['filter-reading'],
    filterKind: ['equipment-model'],
    chemDpdInterference: ['test-range'],
};

/** Info cards for questions matched by their name prefix, checked before the table above. */
function cardsByPrefix(key: string): string[] | null {
    if (key.startsWith('fire')) return ['fire-sources'];
    if (key.startsWith('an')) return ['wildlife-help', 'animal-water'];
    if (key.startsWith('bs')) return ['dark-spots', 'surface-mold'];
    if (key.startsWith('ff')) {
        if (key === 'ffSource') return [];
        return [key.startsWith('ffWaterline') || key === 'ffWipeResult' ? 'surface-ring' : 'surface-foam'];
    }
    if (key.startsWith('gw')) {
        const extra = key === 'gwYellow' || key === 'gwPollen' ? ['pollen-growth'] : key === 'gwSystem' || key === 'gwProductLabel' ? ['growth-treatment'] : [];
        return ['growth-lookalikes', ...extra];
    }
    return null;
}

/** Cards added on top of the ones above (visible-view.js extraCards). */
function extraCards(key: string): string[] {
    return [
        ...(['eqLevel', 'lossLevel'].includes(key) ? ['normal-water-level'] : []),
        ...(pumpFaultKeys.includes(key) ? ['pump-symptoms'] : []),
        ...(['equipmentClue', 'eqClue', 'pumpState', 'runningPumpState', 'pfWater'].includes(key) ? ['which-basket'] : []),
    ];
}

/** Text block types. */
const TEXT_BLOCKS: (keyof InfoBlock)[] = ['text', 'heading', 'callout', 'items', 'orderedItems', 'table', 'comparison'];

/** A picture exported from the sibling card, with its Spanish version when the picture has text. */
export type InfoPicture = { en: ImageSourcePropType; es?: ImageSourcePropType };
/** One part of a card: a text block or a picture. */
export type InfoPart = InfoBlock & { picture?: InfoPicture };
export type InfoCard = { key: string; title: Bilingual; blocks: InfoPart[] };

function infoPicture(key: string, part: string): InfoPicture | null {
    const en = infoCardImages[`${key}:${part}`];
    return en ? { en, es: infoCardImages[`${key}:${part}:es`] } : null;
}

/**
 * The info card for a key, in the sibling's order: the top picture when the card has one,
 * then its blocks and the mobile additions (treatment-info.js showTreatmentInfo).
 */
export function infoCard(key: string): InfoCard | null {
    const card = treatmentInfoCards[key];
    if (!card) return null;
    const top = infoPicture(key, 'art');
    // With a top picture, the sibling leaves out the block drawings it replaces.
    const blocks = card.blocks.filter(
        (block) =>
            !(top && (block.illustration || block.diagram || (block.comparison && ['heater-startup', 'pool-spa-water-path'].includes(key)))),
    );
    const parts = [...blocks, ...(mobileCardAdditions[key] ?? [])].flatMap((block, index): InfoPart[] => {
        if (block.illustration || block.diagram || block.figures || block.photos) {
            const picture = infoPicture(key, String(index));
            return picture ? [{ picture }] : [];
        }
        return TEXT_BLOCKS.some((type) => block[type] !== undefined) ? [block] : [];
    });
    const all = top ? [{ picture: top }, ...parts] : parts;
    return all.length > 0 ? { key, title: card.title, blocks: all } : null;
}

export type QuestionExtras = {
    /** "Learn more" cards under the question. */
    infoCards: InfoCard[];
    /** "What do these choices mean?" on the chlorine chart question. */
    chartMeanings: { label: Bilingual; meaning: Bilingual }[];
    /** Red warning on the pump fault questions. */
    pumpFault: Bilingual | null;
    /** "Your pump is scheduled off…" */
    pumpScheduled: boolean;
    /** "If equipment was wet or damaged…" on the fire access question. */
    fireNote: boolean;
    /** "Simplified examples…" under the pump pictures. */
    pumpPictureNote: boolean;
    /** "Trouble with your test?" reasons; picking one tells the engine not to trust the reading. */
    testProblems: { id: string; label: Bilingual }[];
    /** "Saved pool type · Chlorine", when the pool type answered a question for the owner. */
    savedPoolType: EngineContext['type'] | null;
    /** The salt value of the saved test linked to this problem. */
    savedSalt: { label: Bilingual; value: number } | null;
};

type QuestionStep = { key: string; equipmentContext?: string; notice?: Bilingual };

export function questionExtras(step: QuestionStep, problemCase: ProblemCase, context: EngineContext): QuestionExtras {
    const { key, equipmentContext } = step;
    const hasNotice = !!step.notice;
    const { id, answers } = problemCase;
    const details = answers.details ?? {};
    const linkedTest = context.savedTests.find((test) => test.id === answers.savedTestId);
    const salt = linkedTest?.readings.salt;
    const keys = [...new Set([...(cardsByPrefix(key) ?? CARDS_BY_QUESTION[key] ?? []), ...extraCards(key)])];
    const chart = followups.chemChlorineResult?.options ?? {};
    return {
        infoCards: keys.map(infoCard).filter((card): card is InfoCard => card !== null),
        chartMeanings:
            key === 'chemChlorineResult'
                ? Object.entries(chlorineChartEvidence).flatMap(([choice, meaning]) =>
                    chart[choice] ? [{ label: chart[choice], meaning }] : [],
                )
                : [],
        pumpFault: key === 'pfSymptoms' ? pumpFaultNotice : null,
        pumpScheduled: !hasNotice && equipmentContext === 'pump-scheduled',
        fireNote: key === 'fireAccess',
        pumpPictureNote: Object.hasOwn(pumpQuestionVisuals, key),
        testProblems:
            TEST_PROBLEM_QUESTIONS.test(key) &&
            (isChemistryEntry(id) || isSaltEntry(id)) &&
            details.chemDpdInterference !== 'suspected'
                ? TEST_PROBLEM_CHOICES
                : [],
        savedPoolType:
            (key === 'gwPattern' || key === 'chemSymptom') &&
            chemistryObservationDefaults(id, answers, context).some((item) => ['gwSystem', 'chemDelivery'].includes(item.question))
                ? context.type
                : null,
        savedSalt: key === 'sgSalt' && typeof salt === 'number' ? { label: waterReadingLabels.salt, value: salt } : null,
    };
}

/** Text that may be `{en, 'es-ES'}` or `[en, es]`, in the app language. */
export function infoText(value: InfoText, language: string): string {
    const spanish = language.startsWith('es');
    if (Array.isArray(value)) return spanish ? value[1] : value[0];
    return spanish ? value['es-ES'] : value.en;
}
