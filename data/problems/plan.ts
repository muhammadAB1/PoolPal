import {
    animalCleanupGuide,
    assessProblem,
    balanceRetestStep,
    blackAlgaePhases,
    checkDisinfection,
    confirmedSaltAlert,
    disinfectionError,
    extraTreatmentInfo,
    finishFloodTreatment,
    fireLightAshChecklist,
    floodTreatmentError,
    followups,
    hasFireReport,
    hasTwoSurfaceAreas,
    heaterGuideModel,
    heaterReferenceSummary,
    isAccessEntry,
    isChemistryEntry,
    isCleanerEntry,
    isControlEntry,
    isEquipmentEntry,
    isHeatingEntry,
    isProfessionalHelpStep,
    isSaltEntry,
    isSurfaceEntry,
    isWaterLossEntry,
    metalNames,
    mobileTreatmentCards,
    normalizeRecoveryPlan,
    problemTestingText,
    professionalHelpTitle,
    pumpFlowVerification,
    recordFloodCheck,
    requiredStepReady,
    saltEquipmentFields,
    saltReferenceSummary,
    savedChemistryTest,
    savedSaltReference,
    saveSaltReference,
    showsPumpFlowReview,
    startFloodTreatment,
    treatmentCards,
    treatmentDescription,
    treatmentNeedsWaterTest,
    treatmentProductOptions,
    treatmentSupplies,
    treatmentPlainText,
    treatmentStepNotes,
    treatmentTitle,
    validRecoveryPlan,
    volumeUnitForCountry,
    wildlifeContact,
    wildlifeLocationLabel,
    wildlifeSituation,
} from './engine';
import { stepCalculators, type StepCalculator } from './calculators';
import { clearSaltFollowup } from './flow';
import { engineLanguage } from './inputs';
import { infoCard, type InfoCard } from './questionExtras';
import type {
    Bilingual,
    DisinfectionProtocol,
    EngineAnswer,
    EngineAssessment,
    EngineContext,
    EngineLanguage,
    FloodResult,
    FloodStart,
    PlanItem,
    ProblemCase,
    RecoveryPlan,
    TreatmentPrep,
    TypedValues,
} from './types';

/*
 * The treatment checklist, ported from the sibling screen code
 * (visible-view.js plan(), app.js changeVisibleStep / submitSewagePrerequisite /
 * submitGreenMetalResult). Step wording comes from the sibling's own text helpers.
 */

/** A run of text, bold or not. */
export type TextSegment = { text: string; bold: boolean };

/** A paragraph or a list in a step's text. Each line is a list of segments. */
export type TextBlock = { type: 'paragraph' | 'bullets' | 'numbered'; lines: TextSegment[][] };

/** The small form some steps show before they can continue. */
export type StepForm =
    | { type: 'product' }
    | { type: 'requirement'; question: string; label: Bilingual; options: { id: string; label: Bilingual }[] }
    | { type: 'metal'; options: { id: string; label: Bilingual }[] }
    /** "Record the disinfection period" (disinfection.js disinfectionFields). */
    | { type: 'contact'; fields: FormField[]; raccoon: boolean; scope: string; fc: number; warmWater: boolean }
    /** The 28-hour flood treatment: start, water checks, then finish (flood-care.js floodTreatmentForm). */
    | { type: 'flood'; start?: FloodStart; useCelsius: boolean; interruptedAt?: string };

/** A typed field of a step form. `time` fields hold a local date and time. */
export type FormField = { name: string; labelKey: string; unit?: string; time?: boolean };

/** "Save cleanup plan" on the flood or sewage recovery step (recovery-plan.js recoveryPlanForm). */
export type RecoveryForm = { allowTimed: boolean; allowDrain: boolean; values: TypedValues };

/** What saving a step form returns: the updated case, a message, or both (after a restart). */
export type FormSave = { next?: ProblemCase; error?: string };

/** Why the current step cannot be marked complete yet. */
export type StepHint = 'circulation' | 'flow' | 'metal' | 'record' | 'recovery' | 'retest' | 'test' | 'answers';

export type PlanStep = {
    key: string;
    number: number;
    title: string;
    blocks: TextBlock[];
    /** Extra notes shown after the main text. */
    notes: TextBlock[][];
    /** What the step's question checks, shown above its form. */
    requirementText?: TextBlock[];
    status: 'complete' | 'current' | 'upcoming';
    /** The final "verify" step only explains what to check; it has no button. */
    isLast: boolean;
    canComplete: boolean;
    canUndo: boolean;
    /** Professional-help steps continue instead of completing. */
    continueLabel: boolean;
    form?: StepForm;
    hint?: StepHint;
    /** "Learn more" cards for this step. */
    infoCards: InfoCard[];
    /** "How to clean my filter" on filter steps; `kind` opens the owner's filter type. */
    filterGuide?: { byType: boolean; kind?: string };
    /** "Consider professional help" at the top of the sewage step that offers it. */
    professionalHelp?: { title: string; body: string };
    /** Water-test buttons in the step (visible-view.js plan testHandoff / testWater / chlorineRetestLink). */
    waterTest?: StepWaterTest;
    /** Amount calculators for chlorine, pH, salt or a label dose. */
    calculators: StepCalculator[];
    recovery?: RecoveryForm;
};

/**
 * `enter` adds "Enter existing results", `settings` "Pool settings", `observations` "Update observations".
 * `retestPh` puts the button inside "Retest after adjusting pH". `retestNote` explains what result is needed.
 */
export type StepWaterTest = {
    test: boolean;
    enter?: boolean;
    settings?: boolean;
    observations?: boolean;
    retestPh?: boolean;
    retestNote?: string;
};

/** A product the sibling recommends for this plan. `asin` also finds it in our Shop when it is there. */
export type PlanProduct = { id: string; asin?: string; name: string; kind: string; body: string; url: string };

export type PlanProducts = { heading: string; intro?: string; items: PlanProduct[]; needs: string[] };

/**
 * A button under the checklist (visible-view.js plan). `question` buttons reopen that question;
 * 'observations' opens the answers list; the others go to another screen.
 */
export type PlanButton =
    | { type: 'reportChange' | 'incident' | 'fireChecks'; question: string }
    | { type: 'swim' | 'observations' | 'restart' | 'testWater' | 'diagnosis' };

/** A saved detail such as "Pump: Hayward MaxFlo". */
export type PlanDetail = { label: string; value: string };

