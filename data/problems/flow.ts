import { getIdealStatusRange } from '@/data/readingBands';
import { isHotTubPool } from '@/lib/pool';
import type { Pool } from '@/lib/types';
import {
    answerFollowup,
    assessProblem,
    chemistryContext,
    chlorineTestMode,
    chlorineWait,
    clueQuestions,
    confirmedHeaterMessage,
    confirmedSaltAlert,
    diagnosisOptions,
    editableObservations,
    equipmentInterviewQuestion,
    followups,
    freeChlorineEvidence,
    independentlyReported,
    interviewDefaults,
    isSaltEntry,
    normalizeQuestionAnswer,
    normalizeWildlifeLocation,
    observationLabels,
    postWaitCandidate,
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
    problemEntryAnswers,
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

/** Engine reading keys, with a reading name the app's range rules recognise. */
const RANGE_NAMES = { fc: 'Free Chlorine', ph: 'pH', ta: 'Total Alkalinity', ch: 'Calcium Hardness', cya: 'Cyanuric Acid', salt: 'Salt' };

/**
 * The app's ideal ranges (readingBands.ts getIdealStatusRange) for the engine, so a problem judges
 * a reading like the Readings screen does. Chlorine's range depends on the test's stabilizer.
 */
function appRanges(pool: Pool | null, test?: EngineTest): Record<string, [number, number]> {
    const cya = test?.readings.cya;
    const names = Object.values(RANGE_NAMES).filter((name) => name !== RANGE_NAMES.cya || cya != null);
    const ideal = getIdealStatusRange(Object.fromEntries(names.map((name) => [name, name === RANGE_NAMES.cya ? String(cya) : ''])), pool);
    return Object.fromEntries(
        Object.entries(RANGE_NAMES).flatMap(([key, name]) => (ideal[name] ? [[key, [ideal[name].min, ideal[name].max]]] : [])),
    );
}

/** Pool settings and saved water tests the engine uses to skip or adjust questions. */
export function buildContext(pool: Pool | null, tests: EngineTest[] = [], country: string | null = null): EngineContext {
    const hotTub = isHotTubPool(pool);
    // CYA 0, or no CYA on a hot tub, means no stabilizer (the app's rule), so chlorine can be judged.
    const marked = tests.map((test) =>
        test.readings.cya === 0 || (hotTub && test.readings.cya == null) ? { ...test, cyaMode: 'no' as const } : test,
    );
    const ranges = appRanges(pool, tests[0]);
    return chemistryContext(
        {
            type: pool?.pool_type === 'Saltwater' ? 'salt' : 'chlorine',
            sanitizerKnown: pool?.pool_type === 'Chlorine' || pool?.pool_type === 'Saltwater',
            // The profile's country picks gallons or litres in the amount calculators.
            country: country ?? '',
            volumeGallons: pool?.volume_us_gallons ?? pool?.gallons ?? null,
            // Above this, chlorine is past the app's "high" band (1 ppm over the target, readingBands getReadingStatus).
            fcMax: ranges.fc ? ranges.fc[1] + 1 : 4,
            ranges,
            filterType: pool?.filter_type?.toLowerCase(),
        },
        marked,
    );
}

/** `from` is the opening screen the problem was picked on, such as `green` (app.js submitVisibleIntake). */
export function startCase(id: string, from?: string): ProblemCase {
    return { id, answers: startProblemInterview(id, problemEntryAnswers(from && 'from-' + from, id)) };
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
 * `reviewing`: the result was checking a saved reading, which is set aside too.
 */
export function reportTestProblem(current: ProblemCase, issue: string, reviewing = false): ProblemCase {
    const details: Record<string, EngineAnswer> = { ...current.answers.details, chemTestIssue: issue };
    const savedTestId = current.answers.savedTestId;
    if ((reviewing || current.id === 'CHEM-TEST') && typeof savedTestId === 'string') details.waterReviewRejectedTest = savedTestId;
    return { ...current, answers: { ...current.answers, details } };
}

/**
 * "Product waiting time" on a high-chlorine result (visible-view.js testHandoff):
 * when the product's wait ends, the minutes left, and a saved test taken after it.
 * Null when the result is not waiting on a post-product reading.
 */
export function chlorineWaitState(problemCase: ProblemCase, context: EngineContext, now = Date.now()) {
    const { id, answers } = problemCase;
    const { assessment } = assessProblem(id, answers, context);
    if (!assessment?.chlorineReadingPending || !assessment.chlorinePostWait || assessment.safety || assessment.urgentInterruption) return null;
    if (assessment.needsProfile) return null;
    const { until, remaining } = chlorineWait(answers, now);
    const strip = chlorineTestMode({ id, answers, assessment }) === 'strip';
    const unusableAt = Date.parse(String(answers.details?.unusableSampleAt ?? ''));
    const sample = postWaitCandidate(context.savedTests, answers, now);
    // Range checks need a test that confirmed the higher range, which Readings does not record.
    const usable = sample && strip && !(Date.parse(sample.sampleAt) <= unusableAt) ? sample : null;
    return { until: Number.isFinite(until) ? until : null, remaining, strip, sample: usable };
}

/** "Save waiting time": a local "YYYY-MM-DD HH:MM" (app.js submitChlorineWait). */
export function saveChlorineWait(current: ProblemCase, stamp: string): ProblemCase | null {
    const until = Date.parse(stamp.trim().replace(/\s+/, 'T'));
    if (!Number.isFinite(until)) return null;
    const details: Record<string, EngineAnswer> = { ...current.answers.details, chlorineWaitUntil: new Date(until).toISOString() };
    delete details.chlorinePostWaitTest;
    return { ...current, answers: { ...current.answers, details } };
}

/** "Use saved test": the owner confirmed it was taken after the full wait (app.js usePostWaitTest). */
export function applyPostWaitSample(current: ProblemCase, test: EngineTest): ProblemCase {
    const details: Record<string, EngineAnswer> = { ...current.answers.details, chlorinePostWaitTest: test.id };
    for (const key of stripCheckQuestions) delete details[key];
    return { id: current.id, answers: { ...current.answers, savedTestId: test.id, details }, checked: [], prep: null, caseId: current.caseId };
}

/** "My last result was off the chart": the next reading must cover the higher range (app.js 'chlorine-off-chart'). */
export function reportChlorineOffChart(current: ProblemCase): ProblemCase {
    // The engine checks for a real `true` here, not text.
    const chlorineRangeNeeded = true as unknown as EngineAnswer;
    return { ...current, answers: { ...current.answers, details: { ...current.answers.details, chlorineRangeNeeded } } };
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
    let test: EngineTest | null;
    if (review) {
        const rejectId = typeof details.waterReviewRejectedTest === 'string' ? details.waterReviewRejectedTest : undefined;
        test = waterTestCandidate(context.savedTests, review, { rejectId });
    } else {
        if (!assessment.allowRecentReading || assessment.chlorinePostWait) return null;
        const recent = recentChemistryTest(context.savedTests);
        const unusableAt = typeof details.unusableSampleAt === 'string' ? Date.parse(details.unusableSampleAt) : NaN;
        if (!recent || (Number.isFinite(unusableAt) && Date.parse(recent.sampleAt) <= unusableAt)) return null;
        // Range checks need a test that confirmed the higher range, which Readings does not record.
        test = chlorineTestMode({ id: problemCase.id, answers: problemCase.answers, assessment }) === 'strip' ? recent : null;
    }
    // Only offer a test that moves the problem on (one with no stabilizer leaves it waiting for a reading).
    return test && !readingStillNeeded(problemCase, context, test) ? test : null;
}

/** True when linking this test still leaves the problem waiting for a reading, so it can't help. */
function readingStillNeeded(problemCase: ProblemCase, context: EngineContext, test: EngineTest): boolean {
    const linked = assessProblem(problemCase.id, linkSavedTest(problemCase, context, test).answers, context);
    return !linked.question && !!linked.assessment?.chlorineReadingPending;
}

/** Why the newest saved test can't be used while a reading is needed, so the screen says so instead of hiding it. */
export function testNote(
    problemCase: ProblemCase,
    context: EngineContext,
): 'old' | 'missing' | 'total' | 'cya' | 'inRange' | 'other' | null {
    const test = context.savedTests[0];
    if (!test || !assessProblem(problemCase.id, problemCase.answers, context).assessment?.chlorineReadingPending) return null;
    const { fc, tc, ph, cya } = test.readings;
    if (Date.now() - Date.parse(test.sampleAt) > 8 * 3600000) return 'old';
    if (fc == null || ph == null) return 'missing';
    if (tc != null && tc < fc) return 'total';
    if (cya == null && readingStillNeeded(problemCase, context, test)) return 'cya';
    const range = freeChlorineEvidence(test, context);
    return range && fc >= range.minimum && fc <= range.maximum ? 'inRange' : 'other';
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
        caseId: problemCase.caseId,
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
export function clearSaltFollowup(problemCase: ProblemCase) {
    for (const key of ['sgManual', 'sgSalt', 'sgMixed', 'sgTemperature', 'sgCell', 'sgCellAfter']) {
        delete problemCase.answers.details?.[key];
    }
    delete problemCase.followupHistory;
}
