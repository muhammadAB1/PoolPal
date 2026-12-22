/**
 * Treatment Plan logic and content for `plan.tsx`.
 *
 * 1. `getReadingsThatNeedTreatment` picks which reading to fix first.
 * 2. `stepsForActiveCase` gives the "What to do" steps for that reading.
 * 3. `productIdsForActiveCase` gives the Shop products for that reading.
 *
 * Step text is plain English (not i18n keys) so it can later come from the
 * database without touching the screen.
 */

import {
    getIdealStatusRange,
    getReadingStatus,
    type ReadingStatus,
} from '@/data/readingBands';
import { PRODUCTS } from '@/data/shop';
import { resolvePads } from '@/data/testStripBrands';
import type { Pool } from '@/lib/types';
import { LatestReading } from '@/providers/TestStripProvider';

export type TreatmentIconKey =
    | 'dropper'
    | 'waterDrop'
    | 'measure'
    | 'wave'
    | 'sparkle'
    | 'pill'
    | 'rain'
    | 'trendDown'
    | 'calculator'
    | 'clock';

export type TreatmentStep = {
    id: string;
    number: number;
    icon: TreatmentIconKey;
    title: string;
    /** Sentence under the title. Omitted when the step is only a list. */
    body?: string;
    /** Bullet lines under the body. */
    substeps?: string[];
};

/** A reading that needs treatment, with the card message the priority rule decided on. */
export type TreatmentAlert = {
    caseId: TreatmentCaseId;
    testName: string;
    value: string;
    message: string;
    /** false when a higher-priority reading makes this one unsafe/unreliable to treat right now. */
    actionable: boolean;
};

const PRIOR_TREATMENT_MESSAGE = 'Complete the prior treatment first.';

export type TreatmentCaseId =
    | 'fc_very_high'
    | 'alk_low'
    | 'ph_low'
    | 'ph_high'
    | 'fc_low'
    | 'bromine_low'
    | 'cc_high'
    | 'alk_very_high'
    | 'alk_high'
    | 'cya_very_high'
    | 'cya_mid'
    | 'cya_low'
    | 'salt_very_high'
    | 'salt_high'
    | 'salt_low'
    | 'copper'
    | 'iron'
    | 'calcium_low'
    | 'calcium_high'
    | 'ph_mild_low'
    | 'ph_mild_high'
    | 'phosphate'
    | 'water_replacement'
    // No product needed: stop adding, wait or check another reading.
    | 'fc_high'
    | 'bromine_high'
    | 'salt_mild_high'
    | 'hardness_high'
    | 'hardness_low'
    | 'tc_off';

type TreatmentCase = {
    id: TreatmentCaseId;
    testName: string;
    value: string;
    treatMessage: string;
};