/** Extra information on the plan page (visible-view.js plan), each shown only when it applies. */
export type PlanExtras = {
    /** "Your saved equipment details". */
    equipment?: PlanDetail[];
    /** "Your saved salt system details". */
    salt?: PlanDetail[];
    /** "Saved salt system alert" with what it means. */
    saltAlert?: TextBlock[];
    /** "Saved heater message" with what it means. */
    heaterMessage?: TextBlock[];
    /** "Use the guide for <model>". */
    heaterModel?: string;
    /** The finding and "Your pump observations". */
    pumpObservations?: { title: string; reason: string; evidence: string };
    /** "Check the jets again later…" */
    pumpFlowNote?: string;
    /** "Could sunscreen or lotion leave this ring?" */
    sunscreen: boolean;
    cleanupNote?: string;
    sewageAlternative?: { title: string; blocks: TextBlock[] };
    /** "Consider professional help", when no step carries it. */
    professionalHelp?: { title: string; body: string };
};

/** Equipment fields the owner may have saved (visible-view.js plan). */
const EQUIPMENT_FIELDS: [string, Bilingual][] = [
    ['pumpModel', { en: 'Pump', 'es-ES': 'Bomba' }],
    ['filterModel', { en: 'Filter', 'es-ES': 'Filtro' }],
    ['equipmentMessage', { en: 'Screen message', 'es-ES': 'Mensaje en pantalla' }],
    ['controlModel', { en: 'Refill/spa control', 'es-ES': 'Control del llenado/spa' }],
    ['cleanerModel', { en: 'Cleaner', 'es-ES': 'Limpiafondos' }],
    ['heaterModel', { en: 'Heater', 'es-ES': 'Calentador' }],
    ['heaterControlModel', { en: 'Heating control', 'es-ES': 'Control de calefacción' }],
    ['automationModel', { en: 'Controller/timer', 'es-ES': 'Controlador/temporizador' }],
    ['lightModel', { en: 'Lights', 'es-ES': 'Luces' }],
    ['controlApp', { en: 'App', 'es-ES': 'App' }],
    ['finishMaker', { en: 'Finish maker/installer', 'es-ES': 'Fabricante/instalador' }],
    ['finishProduct', { en: 'Finish/coating', 'es-ES': 'Acabado/pintura' }],
    ['fittingModel', { en: 'Fitting', 'es-ES': 'Accesorio' }],
    ['safetyModel', { en: 'Safety device', 'es-ES': 'Dispositivo de seguridad' }],
    ['safetyNote', { en: 'Observed fault', 'es-ES': 'Fallo observado' }],
    ['saltModel', { en: 'Salt controller', 'es-ES': 'Controlador salino' }],
    ['saltCellModel', { en: 'Salt cell', 'es-ES': 'Célula salina' }],
    ['saltControlModel', { en: 'Salt automation', 'es-ES': 'Automatización salina' }],
];

/** One item of the light-ash checklist, opened to read its steps. */
export type CleanupItem = { title: string; blocks: TextBlock[]; infoCards: InfoCard[] };

/** Who to call about an animal in the pool (visible-view.js wildlifeHelpCard). */
export type WildlifeHelp = { title: string; place: string; help: string; hours?: string; phone?: string; tel?: string; url?: string };

export type TreatmentPlan = {
    title: string;
    subtitle: string;
    notice?: string;
    wildlife?: WildlifeHelp;
    /** The finding's reason, shown for some plans (animal, growth, balance…). */
    reasonNote?: string;
    safety: boolean;
    steps: PlanStep[];
    done: number;
    total: number;
    /** "Light-ash checklist" after a fire report; `canUpdate` adds the "Update fire checks" hint. */
    fireCleanup?: { canUpdate: boolean; items: CleanupItem[] };
    /** "Cleanup steps for after safe access" while an animal is still in the pool. */
    animalCleanup?: TextBlock[];
    extras: PlanExtras;
    /** "Recommended products & tools", or "What to have ready" when there are no picks. */
    products?: PlanProducts;
    /** Buttons under the checklist, in the sibling's order. */
    buttons: PlanButton[];
    /** "Save your salt system details (optional)" on salt plans. */
    saltObservations: boolean;
    /** Black algae plans group their steps: each phase starts at a step index. */
    phases?: { title: string; start: number }[];
};

/** Info cards named for a step by key (visible-view.js stepInfoCards). */
const STEP_INFO_CARDS: Record<string, string[]> = {
    surfaceFilm: ['surface-ring'],
    'equipment-gauge-zero': ['filter-air-relief'],
    'equipment-return-path': ['return-jet'],
};

/** Steps that show "How to clean my filter" (visible-view.js plan). */
const FILTER_GUIDE_STEPS = [
    'salt-operating', 'salt-flow', 'filter', 'filterPressure', 'stormFilter', 'stormSilt', 'flow', 'settle',
    'filterMedia', 'flash-filter', 'flood-filter', 'filter-clear', 'fineFilter', 'phosphateFilter',
    'equipment-filter-clean', 'heater-filter-pressure', 'pump-flow-clues',
];

/** "Learn more" cards for a step, in the sibling's order (visible-view.js plan treatmentInfoButtons). */
function stepInfoCards(item: PlanItem, assessment: EngineAssessment): InfoCard[] {
    const falseLow = item.key === 'chem-kit' && (!!(assessment.waterTestReview as { warning?: unknown } | undefined)?.warning || !!assessment.chlorineFalseLowWarning);
    const keys = [
        ...((item.infoCards as string[] | undefined) ?? []),
        ...(STEP_INFO_CARDS[item.key] ?? []),
        ...mobileTreatmentCards(item),
        ...extraTreatmentInfo(item, assessment),
        ...(falseLow ? ['chlorine-false-low'] : []),
        ...treatmentCards(item.body, ...treatmentStepNotes(item)),
    ];
    return [...new Set(keys)].map(infoCard).filter((card): card is InfoCard => card !== null);
}

const readingsName: Record<EngineLanguage, [string, string]> = {
    en: ['the app’s water-testing feature', 'Readings'],
    'es-ES': ['el análisis del agua de la app', 'Valores'],
};

const fallback = {
    checklist: { en: 'Treatment checklist', 'es-ES': 'Lista de tratamiento' },
    hazardTitle: { en: 'What to do now', 'es-ES': 'Qué hacer ahora' },
    hazardSubtitle: {
        en: 'Follow these steps for the condition you reported.',
        'es-ES': 'Sigue estos pasos para el problema que has indicado.',
    },
};

