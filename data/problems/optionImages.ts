import { learnDiagramImages, problemDrawings, problemImages } from '@/constants/images';
import type { ImageSourcePropType } from 'react-native';
import {
    diagnosisDiagrams,
    poolOverflowArt,
    presentations,
    pumpQuestionVisuals,
    troubleshootingChoices,
    troubleshootingVisuals,
    whiteMaterialPhotos,
} from './engine';
import { CLUE_KEY } from './flow';
import type { EngineAnswers, PictureRef } from './types';

/*
 * Answer pictures, copied from the sibling screen code (visible-view.js:69-131).
 * A string is a photo in problem-photos/, `{ src }` is an image file, and
 * `{ art }` is a drawing, exported as an image (problemDrawings or the Learn diagrams).
 * Unknown answers (`:?`) and anything without an image file show the question mark.
 */

const greenWaterPhotos: Record<string, string> = {
    cloudy: 'cloudy-green',
    clear: 'clear-green',
    local: 'localized-cloud',
};
const darkPhotos = { leaves: 'dark-leaves', soil: 'dark-soil', source: 'dark-refill', none: 'dark-tint' };
const plantPhotos = { leaves: 'plant-leaves', soil: 'plant-soil', source: 'plant-refill', none: 'plant-metal-stain' };
const milkyWaterPhotos = {
    uniform: 'sample-uniform',
    surface: 'milky-surface-buildup',
    bubbles: 'sample-bubbles',
    particles: 'white-flakes',
    afterAlgae: 'milky-pale-dust',
    granules: 'milky-product-grains',
    none: 'sample-debris',
};

