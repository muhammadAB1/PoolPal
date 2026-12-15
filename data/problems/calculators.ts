import {
    amountUnits,
    chlorineDose,
    chlorineProducts,
    displayDose,
    gallonsFromInput,
    isConfirmedSaltAdditionStep,
    isChemistryEntry,
    isSaltEntry,
    labelScaledChlorineDose,
    phLabelDose,
    phProducts,
    saltDose,
    savedChemistryTest,
    treatmentCalculatorNeeds,
    treatmentHasMetalCalculators,
    volumeFromGallons,
    volumeUnitForCountry,
    volumeUnitLabel,
    type PhDose,
} from './engine';
import type { EngineAssessment, EngineContext, EngineLanguage, PlanItem, ProblemCase } from './types';

/*
 * The amount calculators inside treatment steps, ported from the sibling
 * (treatment-calculators.js, chlorine-care.js, ph-care.js, salt-calculator.js, black-algae-dose.js).
 * The maths and limits come from the copied engine; this file keeps the values, wording and results.
 * Left out for now: sliders, the pH custom-label and buffer estimate, and the label charts.
 */

type ChlorineContext = 'routine' | 'cleanup' | 'metal' | 'flood' | 'sewage';
type PhContext = 'cleanup' | 'balance' | 'metal' | 'flood';

/** A calculator in a step, with its starting values. Volumes are in the profile country's unit. */
type CalcKind =
    | {
        type: 'chlorine';
        context: ChlorineContext;
        /** A cleanup dose for an animal case: the owner picks the product. */
        animal: boolean;
        /** The reading saved for this case: current chlorine is fixed. */
        fixedReading: boolean;
        contactMinutes: 30 | 60;
        values: CalcValues;
        min?: number;
        max?: number;
        cya?: number;
    }
    | { type: 'ph'; context: PhContext; animal: boolean; values: CalcValues }
    | { type: 'salt'; lock?: string; values: CalcValues }
    | { type: 'blackAlgae'; values: CalcValues };

/** Typed field values, as text, by field name. */
export type CalcValues = Record<string, string>;

export type CalcSettings = { unit: 'gal' | 'L'; fcMax: number; lang: EngineLanguage; savedVolume: boolean };

/** A calculator in a step, with its starting values and the pool settings it uses. */
export type StepCalculator = CalcKind & { settings: CalcSettings };

/** What a calculator shows under its fields. */
export type CalcResult = { label?: string; amount?: string; details: string[]; steps?: { title: string; items: string[] } };

const say = (lang: EngineLanguage, en: string, es: string) => (lang === 'en' ? en : es);
const blank = (value: string) => value.trim() === '' || !Number.isFinite(Number(value));
const asText = (value: unknown) => (value == null || value === '' ? '' : String(value));

type StepState = { complete: boolean; ready: boolean; blocked: boolean; blackAlgaeFlowReady: boolean };

/** The calculators for one step, with the sibling's conditions (treatmentCalculators). */
export function stepCalculators(
    problemCase: ProblemCase,
    a: EngineAssessment,
    item: PlanItem,
    step: StepState,
    context: EngineContext,
    lang: EngineLanguage,
): StepCalculator[] {
    const volume = Number(context.volumeGallons);
    const settings: CalcSettings = {
        unit: volumeUnitForCountry(context.country),
        fcMax: context.fcMax ?? 4,
        lang,
        savedVolume: volume > 0 && volume <= 100000,
    };
    return calculatorKinds(problemCase, a, item, step, context, lang).map((calc) => ({ ...calc, settings }));
}