/** The checklist for a finished case, or null when there is no cause yet. */
export function getPlan(problemCase: ProblemCase, context: EngineContext, language: string): TreatmentPlan | null {
    const assessment = assessProblem(problemCase.id, problemCase.answers, context).assessment;
    if (!assessment) return null;

    const lang = engineLanguage(language);
    const loc = (value: unknown) => planText(value, lang);
    const options = { loc, escape: escapeHtml, lang };
    const { answers } = problemCase;
    const checked = problemCase.checked ?? [];
    const algae = assessment.id === 'algae';
    const chlorinePlan = assessment.chlorineVerification;
    const balanceRetest = balanceRetestStep(assessment.id);
    const prerequisite = assessment.treatmentPrerequisite as { ready?: boolean } | undefined;
    const dosingPaused = !!prerequisite && !prerequisite.ready;
    const blackAlgaeFlowReady =
        !!assessment.blackAlgaeRevision &&
        (prerequisite ? !!prerequisite.ready : answers.flow === 'normal' || (!!assessment.spotOrigin && answers.details?.bsFlow === 'normal'));

    const helpBody = (assessment.professionalHelp as { body?: unknown } | undefined)?.body;
    const professionalHelp = helpBody ? { title: loc(professionalHelpTitle), body: loc(helpBody) } : undefined;

    const evidence = problemCase.contactEvidence;
    const protocol = assessment.disinfection as DisinfectionProtocol | undefined;
    const recoveryScope = assessment.recoveryPlanScope as string | undefined;
    const recoveryPlan = answers.details?.recoveryPlan as unknown as RecoveryPlan | undefined;
    // The step that carries "Save cleanup plan" (visible-view.js plan recoveryKey).
    const recoveryKey = recoveryScope
        ? (assessment.plan.find((step) => ['flood-recovery', 'flood-help', 'sewage-recovery'].includes(step.key))?.key ??
          (recoveryScope === 'sewage' ? 'sewage-0' : undefined))
        : undefined;

    const steps: PlanStep[] = [];
    assessment.plan.forEach((saved, index) => {
        const item = balanceRetest && saved.key === balanceRetest.key ? balanceRetest : saved;
        if (((chlorinePlan && !algae) || balanceRetest) && item.key === 'verify') return;

        const complete = checked.includes(item.key);
        const current = index === checked.length;
        const isLast = item.key === 'verify';
        const ready = requiredStepReady(assessment, index, checked, answers, problemCase.prep, evidence, false);
        const requirement = item.requirement ? followups[item.requirement.question] : undefined;
        const safeAccessCheck = !!assessment.animalCare && item.requirement?.question === 'anClear';

        let form: StepForm | undefined;
        if ((current || safeAccessCheck) && item.requirement && requirement) {
            form = {
                type: 'requirement',
                question: item.requirement.question,
                label: requirement.label,
                options: Object.entries(requirement.options).map(([id, label]) => ({ id, label })),
            };
        } else if (current && item.key === 'identifyMetal' && assessment.greenMetalReview) {
            form = {
                type: 'metal',
                options: [
                    ...Object.entries(metalNames).map(([id, label]) => ({ id, label })),
                    { id: 'negative', label: { en: 'No metals detected in this test', 'es-ES': 'Este análisis no detectó metales' } },
                ],
            };
        } else if (current && item.key === 'incident-contact' && assessment.floodRevision) {
            // The timer only runs on a saved written plan that calls for chlorine treatment.
            if (validRecoveryPlan(recoveryPlan, 'flood') && recoveryPlan?.method === 'timed') {
                const interruption = problemCase.floodInterruption as { at?: string } | undefined;
                form = {
                    type: 'flood',
                    start: problemCase.floodStart as FloodStart | undefined,
                    useCelsius: volumeUnitForCountry(context.country) === 'L',
                    interruptedAt: interruption?.at,
                };
            }
        } else if (current && item.key === 'incident-contact' && protocol) {
            form = contactForm(protocol, context.country, lang);
        } else if (current && algae && item.key === 'product' && !dosingPaused && (!assessment.blackAlgaeRevision || blackAlgaeFlowReady)) {
            form = { type: 'product' };
        }
        const recovery: RecoveryForm | undefined =
            recoveryKey && item.key === recoveryKey
                ? {
                    allowTimed: !!assessment.recoveryPlanTimed,
                    allowDrain: !!assessment.recoveryPlanDrain,
                    values: recoveryValues(recoveryPlan),
                }
                : undefined;

        steps.push({
            key: item.key,
            number: index + 1,
            title: unescapeHtml(treatmentTitle(item, options)),
            blocks: htmlToBlocks(treatmentDescription(item.body, { ...options, stepKey: item.key })),
            notes: treatmentStepNotes(item).map((note) => htmlToBlocks(treatmentDescription(note, options))),
            requirementText: item.requirement
                ? htmlToBlocks(treatmentDescription(item.requirement.text, { ...options, paragraph: false }))
                : undefined,
            status: complete ? 'complete' : current ? 'current' : 'upcoming',
            isLast,
            canComplete: current && !isLast && ready && !form,
            canUndo: complete && index === checked.length - 1,
            continueLabel: isProfessionalHelpStep(item),
            form,
            hint: current && !ready && !form && !recovery ? stepHint(assessment, item, algae) : undefined,
            recovery,
            infoCards: stepInfoCards(item, assessment),
            filterGuide:
                FILTER_GUIDE_STEPS.includes(item.key) && !(assessment.equipment && ['filterMedia', 'filter-clear'].includes(item.key))
                    ? {
                        byType: item.key === 'heater-filter-pressure',
                        kind: item.key === 'equipment-filter-clean' ? (assessment.filterKind as string | undefined) : undefined,
                    }
                    : undefined,
            professionalHelp: item.key === 'sewage-3' ? professionalHelp : undefined,
            waterTest: stepWaterTest(problemCase, assessment, item, { index, current, complete, isLast, blackAlgaeFlowReady }, lang),
            calculators: stepCalculators(
                problemCase,
                assessment,
                item,
                { complete, ready, blocked: !(complete || isLast || current || safeAccessCheck), blackAlgaeFlowReady },
                context,
                lang,
            ),
        });
    });

    const details = answers.details ?? {};
    const showFireCleanup = assessment.id !== 'fire-light' && (!!assessment.fireCare || hasFireReport(details));
    const waitingForAnimalRemoval =
        !!assessment.animalCare && assessment.plan.some((step) => ['anClear', 'anCarcass'].includes(step.requirement?.question ?? ''));

    return {
        title: loc(assessment.planTitle ?? (assessment.safety ? fallback.hazardTitle : fallback.checklist)),
        subtitle: loc(
            assessment.planSubtitle ?? (assessment.safety ? fallback.hazardSubtitle : assessment.title),
        ),
        notice: assessment.planNotice ? loc(assessment.planNotice) : undefined,
        wildlife: wildlifeHelp(assessment, answers.details ?? {}, lang),
        reasonNote:
            !assessment.hidePlanReason &&
            ((assessment.chlorineReadingPending && assessment.needsProfile) ||
                assessment.balanceCare ||
                assessment.growthCare ||
                assessment.floatingCare ||
                assessment.animalCare ||
                assessment.spotCare)
                ? loc(assessment.reason)
                : undefined,
        safety: !!assessment.safety,
        steps,
        done: steps.filter((step) => step.status === 'complete').length,
        total: steps.filter((step) => !step.isLast).length,
        fireCleanup: showFireCleanup
            ? {
                canUpdate: !!assessment.fireCare,
                items: fireLightAshChecklist().map((item) => ({
                    title: loc(item.title),
                    blocks: htmlToBlocks(treatmentDescription(item.body, options)),
                    infoCards: (item.infoCards ?? []).map(infoCard).filter((card): card is InfoCard => card !== null),
                })),
            }
            : undefined,
        animalCleanup: waitingForAnimalRemoval
            ? htmlToBlocks(
                treatmentDescription(
                    {
                        blocks: animalCleanupGuide.map((block) => {
                            const ordered = (block as { orderedItems?: unknown }).orderedItems;
                            return ordered ? { type: 'ordered', items: ordered } : block;
                        }),
                    },
                    options,
                ),
            )
            : undefined,
        extras: planExtras(problemCase, assessment, context, lang, professionalHelp),
        products: planProducts(problemCase, assessment, context, lang, blackAlgaeFlowReady),
        buttons: planButtons(problemCase, assessment),
        saltObservations: isSaltEntry(problemCase.id) && !assessment.safety && !assessment.urgentInterruption,
        phases: assessment.blackAlgaeRevision
            ? blackAlgaePhases
                .map((phase) => ({ title: loc(phase.title), start: steps.findIndex((step) => step.key === phase.first) }))
                .filter((phase) => phase.start >= 0)
            : undefined,
    };
}