/** "What to do" steps for the active case. Fill these in per treatment. */
export const TREATMENT_STEPS: Record<TreatmentCaseId, TreatmentStep[]> = {
    fc_very_high: [
        {
            id: 'stop-chlorine',
            number: 1,
            icon: 'pill',
            title: 'Stop adding chlorine',
            substeps: [
                'Turn off or reduce the chlorine feeder.',
                'Stop liquid-chlorine dosing.',
                'Set the salt cell to zero/off if applicable.',
                'Remove any temporary chlorine source that can safely be removed according to its instructions.',
            ],
        },
        {
            id: 'keep-circulating',
            number: 2,
            icon: 'wave',
            title: 'Keep the pool circulating',
            substeps: [
                'Run normal filtration/circulation.',
                'Do not add another balancing chemical yet.',
            ],
        },
        {
            id: 'let-chlorine-drop',
            number: 3,
            icon: 'clock',
            title: 'Allow chlorine to decline naturally',
            body: 'Do not routinely add chlorine neutralizer.',
        },
        {
            id: 'retest',
            number: 4,
            icon: 'measure',
            title: 'Retest',
            body: 'Use a high-range chlorine test such as FAS-DPD.',
            substeps: ['Free chlorine'],
        },
    ],
    alk_low: [
        {
            id: 'raise-alkalinity',
            number: 1,
            icon: 'measure',
            title: 'Raise total alkalinity first',
            body: 'Use alkalinity increaser, normally sodium-bicarbonate based.',
        },
        {
            id: 'circulate-alkalinity',
            number: 2,
            icon: 'wave',
            title: 'Circulate.',
        },
        {
            id: 'retest-alkalinity',
            number: 3,
            icon: 'measure',
            title: 'Retest',
            substeps: ['Total alkalinity'],
        },
    ],
    ph_low: [
        {
            id: 'raise-ph',
            number: 1,
            icon: 'dropper',
            title: 'Raise pH',
            body: 'Use the appropriate pH increaser.',
        },
        {
            id: 'circulate-ph',
            number: 2,
            icon: 'wave',
            title: 'Circulate.',
        },
        {
            id: 'retest-ph',
            number: 3,
            icon: 'measure',
            title: 'Retest',
            substeps: ['pH'],
        },
    ],
    ph_high: [
        {
            id: 'lower-ph',
            number: 1,
            icon: 'dropper',
            title: 'Lower pH first',
            body: 'Use the selected pH-decreasing product at its calculated dose.',
        },
        {
            id: 'circulate',
            number: 2,
            icon: 'wave',
            title: 'Circulate.',
        },
        {
            id: 'retest',
            number: 3,
            icon: 'measure',
            title: 'Retest',
            substeps: ['pH'],
        },
    ],
    fc_low: [
        {
            id: 'review-interacting-chemistry',
            number: 1,
            icon: 'measure',
            title: 'Review interacting chemistry',
            body: 'Check:',
            substeps: [
                'Cyanuric acid',
                'Combined chlorine',
                'Salt, if applicable',
                'Calcium hardness',
                'Copper',
                'Iron',
            ],
        },
        {
            id: 'choose-chlorine-source',
            number: 2,
            icon: 'pill',
            title: 'Choose the appropriate chlorine source',
            body: 'Default to unstabilized liquid chlorine. Avoid:',
            substeps: [
                'Trichlor or dichlor if cyanuric acid is high',
                'Calcium-adding chlorine when calcium is high',
                'Copper-containing products when metals are a concern',
            ],
        },
        {
            id: 'add-calculated-chlorine',
            number: 3,
            icon: 'dropper',
            title: 'Add the calculated amount.',
        },
        {
            id: 'circulate-low-chlorine',
            number: 4,
            icon: 'wave',
            title: 'Circulate.',
        },
        {
            id: 'retest-low-chlorine',
            number: 5,
            icon: 'measure',
            title: 'Retest',
            substeps: ['Free chlorine'],
        },
    ],
    bromine_low: [
        {
            id: 'verify-bromine-vessel',
            number: 1,
            icon: 'measure',
            title: 'Verify the vessel actually uses bromine.',
        },
        {
            id: 'choose-bromine-product',
            number: 2,
            icon: 'pill',
            title: 'Choose a bromine product approved for that vessel.',
            body: 'Do not use chlorine-pool tablets, cyanuric acid, or mix bromine with chlorine products.',
        },
        {
            id: 'apply-bromine',
            number: 3,
            icon: 'dropper',
            title: 'Apply using the label-approved method',
            substeps: [
                'Compatible feeder tablets',
                'Approved brominating granules when faster correction is appropriate',
            ],
        },
        {
            id: 'circulate-bromine',
            number: 4,
            icon: 'wave',
            title: 'Circulate.',
        },
        {
            id: 'retest-bromine',
            number: 5,
            icon: 'measure',
            title: 'Retest',
            substeps: ['Bromine'],
        },
    ],
    cc_high: [
        {
            id: 'confirm-fc-cc-fas-dpd',
            number: 1,
            icon: 'measure',
            title: 'Confirm FC and TC/CC using FAS-DPD.',
        },
        {
            id: 'calculate-confirmed-cc',
            number: 2,
            icon: 'calculator',
            title: 'Calculate confirmed CC.',
        },
        {
            id: 'cc-below-threshold',
            number: 3,
            icon: 'clock',
            title: 'If CC is below the action threshold',
            body: 'Monitor/retest rather than automatically shocking.',
        },
        {
            id: 'cc-above-threshold',
            number: 4,
            icon: 'pill',
            title: 'If CC remains at or above the treatment threshold',
            substeps: [
                'Keep pool closed.',
                'Perform controlled oxidation using an approved chlorine product.',
                'Maintain ventilation for an indoor pool.',
            ],
        },
        {
            id: 'chlorine-return-to-normal',
            number: 5,
            icon: 'wave',
            title: 'Allow chlorine to return to normal.',
        },
        {
            id: 'retest-before-swimming',
            number: 6,
            icon: 'measure',
            title: 'Retest before swimming.',
        },
    ],
    alk_very_high: [],
    alk_high: [],
    cya_very_high: [
        {
            id: 'keep-pool-closed',
            number: 1,
            icon: 'clock',
            title: 'Keep the pool closed.',
        },
        {
            id: 'confirm-cya-accurately',
            number: 2,
            icon: 'measure',
            title: 'Confirm CYA accurately.',
        },
        {
            id: 'calculate-partial-replacement',
            number: 3,
            icon: 'calculator',
            title: 'Calculate partial water replacement.',
        },
        {
            id: 'drain-refill',
            number: 4,
            icon: 'waterDrop',
            title: 'Drain/refill safely.',
        },
        {
            id: 'circulate-after-refill',
            number: 5,
            icon: 'wave',
            title: 'Circulate.',
        },
        {
            id: 'retest-after-refill',
            number: 6,
            icon: 'measure',
            title: 'Retest',
            substeps: ['CYA'],
        },
    ],
    cya_mid: [
        {
            id: 'confirm-cya',
            number: 1,
            icon: 'dropper',
            title: 'Confirm CYA with a more precise test.',
        },
        {
            id: 'avoid-cya-sources',
            number: 2,
            icon: 'pill',
            title: 'Stop or avoid additional CYA sources',
            body: 'Avoid:',
            substeps: ['Trichlor', 'Dichlor', 'Standalone stabilizer'],
        },
        {
            id: 'calculate-dilution',
            number: 3,
            icon: 'calculator',
            title: 'If confirmed CYA requires reduction, calculate partial water replacement.',
        },
        {
            id: 'retest-after-dilution',
            number: 4,
            icon: 'clock',
            title: 'Retest after dilution.',
        },
    ],
    cya_low: [
        {
            id: 'add-stabilizer',
            number: 1,
            icon: 'dropper',
            title: 'Add standalone stabilizer separately.',
        },
        {
            id: 'dissolve-stabilizer',
            number: 2,
            icon: 'wave',
            title: 'Circulate/dissolve according to the product instructions.',
        },
        {
            id: 'retest-cya',
            number: 3,
            icon: 'clock',
            title: 'Retest CYA after the required interval.',
        },
    ],
    salt_very_high: [
        {
            id: 'keep-closed-high-salt',
            number: 1,
            icon: 'clock',
            title: 'Keep pool closed.',
        },
        {
            id: 'confirm-salt-independently',
            number: 2,
            icon: 'measure',
            title: 'Confirm salt independently.',
        },
        {
            id: 'stop-adding-salt',
            number: 3,
            icon: 'pill',
            title: 'Stop adding salt.',
        },
        {
            id: 'arrange-salt-replacement',
            number: 4,
            icon: 'calculator',
            title: 'Arrange partial water replacement.',
        },
        {
            id: 'refill-circulate-high-salt',
            number: 5,
            icon: 'wave',
            title: 'Refill and circulate.',
        },
        {
            id: 'retest-after-high-salt',
            number: 6,
            icon: 'measure',
            title: 'Retest',
            substeps: ['Salt'],
        },
        {
            id: 'verify-salt-generator',
            number: 7,
            icon: 'sparkle',
            title: 'Verify the salt generator operates normally.',
        },
        {
            id: 'retest-salt-after-generator',
            number: 8,
            icon: 'measure',
            title: 'Retest salt.',
        },
    ],
    salt_high: [
        {
            id: 'salt-high-drain-later',
            number: 1,
            icon: 'pill',
            title: 'If draining is not immediate',
            substeps: [
                'Confirm the high salt result.',
                'Calculate partial water replacement.',
                'Dilute.',
                'Refill/circulate.',
                'Retest salt.',
            ],
        },
        {
            id: 'salt-high-drain-now',
            number: 2,
            icon: 'waterDrop',
            title: 'If draining will start immediately',
            substeps: [
                'Confirm salt.',
                'Dilute first.',
                'Refill and circulate.',
                'Retest salt.',
            ],
        },
        {
            id: 'retest-salt-high',
            number: 3,
            icon: 'measure',
            title: 'Retest salt.',
        },
    ],
    salt_low: [
        {
            id: 'confirm-salt-target',
            number: 1,
            icon: 'measure',
            title: 'Confirm the salt reading and equipment target.',
        },
        {
            id: 'calculate-salt',
            number: 2,
            icon: 'calculator',
            title: 'Calculate salt addition.',
        },
        {
            id: 'add-pool-salt',
            number: 3,
            icon: 'dropper',
            title: 'Add high-purity pool salt separately.',
        },
        {
            id: 'dissolve-salt',
            number: 4,
            icon: 'wave',
            title: 'Circulate until completely dissolved according to equipment instructions.',
        },
        {
            id: 'retest-salt',
            number: 5,
            icon: 'measure',
            title: 'Retest salt.',
        },
        {
            id: 'resume-salt-cell',
            number: 6,
            icon: 'sparkle',
            title: 'Return salt cell to normal operation.',
        },
        {
            id: 'retest-salt-after-cell',
            number: 7,
            icon: 'measure',
            title: 'Retest salt.',
        },
    ],
    copper: [
        {
            id: 'confirm-copper',
            number: 1,
            icon: 'measure',
            title: 'Confirm the metal result.',
        },
        {
            id: 'identify-copper-source',
            number: 2,
            icon: 'measure',
            title: 'Identify the likely source',
            substeps: [
                'Fill water',
                'Heater corrosion',
                'Copper ionizer',
                'Metal-containing product',
            ],
        },
        {
            id: 'add-copper-sequestrant',
            number: 3,
            icon: 'dropper',
            title: 'If confirmed and indicated, add a compatible sequestrant or chelating treatment.',
        },
        {
            id: 'wait-copper-interval',
            number: 4,
            icon: 'clock',
            title: 'Wait the product-label separation interval.',
        },
        {
            id: 'retest-copper',
            number: 5,
            icon: 'measure',
            title: 'Inspect for discoloration or staining and retest if required.',
            substeps: ['Copper'],
        },
    ],
    iron: [
        {
            id: 'confirm-iron',
            number: 1,
            icon: 'measure',
            title: 'Confirm the metal result.',
        },
        {
            id: 'identify-iron-source',
            number: 2,
            icon: 'measure',
            title: 'Identify the likely source',
            substeps: [
                'Fill water',
                'Heater corrosion',
                'Copper ionizer',
                'Metal-containing product',
            ],
        },
        {
            id: 'add-iron-sequestrant',
            number: 3,
            icon: 'dropper',
            title: 'If confirmed and indicated, add a compatible sequestrant or chelating treatment.',
        },
        {
            id: 'wait-iron-interval',
            number: 4,
            icon: 'clock',
            title: 'Wait the product-label separation interval.',
        },
        {
            id: 'retest-iron',
            number: 5,
            icon: 'measure',
            title: 'Inspect for discoloration or staining and retest if required.',
            substeps: ['Iron'],
        },
    ],
    calcium_low: [
        {
            id: 'confirm-calcium',
            number: 1,
            icon: 'measure',
            title: 'Confirm calcium hardness.',
        },
        {
            id: 'calcium-target',
            number: 2,
            icon: 'calculator',
            title: 'Apply the correct surface or manufacturer calcium target.',
        },
        {
            id: 'add-calcium-increaser',
            number: 3,
            icon: 'dropper',
            title: 'Add calcium increaser last if still necessary.',
        },
        {
            id: 'retest-calcium',
            number: 4,
            icon: 'measure',
            title: 'Retest',
            substeps: ['Calcium hardness'],
        },
    ],
    calcium_high: [
        {
            id: 'confirm-high-calcium',
            number: 1,
            icon: 'measure',
            title: 'Confirm calcium hardness with an appropriate test.',
        },
        {
            id: 'evaluate-lsi',
            number: 2,
            icon: 'calculator',
            title: 'Evaluate LSI.',
        },
        {
            id: 'reduce-high-calcium',
            number: 3,
            icon: 'waterDrop',
            title: 'If calcium is still high enough that reduction is needed',
            substeps: ['Test replacement water.', 'Plan partial dilution or RO.'],
        },
        {
            id: 'scale-control',
            number: 4,
            icon: 'pill',
            title: 'Use a scale-control product only as temporary management when appropriate.',
        },
        {
            id: 'retest-high-calcium',
            number: 5,
            icon: 'measure',
            title: 'Retest',
            substeps: ['Calcium hardness'],
        },
    ],
    ph_mild_low: [],
    ph_mild_high: [],
    phosphate: [
        {
            id: 'confirm-phosphate',
            number: 1,
            icon: 'measure',
            title: 'Confirm phosphate if the test was coarse or open-ended.',
        },
        {
            id: 'check-sanitizer-ph',
            number: 2,
            icon: 'measure',
            title: 'Check that sanitizer and pH are still correct.',
        },
        {
            id: 'check-filter',
            number: 3,
            icon: 'wave',
            title: 'Check filter readiness.',
            body: 'Clean or backwash first if required.',
        },
        {
            id: 'apply-phosphate-remover',
            number: 4,
            icon: 'dropper',
            title: 'Apply phosphate remover according to its product label.',
        },
        {
            id: 'run-filtration',
            number: 5,
            icon: 'wave',
            title: 'Run filtration for the specified period.',
        },
        {
            id: 'monitor-clarity',
            number: 6,
            icon: 'measure',
            title: 'Monitor water clarity and filter pressure.',
        },
        {
            id: 'backwash-if-pressure-rises',
            number: 7,
            icon: 'wave',
            title: 'Clean or backwash if filter pressure rises.',
        },
        {
            id: 'retest-phosphate',
            number: 8,
            icon: 'measure',
            title: 'Retest',
            substeps: ['Phosphate'],
        },
    ],
    water_replacement: [
        {
            id: 'confirm-extreme-readings',
            number: 1,
            icon: 'measure',
            title: 'Confirm every extreme reading.',
        },
        {
            id: 'cancel-nonessential-doses',
            number: 2,
            icon: 'pill',
            title: 'Cancel pending nonessential chemical doses.',
        },
        {
            id: 'controlling-dilution',
            number: 3,
            icon: 'calculator',
            title: 'Determine the controlling dilution requirement.',
        },
        {
            id: 'test-replacement-water',
            number: 4,
            icon: 'waterDrop',
            title: 'Test replacement water when relevant.',
        },
        {
            id: 'calculate-staged-replacement',
            number: 5,
            icon: 'calculator',
            title: 'Calculate a safe staged water-replacement plan.',
        },
        {
            id: 'professional-draining',
            number: 6,
            icon: 'clock',
            title: 'Use professional help for substantial draining.',
        },
        {
            id: 'refill-circulate-replacement',
            number: 7,
            icon: 'wave',
            title: 'Refill and circulate.',
        },
        {
            id: 'retest-chemistry-panel',
            number: 8,
            icon: 'measure',
            title: 'Retest the entire chemistry panel.',
        },
        {
            id: 'new-treatment-plan',
            number: 9,
            icon: 'sparkle',
            title: 'Generate a completely new treatment plan.',
        },
    ],

    // ─── No product needed: one step each ─────────────────────────────────
    fc_high: [
        {
            id: 'stop-chlorine',
            number: 1,
            icon: 'pill',
            title: 'Stop adding chlorine',
            body: 'No product needed. Pause tablets or liquid chlorine, or lower your salt cell output. It drops on its own; retest in a day.',
        },
    ],
    bromine_high: [
        {
            id: 'stop-bromine',
            number: 1,
            icon: 'pill',
            title: 'Stop adding bromine',
            body: 'No product needed. Take extra tablets out of the floater or feeder, keep the water circulating, and wait to swim until it drops. Retest in a day.',
        },
    ],
    salt_mild_high: [
        {
            id: 'stop-salt',
            number: 1,
            icon: 'wave',
            title: 'Stop adding salt',
            body: 'No product needed. Salt drops slowly as water splashes out and you top up with fresh water. Retest in a week.',
        },
    ],
    hardness_high: [
        {
            id: 'check-calcium',
            number: 1,
            icon: 'dropper',
            title: 'Check calcium hardness',
            body: 'No product needed right now. If calcium hardness is high too, follow its plan. Very high hardness only comes down by replacing some water.',
        },
    ],
    hardness_low: [
        {
            id: 'check-calcium',
            number: 1,
            icon: 'dropper',
            title: 'Check calcium hardness',
            body: 'Test calcium hardness before adding anything. Raise calcium only if that reading is low too.',
        },
    ],
    tc_off: [
        {
            id: 'follow-chlorine',
            number: 1,
            icon: 'dropper',
            title: 'Follow your chlorine results',
            body: 'No product needed. Total chlorine is free plus combined chlorine. Fix those readings and total chlorine follows.',
        },
    ],
};