function calculatorKinds(
    problemCase: ProblemCase,
    a: EngineAssessment,
    item: PlanItem,
    step: StepState,
    context: EngineContext,
    lang: EngineLanguage,
): CalcKind[] {
    const { id, answers } = problemCase;
    const details = answers.details ?? {};
    const unit = volumeUnitForCountry(context.country);
    const latest = [...context.savedTests].sort((x, y) => y.sampleAt.localeCompare(x.sampleAt))[0];
    const volume = (animal: boolean) => {
        const gallons = context.volumeGallons ?? (animal ? '' : 15000);
        return asText(volumeFromGallons(Number(gallons) > 100000 ? (animal ? '' : 15000) : gallons, unit));
    };
    const prerequisite = a.treatmentPrerequisite as { ready?: boolean } | undefined;

    const ph = (phContext: PhContext, animal = false): CalcKind => ({
        type: 'ph',
        context: phContext,
        animal,
        values: {
            volume: volume(animal),
            current: animal ? '' : asText(latest?.readings.ph),
            target: phContext === 'metal' ? '' : '7.4',
            product: animal ? '' : 'auto',
        },
    });
    const chlorine = (
        fcContext: ChlorineContext,
        extra: { animal?: boolean; reading?: { fc?: number; cya?: number; min?: number; max?: number }; minutes?: unknown } = {},
    ): CalcKind => {
        const { animal = false, reading } = extra;
        const fixed = fcContext === 'sewage' || fcContext === 'flood';
        return {
            type: 'chlorine',
            context: fcContext,
            animal,
            fixedReading: !!reading,
            contactMinutes: extra.minutes === 30 ? 30 : 60,
            min: reading?.min,
            max: reading?.max,
            cya: reading ? reading.cya : latest?.readings.cya,
            values: reading
                ? { volume: asText(volumeFromGallons(context.volumeGallons ?? '', unit)), current: asText(reading.fc), target: '', product: '' }
                : {
                    volume: volume(animal),
                    current: animal ? '' : asText(latest?.readings.fc),
                    target: fcContext === 'metal' ? '' : fixed ? '20' : String(Math.min(fcContext === 'cleanup' ? 2 : 3, context.fcMax ?? 4)),
                    product: animal ? '' : 'liquid10',
                },
        };
    };

    // Salt: only once the low reading and safe circulation are confirmed (visible-view.js plan).
    const saltAvailable =
        isSaltEntry(id) &&
        !!a.saltCare &&
        !a.safety &&
        !a.urgentInterruption &&
        !a.needsProfile &&
        !['salt-cell-damage', 'salt-flow-alert'].includes(a.id) &&
        details.sgManual === 'yes' &&
        (prerequisite ? !!prerequisite.ready : answers.flow === 'normal') &&
        ['done', 'none'].includes(String(details.sgMixed)) &&
        details.sgSalt === 'low';
    const confirmedSalt = isConfirmedSaltAdditionStep(item);
    const saltReady =
        (confirmedSalt ? !step.complete : step.ready) && saltAvailable && a.plan.some((saved) => saved.key === item.key && saved.saltAddition);
    if (confirmedSalt || saltReady) {
        const lock = confirmedSalt && !saltReady
            ? step.complete
                ? say(lang, 'This step is complete. If the salt level changes, retest and update your observations before calculating another dose.', 'Este paso está completo. Si cambia el nivel de sal, vuelve a medir y actualiza tus observaciones antes de calcular otra dosis.')
                : say(lang, 'Confirm the low salt reading and safe circulation in your observations before calculating the amount.', 'Confirma la lectura baja de sal y la circulación segura en tus observaciones antes de calcular la cantidad.')
            : undefined;
        return [{ type: 'salt', lock, values: { volume: asText(volumeFromGallons(context.volumeGallons ?? '', unit)), current: '', target: '' } }];
    }

    if (prerequisite && !prerequisite.ready) return [];
    if (a.phOnly) return item.key === 'chem-ph' ? [ph(a.balanceCare || a.chlorinePrep ? 'balance' : 'cleanup')] : [];
    if (a.noDosing || a.id === 'unknown-residue' || a.unidentifiedWater || a.unreviewedProduct || a.chemicalSource || a.productDoseReview) return [];

    const disinfection = a.disinfection as { scope?: string; minutes?: unknown } | undefined;
    if (a.animalCare) {
        const done = step.complete || step.blocked;
        return item.key === 'incident-contact' && disinfection?.scope === 'animal' && !done
            ? [ph('cleanup', true), chlorine('cleanup', { animal: true, minutes: disinfection.minutes })]
            : [];
    }
    if (a.blackAlgaeRevision) {
        // The reading-based pH and chlorine tools need the follow-up test saved for this case (saving comes later).
        if (!step.blackAlgaeFlowReady || item.key !== 'product') return [];
        const poolUnit = volumeUnitForCountry(context.country);
        return [{ type: 'blackAlgae', values: { amount: '', amountUnit: '', base: '', baseUnit: '', pool: asText(volumeFromGallons(context.volumeGallons ?? '', poolUnit)), poolUnit } }];
    }
    if (a.id === 'algae') return item.key === 'algaeWater' ? [ph('balance')] : [];
    if (a.chlorineVerification === 'routine') {
        const selected = isChemistryEntry(id) || isSaltEntry(id) ? savedChemistryTest(answers, context) : null;
        if (item.key !== 'chem-boost' || step.complete || !selected) return [];
        const evidence = a.chlorineEvidence as { minimum?: number; maximum?: number } | undefined;
        return [
            chlorine('routine', { reading: { fc: selected.readings.fc, cya: selected.readings.cya, min: evidence?.minimum, max: evidence?.maximum } }),
            ph('balance'),
        ];
    }
    if (a.chemistryRevision && item.key === 'chem-delivery') return [];
    if (a.chemistryRevision && item.key === 'chem-ph') return [ph('cleanup')];
    if (a.saltCare) return item.key === 'salt-restore' ? [chlorine('routine')] : [];

    const key = item.key;
    if ((a.floodRevision && key !== 'incident-contact') || (a.sewageStage === 'inPlace' && key !== 'sewage-3')) return [];
    const needs = treatmentCalculatorNeeds(item.body ?? item);
    const metal = treatmentHasMetalCalculators(item.body) || a.id.startsWith('metal') || a.id.startsWith('flash-');
    const flood = !!a.floodRevision && key === 'incident-contact';
    const cleanup = a.cleanupScope === 'residential';
    const sewage = a.sewageStage === 'inPlace' && key === 'sewage-3';
    const showPh = needs.ph || flood || (cleanup && key === `${a.id}-1`);
    const showChlorine = needs.chlorine || key === 'restore' || flood || (cleanup && key === `${a.id}-2`) || sewage;
    return [
        ...(showPh ? [ph(flood ? 'flood' : metal ? 'metal' : 'cleanup')] : []),
        ...(showChlorine
            ? [chlorine(flood ? 'flood' : metal ? 'metal' : cleanup ? 'cleanup' : sewage ? 'sewage' : 'routine', { minutes: disinfection?.minutes })]
            : []),
    ];
}

