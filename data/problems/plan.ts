import {
    animalCleanupGuide,
    assessProblem,
    balanceRetestStep,
    blackAlgaePhases,
    extraTreatmentInfo,
    fireLightAshChecklist,
    followups,
    hasFireReport,
    heaterGuideModel,
    heaterReferenceSummary,
    isAccessEntry,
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
    problemTestingText,
    professionalHelpTitle,
    pumpFlowVerification,
    requiredStepReady,
    saltEquipmentFields,
    saltReferenceSummary,
    showsPumpFlowReview,
    treatmentCards,
    treatmentDescription,
    treatmentPlainText,
    treatmentStepNotes,
    treatmentTitle,
    wildlifeContact,
    wildlifeLocationLabel,
    wildlifeSituation,
} from './engine';
import { engineLanguage } from './inputs';
import { infoCard, type InfoCard } from './questionExtras';
import type {
    Bilingual,
    EngineAnswer,
    EngineAssessment,
    EngineContext,
    EngineLanguage,
    PlanItem,
    ProblemCase,
    TreatmentPrep,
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
    | { type: 'metal'; options: { id: string; label: Bilingual }[] };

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
};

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

    const steps: PlanStep[] = [];
    assessment.plan.forEach((saved, index) => {
        const item = balanceRetest && saved.key === balanceRetest.key ? balanceRetest : saved;
        if (((chlorinePlan && !algae) || balanceRetest) && item.key === 'verify') return;

        const complete = checked.includes(item.key);
        const current = index === checked.length;
        const isLast = item.key === 'verify';
        const ready = requiredStepReady(assessment, index, checked, answers, problemCase.prep, undefined, false);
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
        } else if (current && algae && item.key === 'product' && !dosingPaused && (!assessment.blackAlgaeRevision || blackAlgaeFlowReady)) {
            form = { type: 'product' };
        }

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
            hint: current && !ready && !form ? stepHint(assessment, item, algae) : undefined,
            infoCards: stepInfoCards(item, assessment),
            filterGuide:
                FILTER_GUIDE_STEPS.includes(item.key) && !(assessment.equipment && ['filterMedia', 'filter-clear'].includes(item.key))
                    ? {
                        byType: item.key === 'heater-filter-pressure',
                        kind: item.key === 'equipment-filter-clean' ? (assessment.filterKind as string | undefined) : undefined,
                    }
                    : undefined,
            professionalHelp: item.key === 'sewage-3' ? professionalHelp : undefined,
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
        phases: assessment.blackAlgaeRevision
            ? blackAlgaePhases
                .map((phase) => ({ title: loc(phase.title), start: steps.findIndex((step) => step.key === phase.first) }))
                .filter((phase) => phase.start >= 0)
            : undefined,
    };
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
    if (!requiredStepReady(assessment, index, checked, problemCase.answers, stepPrep, undefined, false)) return problemCase;
    return { ...problemCase, checked: [...checked, key], prep: key === 'product' ? prep : problemCase.prep };
}

/** Undoes the last completed step. */
export function undoStep(problemCase: ProblemCase): ProblemCase {
    const checked = [...(problemCase.checked ?? [])];
    const undone = checked.pop();
    return { ...problemCase, checked, prep: undone === 'product' ? null : problemCase.prep };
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