const retestNotes = {
    // chlorineRetestNote('missing'): no linked follow-up test is saved yet.
    missing: {
        en: 'Save a fresh test taken after the product’s full mixing and waiting time.',
        'es-ES': 'Guarda un análisis reciente hecho tras cumplir todo el tiempo de mezcla y espera del producto.',
    },
    blackAlgae: {
        en: 'Save a fresh test after the full label wait. If the water is clear, use the results with the pH and chlorine calculators.',
        'es-ES': 'Guarda un análisis reciente tras la espera de la etiqueta. Si el agua está clara, usa los resultados con las calculadoras de pH y cloro.',
    },
};

/** Water-test buttons for one step, with the sibling's conditions (visible-view.js plan). */
function stepWaterTest(
    problemCase: ProblemCase,
    a: EngineAssessment,
    item: PlanItem,
    step: { index: number; current: boolean; complete: boolean; isLast: boolean; blackAlgaeFlowReady: boolean },
    lang: EngineLanguage,
): StepWaterTest | undefined {
    const { id, answers } = problemCase;
    const checked = problemCase.checked ?? [];
    const chlorinePlan = a.chlorineVerification;
    const prerequisite = a.treatmentPrerequisite as { ready?: boolean } | undefined;
    const dosingPaused = !!prerequisite && !prerequisite.ready;
    const algae = a.id === 'algae';

    // testHandoff: a chlorine reading is still needed for this result.
    if (['chem-save', 'balance-cc-repeat'].includes(item.key) && a.chlorineReadingPending && !a.safety && !a.urgentInterruption) {
        return a.needsProfile ? { test: false, settings: true } : { test: true, enter: true };
    }
    // After the chlorine dose: a fresh follow-up test, and what it needs to show.
    const canRetest = !!chlorinePlan && !a.safety && !a.urgentInterruption && !dosingPaused;
    if (canRetest && (step.current || step.complete || step.isLast) && (['chem-retest', 'balance-retest'].includes(item.key) || (algae && step.isLast))) {
        return { test: true, retestNote: planText(a.blackAlgaeRevision ? retestNotes.blackAlgae : retestNotes.missing, lang) };
    }
    if (a.chlorineReadback && item.key === 'chem-retest') return { test: true };
    // "Retest after adjusting pH"
    if (item.key === 'chem-ph' && !dosingPaused && (a.chlorinePrep || chlorinePlan === 'routine')) return { test: true, retestPh: true };
    // Algae: the reading before the dose.
    const preparing = step.blackAlgaeFlowReady && !checked.includes('product');
    if (algae && (a.blackAlgaeRevision ? preparing && item.key === 'algaeWater' : step.current && item.key === 'readings' && !dosingPaused)) {
        return { test: true };
    }
    if (item.key === 'spot-water-test') return { test: true };
    // Any other step that asks for a chlorine or pH reading.
    const animalReady =
        !a.animalCare || (answers.details?.anClear === 'yes' && !a.requiresRestorationReview && step.isLast && step.index === checked.length);
    if (!chlorinePlan && !a.chlorinePrep && !a.chlorineReadback && !a.chlorineReadingPending && treatmentNeedsWaterTest(item) && animalReady) {
        return { test: true, settings: !!a.needsProfile, observations: isChemistryEntry(id) || isSaltEntry(id) };
    }
    return undefined;
}