/** High pH above 8 with high alkalinity. One acid treatment lowers both. */
const PH_HIGH_WITH_HIGH_ALKALINITY: TreatmentStep[] = [
    {
        id: 'staged-ph-reduction',
        number: 1,
        icon: 'dropper',
        title: 'Begin staged pH reduction',
        body: 'Calculate a conservative pH-reducer dose.',
    },
    {
        id: 'circulate-staged-ph',
        number: 2,
        icon: 'wave',
        title: 'Circulate.',
    },
    {
        id: 'retest-ph-alkalinity',
        number: 3,
        icon: 'measure',
        title: 'Retest',
        substeps: ['pH', 'Total alkalinity'],
    },
    {
        id: 'repeat-if-justified',
        number: 4,
        icon: 'clock',
        title: 'Repeat only if the new results justify another stage.',
    },
    {
        id: 'retest-ph-alkalinity-final',
        number: 5,
        icon: 'measure',
        title: 'Retest',
        substeps: ['pH', 'Total alkalinity'],
    },
];

/** Low chlorine when cyanuric acid is also low. Stabilizer stays on the CYA plan. */
const FC_LOW_WITH_LOW_CYA: TreatmentStep[] = [
    {
        id: 'restore-unstabilized-chlorine',
        number: 1,
        icon: 'pill',
        title: 'Restore chlorine using unstabilized chlorine.',
    },
    {
        id: 'circulate-unstabilized-chlorine',
        number: 2,
        icon: 'wave',
        title: 'Circulate.',
    },
    {
        id: 'retest-unstabilized-chlorine',
        number: 3,
        icon: 'measure',
        title: 'Retest free chlorine.',
    },
];