/* ─── Wording ───────────────────────────────────────────────────────────── */

const format = (lang: EngineLanguage, value: number) => new Intl.NumberFormat(lang, { maximumFractionDigits: 1 }).format(value);

/** The volume range in the owner's unit, e.g. "500–100,000 gal". */
function volumeRange(settings: CalcSettings) {
    const { lang, unit } = settings;
    return unit === 'L'
        ? `${format(lang, Number(volumeFromGallons(500, 'L')))}–${format(lang, Number(volumeFromGallons(100000, 'L')))} L`
        : say(lang, '500–100,000 gal', '500–100.000 gal');
}

export function volumeLabel(settings: CalcSettings) {
    return volumeUnitLabel(settings.unit, settings.lang);
}

/** Title, intro, product choices and footnote of a calculator. */
export function calculatorCopy(calc: StepCalculator) {
    const { settings } = calc;
    const { lang } = settings;
    const s = (en: string, es: string) => say(lang, en, es);
    const volumeHint = settings.savedVolume
        ? s('Starts with your saved pool volume.', 'Usa el volumen guardado de tu piscina.')
        : s('Replace the example with your actual pool volume before dosing.', 'Sustituye el ejemplo por el volumen real antes de dosificar.');

    if (calc.type === 'chlorine') {
        const { context, animal } = calc;
        const sewage = context === 'sewage' || context === 'flood';
        const incident = context === 'cleanup' || sewage || context === 'metal';
        const minutes = calc.contactMinutes;
        const intro = animal
            ? s('Use your current chlorine reading, your actual pool volume, and the strength printed on the bottle.', 'Usa el valor actual de cloro, el volumen real de la piscina y la concentración indicada en el envase.')
            : calc.fixedReading
                ? s('Enter the pool volume and the target that fits your pool, CYA level, and product label. Choose the strength printed on your product.', 'Introduce el volumen y el objetivo adecuado para tu piscina, el CYA y la etiqueta. Elige la concentración indicada en el envase.')
                : `${volumeHint} ${{
                    metal: s('Enter measured free chlorine and the starting chlorine level required by the metal-treatment label. This calculator only estimates increases; do not add chlorine if the label requires a lower level.', 'Introduce el cloro libre medido y el nivel inicial exigido por la etiqueta del tratamiento de metales. Esta calculadora solo estima subidas; no añadas cloro si la etiqueta exige un nivel inferior.'),
                    flood: s('Enter measured free chlorine. This estimate uses 20 ppm for the floodwater plan. Before dosing, finish cleanup and check stabilizer (CYA), pH, temperature, equipment, and product.', 'Introduce el cloro libre medido. Esta estimación usa 20 ppm para el plan de inundación. Antes de añadir cloro, termina la limpieza y comprueba estabilizante (CYA), pH, temperatura, equipo y producto.'),
                    sewage: s('Enter measured free chlorine. The 20 ppm target applies only to the sewage protocol whose CYA, temperature, testing, and equipment conditions were confirmed in Diagnosis. It is not a swimming or routine-maintenance target.', 'Introduce el cloro libre medido. El objetivo de 20 ppm solo corresponde al protocolo de aguas residuales con CYA, temperatura, análisis y equipo confirmados en Diagnóstico. No es un objetivo de baño ni de mantenimiento.'),
                    cleanup: s('Enter your measured chlorine. The starting target is 2 ppm for this cleanup step.', 'Introduce el cloro medido. El objetivo inicial de este paso de limpieza es 2 ppm.'),
                    routine: s('Enter your measured free chlorine first. Change the 3 ppm example to a target that fits your pool, stabilizer (CYA), and product label.', 'Introduce primero el cloro libre medido. Cambia el ejemplo de 3 ppm por el objetivo de tu piscina, según el estabilizante (CYA) y la etiqueta.'),
                }[context]}`;
        const footnote = {
            metal: s('Use only if the metal-treatment label calls for more chlorine. Match the bottle strength, add products separately, circulate and retest. This target is a treatment starting condition, not clearance for swimming.', 'Úsala solo si la etiqueta del tratamiento de metales exige subir el cloro. Comprueba la concentración, añade los productos por separado, haz circular y vuelve a medir. Este objetivo es una condición inicial del tratamiento, no autoriza el baño.'),
            flood: s('This is a theoretical dose before chlorine demand. Confirm the product permits this treatment. Add separately from pH products with safe circulation running, then confirm 20 ppm at several locations. Start the 28 hours only in the treatment form after all starting conditions are met.', 'Es una dosis teórica antes del consumo de cloro. Confirma que el producto admite el tratamiento. Añádelo por separado del producto de pH con circulación segura y confirma 20 ppm en varios puntos. Empieza las 28 horas solo en el formulario, tras cumplir todas las condiciones.'),
            sewage: s('This is a theoretical liquid-chlorine amount before demand. Use only the compatible product confirmed in Diagnosis. Add separately from the pH product with circulation running, then measure 20 ppm throughout the pool. Keep the pool closed and use the contact period in this sewage plan.', 'Es una cantidad teórica de cloro líquido antes del consumo. Usa solo el producto compatible confirmado en Diagnóstico. Añádelo por separado del producto de pH con circulación y confirma 20 ppm en toda la piscina. Mantén cerrada la piscina y cumple el tiempo de este plan.'),
            cleanup: s(`Liquid chlorine estimate for this cleanup step. Match your bottle strength, add separately from the pH product, then circulate and confirm both readings before starting the ${minutes} minutes.`, `Estimación de cloro líquido para este paso de limpieza. Comprueba la concentración, añade por separado del producto de pH, deja circular y confirma ambos valores antes de contar los ${minutes} minutos.`),
            routine: s('Estimate for a routine chlorine adjustment. Match the concentration on your bottle, confirm the label dose, add products separately, then circulate and retest. Dichlor raises CYA; cal-hypo raises calcium hardness.', 'Estimación para una corrección habitual del cloro. Comprueba la concentración del envase y la dosis de la etiqueta, aplica los productos por separado, haz circular y vuelve a medir. El dicloro sube el CYA; el hipoclorito cálcico sube la dureza cálcica.'),
        }[context];
        return {
            summary: s('Help me calculate the chlorine dose', 'Ayúdame a calcular la dosis de cloro'),
            badge: sewage
                ? context === 'flood'
                    ? s('Floodwater treatment: 20 ppm', 'Tratamiento por inundación: 20 ppm')
                    : s('Sewage protocol: 20 ppm', 'Protocolo de aguas residuales: 20 ppm')
                : undefined,
            intro,
            needs: [
                s('Your pool volume.', 'El volumen de tu piscina.'),
                s('A measured free chlorine result.', 'Un resultado medido de cloro libre.'),
                s('The product name and strength on the label. Match the percentage on the bottle.', 'El nombre del producto y su concentración en la etiqueta. Elige el porcentaje indicado en el envase.'),
            ],
            productLabel: s('Chlorine product and strength', 'Producto de cloro y concentración'),
            products: Object.entries(chlorineProducts)
                .filter(([key]) => !incident || key.startsWith('liquid'))
                .map(([key, product]) => ({ id: key, label: product.name[lang] })),
            fields: [
                { key: 'volume', label: s('Pool volume', 'Volumen de la piscina'), unit: volumeLabel(settings) },
                { key: 'current', label: s('Current free chlorine', 'Cloro libre actual'), unit: 'ppm', locked: calc.fixedReading },
                { key: 'target', label: s('Target free chlorine', 'Cloro libre objetivo'), unit: 'ppm', locked: sewage },
            ],
            footnote,
            labelCard: true,
        };
    }

    if (calc.type === 'ph') {
        const { context } = calc;
        const lead = context === 'flood'
            ? s('For floodwater treatment, confirm pH 7.2–7.5 before raising chlorine. ', 'Para el tratamiento por inundación, confirma pH 7,2–7,5 antes de subir el cloro. ')
            : context === 'metal'
                ? s('Enter the starting pH required by your metal-treatment label as the target. Add products separately and retest before starting treatment. ', 'Introduce como objetivo el pH inicial que exige la etiqueta del tratamiento de metales. Añade los productos por separado y vuelve a medir antes de empezar. ')
                : '';
        const phVolumeHint = settings.savedVolume
            ? s('Your saved pool volume is filled in; check it below.', 'Se rellena el volumen guardado; compruébalo abajo.')
            : calc.animal
                ? s('Enter your actual pool volume.', 'Introduce el volumen real de la piscina.')
                : s('Replace the example with your actual pool volume.', 'Sustituye el ejemplo por el volumen real de tu piscina.');
        return {
            summary: s('Help me adjust pH', 'Ayúdame a ajustar el pH'),
            badge: undefined,
            intro: `${lead}${s('Start with the dose on your product label. Use your pool size and current pH. Let the product mix for the time on the label. Then test again before adding more.', 'Empieza con la dosis de la etiqueta de tu producto. Usa el volumen de la piscina y el pH actual. Respeta el tiempo de mezcla indicado. Después, vuelve a medir antes de añadir más.')} ${phVolumeHint}`,
            needs: [
                s('Your pool volume and a fresh pH result.', 'El volumen de tu piscina y un resultado reciente de pH.'),
                s('The target pH from your treatment plan.', 'El pH objetivo de tu plan de tratamiento.'),
                s('The exact product and directions on its label.', 'El producto exacto y las instrucciones de su etiqueta.'),
            ],
            productLabel: s('pH product', 'Producto de pH'),
            products: Object.entries(phProducts)
                .filter(([key]) => key !== 'custom' && (!calc.animal || key !== 'auto'))
                .map(([key, product]) => ({
                    id: key,
                    label: `${product.name[lang]}${product.direction ? (product.direction === 'up' ? s(' (raises pH)', ' (sube el pH)') : s(' (lowers pH)', ' (baja el pH)')) : ''}`,
                })),
            fields: [
                { key: 'current', label: s('Starting pH (your test result)', 'pH inicial (resultado del análisis)'), unit: 'pH' },
                { key: 'target', label: s('Target pH', 'pH objetivo'), unit: 'pH' },
                { key: 'volume', label: s('Pool volume', 'Volumen de la piscina'), unit: volumeLabel(settings) },
            ],
            footnote: undefined,
            labelCard: false,
        };
    }

    if (calc.type === 'salt') {
        return {
            summary: s('How much salt should I add?', '¿Cuánta sal debo añadir?'),
            badge: undefined,
            intro: undefined,
            needs: [
                s('Your actual pool volume.', 'El volumen real de tu piscina.'),
                s('A fresh salt test from a separate kit or pool shop.', 'Un análisis reciente de sal con otro kit o en una tienda de piscinas.'),
                s('The salt target in your system manual.', 'El nivel de sal indicado en el manual de tu equipo.'),
            ],
            productLabel: undefined,
            products: [],
            fields: [
                { key: 'volume', label: s('Pool volume', 'Volumen de la piscina'), unit: volumeLabel(settings), locked: !!calc.lock },
                { key: 'current', label: s('Salt from a separate test', 'Sal medida con una prueba independiente'), unit: 'ppm', locked: !!calc.lock },
                { key: 'target', label: s('Salt target from your manual', 'Nivel de sal objetivo del manual'), unit: 'ppm', locked: !!calc.lock },
            ],
            footnote: s('Follow the manual and salt label. Retest after the salt has dissolved and circulated before adding more.', 'Sigue el manual y la etiqueta de la sal. Repite la prueba cuando la sal se haya disuelto y repartido por toda la piscina antes de añadir más.'),
            labelCard: false,
        };
    }

    return {
        summary: s('Scale the chlorine dose on your label', 'Ajusta la dosis de cloro de tu etiqueta'),
        badge: undefined,
        intro: s('Use the algae dose on your product label. Enter the amount and water volume exactly as printed, including both units. For a dose range, use the label to choose the right amount first.', 'Usa la dosis para algas de la etiqueta de tu producto. Introduce la cantidad y el volumen de agua tal como aparecen, con sus unidades. Si hay un rango, elige primero la cantidad siguiendo la etiqueta.'),
        needs: [],
        productLabel: undefined,
        products: [],
        fields: [],
        footnote: undefined,
        labelCard: false,
    };
}