/** "Recommended products & tools" under the plan (shop-products.js recommendedProductsSection). */
function planProducts(
    problemCase: ProblemCase,
    a: EngineAssessment,
    context: EngineContext,
    lang: EngineLanguage,
    blackAlgaeFlowReady: boolean,
): PlanProducts | undefined {
    const { id, answers } = problemCase;
    const tests = context.savedTests;
    const saved = tests.find((test) => test.id === (a.savedTestId ?? answers.savedTestId));
    const selected = isChemistryEntry(id) || isSaltEntry(id) ? savedChemistryTest(answers, context) : null;
    const prerequisite = a.treatmentPrerequisite as { ready?: boolean } | undefined;
    const picks = treatmentProductOptions(
        { ...a, caseId: id },
        {
            settings: context,
            tests,
            record: { answers },
            readings: (saved ?? selected)?.readings,
            dosingPaused: !!prerequisite && !prerequisite.ready,
            blackAlgaeFlowReady,
        },
    );
    const { needs } = treatmentSupplies(a);
    if (!picks.length && !needs.length) return undefined;

    const s = (en: string, es: string) => (lang === 'en' ? en : es);
    const details = answers.details ?? {};
    const manualCleanerTools = picks.some((item) => item.asin === 'B0032JSQ5M');
    const canSaveCleanerModel = !!details.clType && details.clType !== 'unknown';
    const onlySupplemental = picks.length > 0 && picks.every((item) => item.supplemental);
    const intro =
        a.id === 'cleaner-tools'
            ? s('Choose the tools you need for skimming, brushing, or vacuuming by hand.', 'Elige las herramientas que necesites para recoger residuos, cepillar o aspirar a mano.')
            : a.id === 'phosphate-test-choice'
                ? s('Use the kit and any tools you need for a home test. You can also take a fresh sample to a pool store.', 'Usa el kit y los útiles que necesites para medir en casa. También puedes llevar una muestra reciente a una tienda de piscinas.')
                : a.cleaner && manualCleanerTools
                    ? s('Use these optional tools to clean by hand once any treatment wait is over.', 'Usa estas herramientas opcionales para limpiar a mano cuando termine la espera del tratamiento.') +
                    (canSaveCleanerModel ? s(' Save your cleaner model and what you found to see matching parts.', ' Guarda el modelo y lo que encontraste para ver los repuestos compatibles.') : '')
                    : onlySupplemental || a.cleaner || a.controls || a.accessCare || a.waterTestReview || prerequisite?.ready === false || a.id === 'heater-safe-access'
                        ? s('Use what you already have to follow the checks above. These products are optional.', 'Usa lo que ya tengas para las comprobaciones anteriores. Estos productos son opcionales.')
                        : a.heating
                            ? s('Use the tools that fit your treatment and equipment. If the filter needs cleaning, choose the tool for your filter type.', 'Usa las herramientas que sirvan para tu tratamiento y equipo. Si toca limpiar el filtro, elige la herramienta para tu tipo de filtro.')
                            : s('Here are some products we think you’ll need:', 'Estos son algunos productos que creemos que puedes necesitar:');

    return {
        heading: picks.length ? s('Recommended products & tools', 'Productos y herramientas recomendados') : s('What to have ready', 'Qué tener a mano'),
        intro: picks.length ? intro : undefined,
        items: picks.map((item) => ({
            id: item.asin ?? item.sku ?? item.name,
            asin: item.asin,
            name: item.name,
            kind: planText(item.kind, lang),
            body: planText(item.body, lang),
            url: item.url,
        })),
        needs: picks.length ? [] : needs.map((need) => planText(need, lang)),
    };
}

/** The buttons under the checklist, with the sibling's conditions (visible-view.js plan, problem-form-actions). */
function planButtons(problemCase: ProblemCase, a: EngineAssessment): PlanButton[] {
    const { id, answers } = problemCase;
    const buttons: PlanButton[] = [];
    const add = (button: PlanButton) => {
        if (!buttons.some((item) => item.type === button.type)) buttons.push(button);
    };
    const recheck = typeof a.ownerRecheckQuestion === 'string' ? a.ownerRecheckQuestion : '';
    const pumpReview = showsPumpFlowReview(a);

    // "Report what changed"
    if (!a.spotCare && !a.blackAlgaeRevision && !a.safety && recheck && Object.hasOwn(followups, recheck)) {
        add({ type: 'reportChange', question: recheck });
    }
    // "Update incident details"
    if (a.cleanupScope && ['formed', 'vomit', 'diarrhea'].includes(a.id)) add({ type: 'incident', question: 'incidentVenue' });
    // "Swim status"
    if (
        a.chlorineVerification ||
        isSaltEntry(id) ||
        ['loss-high-water', 'wetEquipment', 'control-local-review', 'control-message-review'].includes(a.id) ||
        a.urgentInterruption
    ) {
        add({ type: 'swim' });
    }
    // "Update observations" for pump, heater and jet results; wet equipment can also start over.
    if (
        ['wetEquipment', 'pump-prime'].includes(a.id) ||
        a.jetCare ||
        (a.heating && !a.safety) ||
        a.urgentInterruption ||
        a.chlorineReadingPending ||
        pumpReview
    ) {
        add({ type: 'observations' });
        if (a.id === 'wetEquipment' && Object.keys(answers.details ?? {}).length > 0) add({ type: 'restart' });
    }
    if (a.animalCare || (!pumpReview && (hasTwoSurfaceAreas(a, answers) || ['surface-exterior', 'surface-location-review'].includes(a.id)))) {
        add({ type: 'observations' });
    }
    // "Update fire checks"
    if (a.fireCare) {
        add({ type: 'fireChecks', question: 'fireAccess' });
        add({ type: 'observations' });
        add({ type: 'swim' });
    }
    if (
        a.id === 'mineral-review' ||
        a.unidentifiedWater ||
        a.particleReview ||
        a.productDoseReview ||
        a.id === 'contamination' ||
        (a.id === 'loss-high-water' && a.requiresRestorationReview)
    ) {
        add({ type: 'observations' });
    }
    // "Test My Water"
    if (
        !a.chlorineVerification &&
        (a.plan.some((step) => ['readings', 'stormChemistry', 'mineralReadings', 'milkyBalance'].includes(step.key)) || a.id === 'sewage')
    ) {
        add({ type: 'testWater' });
    }
    add({ type: 'diagnosis' });
    return buttons;
}