/** Low chlorine when cyanuric acid is 51–149. The CYA plan stays separate. */
const FC_LOW_WITH_MID_CYA: TreatmentStep[] = [
    {
        id: 'add-unstabilized-chlorine',
        number: 1,
        icon: 'pill',
        title: 'Add unstabilized chlorine.',
    },
    {
        id: 'circulate-mid-cya-chlorine',
        number: 2,
        icon: 'wave',
        title: 'Circulate.',
    },
    {
        id: 'retest-mid-cya-chlorine',
        number: 3,
        icon: 'measure',
        title: 'Retest free chlorine.',
    },
];

/** Low chlorine when salt is also low. The salt plan stays separate. */
const FC_LOW_WITH_LOW_SALT: TreatmentStep[] = [
    {
        id: 'restore-liquid-chlorine-low-salt',
        number: 1,
        icon: 'pill',
        title: 'Restore chlorine with liquid chlorine.',
    },
    {
        id: 'circulate-low-salt-chlorine',
        number: 2,
        icon: 'wave',
        title: 'Circulate.',
    },
    {
        id: 'retest-low-salt-chlorine',
        number: 3,
        icon: 'measure',
        title: 'Retest free chlorine.',
    },
];

/** Low chlorine when salt is 4,501–5,999. Dilution stays on the salt plan. */
const FC_LOW_WITH_HIGH_SALT: TreatmentStep[] = [
    {
        id: 'temporary-unstabilized-chlorine',
        number: 1,
        icon: 'pill',
        title: 'Restore sanitizer temporarily with unstabilized chlorine.',
    },
    {
        id: 'circulate-retest-high-salt-chlorine',
        number: 2,
        icon: 'wave',
        title: 'Circulate and retest.',
    },
];

/** Steps for the winning case. Some cases change when another reading is also off. */
export function stepsForActiveCase(alerts: TreatmentAlert[]): TreatmentStep[] {
    const active = alerts.find((alert) => alert.actionable);
    if (!active) return [];

    const has = (caseId: TreatmentCaseId) => alerts.some((alert) => alert.caseId === caseId);

    if (active.caseId === 'ph_high' && (has('alk_high') || has('alk_very_high'))) {
        return PH_HIGH_WITH_HIGH_ALKALINITY;
    }

    if (active.caseId === 'fc_low' && has('cya_low')) {
        return FC_LOW_WITH_LOW_CYA;
    }

    if (active.caseId === 'fc_low' && has('cya_mid')) {
        return FC_LOW_WITH_MID_CYA;
    }

    if (active.caseId === 'fc_low' && has('salt_low')) {
        return FC_LOW_WITH_LOW_SALT;
    }

    if (active.caseId === 'fc_low' && has('salt_high')) {
        return FC_LOW_WITH_HIGH_SALT;
    }

    return TREATMENT_STEPS[active.caseId];
}

/**
 * The Shop "Scenario" (see data/shopItems.ts) whose products fix each case.
 * null = no product to buy: the steps say to stop or wait instead.
 */