/** Field labels and unit choices of the black algae label calculator. */
export function blackAlgaeFields(settings: CalcSettings) {
    const { lang, unit } = settings;
    const s = (en: string, es: string) => say(lang, en, es);
    const metricFirst = (key: string) => Number((unit === 'L') !== ['mL', 'L', 'g', 'kg'].includes(key));
    const volumeUnits = ['gal', 'L'].map((id) => ({ id, label: volumeUnitLabel(id, lang) }));
    return {
        amount: s('Amount on the label', 'Cantidad en la etiqueta'),
        amountUnit: s('Amount unit on the label', 'Unidad de cantidad en la etiqueta'),
        amountUnits: Object.keys(amountUnits)
            .sort((x, y) => metricFirst(x) - metricFirst(y))
            .map((id) => ({ id, label: amountUnits[id].label[lang === 'en' ? 0 : 1] })),
        base: s('Water volume on the label', 'Volumen de agua en la etiqueta'),
        baseUnit: s('Water volume unit on the label', 'Unidad de volumen en la etiqueta'),
        pool: s('Your pool volume', 'Volumen de tu piscina'),
        poolUnit: s('Your pool volume unit', 'Unidad de volumen de tu piscina'),
        volumeUnits,
    };
}

/* ─── Results ───────────────────────────────────────────────────────────── */

