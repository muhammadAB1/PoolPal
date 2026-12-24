// Copies the Solve Visible Problems question engine from the sibling
// Pool-Tonic-Visible-Pool-Problems package into data/problems/engine/.
//
// Run with: npm run sync:problems
//
// The engine files are copied as-is (only the "?v=..." cache suffix is removed
// from import paths), so the question flow stays identical to the sibling app.
// Re-run this script whenever the sibling package is updated.
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const source = path.resolve(root, '../Pool-Tonic-Visible-Pool-Problems-Full-v191/pool-tonic-web/public');
const target = path.join(root, 'data/problems/engine');

// What the app needs from the engine, grouped by the sibling file it lives in.
const exportsByFile = {
    'visible-problems.js': [
        'assessProblem',
        'presentations',
        'clueQuestions',
        'sharedQuestions',
        'observationLabels',
        'startProblemInterview',
        'requiredStepReady',
    ],
    'visible-diagnosis-questions.js': ['followups', 'waterQuestionFor'],
    'interview-equipment.js': ['equipmentInterviewQuestion'],
    'surface-location.js': ['surfaceAndWildlifeQuestion', 'hasTwoSurfaceAreas'],
    'diagnosis-choice-art.js': ['diagnosisOptions', 'diagnosisDiagrams'],
    'chemistry-observations.js': ['supplyProblemNeedsDetail', 'chemistryObservationDefaults'],
    // The symptom each problem fills in, changed by "Change the reported symptom".
    'interview-observations.js': ['interviewDefaults', 'editableObservations'],
    // Which earlier answers stay when the opening answer changes ("Update observations").
    'interview-edits.js': ['independentlyReported', 'retainedDangerReports'],
    // Extras under a question: info cards, chlorine chart meanings, pump fault notice.
    'treatment-info.js': ['treatmentInfoCards'],
    'mobile-treatment-card-extensions.js': ['mobileCardAdditions', 'extraTreatmentInfo'],
    'free-chlorine-finding.js': ['chlorineChartEvidence', 'freeChlorineEvidence'],
    // Help on treatment steps: filter cleaning guide, light-ash and animal cleanup guides.
    'filter-care.js': ['filterCare'],
    'treatment-calculators.js': ['treatmentNeedsWaterTest', 'treatmentCalculatorNeeds'],
    'chlorine-care.js': ['chlorineProducts', 'chlorineDose'],
    'shop-products.js': ['treatmentSupplies'],
    'recommendation-products.js': ['treatmentProductOptions'],
    'ph-care.js': ['phProducts', 'phLabelDose'],
    'ph-products.js': ['phCatalog'],
    'salt-calculator.js': ['saltDose'],
    'black-algae-dose.js': ['labelScaledChlorineDose'],
    'pool-units.js': ['volumeInputForCountry', 'gallonsFromInput', 'volumeFromGallons', 'volumeInGallons', 'displayDose', 'amountUnits', 'volumeUnitForCountry', 'volumeUnitLabel', 'toCelsius'],
    'animal-care.js': ['animalCleanupGuide'],
    'fire-care.js': ['fireLightAshChecklist', 'hasFireReport'],
    'pump-fault-care.js': ['pumpFaultKeys', 'pumpFaultNotice'],
    'followup-history.js': ['answerFollowup'],
    'question-answers.js': ['normalizeQuestionAnswer', 'validQuestionAnswer'],
    'chemistry-care.js': ['chemistryContext', 'chlorineWait', 'postWaitCandidate', 'recentChemistryTest', 'chlorineTestMode', 'stripCheckQuestions', 'isChemistryEntry', 'testProblemLabels', 'savedChemistryTest'],
    'water-test-review.js': ['waterTestCandidate', 'waterReadingLabels'],
    'salt-care.js': ['isSaltEntry', 'saltEquipmentFields', 'isConfirmedSaltAdditionStep'],
    // Extra information on the treatment plan page.
    'salt-reference-fields.js': ['saltReferenceSummary'],
    'heater-reference-fields.js': ['heaterReferenceSummary'],
    'device-observations.js': ['heaterGuideModel'],
    'pump-water-checks.js': ['pumpFlowVerification', 'showsPumpFlowReview'],
    'flood-care.js': ['professionalHelpTitle', 'startFloodTreatment', 'recordFloodCheck', 'finishFloodTreatment', 'floodTreatmentError', 'floodProtocol'],
    // Step forms: disinfection record and the written cleanup plan.
    'disinfection.js': ['checkDisinfection', 'disinfectionError'],
    'recovery-plan.js': ['normalizeRecoveryPlan', 'validRecoveryPlan'],
    'black-algae-care.js': ['blackAlgaePhases'],
    'equipment-care.js': ['isEquipmentEntry'],
    'water-loss-care.js': ['isWaterLossEntry'],
    'cleaner-care.js': ['isCleanerEntry'],
    'heating-care.js': ['isHeatingEntry'],
    'control-care.js': ['isControlEntry'],
    'surface-care.js': ['isSurfaceEntry'],
    'access-care.js': ['isAccessEntry'],
    // Typed answers shown on some question screens (location, heater, salt system).
    'searchable-input.js': ['searchInputOptions'],
    'wildlife-locations.js': ['wildlifeCountries', 'wildlifeRegions'],
    'wildlife-directory.js': [
        'normalizeWildlifeLocation',
        'saveWildlifeLocation',
        'wildlifeLocalities',
        'wildlifeContact',
        'wildlifeLocationLabel',
        'wildlifeSituation',
    ],
    'heater-reference.js': [
        'heaterOptions',
        'readHeaterReference',
        'savedHeaterReference',
        'saveHeaterReference',
        'confirmedHeaterMessage',
        'heaterKindLabel',
    ],
    'salt-reference.js': [
        'saltReferenceFieldsFor',
        'savedSaltReference',
        'readSaltReference',
        'saveSaltReference',
        'confirmedSaltAlert',
        'saltAlertDetails',
    ],
    'salt-reference-search.js': ['saltOptions'],
    // Treatment checklist text and rules.
    'treatment-description.js': ['treatmentDescription', 'treatmentTitle', 'treatmentStepNotes', 'treatmentPlainText', 'isProfessionalHelpStep', 'treatmentCards', 'mobileTreatmentCards', 'treatmentHasMetalCalculators'],
    'app-feature-links.js': ['problemTestingText', 'questionNeedsWaterTest'],
    'balance-care.js': ['balanceRetestStep'],
    'metal-evidence.js': ['metalNames'],
    // Option picture mappings (file names only, the app maps them to assets).
    'troubleshooting-art.js': ['troubleshootingChoices', 'poolOverflowArt'],
    'pump-visuals.js': ['pumpQuestionVisuals'],
    // Opening screens ("What are you noticing in your pool?") and the green-water answer they carry.
    'problem-entry.js': ['problemEntryAnswers', 'problemEntryScreens', 'unsureEntryChoice'],
    'pump-troubleshooting-art.js': ['troubleshootingVisuals'],
    'white-material-visuals.js': ['whiteMaterialPhotos'],
};