const CASE_SHOP_SCENARIO: Record<TreatmentCaseId, string | null> = {
    fc_very_high: null, // Steps: stop adding chlorine and let it drop naturally.
    fc_low: 'Low free chlorine (FC) — rapid correction',
    bromine_low: 'Low bromine (bromine spa)',
    cc_high: 'High combined chlorine (CC) / total chlorine',
    ph_low: 'Low pH',
    ph_mild_low: 'Low pH',
    ph_high: 'High pH',
    ph_mild_high: 'High pH',
    alk_low: 'Low total alkalinity (TA)',
    alk_high: 'High total alkalinity (TA)',
    alk_very_high: 'High total alkalinity (TA)',
    cya_low: 'Low cyanuric acid (CYA stabilizer)',
    cya_mid: 'High cyanuric acid (CYA / stabilizer)',
    cya_very_high: 'High cyanuric acid (CYA / stabilizer)',
    salt_low: 'Low salt (salt chlorine generator)',
    salt_high: 'High salt (salt chlorine generator)',
    salt_very_high: 'High salt (salt chlorine generator)',
    copper: 'Iron or copper / metal stains',
    iron: 'Iron or copper / metal stains',
    calcium_low: 'Low calcium hardness (CH)',
    calcium_high: 'High total hardness / high calcium hardness',
    phosphate: 'High phosphate',
    // Same tools as high CYA: a full test kit to confirm, and a pump to drain.
    water_replacement: 'High cyanuric acid (CYA / stabilizer)',
    fc_high: null,
    bromine_high: null,
    salt_mild_high: null,
    hardness_high: null,
    hardness_low: null,
    tc_off: null,
};

/** Up to 3 Shop products for the reading being fixed now, in the Shop's order. */
export function productIdsForActiveCase(alerts: TreatmentAlert[]): string[] {
    const active = alerts[0];
    const scenario = active ? CASE_SHOP_SCENARIO[active.caseId] : null;
    if (!scenario) return [];

    return PRODUCTS.filter((product) => product.scenarios.includes(scenario))
        .slice(0, 3)
        .map((product) => product.id);
}

const CASE_DISPLAY_ORDER: TreatmentCaseId[] = [
    'fc_very_high',
    'bromine_high',
    'copper',
    'iron',
    'ph_low',
    'ph_high',
    'fc_low',
    'bromine_low',
    'cc_high',
    'alk_low',
    'alk_very_high',
    'alk_high',
    'ph_mild_low',
    'ph_mild_high',
    'calcium_low',
    'calcium_high',
    'cya_very_high',
    'cya_mid',
    'cya_low',
    'salt_very_high',
    'salt_high',
    'salt_low',
    'phosphate',
    'water_replacement',
    'fc_high',
    'salt_mild_high',
    'hardness_high',
    'hardness_low',
    'tc_off',
];

function pickFirstCase(ids: Set<TreatmentCaseId>): TreatmentCaseId | null {
    if (ids.has('fc_very_high')) return 'fc_very_high';
    // Very high bromine is "Do not swim", like very high chlorine.
    if (ids.has('bromine_high')) return 'bromine_high';

    if (ids.has('copper')) return 'copper';
    if (ids.has('iron')) return 'iron';

    if (ids.has('ph_low') && ids.has('alk_low')) return 'alk_low';
    if (ids.has('ph_low')) return 'ph_low';
    if (ids.has('ph_high')) return 'ph_high';

    if (ids.has('water_replacement')) return 'water_replacement';

    if (ids.has('fc_low') && ids.has('cya_very_high')) return 'cya_very_high';
    if (ids.has('fc_low') && ids.has('salt_very_high')) return 'salt_very_high';

    if (ids.has('fc_low')) return 'fc_low';
    if (ids.has('bromine_low')) return 'bromine_low';

    if (ids.has('cc_high')) return 'cc_high';

    if (ids.has('cya_very_high') && (ids.has('alk_high') || ids.has('alk_very_high'))) {
        return 'cya_very_high';
    }

    if (ids.has('alk_low')) return 'alk_low';
    if (ids.has('alk_very_high')) return 'alk_very_high';
    if (ids.has('alk_high')) return 'alk_high';

    if (ids.has('ph_mild_low')) return 'ph_mild_low';
    if (ids.has('ph_mild_high')) return 'ph_mild_high';

    if (ids.has('calcium_low')) return 'calcium_low';
    if (ids.has('calcium_high')) return 'calcium_high';

    if (ids.has('cya_very_high')) return 'cya_very_high';
    if (ids.has('cya_mid')) return 'cya_mid';
    if (ids.has('cya_low')) return 'cya_low';

    if (ids.has('salt_very_high')) return 'salt_very_high';
    if (ids.has('salt_high')) return 'salt_high';
    if (ids.has('salt_low')) return 'salt_low';

    if (ids.has('phosphate')) return 'phosphate';

    // No product needed: only once nothing above is off.
    if (ids.has('fc_high')) return 'fc_high';
    if (ids.has('salt_mild_high')) return 'salt_mild_high';
    if (ids.has('hardness_high')) return 'hardness_high';
    if (ids.has('hardness_low')) return 'hardness_low';
    if (ids.has('tc_off')) return 'tc_off';

    return null;
}

function sameSelections(a: Record<string, string>, b: Record<string, string>) {
    const keys = Object.keys(a);
    if (keys.length !== Object.keys(b).length) return false;
    return keys.every((key) => a[key] === b[key]);
}

/**
 * Prefer the statuses water-results already stored on the provider.
 * Those are an ordered list, so they are used only when they still line up
 * with this saved reading. Otherwise score the saved values with the pool's
 * ideal ranges — the Readings tab opens this screen with no session list.
 */
export function statusesForReading(
    readings: LatestReading | null,
    readingStatus: ReadingStatus[],
    selectedBrand: string | null,
    selections: Record<string, string>,
    pool: Pool | null,
): Record<string, ReadingStatus> {
    const rows = resolvePads(selectedBrand, selections).filter(
        (pad) => selections[pad.testName] != null,
    );
    const saved = readings?.selections;
    if (
        saved &&
        rows.length > 0 &&
        rows.length === readingStatus.length &&
        sameSelections(selections, saved)
    ) {
        return Object.fromEntries(
            rows.map((pad, index) => [pad.testName, readingStatus[index]]),
        );
    }

    const source = saved ?? {};
    const ranges = getIdealStatusRange(source, pool);
    const statuses: Record<string, ReadingStatus> = {};
    for (const [testName, value] of Object.entries(source)) {
        statuses[testName] = getReadingStatus(testName, value, ranges[testName]);
    }
    return statuses;
}

/**
 * Independent case checks, then a ranker picks who is treated first.
 * Deferred cards share one message. Combination overrides live in pickFirstCase.
 */