/** The result under a calculator for the typed values. */
export function calculatorResult(calc: StepCalculator, values: CalcValues): CalcResult {
    const { settings } = calc;
    const { lang, unit } = settings;
    const s = (en: string, es: string) => say(lang, en, es);
    const metric = unit === 'L';
    const gallons = (max: number) => gallonsFromInput(values.volume ?? '', unit, max);

    if (calc.type === 'chlorine') {
        const { context, animal } = calc;
        const sewage = context === 'sewage' || context === 'flood';
        const cleanup = context === 'cleanup';
        const metal = context === 'metal';
        const v = { volume: gallons(100000), current: values.current, target: values.target, product: values.product, cya: calc.cya, context, min: calc.min, max: calc.max };
        const dose =
            animal && !v.product
                ? { error: 'product' }
                : (cleanup || sewage || metal) &&
                    ((sewage ? Number(v.target) !== 20 : cleanup ? Number(v.target) < 2 : false) || !['liquid10', 'liquid125'].includes(v.product))
                    ? { error: 'range' }
                    : chlorineDose(v, sewage ? 20 : settings.fcMax);
        if (dose.error) {
            const range = volumeRange(settings);
            const message =
                dose.error === 'product' && (animal || calc.fixedReading)
                    ? s('Select the product and strength on your label.', 'Elige el producto y la concentración de la etiqueta.')
                    : dose.error === 'tablets'
                        ? s('Use liquid chlorine or measured granules for a quick boost. Tablets dissolve too slowly.', 'Para una subida rápida, usa cloro líquido o granulado medido. Las tabletas se disuelven demasiado despacio.')
                        : metal
                            ? s(`Enter measured free chlorine, the starting target on your metal-treatment label, and ${range}. Use compatible liquid chlorine only when an increase is required.`, `Introduce el cloro libre medido, el objetivo inicial de la etiqueta y un volumen de ${range}. Usa cloro líquido compatible solo cuando sea necesario subir el nivel.`)
                            : context === 'flood'
                                ? s(`Enter measured free chlorine and a pool volume of ${range}. Floodwater treatment uses compatible unstabilized liquid chlorine and a fixed 20 ppm target.`, `Introduce el cloro libre medido y un volumen de ${range}. El tratamiento por inundación usa cloro líquido compatible sin estabilizante y un objetivo fijo de 20 ppm.`)
                                : sewage
                                    ? s(`Enter a measured free-chlorine result and ${range}. This approved sewage calculation uses compatible liquid chlorine and a fixed 20 ppm target.`, `Introduce el cloro libre medido y un volumen de ${range}. Este cálculo de aguas residuales usa cloro líquido compatible y un objetivo fijo de 20 ppm.`)
                                    : cleanup
                                        ? s(`Use liquid chlorine, a volume of ${range}, a current reading of 0–50 ppm, and a target of at least 2 ppm within your saved limit.`, `Usa cloro líquido, un volumen de ${range}, una lectura de 0–50 ppm y un objetivo de al menos 2 ppm dentro del límite guardado.`)
                                        : s(`Enter a pool volume of ${range}, a measured current result of 0–50 ppm, and a target within your saved chlorine limit. Stabilized chlorine needs a target of at least 2 ppm.`, `Introduce un volumen de ${range}, un valor medido de 0–50 ppm y un objetivo dentro del límite de cloro guardado. El cloro estabilizado necesita un objetivo de al menos 2 ppm.`);
            return { details: [message] };
        }
        if (!('amount' in dose) || dose.amount === 0) {
            return {
                details: [
                    metal
                        ? s('Do not add chlorine. If your reading is above the label’s starting level, pause additions and retest until it meets the label.', 'No añadas cloro. Si el valor supera el nivel inicial de la etiqueta, pausa las adiciones y repite el análisis hasta cumplirla.')
                        : s('No chlorine boost needed for these values.', 'No hace falta añadir cloro con estos valores.'),
                ],
            };
        }
        return {
            label: s('Estimated amount to add', 'Cantidad estimada que añadir'),
            amount: displayDose(dose.amount, dose.unit, metric, lang),
            details: [`≈ ${displayDose(dose.amount, dose.unit, !metric, lang)}`, `${s('Boost needed', 'Subida necesaria')}: ${format(lang, dose.boost)} ppm`],
        };
    }

    if (calc.type === 'ph') {
        const { context } = calc;
        const v = { volume: gallons(100000), current: values.current, target: values.target, context, product: values.product };
        const dose = phLabelDose(v);
        const name = (key: string) => phProducts[key]?.name[lang] ?? '';
        const amountResult = (d: PhDose, alternative = false): CalcResult => {
            const grams = d.amount * 28.349523125;
            const weight = d.amount >= 16 ? `${Math.floor(d.amount / 16)} lb ${format(lang, d.amount % 16)} oz` : `${format(lang, d.amount)} oz`;
            return {
                label: `${alternative ? s('If you switch to', 'Si cambias a') : s('Starting dose for', 'Dosis inicial de')} ${name(d.product)}`,
                amount: `${s('Add', 'Añade')} ${displayDose(d.amount, d.unit, metric, lang)}`,
                details: [
                    metric ? displayDose(d.amount, d.unit, false, lang) : `${weight} · ≈ ${format(lang, grams >= 1000 ? grams / 1000 : grams)} ${grams >= 1000 ? 'kg' : 'g'}`,
                    `${s('For', 'Para')} ${format(lang, Number(values.volume))} ${metric ? 'L' : 'gal'} · pH ${format(lang, Number(v.current))} → ${s('target', 'objetivo')} ${format(lang, Number(v.target))}`,
                    `${s('This is a starting dose. I cannot confirm it will reach pH', 'Es una dosis inicial. No puedo confirmar que alcance un pH de')} ${format(lang, Number(v.target))} ${s('in one addition. Circulate and retest before adding more.', 'con una sola adición. Haz circular y vuelve a medir antes de añadir más.')}`,
                ],
                steps: howToAdd(d),
            };
        };
        const howToAdd = (d: PhDose) => {
            const product = phProducts[d.product];
            if (!product?.application || !product.retest || !d.amount) return undefined;
            const retest = {
                balance: s('Retest pH and total alkalinity. Stop once the readings meet your pool and product guidance. Use the new measured pH before another dose.', 'Vuelve a medir pH y alcalinidad total. Para cuando cumplan las indicaciones de tu piscina y producto. Usa el pH nuevo antes de otra dosis.'),
                flood: s('Retest and confirm pH 7.2–7.5 before raising chlorine or starting the 28-hour treatment.', 'Vuelve a medir y confirma pH 7,2–7,5 antes de subir el cloro o empezar el tratamiento de 28 horas.'),
                metal: s('Retest and confirm the pH meets your metal-treatment label before starting treatment.', 'Vuelve a medir y confirma que el pH cumple la etiqueta antes de empezar el tratamiento de metales.'),
                cleanup: s('Once retested pH is 7.0–7.5, stop adjusting pH for this cleanup step. If another dose is needed, use the new pH reading in the calculator.', 'Cuando el pH medido esté entre 7,0 y 7,5, deja de ajustarlo para este paso de limpieza. Si hace falta otra dosis, introduce el nuevo pH en la calculadora.'),
            }[context];
            return {
                title: `${s('How to add', 'Cómo añadir')} ${product.name[lang]}`,
                items: [
                    `${s('Check total alkalinity first, then weigh', 'Comprueba primero la alcalinidad total y pesa')} ${metric ? displayDose(d.amount, d.unit, true, lang) : `${format(lang, d.amount)} oz`} ${s('of', 'de')} ${product.name[lang]}.`,
                    product.application[lang],
                    product.retest[lang],
                    retest,
                ],
            };
        };

        if (dose.error === 'direction' && 'product' in dose && dose.product) {
            const alt = dose.alternative && !dose.alternative.error ? amountResult(dose.alternative, true) : null;
            return {
                label: `${s('Add 0 oz of', 'Añade 0 oz de')} ${name(dose.product)}`,
                details: [
                    `${s('Your pH needs to go', 'Tu pH necesita')} ${dose.direction === 'down' ? s('down. This product raises pH, so it would make the problem worse.', 'bajar. Este producto sube el pH y empeoraría el problema.') : s('up. This product lowers pH, so it would make the problem worse.', 'subir. Este producto baja el pH y empeoraría el problema.')}`,
                    ...(alt ? [`${alt.label}: ${alt.amount}`, ...alt.details] : [s('I cannot verify a starting dose for the required product at this reading.', 'No puedo verificar una dosis inicial del producto necesario para este valor.')]),
                ],
                steps: alt?.steps,
            };
        }
        if (dose.error === 'unverified' && 'product' in dose && dose.product) {
            const alt = dose.alternative && !dose.alternative.error ? amountResult(dose.alternative, true) : null;
            return {
                details: [
                    `${s('I cannot verify a label dose for', 'No puedo verificar una dosis de etiqueta para')} ${name(dose.product)} ${s('at pH', 'con pH')} ${format(lang, Number(v.current))}. ${dose.product === 'hthDown' ? s('Its chart starts at pH 8.0.', 'Su tabla empieza en pH 8,0.') : s('The reviewed label does not cover this adjustment. Use an acid/base-demand test and enter its measured dose under “Another product.”', 'La etiqueta revisada no cubre este ajuste. Usa una prueba de demanda de ácido/base e introduce su dosis medida en «Otro producto».')}`,
                    ...(alt ? [`${alt.label}: ${alt.amount}`, ...alt.details] : []),
                ],
                steps: alt?.steps,
            };
        }
        if (dose.error) {
            const messages: Record<string, string> = {
                numbers: s('Enter your pool volume and starting pH test result.', 'Introduce el volumen y el resultado de pH inicial.'),
                range: s('Use a volume within the range shown and a starting pH of 6.0–9.0, to one decimal place.', 'Usa un volumen dentro del intervalo indicado y un pH inicial de 6,0–9,0 con un decimal.'),
                target: {
                    balance: s('Choose a pH target within 7.0–7.8 and check the product’s starting conditions.', 'Elige un objetivo entre 7,0 y 7,8 y comprueba las condiciones iniciales del producto.'),
                    flood: s('Choose a pH target of 7.2–7.5 for floodwater treatment.', 'Elige un pH objetivo de 7,2–7,5 para el tratamiento por inundación.'),
                    metal: s('Enter the starting pH required by your metal-treatment label (7.0–7.8).', 'Introduce el pH inicial exigido por la etiqueta del tratamiento de metales (7,0–7,8).'),
                    cleanup: s('Choose a target pH of 7.0–7.5 for this cleanup step.', 'Elige un pH objetivo de 7,0–7,5 para este paso de limpieza.'),
                }[context],
                product: s('Choose a product from the list.', 'Elige un producto de la lista.'),
            };
            return { details: [messages[dose.error] ?? messages.numbers] };
        }
        if (!('amount' in dose) || !dose.amount) {
            return {
                label: s('No pH adjustment needed', 'No hace falta ajustar el pH'),
                details: [
                    {
                        balance: s('Your pH is within the existing 7.0–7.8 screening range. Check your pool and product guidance before another adjustment.', 'Tu pH está en el rango de referencia actual 7,0–7,8. Comprueba las indicaciones de tu piscina y producto antes de otro ajuste.'),
                        flood: s('Your pH is already within 7.2–7.5 for floodwater treatment.', 'Tu pH ya está entre 7,2 y 7,5 para el tratamiento por inundación.'),
                        metal: s('Your pH matches the target you entered. Confirm it meets the treatment label.', 'Tu pH coincide con el objetivo introducido. Confirma que cumple la etiqueta del tratamiento.'),
                        cleanup: s('Your pH is already within 7.0–7.5 for this cleanup step.', 'Tu pH ya está entre 7,0 y 7,5 para este paso de limpieza.'),
                    }[context],
                ],
            };
        }
        return amountResult(dose as PhDose);
    }

    if (calc.type === 'salt') {
        if (calc.lock) return { details: [calc.lock] };
        const dose = saltDose({ volume: gallons(200000), current: values.current, target: values.target });
        if (dose.error === 'missing') return { details: [s('Enter the pool volume, salt test result, and target.', 'Introduce el volumen, el resultado de sal y el objetivo.')] };
        if (dose.error) {
            return { details: [s('Check the volume range shown in the form. Enter a salt reading of zero or more and a target from 1 to 10,000 ppm.', 'Comprueba el intervalo de volumen del formulario. Introduce una lectura de sal de cero o más y un objetivo de 1 a 10.000 ppm.')] };
        }
        if (dose.increase === 0) {
            return { label: s('No salt needed', 'No hace falta añadir sal'), details: [s('Your reading is at or above the target.', 'La lectura ya está en el objetivo o por encima.')] };
        }
        const salt = (value: number) => new Intl.NumberFormat(lang, { maximumFractionDigits: value >= 10 ? 0 : 1 }).format(value);
        const imperial = dose.pounds >= 1 ? `${salt(dose.pounds)} lb` : `${salt(dose.pounds * 16)} oz`;
        const metricAmount = dose.kilograms >= 1 ? `${salt(dose.kilograms)} kg` : `${salt(dose.kilograms * 1000)} g`;
        return {
            label: s('Estimated pool salt to add', 'Cantidad estimada de sal para añadir'),
            amount: metric ? metricAmount : imperial,
            details: [`(${metric ? imperial : metricAmount})`],
        };
    }

    // Black algae: the label dose scaled to the pool.
    if ([values.amount, values.base, values.pool].some(blank)) return { details: [] };
    const scaled = labelScaledChlorineDose(values.amount, values.base, values.pool, values.baseUnit, values.poolUnit, values.amountUnit);
    if (scaled === null) return { details: [] };
    return {
        label: s('Amount for your pool', 'Cantidad para tu piscina'),
        amount: `${new Intl.NumberFormat(lang, { maximumSignificantDigits: 4 }).format(scaled)} ${amountUnits[values.amountUnit].label[lang === 'en' ? 0 : 1]}`,
        details: [],
    };
}
