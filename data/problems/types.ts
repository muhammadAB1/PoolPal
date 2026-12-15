/** Text in both app languages, as the sibling engine stores it. */
export type Bilingual = { en: string; 'es-ES': string };

/** One answer: a single option id, or several ids for multi-select questions. */
export type EngineAnswer = string | string[];

/** A question as defined in the sibling engine. */
export type EngineQuestion = {
    label: Bilingual;
    tip?: Bilingual;
    options: Record<string, Bilingual>;
    multiple?: boolean;
    legacySingle?: boolean;
    /** Option that cannot be combined with others on a multi-select question. */
    exclusive?: string;
};

/** Everything answered so far for one problem. Extra engine flags stay unknown. */
export type EngineAnswers = {
    clue?: string;
    clueObserved?: boolean;
    hazard?: string;
    bottom?: string;
    flow?: string;
    details?: Record<string, EngineAnswer>;
    [flag: string]: unknown;
};

/** The shock product typed on the algae plan's product step. */
export type TreatmentPrep = { product: string; confirmed: boolean };

/** The record the engine reads and updates while questions are answered. */
export type ProblemCase = {
    id: string;
    answers: EngineAnswers;
    followupHistory?: { question: string; answer: EngineAnswer }[];
    /** Keys of the treatment steps marked complete, in order. */
    checked?: string[];
    prep?: TreatmentPrep | null;
    /** The saved row in problem_cases, once created. */
    caseId?: string;
    [field: string]: unknown;
};

/** Pool settings the engine uses to skip or adjust questions. */
export type EngineSettings = {
    type: 'chlorine' | 'salt';
    sanitizerKnown: boolean;
    country: string;
    volumeGallons: number | null;
    fcMax: number;
    ranges: Record<string, unknown>;
    filterType?: string;
};

/** A saved water test in the shape the sibling engine reads (from the Readings tab). */
export type EngineTest = {
    id: string;
    /** When the sample was taken (ISO time). */
    sampleAt: string;
    method: 'strip' | 'dpd' | 'other';
    hazard: string;
    readings: Partial<Record<'fc' | 'tc' | 'ph' | 'ta' | 'ch' | 'cya' | 'salt', number>>;
    /** 'no' tells the engine the water has no stabilizer (CYA 0, or a hot tub). */
    cyaMode?: 'no';
};

export type EngineContext = EngineSettings & { savedTests: EngineTest[] };

/** One problem in the sibling picker (68 in total). */
export type Presentation = {
    title: Bilingual;
    art: string;
    group: string;
    clue?: string;
};

/** One step of the engine's treatment plan. */
export type PlanItem = {
    key: string;
    title: unknown;
    body: unknown;
    notes?: unknown[];
    /** A question answered inside the step before it can continue. */
    requirement?: { question: string; text: unknown };
    [field: string]: unknown;
};

/** The likely cause the engine reaches when the questions are finished. */
export type EngineAssessment = {
    id: string;
    title: Bilingual;
    reason: Bilingual;
    status: string;
    alternatives: Bilingual[];
    decidingClues?: Bilingual[];
    safety?: boolean;
    plan: PlanItem[];
    planTitle?: Bilingual;
    planSubtitle?: Bilingual;
    planNotice?: Bilingual;
    [field: string]: unknown;
};

/** The disinfection rules for an incident (disinfection.js checkDisinfection). */
export type DisinfectionProtocol = {
    scope: string;
    fc: number;
    minutes: number;
    phMin?: number;
    phMax?: number;
    cyaMin?: number;
    cyaMax?: number;
    tempMin?: number;
    verifyEndPH?: boolean;
    needsFilter?: boolean;
};

/** The written cleanup plan saved for a flood or sewage case (recovery-plan.js normalizeRecoveryPlan). */
export type RecoveryPlan = {
    scope: string;
    authority: string;
    method: 'complete' | 'timed' | 'drain';
    chlorine?: number;
    hours?: number;
    wasteApproved?: boolean;
    equipmentSafe: boolean;
};

/** One water check during the 28-hour flood treatment. Temperature is in °F. */
export type FloodCheck = { at: string; fc: number; ph: number; temp: number; flow: boolean };

/** The running 28-hour flood treatment (flood-care.js startFloodTreatment). */
export type FloodStart = TypedValues & {
    contactStart: string;
    checks: FloodCheck[];
    flowReview?: { since: string; until?: string };
};

/** What a flood form returns: the new start, the finished record, or why it was refused. */
export type FloodResult = {
    accepted: boolean;
    error?: string;
    reset?: boolean;
    interruption?: { at: string; reason: string };
    start?: FloodStart;
    evidence?: TypedValues;
};

/** What the engine decides after each answer. */
export type AssessResult = {
    question?: string;
    assessment?: EngineAssessment;
    immediateNotice?: Bilingual;
    /** What the saved equipment state means for this question, such as `pump-scheduled`. */
    equipmentContext?: { id?: string };
    pendingHazard?: string;
    pendingMetal?: unknown;
    pendingTreatment?: unknown;
    pendingFlash?: unknown;
    [field: string]: unknown;
};

/** How the sibling points to an answer picture: a photo name, a file, or a drawing. */
export type PictureRef = string | { src?: string; art?: string };

/** The engine's language codes. */
export type EngineLanguage = 'en' | 'es-ES';

/** Text typed into the extra fields, keyed by the sibling field names (e.g. brandText, brandId). */
export type TypedValues = Record<string, string>;

/** A suggestion in a search field. */
export type SearchOption = { id: string; label: string; detail?: string; terms?: string[] };

/** A heater or salt message the engine recognised for the chosen model. */
export type ReferenceMatch = { kind: string; meaning: Bilingual; route?: string; [field: string]: unknown };

/** Which extra fields a question screen shows. */
export type StepInput = 'location' | 'heater' | 'salt' | 'saltAlert';

export type ProblemCategory = {
    id: string;
    labelKey: string;
};

/** A question ready for the screen, with options in display order. */
export type StepQuestion = {
    label: Bilingual;
    tip?: Bilingual;
    multiple: boolean;
    exclusive?: string;
    options: { id: string; label: Bilingual }[];
};

export type FlowStep =
    | {
        type: 'question';
        key: string;
        question: StepQuestion;
        notice?: Bilingual;
        /** `pump-scheduled` shows "Your pump is scheduled off…" when there is no notice. */
        equipmentContext?: string;
        input?: StepInput;
        /** The question asks for readings, so a "Test my water" link is shown. */
        needsWaterTest?: boolean;
    }
    | { type: 'done' };