export function getReadingsThatNeedTreatment(
    readings: LatestReading | null,
    statuses: Record<string, ReadingStatus> = {},
): TreatmentAlert[] {
    const cases: TreatmentCase[] = [];

    const freeChlorine = readings?.selections['Free Chlorine'];
    const ph = readings?.selections['pH'];
    const alkalinity = readings?.selections['Total Alkalinity'];
    const bromine = readings?.selections['Bromine'];
    const cya = readings?.selections['Cyanuric Acid'];
    const salt = readings?.selections['Salt'];
    const combinedChlorine = readings?.selections['Combined Chlorine'];
    const copper = readings?.selections['Copper'];
    const iron = readings?.selections['Iron'];
    const calcium = readings?.selections['Calcium Hardness'];
    const phosphate = readings?.selections['Phosphate'];
    const totalHardness = readings?.selections['Total Hardness'];
    const totalChlorine = readings?.selections['Total Chlorine'];
    const alkStatus = statuses['Total Alkalinity'] ?? null;
    const inBand = (testName: string, bands: ReadingStatus[]) => {
        const status = statuses?.[testName];
        return status != null && bands.includes(status);
    };

    if (freeChlorine && Number(freeChlorine) >= 10) {
        cases.push({
            id: 'fc_very_high',
            testName: 'Free Chlorine',
            value: freeChlorine,
            treatMessage:
                'Free chlorine is very high. Stop adding chlorine and avoid swimming until it drops back into range.',
        });
    }
    if (freeChlorine && inBand('Free Chlorine', ['low', 'very_low'])) {
        cases.push({
            id: 'fc_low',
            testName: 'Free Chlorine',
            value: freeChlorine,
            treatMessage:
                cya && Number(cya) >= 150
                    ? 'Cyanuric acid is 150 ppm or higher and chlorine is low. Replace water before restoring chlorine.'
                    : salt && Number(salt) >= 6000
                      ? 'Salt is 6,000 ppm or higher and chlorine is low. Replace water before restoring chlorine.'
                      : 'Sanitizer is low. Add chlorine to bring it back into range, then retest.',
        });
    }
    if (ph && Number(ph) > 8.0) {
        cases.push({
            id: 'ph_high',
            testName: 'pH',
            value: ph,
            treatMessage:
                alkStatus === 'high' || alkStatus === 'very_high'
                    ? 'pH and Alkalinity are too high. Lower pH only — alkalinity will come down as pH drops.'
                    : 'pH is too high. Lower pH first.',
        });
    }
    if (ph && Number(ph) < 7.0) {
        cases.push({
            id: 'ph_low',
            testName: 'pH',
            value: ph,
            treatMessage:
                alkalinity && Number(alkalinity) < 80
                    ? 'pH is too low and alkalinity is below 80 ppm. Raise alkalinity first, then retest pH.'
                    : 'pH is too low. Raise pH first — chlorine will not sanitize well until pH is back in range.',
        });
    }
    if (ph && Number(ph) >= 7 && Number(ph) < 7.2) {
        cases.push({
            id: 'ph_mild_low',
            testName: 'pH',
            value: ph,
            treatMessage: 'pH is slightly low. Bring it back into range, then retest.',
        });
    }
    if (ph && Number(ph) > 7.8 && Number(ph) <= 8) {
        cases.push({
            id: 'ph_mild_high',
            testName: 'pH',
            value: ph,
            treatMessage: 'pH is slightly high. Bring it back into range, then retest.',
        });
    }
    if (alkalinity && Number(alkalinity) < 80) {
        cases.push({
            id: 'alk_low',
            testName: 'Total Alkalinity',
            value: alkalinity,
            treatMessage: 'Alkalinity is below 80 ppm. Raise alkalinity first, then retest.',
        });
    }
    if (alkalinity && alkStatus === 'high') {
        cases.push({
            id: 'alk_high',
            testName: 'Total Alkalinity',
            value: alkalinity,
            treatMessage: 'Alkalinity is high. Lower alkalinity to bring it back into range, then retest.',
        });
    }
    if (alkalinity && alkStatus === 'very_high') {
        cases.push({
            id: 'alk_very_high',
            testName: 'Total Alkalinity',
            value: alkalinity,
            treatMessage: 'Alkalinity is very high. Lower alkalinity to bring it back into range, then retest.',
        });
    }
    if (bromine && inBand('Bromine', ['low', 'very_low'])) {
        cases.push({
            id: 'bromine_low',
            testName: 'Bromine',
            value: bromine,
            treatMessage: 'Bromine is low. Add bromine to bring it back into range, then retest.',
        });
    }
    if (cya && inBand('Cyanuric Acid', ['low', 'very_low'])) {
        cases.push({
            id: 'cya_low',
            testName: 'Cyanuric Acid',
            value: cya,
            treatMessage: 'Cyanuric acid is low. Add cyanuric acid to bring it back into range, then retest.',
        });
    }
    if (cya && Number(cya) >= 51 && Number(cya) < 150) {
        cases.push({
            id: 'cya_mid',
            testName: 'Cyanuric Acid',
            value: cya,
            treatMessage:
                'Cyanuric acid is high. Remove cyanuric acid to bring it back into range, then retest.',
        });
    }
    if (cya && Number(cya) >= 150) {
        cases.push({
            id: 'cya_very_high',
            testName: 'Cyanuric Acid',
            value: cya,
            treatMessage:
                'Cyanuric acid is too high. Remove cyanuric acid first — chlorine will not sanitize well until CYA is back in range.',
        });
    }
    if (salt && inBand('Salt', ['low', 'very_low'])) {
        cases.push({
            id: 'salt_low',
            testName: 'Salt',
            value: salt,
            treatMessage: 'Salt is low. Add salt to bring it back into range, then retest.',
        });
    }
    if (salt && Number(salt) >= 4501 && Number(salt) <= 5999) {
        cases.push({
            id: 'salt_high',
            testName: 'Salt',
            value: salt,
            treatMessage: 'Salt is too high. Remove salt to bring it back into range, then retest.',
        });
    }
    if (salt && Number(salt) >= 6000) {
        cases.push({
            id: 'salt_very_high',
            testName: 'Salt',
            value: salt,
            treatMessage:
                'Salt is too high. Remove salt first — chlorine will not sanitize well until salt is back in range.',
        });
    }
    if (combinedChlorine && inBand('Combined Chlorine', ['high', 'very_high'])) {
        cases.push({
            id: 'cc_high',
            testName: 'Combined Chlorine',
            value: combinedChlorine,
            treatMessage: 'Combined chlorine is high. Bring it back into range, then retest.',
        });
    }
    if (copper && inBand('Copper', ['high', 'very_high'])) {
        cases.push({
            id: 'copper',
            testName: 'Copper',
            value: copper,
            treatMessage: 'Copper is present. Confirm the copper result before a large treatment.',
        });
    }
    if (iron && inBand('Iron', ['high', 'very_high'])) {
        cases.push({
            id: 'iron',
            testName: 'Iron',
            value: iron,
            treatMessage: 'Iron is present. Confirm the iron result before a large treatment.',
        });
    }
    if (calcium && inBand('Calcium Hardness', ['low', 'very_low'])) {
        cases.push({
            id: 'calcium_low',
            testName: 'Calcium Hardness',
            value: calcium,
            treatMessage: 'Calcium hardness is low. Bring it back into range, then retest.',
        });
    }
    if (calcium && inBand('Calcium Hardness', ['high', 'very_high'])) {
        cases.push({
            id: 'calcium_high',
            testName: 'Calcium Hardness',
            value: calcium,
            treatMessage: 'Calcium hardness is high. Bring it back into range, then retest.',
        });
    }
    if (phosphate && inBand('Phosphate', ['high', 'very_high'])) {
        cases.push({
            id: 'phosphate',
            testName: 'Phosphate',
            value: phosphate,
            treatMessage: 'Phosphate is high. Bring it back into range, then retest.',
        });
    }

    // ─── No product needed ────────────────────────────────────────────────
    // 10+ ppm is fc_very_high above, so this is only the 4–10 ppm range.
    if (freeChlorine && inBand('Free Chlorine', ['high', 'very_high']) && Number(freeChlorine) < 10) {
        cases.push({
            id: 'fc_high',
            testName: 'Free Chlorine',
            value: freeChlorine,
            treatMessage: 'Free chlorine is high. No product needed — stop adding chlorine and retest in a day.',
        });
    }
    if (bromine && inBand('Bromine', ['high', 'very_high'])) {
        cases.push({
            id: 'bromine_high',
            testName: 'Bromine',
            value: bromine,
            treatMessage: inBand('Bromine', ['very_high'])
                ? 'Bromine is very high. Do not swim. Stop adding bromine and retest in a day.'
                : 'Bromine is high. Stop adding bromine and wait to swim until it drops.',
        });
    }
    // 4,501+ ppm is salt_high / salt_very_high above.
    if (salt && inBand('Salt', ['high', 'very_high']) && Number(salt) < 4501) {
        cases.push({
            id: 'salt_mild_high',
            testName: 'Salt',
            value: salt,
            treatMessage: 'Salt is slightly high. No product needed — stop adding salt and retest in a week.',
        });
    }
    if (totalHardness && inBand('Total Hardness', ['high', 'very_high'])) {
        cases.push({
            id: 'hardness_high',
            testName: 'Total Hardness',
            value: totalHardness,
            treatMessage: 'Total hardness is high. No product needed right now — check calcium hardness first.',
        });
    }
    if (totalHardness && inBand('Total Hardness', ['low', 'very_low'])) {
        cases.push({
            id: 'hardness_low',
            testName: 'Total Hardness',
            value: totalHardness,
            treatMessage: 'Total hardness is low. Check calcium hardness before adding anything.',
        });
    }
    if (totalChlorine && inBand('Total Chlorine', ['low', 'very_low', 'high', 'very_high'])) {
        cases.push({
            id: 'tc_off',
            testName: 'Total Chlorine',
            value: totalChlorine,
            treatMessage: 'Total chlorine is out of range. No separate treatment — follow your free and combined chlorine results.',
        });
    }

    const dilutionReadings = [
        cya && Number(cya) >= 150 ? `CYA ${cya}` : null,
        salt && Number(salt) >= 4501 ? `salt ${salt}` : null,
        calcium && inBand('Calcium Hardness', ['very_high']) ? `calcium ${calcium}` : null,
    ].filter((item) => item != null);

    if (dilutionReadings.length >= 2) {
        cases.push({
            id: 'water_replacement',
            testName: 'Water replacement',
            value: dilutionReadings.join(', '),
            treatMessage:
                'More than one reading is extremely high. Replace some water before balancing pH, alkalinity, salt, cyanuric acid, or calcium.',
        });
    }

    const firstId = pickFirstCase(new Set(cases.map((item) => item.id)));
    if (!firstId) return [];

    const first = cases.find((item) => item.id === firstId);
    if (!first) return [];

    const rest = cases
        .filter((item) => item.id !== firstId)
        .sort(
            (a, b) => CASE_DISPLAY_ORDER.indexOf(a.id) - CASE_DISPLAY_ORDER.indexOf(b.id),
        );

    return [
        {
            caseId: first.id,
            testName: first.testName,
            value: first.value,
            actionable: true,
            message: first.treatMessage,
        },
        ...rest.map((item) => ({
            caseId: item.id,
            testName: item.testName,
            value: item.value,
            actionable: false,
            message: PRIOR_TREATMENT_MESSAGE,
        })),
    ];
}


