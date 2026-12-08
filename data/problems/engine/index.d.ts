// Types for the copied sibling engine (index.js). Hand-written: keep in step
// with the export list in scripts/sync-problems-engine.mjs.
import type {
    AssessResult,
    Bilingual,
    EngineAnswer,
    EngineAnswers,
    EngineAssessment,
    EngineContext,
    EngineLanguage,
    EngineQuestion,
    EngineSettings,
    EngineTest,
    PictureRef,
    PlanItem,
    Presentation,
    ProblemCase,
    ReferenceMatch,
    SearchOption,
    TreatmentPrep,
    TypedValues,
} from '../types';

type QuestionMap = Record<string, EngineQuestion>;
type PictureMap = Record<string, Record<string, PictureRef>>;

export const presentations: Record<string, Presentation>;
export const clueQuestions: QuestionMap;
export const sharedQuestions: QuestionMap;
export const followups: QuestionMap;
export const observationLabels: Record<string, Record<string, Bilingual> | undefined>;

export function assessProblem(id: string, answers: EngineAnswers, context: EngineContext): AssessResult;
export function startProblemInterview(id: string, answers?: EngineAnswers): EngineAnswers;
export function requiredStepReady(
    assessment: EngineAssessment,
    index: number,
    checked: string[],
    answers: EngineAnswers,
    prep: TreatmentPrep | null | undefined,
    evidence: unknown,
    chlorineRetestReady: boolean,
): boolean;

// Treatment checklist text. The text helpers return small HTML strings (p, ul, ol, li, strong).
type TextOptions = { loc: (value: unknown) => string; escape: (value: unknown) => string; paragraph?: boolean; stepKey?: string; lang?: EngineLanguage };
export function treatmentDescription(value: unknown, options: TextOptions): string;
export function treatmentTitle(step: PlanItem, options: TextOptions): string;
export function treatmentStepNotes(step: PlanItem): unknown[];
export function treatmentPlainText(text: string): string;
export function isProfessionalHelpStep(step: PlanItem): boolean;
export function problemTestingText(text: string): string;
export function balanceRetestStep(id: string): PlanItem | undefined;
export const metalNames: Record<string, Bilingual>;

export function waterQuestionFor(
    key: string,
    question: EngineQuestion,
    answers: EngineAnswers,
    id: string,
): EngineQuestion | undefined;
export function equipmentInterviewQuestion(
    id: string,
    key: string,
    question: EngineQuestion | undefined,
    answers: EngineAnswers,
): EngineQuestion | undefined;
export function surfaceAndWildlifeQuestion(
    key: string,
    question: EngineQuestion | undefined,
    details: Record<string, EngineAnswer>,
    id: string,
): EngineQuestion | undefined;

export function diagnosisOptions(key: string, options: Record<string, Bilingual>): [string, Bilingual][];
export const diagnosisDiagrams: Record<string, Record<string, string> | undefined>;

