// Copied from Pool-Tonic-Visible-Pool-Problems. Do not edit. Run npm run sync:problems.
import {heatingCardArt} from './heating-art.js';
import {chemistryCardArt} from './info-card-chemistry-art.js';
import {equipmentCardArt} from './info-card-equipment-art.js';
import {waterCardArt} from './info-card-water-art.js';
import {legacyCardArt} from './info-card-legacy-art.js';

export const infoCardArtwork={
  ...heatingCardArt,
  ...chemistryCardArt,
  ...equipmentCardArt,
  ...waterCardArt,
  ...legacyCardArt,
};