/**
 * Nested else-if implementation — kept for reference, not called.
 */
// export function getReadingsThatNeedTreatment(readings: LatestReading | null): TreatmentAlert[] {
//     const alerts: TreatmentAlert[] = [];

//     const freeChlorine = readings?.selections['Free Chlorine'];
//     const ph = readings?.selections['pH'];
//     const alkalinity = readings?.selections['Total Alkalinity'];
//     const bromine = readings?.selections['Bromine'];
//     const cya = readings?.selections['Cyanuric Acid'];
//     const salt = readings?.selections['Salt'];
//     const combinedChlorine = readings?.selections['Combined Chlorine'];
//     const calciumHardness = readings?.selections['Calcium Hardness'];

//     const sanitizerLow =
//         !!freeChlorine &&
//         ['low', 'very_low'].includes(getReadingStatus('Free Chlorine', freeChlorine));

//     const bromineLow =
//         !!bromine &&
//         ['low', 'very_low'].includes(getReadingStatus('Bromine', bromine));

//     const cyaLow =
//         !!cya &&
//         ['low', 'very_low'].includes(getReadingStatus('Cyanuric Acid', cya));

//     const saltLow =
//         !!salt &&
//         ['low', 'very_low'].includes(getReadingStatus('Salt', salt));
//     const saltHigh =
//         !!salt &&
//         Number(salt) >= 4501 &&
//         Number(salt) <= 5999;
//     const saltVeryHigh = !!salt && Number(salt) >= 6000;

//     const combinedChlorineHigh =
//         !!combinedChlorine &&
//         ['high', 'very_high'].includes(getReadingStatus('Combined Chlorine', combinedChlorine));

//     const calciumHardnessLow =
//         !!calciumHardness &&
//         ['low', 'very_low'].includes(getReadingStatus('Calcium Hardness', calciumHardness));

