// Copied from Pool-Tonic-Visible-Pool-Problems. Do not edit. Run npm run sync:problems.
// Match menu wording to an observation without choosing an unreported cause or finish.
const selected={
  'SURF-FINISH':['sfFocus','finish'],
  'SURF-TILE':['sfFocus','tile'],
  'SURF-FITTING':['sfFocus','fitting'],
  'SAFE-BARRIER':['saFocus','barrier'],
  'SAFE-COVER':['saFocus','cover'],
  'SAFE-ENTRY':['saFocus','entry'],
  'SAFE-DRAIN':['saFocus','drain'],
  'LOSS-LEVEL':['lossSymptom','level'],
  'LOSS-EQUIPMENT':['lossSymptom','equipment'],
  'LOSS-SPA':['lossSymptom','spa'],
  'GROW-PINK':['gwFocus','pink'],
  'GROW-WHITE':['gwFocus','white'],
  'GROW-POLLEN':['gwFocus','yellow'],
  'GROW-RETURN':['gwPattern','recurring'],
};
export const selectedSurfaceSymptom=id=>selected[id];