/** Saved details and notes shown around the checklist (visible-view.js plan). */
function planExtras(
    problemCase: ProblemCase,
    assessment: EngineAssessment,
    context: EngineContext,
    lang: EngineLanguage,
    professionalHelp: { title: string; body: string } | undefined,
): PlanExtras {
    const { id, answers } = problemCase;
    const loc = (value: unknown) => planText(value, lang);
    const equipment = (answers.equipment ?? {}) as Record<string, unknown>;
    const saved = (field: string) => (typeof equipment[field] === 'string' ? (equipment[field] as string).trim() : '');
    const equipmentEntry = [isEquipmentEntry, isWaterLossEntry, isCleanerEntry, isHeatingEntry, isControlEntry, isSurfaceEntry, isAccessEntry].some(
        (isEntry) => isEntry(id),
    );
    const record = { answers, assessment };
    const sewageAlternative = assessment.sewageAlternative as { title: Bilingual; body: unknown } | undefined;
    const pumpEvidence = assessment.pumpEvidence as Bilingual | undefined;

    const equipmentDetails = EQUIPMENT_FIELDS.filter(([field]) => saved(field)).map(([field, label]) => ({ label: label[lang], value: saved(field) }));
    const saltDetails = saltEquipmentFields
        .filter(([field]) => saved(field))
        .map(([field, english, spanish]) => ({ label: lang === 'en' ? english : spanish, value: saved(field) }));
    const saltAlert = isSaltEntry(id) ? saltReferenceSummary(answers, lang, escapeHtml) : '';
    const heaterMessage = assessment.heating ? heaterReferenceSummary(record, lang, escapeHtml) : '';

    return {
        equipment: equipmentEntry && equipmentDetails.length ? equipmentDetails : undefined,
        salt: isSaltEntry(id) && saltDetails.length ? saltDetails : undefined,
        saltAlert: saltAlert ? htmlToBlocks(saltAlert) : undefined,
        heaterMessage: heaterMessage ? htmlToBlocks(heaterMessage) : undefined,
        heaterModel: heaterGuideModel(record, context) || undefined,
        pumpObservations: pumpEvidence
            ? { title: loc(assessment.title), reason: loc(assessment.reason), evidence: loc(pumpEvidence) }
            : undefined,
        pumpFlowNote: showsPumpFlowReview(assessment) ? loc(pumpFlowVerification) : undefined,
        sunscreen:
            ((assessment.id === 'film' && !!assessment.waterlineRevision) || !!assessment.waterlineCompanion) &&
            assessment.plan.some((item) => item.key === 'waterline-wipe'),
        cleanupNote: assessment.cleanupNote ? loc(assessment.cleanupNote) : undefined,
        sewageAlternative: sewageAlternative
            ? {
                title: loc(sewageAlternative.title),
                blocks: htmlToBlocks(treatmentDescription(sewageAlternative.body, { loc, escape: escapeHtml, lang })),
            }
            : undefined,
        professionalHelp: professionalHelp && !assessment.plan.some((item) => item.key === 'sewage-3') ? professionalHelp : undefined,
    };
}

function wildlifeHelp(assessment: EngineAssessment, details: Record<string, unknown>, lang: EngineLanguage): WildlifeHelp | undefined {
    const raccoon = assessment.plan.some((step) => step.localWildlifeHelp === true);
    const needsRemoval = assessment.plan.some((step) => step.localWildlifeHelp === 'removal');
    if (!assessment.animalCare || assessment.animalWatchOnly) return undefined;
    if (!raccoon && !needsRemoval && wildlifeSituation(details) === 'cleared') return undefined;

    const en = lang === 'en';
    const removalDetails = { ...details, anClear: null, anState: 'dead' };
    const contact = wildlifeContact(
        raccoon ? { ...removalDetails, anKind: 'other', anOther: 'raccoon' } : needsRemoval ? removalDetails : details,
    );
    let help: string;
    if (raccoon) {
        help = en
            ? 'Ask your local animal control service about removing a dead raccoon or possible raccoon droppings from the pool.'
            : 'Pregunta al servicio municipal de animales cómo retirar de la piscina un mapache muerto o posibles heces de mapache.';
    } else if (contact?.note) {
        help = contact.note[lang];
    } else if (contact) {
        help = en
            ? 'Tell the service what you saw and that the animal is in or near a pool.'
            : 'Dile al servicio qué viste y que el animal está en la piscina o cerca de ella.';
    } else {
        help = en
            ? 'Contact your local wildlife service or animal control. Tell them what you saw and that the animal is in or near a pool.'
            : 'Contacta con el servicio local de fauna o el servicio municipal de animales. Diles qué viste y que el animal está en la piscina o cerca de ella.';
    }
    return {
        title: contact?.agency ?? (en ? 'Find local wildlife help' : 'Busca ayuda local para fauna'),
        place: wildlifeLocationLabel(details, lang),
        help,
        hours: contact?.hours?.[lang],
        phone: contact?.phone,
        tel: contact?.tel,
        url: contact?.url,
    };
}

/** Marks the current step complete (app.js changeVisibleStep). */
export function completeStep(problemCase: ProblemCase, context: EngineContext, prep?: TreatmentPrep): ProblemCase {
    const assessment = assessProblem(problemCase.id, problemCase.answers, context).assessment;
    const checked = problemCase.checked ?? [];
    const index = checked.length;
    const key = assessment?.plan[index]?.key;
    if (!assessment || !key) return problemCase;
    const stepPrep = key === 'product' ? prep : problemCase.prep;
    if (!requiredStepReady(assessment, index, checked, problemCase.answers, stepPrep, problemCase.contactEvidence, false)) return problemCase;
    return { ...problemCase, checked: [...checked, key], prep: key === 'product' ? prep : problemCase.prep };
}

/** Undoes the last completed step. */
export function undoStep(problemCase: ProblemCase): ProblemCase {
    const checked = [...(problemCase.checked ?? [])];
    const undone = checked.pop();
    const next: ProblemCase = { ...problemCase, checked, prep: undone === 'product' ? null : problemCase.prep };
    // A flood treatment record is started again after any undo (app.js changeVisibleStep).
    if (next.floodStart) {
        delete next.floodStart;
        delete next.contactEvidence;
    }
    return next;
}

/** The fields of "Record the disinfection period" for this incident (disinfection.js disinfectionFields). */
function contactForm(protocol: DisinfectionProtocol, country: string, lang: EngineLanguage): StepForm {
    const { scope } = protocol;
    if (scope === 'animal-raccoon') {
        return {
            type: 'contact',
            raccoon: true,
            scope,
            fc: protocol.fc,
            warmWater: false,
            fields: [
                { name: 'contactStart', labelKey: 'problems_contact_raccoon_start', time: true },
                { name: 'contactEnd', labelKey: 'problems_contact_raccoon_end', time: true },
            ],
        };
    }
    const sewage = scope === 'sewage';
    const animal = scope === 'animal';
    const fields: FormField[] = [
        { name: 'contactStart', labelKey: 'problems_contact_start', time: true },
        { name: 'contactEnd', labelKey: 'problems_contact_end', time: true },
        { name: 'contactStartFC', labelKey: 'problems_contact_start_fc', unit: 'ppm' },
        { name: 'contactEndFC', labelKey: 'problems_contact_end_fc', unit: 'ppm' },
        { name: 'contactPH', labelKey: 'problems_contact_ph', unit: 'pH' },
    ];
    if (sewage) fields.push({ name: 'contactCYA', labelKey: 'problems_contact_cya', unit: 'ppm' });
    if (animal || protocol.verifyEndPH) fields.push({ name: 'contactEndPH', labelKey: 'problems_contact_end_ph', unit: 'pH' });
    if (sewage || animal) {
        const celsius = country ? volumeUnitForCountry(country) === 'L' : animal && lang === 'es-ES';
        fields.push({
            name: celsius ? 'contactTempC' : 'contactTempF',
            labelKey: 'problems_contact_temp',
            unit: celsius ? '°C' : '°F',
        });
    }
    return { type: 'contact', raccoon: false, scope, fc: protocol.fc, warmWater: sewage || animal, fields };
}