//     if (freeChlorine && Number(freeChlorine) >= 10) {
//         alerts.push({
//             testName: 'Free Chlorine',
//             value: freeChlorine,
//             actionable: true,
//             message: 'Free chlorine is very high. Stop adding chlorine and avoid swimming until it drops back into range.',
//         });
//         if (ph && Number(ph) >= 8.0) {
//             alerts.push({
//                 testName: 'pH',
//                 value: ph,
//                 actionable: false,
//                 message: "pH can't be treated reliably right now — extremely high chlorine can throw off the reading. Recheck pH after chlorine is back in range.",
//             });
//         }
//     }
//     else if (ph && Number(ph) > 8.0) {
//         alerts.push({
//             testName: 'pH',
//             value: ph,
//             actionable: true,
//             message:
//                 alkalinity && Number(alkalinity) > 120
//                     ? 'pH and Alkalinity are too high. Lower pH only — alkalinity will come down as pH drops.'
//                     : 'pH is too high. Lower pH first.',
//         });
//         if (sanitizerLow) {
//             alerts.push({
//                 testName: 'Free Chlorine',
//                 value: freeChlorine!,
//                 actionable: false,
//                 message: 'Sanitizer is low. Restore chlorine after you retest, once pH has been lowered.',
//             });
//         }
//     }
//     else if (ph && Number(ph) < 7.0) {
//         if (alkalinity && Number(alkalinity) < 80) {
//             alerts.push({
//                 testName: 'Total Alkalinity',
//                 value: alkalinity,
//                 actionable: true,
//                 message: 'Alkalinity is too low. Raise alkalinity first — pH will not hold until alkalinity is back in range.',
//             });
//             alerts.push({
//                 testName: 'pH',
//                 value: ph,
//                 actionable: false,
//                 message: 'pH is too low. Retest pH after alkalinity has been raised.',
//             });
//             if (sanitizerLow) {
//                 alerts.push({
//                     testName: 'Free Chlorine',
//                     value: freeChlorine!,
//                     actionable: false,
//                     message: 'Sanitizer is low. Restore chlorine after you retest, once alkalinity and pH have been corrected.',
//                 });
//             }
//             if (combinedChlorineHigh) {
//                 alerts.push({
//                     testName: 'Combined Chlorine',
//                     value: combinedChlorine!,
//                     actionable: false,
//                     message: 'Combined chlorine is high. Treat it after alkalinity and pH have been corrected.',
//                 });
//             }
//         } else {
//             alerts.push({
//                 testName: 'pH',
//                 value: ph,
//                 actionable: true,
//                 message: 'pH is too low. Raise pH first — chlorine will not sanitize well until pH is back in range.',
//             });
//             if (sanitizerLow) {
//                 alerts.push({
//                     testName: 'Free Chlorine',
//                     value: freeChlorine!,
//                     actionable: false,
//                     message: 'Sanitizer is low. Restore chlorine after you retest, once pH has been corrected.',
//                 });
//             }
//             if (combinedChlorineHigh) {
//                 alerts.push({
//                     testName: 'Combined Chlorine',
//                     value: combinedChlorine!,
//                     actionable: false,
//                     message: 'Combined chlorine is high. Treat it after pH has been raised.',
//                 });
//             }
//         }
//     }
//     else if (sanitizerLow) {
//         if (cya && Number(cya) >= 150) {
//             alerts.push({
//                 testName: 'Cyanuric Acid',
//                 value: cya,
//                 actionable: true,
//                 message: 'Cyanuric acid is too high. Remove cyanuric acid first — chlorine will not sanitize well until CYA is back in range.',
//             });
//             alerts.push({
//                 testName: 'Free Chlorine',
//                 value: freeChlorine!,
//                 actionable: false,
//                 message: 'Sanitizer is low. Restore chlorine after you retest, once cyanuric acid has been lowered.',
//             });
//         } else if (saltVeryHigh) {
//             alerts.push({
//                 testName: 'Salt',
//                 value: salt!,
//                 actionable: true,
//                 message: 'Salt is too high. Remove salt first — chlorine will not sanitize well until salt is back in range.',
//             });
//             alerts.push({
//                 testName: 'Free Chlorine',
//                 value: freeChlorine!,
//                 actionable: false,
//                 message: 'Sanitizer is low. Restore chlorine after you retest, once salt has been lowered.',
//             });
//         } else {
//             alerts.push({
//                 testName: 'Free Chlorine',
//                 value: freeChlorine!,
//                 actionable: true,
//                 message: 'Sanitizer is low. Add chlorine to bring it back into range, then retest.',
//             });
//         }
//         if (cyaLow) {
//             alerts.push({
//                 testName: 'Cyanuric Acid',
//                 value: cya,
//                 actionable: false,
//                 message: saltVeryHigh
//                     ? 'bring salt back into range first, then chlorine. Then, add cyanuric acid to bring it back into range, then retest.'
//                     : 'bring Chlorine back into range first. Then, add cyanuric acid to bring it back into range, then retest.',
//             });
//         }
//         if (cya && Number(cya) >= 51 && Number(cya) < 150) {
//             alerts.push({
//                 testName: 'Cyanuric Acid',
//                 value: cya,
//                 actionable: false,
//                 message: saltVeryHigh
//                     ? 'bring salt back into range first, then chlorine. Then, remove cyanuric acid to bring it back into range, then retest.'
//                     : 'bring Chlorine back into range first. Then, remove cyanuric acid to bring it back into range, then retest.',
//             });
//         }
//         if (saltLow || saltHigh) {
//             const saltAction = saltHigh ? 'remove' : 'add';
//             alerts.push({
//                 testName: 'Salt',
//                 value: salt!,
//                 actionable: false,
//                 message:
//                     cya && Number(cya) >= 150
//                         ? `bring Cyanuric acid back into range first, then chlorine. Then, ${saltAction} salt to bring it back into range, then retest.`
//                         : `bring Chlorine back into range first. Then, ${saltAction} salt to bring it back into range, then retest.`,
//             });
//         }
//         if (saltVeryHigh && cya && Number(cya) >= 150) {
//             alerts.push({
//                 testName: 'Salt',
//                 value: salt!,
//                 actionable: false,
//                 message: 'bring Cyanuric acid back into range first, then chlorine. Then, remove salt to bring it back into range, then retest.',
//             });
//         }
//     }
//     else if (alkalinity && Number(alkalinity) < 80) {
//         alerts.push({
//             testName: 'Total Alkalinity',
//             value: alkalinity,
//             actionable: true,
//             message: 'Alkalinity is below 80 ppm. Raise alkalinity first, then retest.',
//         });
//     }
//     else if (bromineLow) {
//         alerts.push({
//             testName: 'Bromine',
//             value: bromine!,
//             actionable: true,
//             message: 'Bromine is low. Add bromine to bring it back into range, then retest.',
//         });
//     }
//     else if (combinedChlorineHigh) {
//         alerts.push({
//             testName: 'Combined Chlorine',
//             value: combinedChlorine!,
//             actionable: true,
//             message: 'Combined chlorine is high. Treat it after alkalinity and pH have been corrected.',
//         });
//     }
//     else if (calciumHardnessLow){
        
//     }
//     return alerts;
// }

