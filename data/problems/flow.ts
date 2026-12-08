import type { Pool } from '@/lib/types';
import {
    answerFollowup,
    assessProblem,
    chemistryContext,
    chlorineTestMode,
    clueQuestions,
    confirmedHeaterMessage,
    confirmedSaltAlert,
    diagnosisOptions,
    editableObservations,
    equipmentInterviewQuestion,
    followups,
    independentlyReported,
    interviewDefaults,
    isSaltEntry,
    normalizeQuestionAnswer,
    normalizeWildlifeLocation,
    observationLabels,
    presentations,
    questionNeedsWaterTest,
    readHeaterReference,
    recentChemistryTest,
    readSaltReference,
    retainedDangerReports,
    saltReferenceFieldsFor,
    savedHeaterReference,
    savedSaltReference,
    saveHeaterReference,
    saveSaltReference,
    saveWildlifeLocation,
    sharedQuestions,
    startProblemInterview,
    stripCheckQuestions,
    supplyProblemNeedsDetail,
    surfaceAndWildlifeQuestion,
    validQuestionAnswer,
    waterQuestionFor,
    waterTestCandidate,
} from './engine';
import type {
    Bilingual,
    EngineAnswer,
    EngineAnswers,
    EngineContext,
    EngineQuestion,
    EngineTest,
    FlowStep,
    ProblemCase,
    StepInput,
    StepQuestion,
    TypedValues,
} from './types';

/**
 * Question flow for Solve Visible Problems.
 *
 * The sibling engine (./engine) decides which question comes next. This file
 * is a small port of the sibling screen code that shows and saves each answer
 * (visible-view.js followup(), app.js submitVisibleIntake/submitVisibleFollowup).
 */

/** The opening question of a problem uses this key. */
export const CLUE_KEY = 'clue';

/** Picks the text for the app language. */
export function text(value: Bilingual, language: string): string {
    return language.startsWith('es') ? value['es-ES'] : value.en;
}

/** Pool settings and saved water tests the engine uses to skip or adjust questions. */
export function buildContext(pool: Pool | null, tests: EngineTest[] = []): EngineContext {
    return chemistryContext(
        {
            type: pool?.pool_type === 'Saltwater' ? 'salt' : 'chlorine',
            sanitizerKnown: pool?.pool_type === 'Chlorine' || pool?.pool_type === 'Saltwater',
            country: '',
            volumeGallons: pool?.volume_us_gallons ?? pool?.gallons ?? null,
            fcMax: 4,
            ranges: {},
            filterType: pool?.filter_type?.toLowerCase(),
        },
        tests,
    );
}

export function startCase(id: string): ProblemCase {
    return { id, answers: startProblemInterview(id) };
}

/** The question to show now, or `done` when the engine has reached a result. */
export function getStep(problemCase: ProblemCase, context: EngineContext): FlowStep {
    const { id, answers } = problemCase;

    // The opening question comes first (visible-view.js intake).
    if (presentations[id]?.clue && !answers.clueObserved) return clueStep(id);

    const result = assessProblem(id, answers, context);
    if (!result.question) return { type: 'done' };

    const question = resolveQuestion(id, result.question, problemCase, context);
    if (!question) return { type: 'done' };

    return {
        type: 'question',
        key: result.question,
        question: toStepQuestion(result.question, question),
        notice: result.immediateNotice,
        equipmentContext: result.equipmentContext?.id,
        input: stepInput(id, result.question, answers),
        needsWaterTest:
            !['chemChlorineResult', 'chemDropResult', 'chemNumericResult'].includes(result.question) &&
            questionNeedsWaterTest(question),
    };
}

/**
 * Saves one answer and returns the updated case, or null if the answer is not valid.
 * `values` holds the typed fields of the screen (location, heater or salt system).
 */