const followupPhotos: Record<string, Record<string, PictureRef>> = {
    surfaceDeposit: whiteMaterialPhotos,
    ffLook: { foam: { art: 'surfaceFoam' }, bubbles: { art: 'surfaceBubbles' }, film: { art: 'surfaceFilm' }, loose: { art: 'surfaceDebris' }, attached: { art: 'scale' }, unknown: { art: 'surfaceUnknown' } },
    ffWaterline: { oily: { art: 'surfaceFilm' }, jets: { art: 'jet' }, oilyJets: { art: 'filmAndJets' }, scale: { art: 'scale' }, algae: 'algae-green-growth', unclear: { art: 'surfaceMarks' }, foam: { art: 'surfaceFoam' } },
    ffWaterlineDetail: { fixed: { art: 'surfaceMarks' }, damage: { art: 'surfacePeel' }, unknown: { art: 'book' } },
    ffBubbles: { feature: { art: 'surfaceBubbles' }, jets: { art: 'jet' }, stays: { art: 'surfaceFoam' }, unknown: { art: 'book' } },
    ffLoose: { ordinary: { art: 'surfaceDebris' }, yellow: { art: 'growthPollen' }, white: { art: 'growthWhite' }, grains: { art: 'bottle' }, ash: { art: 'surfaceUnknown' }, unknown: { art: 'book' } },
    ffAttached: { crust: { art: 'scale' }, growth: 'algae-green-growth', mark: { art: 'surfaceMarks' }, damage: { art: 'surfacePeel' }, unknown: { art: 'book' } },
    gwFocus: { pink: { art: 'growthPink' }, white: { art: 'growthWhite' }, yellow: { art: 'growthPollen' }, algae: 'algae-green-growth', faded: { art: 'floorDirt' }, unknown: { art: 'book' } },
    gwPink: { film: { art: 'growthPink' }, fixed: { art: 'surfaceMarks' }, unknown: { art: 'book' } },
    gwWhite: { soft: { art: 'growthWhite' }, saltFlakes: { art: 'jetMaterial' }, crust: { art: 'scale' }, grit: { art: 'filter' }, finish: { art: 'surfacePeel' }, unknown: { art: 'book' } },
    gwYellow: { floating: { art: 'growthPollen' }, attached: 'algae-mustard-dust', mixed: { art: 'surfaceAboveBelow' }, settled: { art: 'floorDirt' }, unknown: { art: 'book' } },
    balFocus: { ph: { art: 'testPh' }, ta: { art: 'testTa' }, ch: { art: 'testCh' }, cya: { art: 'testCya' }, cc: { art: 'testCc' }, demand: { art: 'testCl' } },
    sgFocus: { low: { art: 'testCl' }, alert: { art: 'equipmentLabel' }, salt: { art: 'saltReadingMismatch' }, cell: { art: 'saltCellInspection' }, normal: { art: 'saltIssueCleared' }, unknown: { art: 'book' } },
    sgAlert: { noMessage: { art: 'equipmentLabel' }, flow: { art: 'jetWeak' }, salt: { art: 'saltCrystal' }, temperature: { art: 'heaterCompare' }, cell: { art: 'saltCell' }, service: { art: 'equipmentLabel' }, unknown: { art: 'book' } },
    saFocus: { barrier: { art: 'safetyGate' }, cover: { art: 'safetyCover' }, entry: { art: 'safetyEntry' }, drain: { art: 'surfaceDrain' }, electrical: { art: 'poolLighting' }, normal: { art: 'shield' }, unknown: { art: 'book' } },
    saBarrier: { gate: { art: 'safetyGate' }, fence: { art: 'safetyFence' }, alarm: { art: 'safetyAlarm' }, ladder: { art: 'safetyEntry' }, unknown: { art: 'book' } },
    saCoverType: { automatic: { art: 'safetyCoverAuto' }, manual: { art: 'safetyCoverManual' }, solar: { art: 'safetyCoverSolar' }, ordinary: { art: 'safetyCoverOther' }, unknown: { art: 'book' } },
    sfFocus: { white: { art: 'scale' }, stain: { art: 'surfaceMarks' }, growth: { art: 'greenSpot' }, loose: { art: 'floorDirt' }, finish: { art: 'surfacePeel' }, tile: { art: 'surfaceTile' }, fitting: { art: 'surfaceRail' }, loss: { art: 'leak' }, normal: { art: 'surface' }, unknown: { art: 'book' } },
    sfFinish: { tile: { art: 'surfaceTileClean' }, plaster: { art: 'surfacePlaster' }, pebble: { art: 'surfacePebble' }, fiberglass: { art: 'surfaceFiberglass' }, vinyl: { art: 'surfaceVinyl' }, other: { art: 'surface' }, unknown: { art: 'book' } },
    sfFitting: { rail: { art: 'surfaceRail' }, lid: { art: 'surfaceLid' }, skimmer: { art: 'skimmer' }, return: { art: 'jet' }, drain: { art: 'surfaceDrain' }, light: { art: 'poolLighting' }, unknown: { art: 'book' } },
    ctType: { automation: { art: 'controlMode' }, timer: { art: 'controlSchedule' }, switch: { art: 'poolLighting' }, unknown: { art: 'book' } },
    ctFocus: { schedule: { art: 'controlSchedule' }, app: { art: 'controlConnection' }, mode: { art: 'controlMode' }, lights: { art: 'poolLighting' }, flow: { art: 'jetWeak' }, heating: { art: 'heatPumpType' }, normal: { art: 'controlMode' } },
    htType: { heatpump: { art: 'heatPumpType' }, gas: { art: 'gasHeaterType' }, solar: { art: 'solarHeatType' }, other: { art: 'equipmentLabel' }, unknown: { art: 'book' } },
    htFocus: { noheat: { art: 'heatPumpType' }, stops: { art: 'heaterPause' }, temp: { art: 'heaterCompare' }, alert: { art: 'heaterAlert' }, mode: { art: 'poolSpaHeat' }, water: { art: 'leak' }, normal: { art: 'heaterCompare' } },
    clType: { robot: { art: 'cleanerRobot' }, cordless: { art: 'cleanerCordless' }, suction: { art: 'cleanerSuction' }, pressure: { art: 'cleanerPressure' }, unknown: { art: 'book' } },
    clSymptom: { start: { art: 'cleanerRobot' }, slow: { art: 'cleanerSuction' }, stuck: { art: 'cleanerStuck' }, coverage: { art: 'cleanerCoverage' }, tangle: { art: 'cleanerTangle' }, debris: { art: 'cleanerBag' }, normal: { art: 'cleanerRobot' } },
    ...troubleshootingChoices,
    lossSymptom: { refill: { art: 'skimmer' }, level: { art: 'skimmerLow' }, equipment: { art: 'leak' }, high: poolOverflowArt, spa: { art: 'spaLevel' }, none: { art: 'skimmer' }, unknown: { art: 'book' } },
    ...pumpQuestionVisuals,
    ...troubleshootingVisuals,
    eqFocus: { weak: { art: 'jetWeak' }, pressure: { art: 'gauge' }, material: { art: 'jetMaterial' }, air: { art: 'bubbles' }, normal: { art: 'jet' }, unknown: { art: 'book' } },
    algaeColor: { pink: { art: 'growthPink' }, white: { art: 'growthWhite' }, pollen: { art: 'growthPollen' }, green: 'algae-green-growth', yellow: 'algae-mustard-dust', black: 'algae-black-spots', water: 'algae-green-no-patches' },
    rainEquipment: { none: 'equipment-dry', wet: 'equipment-flooded' },
    greenAppearance: greenWaterPhotos,
    greenClarity: greenWaterPhotos,
    sample: { bubbles: 'sample-bubbles', settles: 'sample-debris', stays: 'sample-uniform' },
    products: { local: 'localized-cloud', particles: 'white-flakes', separate: 'separate-products', mixed: 'container-context', none: 'plant-metal-stain' },
    chlorinatedAppearance: { tinted: 'clear-green', clouded: 'sample-uniform', existing: 'iron-water', other: 'purple-water' },
    flashColor: { green: 'clear-green', rust: 'iron-water', purple: 'purple-water', white: 'sample-uniform', other: 'plant-metal-stain' },
};

