import {
    confirmedHeaterMessage,
    confirmedSaltAlert,
    heaterKindLabel,
    heaterOptions,
    normalizeWildlifeLocation,
    readHeaterReference,
    readSaltReference,
    saltAlertDetails,
    saltOptions,
    savedHeaterReference,
    savedSaltReference,
    wildlifeCountries,
    wildlifeLocalities,
    wildlifeRegions,
} from './engine';
import type {
    EngineAnswer,
    EngineContext,
    EngineLanguage,
    ProblemCase,
    SearchOption,
    StepInput,
    TypedValues,
} from './types';

/*
 * Extra typed fields shown on a few question screens, ported from the sibling
 * screen code (wildlife-location-fields.js, heater-reference-fields.js,
 * salt-reference-fields.js). Option lists and matching come from the engine.
 */

/** One search field. Typed text is saved under `textName`, a picked suggestion under `idName`. */
export type InputField = {
    textName: string;
    idName: string;
    labelKey: string;
    hintKey?: string;
    options: SearchOption[];
};

export type StepInputs = {
    fields: InputField[];
    /** "Where did you see it?" choice, saved as `source`. */
    sourceOptions?: { id: string; labelKey: string }[];
    sourceLabelKey?: string;
    /** Meaning of a recognised message, or a short hint. Already translated. */
    note?: string;
    /** The typed message decides the answer, so the options are hidden. */
    hideOptions: boolean;
    /** Continue is allowed without picking an option. */
    optionalAnswer: boolean;
    /** False while a required field is still empty. */
    ready: boolean;
};

const heaterSources = [
    { id: 'heater', labelKey: 'problems_heater_source_heater' },
    { id: 'panel', labelKey: 'problems_heater_source_panel' },
    { id: 'app', labelKey: 'problems_heater_source_app' },
    { id: 'other', labelKey: 'problems_heater_source_other' },
];

const saltSources = [
    { id: 'local', labelKey: 'problems_salt_source_local' },
    { id: 'remote', labelKey: 'problems_salt_source_remote' },
    { id: 'unknown', labelKey: 'problems_salt_source_unknown' },
];

export function engineLanguage(language: string): EngineLanguage {
    return language.startsWith('es') ? 'es-ES' : 'en';
}

/** Values already saved for these fields, so they are filled in when the screen opens. */
export function initialValues(input: StepInput | undefined, problemCase: ProblemCase, context: EngineContext): TypedValues {
    if (input === 'location') return onlyText(normalizeWildlifeLocation(problemCase.answers.details ?? {}));
    if (input === 'heater') return onlyText(savedHeaterReference(problemCase.answers, context));
    if (input === 'salt' || input === 'saltAlert') return onlyText(savedSaltReference(problemCase.answers));
    return {};
}

/** The fields to show for the current answer and typed values. */
export function getStepInputs(
    input: StepInput,
    selected: string[],
    values: TypedValues,
    details: Record<string, EngineAnswer>,
    language: string,
    t: (key: string) => string,
): StepInputs {
    const lang = engineLanguage(language);
    if (input === 'location') return locationInputs(selected[0], values, details, lang);
    if (input === 'heater') return heaterInputs(values, lang, t);
    return saltInputs(input === 'saltAlert', values, lang, t);
}

function locationInputs(
    choice: string | undefined,
    values: TypedValues,
    details: Record<string, EngineAnswer>,
    lang: EngineLanguage,
): StepInputs {
    const empty = { fields: [], hideOptions: false, optionalAnswer: false, ready: true };
    if (!choice) return empty;

    const location = normalizeWildlifeLocation({ ...values, anRegion: choice });
    const hasCountry = !!location.anCountry || !!values.anCountryText?.trim();
    const nameIndex = lang === 'es-ES' ? 1 : 0;
    const fields: InputField[] = [];

    if (choice === 'other') {
        fields.push({
            textName: 'anCountryText',
            idName: 'anCountry',
            labelKey: 'problems_location_country',
            options: Object.entries(wildlifeCountries).map(([id, names]) => ({
                id,
                label: names[nameIndex],
                terms: [names[1 - nameIndex]],
            })),
        });
    }
    if (hasCountry) {
        fields.push(
            {
                textName: 'anSubdivisionText',
                idName: 'anSubdivision',
                labelKey: 'problems_location_region',
                options: placeOptions(wildlifeRegions[location.anCountry] ?? []),
            },
            {
                textName: 'anLocalityText',
                idName: 'anLocality',
                labelKey: 'problems_location_local_area',
                options: placeOptions(wildlifeLocalities(location.anSubdivision, details)),
            },
        );
    }
    return { fields, hideOptions: false, optionalAnswer: false, ready: choice !== 'other' || hasCountry };
}

function heaterInputs(values: TypedValues, lang: EngineLanguage, t: (key: string) => string): StepInputs {
    const reference = readHeaterReference(values);
    const match = confirmedHeaterMessage(reference);
    const field = (name: string, labelKey: string, hintKey?: string): InputField => ({
        textName: `${name}Text`,
        idName: `${name}Id`,
        labelKey,
        hintKey,
        options: heaterOptions(name, reference, lang),
    });

    let note: string;
    if (match) note = `${heaterKindLabel(match.kind, lang)} · ${match.meaning[lang]}`;
    else if (reference.messageId && !reference.source) note = t('problems_heater_note_source');
    else if (reference.messageText.trim()) note = t('problems_heater_note_saved');
    else note = t('problems_heater_note_copy');

    return {
        fields: [
            field('brand', 'problems_heater_brand'),
            field('model', 'problems_heater_model', 'problems_heater_model_hint'),
            field('message', 'problems_heater_message'),
        ],
        sourceOptions: heaterSources,
        sourceLabelKey: 'problems_heater_source',
        note,
        hideOptions: match?.kind === 'status',
        optionalAnswer: true,
        ready: true,
    };
}

function saltInputs(includeAlert: boolean, values: TypedValues, lang: EngineLanguage, t: (key: string) => string): StepInputs {
    const reference = readSaltReference(values);
    const match = includeAlert ? confirmedSaltAlert(reference) : null;
    const hasAlertText = includeAlert && !!reference.alertText.trim();
    const field = (name: string, labelKey: string, hintKey?: string): InputField => ({
        textName: `${name}Text`,
        idName: `${name}Id`,
        labelKey,
        hintKey,
        options: saltOptions(name, reference, lang) ?? [],
    });

    const fields = [
        field('brand', 'problems_salt_brand'),
        field('controller', 'problems_salt_controller', 'problems_salt_controller_hint'),
        field('cell', 'problems_salt_cell', 'problems_salt_cell_hint'),
    ];
    if (includeAlert) fields.push(field('alert', 'problems_salt_alert', 'problems_salt_alert_hint'));

    let note: string | undefined;
    if (match) note = `${saltAlertDetails(match, lang)} · ${match.meaning[lang]}`;
    else if (hasAlertText) note = t('problems_salt_note_saved');

    return {
        fields,
        sourceOptions: hasAlertText ? saltSources : undefined,
        sourceLabelKey: 'problems_salt_source',
        note,
        hideOptions: !!match && (!!match.route || match.kind === 'status'),
        optionalAnswer: includeAlert,
        ready: true,
    };
}

function placeOptions(places: [string, string, string?][]): SearchOption[] {
    return places.map(([id, label, alias]) => ({ id, label, terms: alias ? [alias] : [] }));
}

function onlyText(values: Record<string, unknown>): TypedValues {
    return Object.fromEntries(
        Object.entries(values).filter((entry): entry is [string, string] => typeof entry[1] === 'string'),
    );
}