export function submitAnswer(
    current: ProblemCase,
    step: Extract<FlowStep, { type: 'question' }>,
    selected: string[],
    values: TypedValues,
    context: EngineContext,
): ProblemCase | null {
    // The engine edits the record in place, so work on a copy.
    const next: ProblemCase = JSON.parse(JSON.stringify(current));
    const { id } = next;
    const { key, input } = step;

    if (key === CLUE_KEY) {
        const options = clueQuestions[presentations[id].clue ?? '']?.options ?? {};
        if (!Object.hasOwn(options, selected[0])) return null;
        const changed = !!current.answers.clueObserved && current.answers.clue !== selected[0];
        next.answers = startProblemInterview(id, { ...next.answers, clue: selected[0], clueObserved: true });
        // A different opening answer keeps only the facts that still hold (app.js submitVisibleIntake).
        if (changed) {
            const details = next.answers.details;
            next.answers.details = { ...independentlyReported(details, CLUE_KEY), ...retainedDangerReports(details) };
            delete next.followupHistory;
        }
        return next;
    }

    const shared = sharedQuestions[key];
    const definition = shared ?? followups[key];
    if (!definition) return null;

    // A recognised heater or salt message can decide the answer (app.js submitVisibleFollowup).
    let reported: EngineAnswer | undefined = definition.multiple ? selected : selected[0];
    const heater = input === 'heater' ? readHeaterReference(values, savedHeaterReference(next.answers, context)) : null;
    const salt = input === 'salt' || input === 'saltAlert' ? readSaltReference(values, savedSaltReference(next.answers)) : null;
    if (heater && (confirmedHeaterMessage(heater)?.kind === 'status' || selected.length === 0)) reported = 'unknown';
    if (salt && input === 'saltAlert') {
        const match = confirmedSaltAlert(salt);
        reported = match?.route ?? (match?.kind === 'status' ? 'unknown' : selected[0] || 'unknown');
    }

    const answer = normalizeQuestionAnswer(definition, reported ?? '');
    if (!validQuestionAnswer(definition, answer)) return null;

    if (input === 'location') {
        const details = (next.answers.details ??= {});
        if (!saveLocation(details, answer as string, values)) return null;
        delete next.followupHistory;
        return next;
    }

    if (shared) {
        // A changed flow or hazard answer clears the answers that depended on it (app.js submitVisibleFollowup).
        const details = next.answers.details ?? {};
        const before = next.answers[key];
        if (key === 'flow' && before && before !== answer) {
            for (const item of ['circulation', 'eqJets', 'equipmentClue', 'htCurrentFlow', 'cloudFilter', 'pumpSchedule']) {
                delete details[item];
            }
        }
        if (key === 'hazard' && before && before !== answer) {
            for (const item of ['recoveryPlan', 'safety', 'contaminant', 'incidentVenue', 'incidentVomit']) delete details[item];
        }
        next.answers[key] = answer;
    } else {
        answerFollowup(next, key, answer, context);
    }

    if (heater) saveHeaterReference(next.answers, heater);
    if (salt) {
        const prior = savedSaltReference(next.answers);
        saveSaltReference(next.answers, salt);
        const changed = Object.keys(salt).some((field) => (prior[field] ?? '') !== salt[field]);
        if (input === 'saltAlert' && changed) clearSaltFollowup(next);
    }
    return next;
}

/**
 * "Change the reported symptom": the question the problem answered for you, such as
 * "Which result are you checking?" → pH (visible-view.js focus stage). Null for problems with an opening question.
 */
export function symptomKey(problemCase: ProblemCase, context: EngineContext): string | null {
    if (presentations[problemCase.id]?.clue) return null;
    return interviewDefaults(problemCase.id, problemCase.answers, context)[0]?.question ?? null;
}

/** "Update observations": every answer so far, with its question and the chosen option text. */
export function editableAnswers(problemCase: ProblemCase, context: EngineContext) {
    return editableObservations(problemCase, context).map(({ question, answer, label, options }) => ({
        key: question,
        label,
        answers: [answer].flat().flatMap((item) => (typeof item === 'string' && options[item] ? [options[item]] : [])),
    }));
}

/** One earlier question, opened again to change its answer. */
export function editStep(problemCase: ProblemCase, key: string, context: EngineContext): FlowStep | null {
    const { id, answers } = problemCase;
    if (key === CLUE_KEY) return presentations[id]?.clue ? clueStep(id) : null;
    const question = resolveQuestion(id, key, problemCase, context);
    if (!question) return null;
    return { type: 'question', key, question: toStepQuestion(key, question), input: stepInput(id, key, answers) };
}

/** The answer shown selected when a question is opened again, including one the problem filled in. */
export function editSelection(problemCase: ProblemCase, key: string, context: EngineContext): string[] {
    const saved = savedAnswer(problemCase, key);
    if (saved.length > 0) return saved;
    const filled = interviewDefaults(problemCase.id, problemCase.answers, context).find((item) => item.question === key);
    return [filled?.answer ?? []].flat().filter((item): item is string => typeof item === 'string');
}