const cloudyGreenAlgaePhotos: Record<string, PictureRef> = {
    ...followupPhotos.algaeColor,
    pink: 'cloudy-green-pink-film',
    white: 'white-flakes',
    pollen: 'cloudy-green-floating-pollen',
};

/** Pictures for each option of a screen, or undefined when the sibling shows none there. */
export function optionImages(
    id: string,
    key: string,
    optionIds: string[],
    answers: EngineAnswers,
): Record<string, ImageSourcePropType> | undefined {
    // The opening question uses the problem's clue name for its drawings.
    const artKey = key === CLUE_KEY ? (presentations[id]?.clue ?? '') : key;
    const photos = photoSet(id, key, answers);
    const diagrams = diagnosisDiagrams[artKey];

    let hasPictures = false;
    const images: Record<string, ImageSourcePropType> = {};
    for (const optionId of optionIds) {
        const diagram = diagrams?.[optionId];
        const picture = photos?.[optionId] ?? (diagram ? { art: diagram } : undefined);
        if (picture) hasPictures = true;
        images[optionId] = picture ? pictureImage(picture) : problemImages.unknown;
    }
    return hasPictures ? images : undefined;
}

/** Picture for a problem in the category list. */
export function problemImage(id: string): ImageSourcePropType {
    return drawingImage(presentations[id]?.art ?? '');
}

function photoSet(id: string, key: string, answers: EngineAnswers): Record<string, PictureRef> | undefined {
    if (key === CLUE_KEY) {
        const clue = presentations[id]?.clue;
        if (clue === 'white') return milkyWaterPhotos;
        if (clue === 'plant') return id === 'PT-007' ? darkPhotos : plantPhotos;
        return undefined;
    }
    if (key === 'greenDebris') {
        const look = answers.details?.greenClarity ?? answers.details?.greenAppearance;
        return {
            settles: 'green-settling',
            persists: 'green-debris',
            none: (typeof look === 'string' && greenWaterPhotos[look]) || greenWaterPhotos.cloudy,
        };
    }
    if (id === 'PT-003' && key === 'algaeColor') return cloudyGreenAlgaePhotos;
    return followupPhotos[key];
}

export function pictureImage(picture: PictureRef): ImageSourcePropType {
    if (typeof picture === 'string') return fileImage(`problem-photos/${picture}`);
    if (picture.src) return fileImage(picture.src.replace(/^\.?\//, ''));
    if (picture.art) return drawingImage(picture.art);
    return problemImages.unknown;
}

/** Sibling file path, e.g. './pump-visuals/pump-off.png', mapped to our copied asset. */
function fileImage(path: string): ImageSourcePropType {
    return problemImages[path.replace(/\.(png|webp|svg)$/, '')] ?? problemImages.unknown;
}

/** A drawing name such as 'jet' or 'pump:off'. ':?' marks an unknown answer, shown as the question mark. */
function drawingImage(name: string): ImageSourcePropType {
    if (name.endsWith(':?')) return problemImages.unknown;
    return problemDrawings[name] ?? learnDiagramImages[name] ?? problemImages.unknown;
}