export function supplyProblemNeedsDetail(id: string, answers: EngineAnswers, settings: EngineContext): boolean;
/** The answers a problem fills in for you, such as "pH" for "pH is too high or too low". */
export function interviewDefaults(
    id: string,
    answers: EngineAnswers,
    settings: EngineContext,
): { question: string; answer: EngineAnswer }[];
/** Every answer the owner can change on "Update observations", with its question and options. */
export function editableObservations(
    record: { id: string; answers: EngineAnswers },
    settings: EngineContext,
): { question: string; answer: EngineAnswer; label: Bilingual; options: Record<string, Bilingual> }[];
/** The answers that stay true when `question` changes. */
export function independentlyReported(
    details: Record<string, EngineAnswer> | undefined,
    question: string,
): Record<string, EngineAnswer>;
/** Text that is either `{en, 'es-ES'}` or `[en, es]`. */
export type InfoText = Bilingual | [string, string];
/** One part of an info card. Drawn art (illustration, diagram, photos, figures) is not shown in the app. */
export type InfoBlock = {
    text?: Bilingual;
    heading?: Bilingual;
    callout?: Bilingual;
    items?: Bilingual[];
    orderedItems?: Bilingual[];
    table?: { headers: Bilingual[]; rows: Bilingual[][] };
    comparison?: { label: InfoText; text: InfoText }[];
    illustration?: string;
    diagram?: string;
    photos?: unknown[];
    figures?: unknown[];
};
/** "Learn more" cards offered under some questions. */
export const treatmentInfoCards: Record<string, { title: Bilingual; blocks: InfoBlock[] }>;
/** Extra blocks the mobile version adds to some cards. */
export const mobileCardAdditions: Record<string, InfoBlock[]>;
/** What each chlorine chart answer means ("What do these choices mean?"). */
export const chlorineChartEvidence: Record<string, Bilingual>;
/** Saved salt system fields: [field, English label, Spanish label]. */
export const saltEquipmentFields: [string, string, string][];
/** "Saved salt system alert" box as HTML, or '' when no message was typed. */
export function saltReferenceSummary(answers: EngineAnswers, lang: string, escape: (value: string) => string): string;
/** "Saved heater message" box as HTML, or '' when no message was typed. */
export function heaterReferenceSummary(
    record: { answers: EngineAnswers },
    lang: string,
    escape: (value: string) => string,
): string;
/** The heater model the owner saved, for "Use the guide for …". */
export function heaterGuideModel(record: { answers: EngineAnswers; assessment: EngineAssessment }, settings: EngineContext): string;
export const pumpFlowVerification: Bilingual;
export function showsPumpFlowReview(assessment: EngineAssessment): boolean;
export const professionalHelpTitle: Bilingual;
/** Black algae plan phases: the step each phase starts at. */
export const blackAlgaePhases: { first: string; title: Bilingual }[];
export function isEquipmentEntry(id: string): boolean;
export function isWaterLossEntry(id: string): boolean;
export function isCleanerEntry(id: string): boolean;
export function isHeatingEntry(id: string): boolean;
export function isControlEntry(id: string): boolean;
export function isSurfaceEntry(id: string): boolean;
export function isAccessEntry(id: string): boolean;
/** Info card keys named by a step's text (treatment-description.js). */
export function treatmentCards(...values: unknown[]): string[];
/** Info card keys the mobile version adds to a step. */
export function mobileTreatmentCards(step: PlanItem): string[];
/** Info card keys added for some steps of some findings. */
export function extraTreatmentInfo(step: PlanItem, assessment: EngineAssessment): string[];
/** One filter type in "How to clean my filter". */
export type FilterCareStep = { title: Bilingual; body: Bilingual };
export type FilterCareKind = {
    id: string;
    title: Bilingual;
    intro: Bilingual;
    method?: Bilingual;
    steps: FilterCareStep[];
    deepTitle?: Bilingual;
    deepSteps?: FilterCareStep[];
    note: Bilingual;
};
export const filterCare: FilterCareKind[];
/** Blocks of the "Cleanup steps for after safe access" preview. */
export const animalCleanupGuide: unknown[];
/** The light-ash cleanup checklist. */
export function fireLightAshChecklist(): { title: Bilingual; body: unknown; infoCards?: string[] }[];
export function hasFireReport(details: Record<string, unknown> | undefined): boolean;
/** "Trouble with your test?" reasons, by answer id. */
export const testProblemLabels: Record<string, Bilingual>;
/** Reading names such as "Salt" or "Free chlorine". */
export const waterReadingLabels: Record<string, Bilingual>;
/** Answers the engine fills in from the pool settings, such as the sanitizer. */
export function chemistryObservationDefaults(
    id: string,
    answers: EngineAnswers,
    settings: EngineContext,
): { question: string; answer: EngineAnswer }[];
export const pumpFaultKeys: string[];
export const pumpFaultNotice: Bilingual;
/** Safety reports that are kept even when earlier answers change. */
export function retainedDangerReports(details: Record<string, EngineAnswer> | undefined): Record<string, EngineAnswer>;
export function answerFollowup(
    record: ProblemCase,
    question: string,
    answer: EngineAnswer,
    context: EngineContext,
): { changed: boolean; invalid?: boolean };
export function normalizeQuestionAnswer(question: EngineQuestion, value: EngineAnswer): EngineAnswer;
export function validQuestionAnswer(question: EngineQuestion | undefined, value: EngineAnswer): boolean;
export function chemistryContext(settings: EngineSettings, tests: EngineTest[]): EngineContext;