/** Saves a changed answer. A filled-in answer is stored first so the change is recorded (app.js focusedEdit). */
export function submitEdit(
    current: ProblemCase,
    step: Extract<FlowStep, { type: 'question' }>,
    selected: string[],
    values: TypedValues,
    context: EngineContext,
): ProblemCase | null {
    const details = { ...current.answers.details };
    if (step.key !== CLUE_KEY && details[step.key] == null) {
        const filled = interviewDefaults(current.id, current.answers, context).find((item) => item.question === step.key);
        if (filled) details[step.key] = filled.answer;
    }
    return submitAnswer({ ...current, answers: { ...current.answers, details } }, step, selected, values, context);
}

/**
 * "Trouble with your test?": records what went wrong with the test so the engine
 * stops trusting that reading (app.js 'report-water-test').
 */
export function reportTestProblem(current: ProblemCase, issue: string): ProblemCase {
    const details: Record<string, EngineAnswer> = { ...current.answers.details, chemTestIssue: issue };
    const savedTestId = current.answers.savedTestId;
    if (current.id === 'CHEM-TEST' && typeof savedTestId === 'string') details.waterReviewRejectedTest = savedTestId;
    return { ...current, answers: { ...current.answers, details } };
}

/** Questions that show "Save and get equipment help" (visible-view.js followup). */
export const EQUIPMENT_HELP_KEYS = ['pumpState', 'runningPumpState', 'pumpSchedule', 'eqSafety', 'sgSafety'];

/** Stops the questions and asks for equipment help instead (app.js 'pump-safe-exit'). */
export function requestEquipmentHelp(current: ProblemCase): ProblemCase {
    const details: Record<string, EngineAnswer> = { ...current.answers.details, pumpAccess: 'help' };
    details[isSaltEntry(current.id) ? 'sgAccess' : 'eqAccess'] = 'help';
    return { ...current, answers: { ...current.answers, details } };
}

/** "Save and get help identifying it" on the white material question (app.js 'surface-identify-help'). */
export function requestSurfaceReview(current: ProblemCase): ProblemCase {
    return {
        ...current,
        answers: { ...current.answers, details: { ...current.answers.details, surfaceReview: 'requested' } },
    };
}

/**
 * The saved test the sibling offers on a result that needs a chlorine reading
 * (visible-view.js testHandoff: "Use latest saved test"), or null.
 */
export function savedTestToUse(problemCase: ProblemCase, context: EngineContext): EngineTest | null {
    const { assessment } = assessProblem(problemCase.id, problemCase.answers, context);
    if (!assessment?.chlorineReadingPending || assessment.safety || assessment.urgentInterruption || assessment.needsProfile) {
        return null;
    }
    const details = problemCase.answers.details ?? {};
    const review = assessment.waterTestReview as Parameters<typeof waterTestCandidate>[1] | undefined;
    if (review) {
        const rejectId = typeof details.waterReviewRejectedTest === 'string' ? details.waterReviewRejectedTest : undefined;
        return waterTestCandidate(context.savedTests, review, { rejectId });
    }
    if (!assessment.allowRecentReading || assessment.chlorinePostWait) return null;
    const recent = recentChemistryTest(context.savedTests);
    const unusableAt = typeof details.unusableSampleAt === 'string' ? Date.parse(details.unusableSampleAt) : NaN;
    if (!recent || (Number.isFinite(unusableAt) && Date.parse(recent.sampleAt) <= unusableAt)) return null;
    // Range checks need a test that confirmed the higher range, which Readings does not record.
    return chlorineTestMode({ id: problemCase.id, answers: problemCase.answers, assessment }) === 'strip' ? recent : null;
}

/** Links a saved test to the case so the engine uses its readings (app.js 'use-recent-water-test'). */
export function linkSavedTest(problemCase: ProblemCase, context: EngineContext, test: EngineTest): ProblemCase {
    const { assessment } = assessProblem(problemCase.id, problemCase.answers, context);
    const details = { ...problemCase.answers.details };
    for (const key of stripCheckQuestions) delete details[key];
    if (problemCase.id === 'CHEM-TEST') details.chemConcern = 'other';
    const review = assessment?.waterTestReview as { key?: string } | undefined;
    if (review?.key) details.chemReading = review.key;
    return {
        id: problemCase.id,
        answers: { ...problemCase.answers, savedTestId: test.id, details },
        checked: [],
        prep: null,
    };
}

/** The answer saved for a question, used to restore the selection when going back. */
export function savedAnswer(problemCase: ProblemCase, key: string): string[] {
    const { answers } = problemCase;
    const value: unknown =
        key === CLUE_KEY ? answers.clue : Object.hasOwn(sharedQuestions, key) ? answers[key] : answers.details?.[key];
    if (Array.isArray(value)) return value.filter((item): item is string => typeof item === 'string');
    return typeof value === 'string' && value ? [value] : [];
}