// Small rewrites so the browser code also runs on React Native's Hermes engine.
const hermesFixes = [
    {
        file: 'searchable-input.js',
        // Same accent marks after NFD normalization, without a Unicode property escape.
        from: '/\\p{Diacritic}/gu',
        to: '/[\\u0300-\\u036f]/g',
    },
];

const header = '// Copied from Pool-Tonic-Visible-Pool-Problems. Do not edit. Run npm run sync:problems.\n';
const importPattern = /(?:from\s*|import\s*\(?\s*)['"]\.\/([^'"?]+\.js)/g;

if (!existsSync(source)) {
    console.error(`Sibling engine not found at ${source}`);
    process.exit(1);
}

// Follow imports from the entry files to find every file the engine needs.
const needed = new Set();
const queue = Object.keys(exportsByFile);
while (queue.length > 0) {
    const file = queue.shift();
    if (needed.has(file)) continue;
    needed.add(file);
    const text = readFileSync(path.join(source, file), 'utf8');
    for (const match of text.matchAll(importPattern)) queue.push(match[1]);
}

// Replace the previous copy, but keep hand-written files such as index.d.ts.
mkdirSync(target, { recursive: true });
for (const file of readdirSync(target)) {
    if (file.endsWith('.js')) rmSync(path.join(target, file));
}

for (const file of needed) {
    const text = readFileSync(path.join(source, file), 'utf8');
    let cleaned = text.replace(/(\.\/[^'"\s]+\.js)\?v=[^'"\s]+/g, '$1');
    for (const fix of hermesFixes.filter((item) => item.file === file)) {
        if (!cleaned.includes(fix.from)) console.warn(`Hermes fix not applied, text changed in ${file}`);
        cleaned = cleaned.replace(fix.from, fix.to);
    }
    writeFileSync(path.join(target, file), header + cleaned);
}

const index = Object.entries(exportsByFile)
    .map(([file, names]) => `export { ${names.join(', ')} } from './${file}';`)
    .join('\n');
writeFileSync(path.join(target, 'index.js'), `${header}${index}\n`);

console.log(`Copied ${needed.size} engine files to data/problems/engine/`);