/** Saves the disinfection record and completes the step (app.js submitIncidentContact). */
export function saveContactRecord(problemCase: ProblemCase, context: EngineContext, values: TypedValues, language: string): FormSave {
    const assessment = assessProblem(problemCase.id, problemCase.answers, context).assessment;
    const protocol = assessment?.disinfection as DisinfectionProtocol | undefined;
    if (!assessment || !protocol || assessment.plan[(problemCase.checked ?? []).length]?.key !== 'incident-contact') return {};
    const result = checkDisinfection(protocol, values);
    if (!result.accepted) return { error: disinfectionError(result.error, engineLanguage(language)) };
    return { next: completeStep({ ...problemCase, contactEvidence: values }, context) };
}

/** One of the three flood forms: start the 28 hours, record a water check, or finish (app.js submitFloodTreatment). */
export function saveFloodForm(
    problemCase: ProblemCase,
    context: EngineContext,
    form: 'start' | 'check' | 'finish',
    values: TypedValues,
    language: string,
): FormSave {
    const assessment = assessProblem(problemCase.id, problemCase.answers, context).assessment;
    if (!assessment?.floodRevision || assessment.plan[(problemCase.checked ?? []).length]?.key !== 'incident-contact') return {};
    const lang = engineLanguage(language);
    const start = problemCase.floodStart as FloodStart | undefined;
    const recoveryPlan = problemCase.answers.details?.recoveryPlan as unknown as string;
    const result: FloodResult =
        form === 'start'
            ? startFloodTreatment({ ...values, floodSource: 'assessed', recoveryPlan })
            : form === 'check'
                ? recordFloodCheck(start, values)
                : finishFloodTreatment(start, values);
    if (!result.accepted) {
        if (!result.reset) return { error: floodTreatmentError(result.error, lang) };
        // Levels or filtration slipped: the clock stops and the whole period starts again.
        const next: ProblemCase = { ...problemCase, floodInterruption: { ...result.interruption, periodStarted: start?.contactStart } };
        delete next.floodStart;
        delete next.contactEvidence;
        return { next, error: floodTreatmentError('restart', lang) };
    }
    if (form === 'finish') return { next: completeStep({ ...problemCase, contactEvidence: result.evidence }, context) };
    return { next: { ...problemCase, floodStart: result.start } };
}

/** "Restart if conditions changed": stops the flood clock (app.js flood-restart). */
export function restartFlood(problemCase: ProblemCase): ProblemCase {
    const start = problemCase.floodStart as FloodStart | undefined;
    const next: ProblemCase = {
        ...problemCase,
        floodInterruption: { at: new Date().toISOString(), reason: start?.flowReview ? 'unknown' : 'restart', periodStarted: start?.contactStart },
    };
    delete next.floodStart;
    delete next.contactEvidence;
    return next;
}

/** The saved cleanup plan as form values, so the form opens filled in (visible-view.js plan). */
function recoveryValues(plan: RecoveryPlan | undefined): TypedValues {
    if (!plan) return {};
    return {
        recoveryAuthority: plan.authority,
        recoveryMethod: plan.method,
        recoveryChlorine: plan.chlorine != null ? String(plan.chlorine) : '',
        recoveryHours: plan.hours != null ? String(plan.hours) : '',
        recoveryWaste: plan.wasteApproved ? 'on' : '',
        recoverySafe: plan.equipmentSafe ? 'on' : '',
        recoveryConfirmed: 'on',
    };
}

const recoveryError: Bilingual = {
    en: 'Save the provider and confirm their plan for this pool. If its chlorine target or time is different, follow the written plan outside this timer and come back after the provider clears the pool.',
    'es-ES': 'Guarda quién dio el plan y confirma que es para esta piscina. Si su objetivo de cloro o tiempo es distinto, sigue el plan escrito sin usar este contador y vuelve cuando autoricen la piscina.',
};

/** Saves "Save cleanup plan"; a changed plan restarts the disinfection record (app.js submitRecoveryPlan). */
export function saveRecoveryPlan(problemCase: ProblemCase, context: EngineContext, values: TypedValues, language: string): FormSave {
    const assessment = assessProblem(problemCase.id, problemCase.answers, context).assessment;
    const scope = assessment?.recoveryPlanScope as string | undefined;
    if (!assessment || !scope) return {};
    const plan = normalizeRecoveryPlan(values, scope);
    if (!plan || (plan.method === 'timed' && !assessment.recoveryPlanTimed) || (plan.method === 'drain' && !assessment.recoveryPlanDrain)) {
        return { error: recoveryError[engineLanguage(language)] };
    }
    const details = problemCase.answers.details ?? {};
    const next: ProblemCase = {
        ...problemCase,
        answers: { ...problemCase.answers, details: { ...details, recoveryPlan: plan as unknown as string } },
    };
    const changed = (before: unknown) => JSON.stringify(before) !== JSON.stringify(plan);
    if (details.recoveryPlan && changed(details.recoveryPlan) && assessment.disinfection) {
        delete next.contactEvidence;
        const timer = assessment.plan.findIndex((step) => step.key === 'incident-contact');
        if (timer >= 0) next.checked = (next.checked ?? []).slice(0, timer);
    }
    const start = next.floodStart as (FloodStart & { recoveryPlan?: unknown }) | undefined;
    if (start && changed(start.recoveryPlan)) {
        delete next.floodStart;
        delete next.contactEvidence;
        next.checked = (next.checked ?? []).slice(0, 2);
    }
    return { next };
}

/** Saves "Save your salt system details"; a new message can reopen the salt questions (app.js submitSaltObservations). */
export function saveSaltObservations(problemCase: ProblemCase, values: TypedValues): ProblemCase {
    const next: ProblemCase = JSON.parse(JSON.stringify(problemCase));
    const prior = savedSaltReference(next.answers);
    const reference = saveSaltReference(next.answers, values, prior);
    const changed = ['brandId', 'controllerId', 'cellId', 'alertId', 'brandText', 'controllerText', 'cellText', 'alertText', 'source'].some(
        (key) => (prior[key] ?? '') !== (reference[key] ?? ''),
    );
    const details = (next.answers.details ??= {});
    const alertText = (reference.alertText ?? '').trim();
    const pendingAlert = next.id === 'SALT-ALERT' && (!details.sgFocus || details.sgFocus === 'alert');
    if (
        changed &&
        (pendingAlert || details.sgFocus === 'alert' || details.sgFocus === 'low') &&
        (details.sgAlert || details.sgState === 'alert' || alertText)
    ) {
        details.sgAlert = alertText ? (confirmedSaltAlert(reference)?.route ?? 'unknown') : 'noMessage';
        if (alertText && details.sgFocus === 'low') details.sgState = 'alert';
        clearSaltFollowup(next);
    }
    return next;
}