// Saved water tests (Readings) used by the chemistry questions.
export type WaterTestReview = { key: string; keys: string[]; mode: string; [field: string]: unknown };
export function recentChemistryTest(tests: EngineTest[]): EngineTest | null;
export function waterTestCandidate(tests: EngineTest[], review: WaterTestReview, options?: { rejectId?: string; caseId?: string }): EngineTest | null;
export function chlorineTestMode(record: { id: string; answers: EngineAnswers; assessment?: EngineAssessment }): string;
export const stripCheckQuestions: string[];
export function isChemistryEntry(id: string): boolean;
export function questionNeedsWaterTest(question: EngineQuestion | undefined): boolean;

export function isSaltEntry(id: string): boolean;

// Typed answers (location, heater, salt system).
export function searchInputOptions(options: SearchOption[], query: string): SearchOption[];

export const wildlifeCountries: Record<string, [string, string]>;
export const wildlifeRegions: Record<string, [string, string, string?][] | undefined>;
export function normalizeWildlifeLocation(details: Record<string, unknown>): TypedValues;
export function saveWildlifeLocation(details: Record<string, EngineAnswer>, selection: TypedValues): boolean;
export type WildlifeContact = { id: string; agency: string; phone?: string; tel?: string; url?: string; note?: Bilingual; hours?: Bilingual };
export function wildlifeContact(details: Record<string, unknown>): WildlifeContact | null;
export function wildlifeLocationLabel(details: Record<string, unknown>, lang: EngineLanguage): string;
export function wildlifeSituation(details: Record<string, unknown>): string;
export function wildlifeLocalities(
    region: string,
    details: Record<string, EngineAnswer>,
): [string, string, string?][];

export function heaterOptions(name: string, reference: TypedValues, lang: EngineLanguage): SearchOption[];
export function readHeaterReference(values: TypedValues, prior?: TypedValues): TypedValues;
export function savedHeaterReference(answers: EngineAnswers, settings: EngineContext): TypedValues;
export function saveHeaterReference(answers: EngineAnswers, values: TypedValues, prior?: TypedValues): TypedValues;
export function confirmedHeaterMessage(reference: TypedValues): ReferenceMatch | null;
export function heaterKindLabel(kind: string, lang: EngineLanguage): string;

export function saltReferenceFieldsFor(question: string): boolean;
export function savedSaltReference(answers: EngineAnswers): TypedValues;
export function readSaltReference(values: TypedValues, prior?: TypedValues): TypedValues;
export function saveSaltReference(answers: EngineAnswers, values: TypedValues, prior?: TypedValues): TypedValues;
export function confirmedSaltAlert(reference: TypedValues): ReferenceMatch | null;
export function saltAlertDetails(alert: ReferenceMatch, lang: EngineLanguage): string;
export function saltOptions(key: string, reference: TypedValues, lang: EngineLanguage): SearchOption[] | undefined;

export const troubleshootingChoices: PictureMap;
export const poolOverflowArt: PictureRef;
export const pumpQuestionVisuals: PictureMap;
export const troubleshootingVisuals: PictureMap;
export const whiteMaterialPhotos: Record<string, PictureRef>;