/** The opening question, with the problem's own wording when it has one. */
function clueStep(id: string): FlowStep {
    const clue = presentations[id].clue ?? '';
    const base = clueQuestions[clue];
    const question = { ...base, label: observationLabels[id]?.clue ?? base.label };
    return { type: 'question', key: CLUE_KEY, question: toStepQuestion(clue, question) };
}

/** Same wording and options the sibling screen shows (visible-view.js:447-467). */
function resolveQuestion(
    id: string,
    key: string,
    problemCase: ProblemCase,
    context: EngineContext,
): EngineQuestion | undefined {
    const { answers } = problemCase;
    const details = answers.details ?? {};

    let base: EngineQuestion | undefined = sharedQuestions[key] ?? followups[key];
    if (key === 'chemDoseInstructions' && details.chemContact === 'unknown' && base) {
        base = { ...base, options: withoutOption(base.options, 'label') };
    }
    if (!base) return undefined;

    let question: EngineQuestion | undefined = { ...base, label: observationLabels[id]?.[key] ?? base.label };
    question = waterQuestionFor(key, question, answers, id);
    question = equipmentInterviewQuestion(id, key, question, answers);
    question = surfaceAndWildlifeQuestion(key, question, details, id);
    if (!question) return undefined;
    question = { ...question };

    if (key === 'ffWaterline' && (answers.clue === 'film' || id === 'FLOAT-FILM')) {
        question.label = {
            en: 'Besides the oily film, do you see bubbles at the jets, foam, or a hard ring?',
            'es-ES': 'Además de la película aceitosa, ¿ves burbujas en las boquillas, espuma o un cerco duro?',
        };
    }
    if (key === 'chemDelivery' && supplyProblemNeedsDetail(id, answers, context)) {
        question.options = withoutOption(question.options, 'profile');
    }
    if (key === 'rainSource') {
        question.tip = {
            en: 'If you can’t tell where the water came from, choose the last answer.',
            'es-ES': 'Si no sabes de dónde vino el agua, elige la última respuesta.',
        };
    }
    if (id === 'LOSS-FILL' && key === 'lossSymptom') {
        question.options = {
            ...question.options,
            none: {
                en: 'The pool is at its normal level, but I’m concerned about the refill',
                'es-ES': 'La piscina está a su nivel normal, pero me preocupa el llenado',
            },
        };
    }
    return question;
}

/** Options in the sibling's display order (diagnosisOptions). */
function toStepQuestion(key: string, question: EngineQuestion): StepQuestion {
    return {
        label: question.label,
        tip: question.tip,
        multiple: !!question.multiple,
        exclusive: question.exclusive,
        options: diagnosisOptions(key, question.options).map(([id, label]) => ({ id, label })),
    };
}

function withoutOption(options: Record<string, Bilingual>, optionId: string): Record<string, Bilingual> {
    return Object.fromEntries(Object.entries(options).filter(([id]) => id !== optionId));
}

/** Which typed fields a question screen shows (visible-view.js followup). */
function stepInput(id: string, key: string, answers: EngineAnswers): StepInput | undefined {
    if (key === 'anRegion') return 'location';
    if (key === 'htAlert') return 'heater';
    const equipment = answers.equipment as { saltReference?: unknown } | undefined;
    if (isSaltEntry(id) && saltReferenceFieldsFor(key) && (key === 'sgAlert' || !equipment?.saltReference)) {
        return key === 'sgAlert' ? 'saltAlert' : 'salt';
    }
    return undefined;
}

/** Saves "Where is the pool?" with its country, region and local area. Returns false if a country is missing. */
function saveLocation(details: Record<string, EngineAnswer>, choice: string, values: TypedValues): boolean {
    const selection: TypedValues = { anRegion: choice };
    for (const field of ['anCountry', 'anSubdivision', 'anLocality']) {
        selection[field] = values[field] ?? '';
        const typed = values[`${field}Text`]?.trim();
        if (!selection[field] && typed) selection[`${field}Text`] = typed.slice(0, 160);
    }
    if (choice === 'other' && !normalizeWildlifeLocation(selection).anCountry && !selection.anCountryText) return false;
    saveWildlifeLocation(details, selection);
    return true;
}

/** A new salt message makes the later salt answers out of date (app.js clearSaltFollowup). */
function clearSaltFollowup(problemCase: ProblemCase) {
    for (const key of ['sgManual', 'sgSalt', 'sgMixed', 'sgTemperature', 'sgCell', 'sgCellAfter']) {
        delete problemCase.answers.details?.[key];
    }
    delete problemCase.followupHistory;
}