/** Saves the answer to a step's own question, then rebuilds the plan (app.js submitSewagePrerequisite). */
export function answerRequirement(
    problemCase: ProblemCase,
    context: EngineContext,
    question: string,
    choice: string,
): ProblemCase {
    if (!Object.hasOwn(followups[question]?.options ?? {}, choice)) return problemCase;
    const before = assessProblem(problemCase.id, problemCase.answers, context).assessment;
    const answers =
        question === 'anSanitizer'
            ? { ...problemCase.answers, animalPoolScope: choice }
            : { ...problemCase.answers, details: { ...problemCase.answers.details, [question]: choice } };
    const next: ProblemCase = { ...problemCase, answers, followupHistory: undefined };
    return keepMatchingProgress(next, before, context, (problemCase.checked ?? []).length);
}

/** Saves "What did the metal test find?" on the copper step (app.js submitGreenMetalResult). */
export function saveMetalResult(problemCase: ProblemCase, context: EngineContext, metal: string): ProblemCase {
    if (metal !== 'negative' && !Object.hasOwn(metalNames, metal)) return problemCase;
    const before = assessProblem(problemCase.id, problemCase.answers, context).assessment;
    const details: Record<string, EngineAnswer> = { ...problemCase.answers.details, greenMetals: metal };
    delete details.metals;
    delete details.metalIdentity;
    delete details.metalCombination;
    const next: ProblemCase = { ...problemCase, answers: { ...problemCase.answers, details }, followupHistory: undefined };
    return keepMatchingProgress(next, before, context, (problemCase.checked ?? []).length);
}

/** Keeps completed steps only while the new plan still starts with the same steps (never past `cutoff`). */
function keepMatchingProgress(
    next: ProblemCase,
    before: EngineAssessment | undefined,
    context: EngineContext,
    cutoff: number,
): ProblemCase {
    const after = assessProblem(next.id, next.answers, context).assessment;
    if (!before || !after || before.id !== after.id) return { ...next, checked: [], prep: null };

    const kept: string[] = [];
    const checked = next.checked ?? [];
    for (let i = 0; i < Math.min(checked.length, cutoff); i++) {
        const same =
            checked[i] === after.plan[i]?.key && JSON.stringify(before.plan[i]?.body) === JSON.stringify(after.plan[i]?.body);
        if (!same) break;
        kept.push(checked[i]);
    }
    return { ...next, checked: kept };
}

/** The sibling's hint for a current step that cannot be completed yet (visible-view.js plan()). */
function stepHint(assessment: EngineAssessment, item: PlanItem, algae: boolean): StepHint | undefined {
    const key = item.key;
    const prerequisite = assessment.treatmentPrerequisite as { ready?: boolean } | undefined;
    if (prerequisite && !prerequisite.ready && ['flow', 'equipment-ready'].includes(key)) return 'circulation';
    if (
        (assessment.requiresMetalIdentity && !assessment.greenMetalReview && ['identifyMetal', 'flash-test'].includes(key)) ||
        (assessment.requiresStainReview && key === 'flash-stain')
    ) {
        return 'metal';
    }
    if (
        (algae && key === 'flow') ||
        (assessment.requiresNormalFlow && ['filter', 'flow', 'settle', 'fineFilter', 'phosphateFilter'].includes(key)) ||
        (assessment.waterlineCompanion && key.startsWith('waterline-'))
    ) {
        return 'flow';
    }
    if (key === 'incident-contact') return 'record';
    if (assessment.requiresRestorationReview && ['flood-recovery', 'sewage-recovery'].includes(key)) return 'recovery';
    if (assessment.chemistryRevision && key === 'chem-save') return 'test';
    if (assessment.chlorineVerification && ['chem-retest', 'balance-retest'].includes(key)) return 'retest';
    if (key === 'high-water-help' || (assessment.doseReviewQuestion && key === 'dose-review')) return 'answers';
    return undefined;
}

/** Text in the app language, with the sibling's testing wording pointed at the Readings tab. */
function planText(value: unknown, lang: EngineLanguage): string {
    const record = value as Partial<Bilingual> | undefined;
    const raw = typeof value === 'string' ? value : (record?.[lang] ?? record?.en ?? '');
    const [from, to] = readingsName[lang];
    return treatmentPlainText(problemTestingText(raw)).split(from).join(to);
}

/*
 * The sibling's text helpers return a small HTML subset: <p>, <ul>, <ol>, <li>
 * and <strong>. This turns it into blocks the screen can draw natively.
 */
function htmlToBlocks(html: string): TextBlock[] {
    const blocks: TextBlock[] = [];
    for (const match of html.matchAll(/<(p|ul|ol)\b[^>]*>([\s\S]*?)<\/\1>/g)) {
        if (match[1] === 'p') {
            blocks.push({ type: 'paragraph', lines: [toSegments(match[2])] });
        } else {
            const lines = [...match[2].matchAll(/<li>([\s\S]*?)<\/li>/g)].map((item) => toSegments(item[1]));
            blocks.push({ type: match[1] === 'ol' ? 'numbered' : 'bullets', lines });
        }
    }
    // Text written without a paragraph tag.
    if (blocks.length === 0 && html.trim()) blocks.push({ type: 'paragraph', lines: [toSegments(html)] });
    return blocks;
}

function toSegments(html: string): TextSegment[] {
    return html
        .split(/<strong>([\s\S]*?)<\/strong>/)
        .map((part, index) => ({ text: unescapeHtml(part.replace(/<[^>]+>/g, '')), bold: index % 2 === 1 }))
        .filter((segment) => segment.text.length > 0);
}

const htmlEntities: Record<string, string> = { '&amp;': '&', '&lt;': '<', '&gt;': '>', '&quot;': '"', '&#39;': "'" };

function escapeHtml(value: unknown): string {
    return String(value ?? '').replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char] ?? char);
}

function unescapeHtml(text: string): string {
    return text.replace(/&(?:amp|lt|gt|quot|#39);/g, (entity) => htmlEntities[entity] ?? entity);
}
