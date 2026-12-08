// Copied from Pool-Tonic-Visible-Pool-Problems. Do not edit. Run npm run sync:problems.
import * as access from './mobile-access-copy.js';
import {chemistryInfoCards,chemistryCardAdditions} from './mobile-chemistry-cards.js';
import * as equipment from './mobile-equipment-copy.js';
import * as water from './mobile-water-copy.js';
import {incidentCards,incidentStepCards} from './mobile-incident-copy.js';

export const mobileInfoCards={
  ...incidentCards,
  ...access.accessCards,
  ...chemistryInfoCards,
  ...equipment.gearCards,
  ...water.waterInfoCards,
};

export const mobileCardAdditions={
  ...access.accessCardAdditions,
  ...chemistryCardAdditions,
  ...equipment.gearCardAdditions,
  ...water.waterCardAdditions,
};

export function extraTreatmentInfo(step,assessment){
  const cards=incidentStepCards(step,assessment);
  const {key}=step;
  const {id,algaeColor}=assessment??{};
  if(['identifyMetal','flash-test'].includes(key))cards.push('water-metal-test');
  if(['filter','fineFilter'].includes(key)&&['algae','algae-residue','fineParticles'].includes(id))cards.push('water-dead-algae');
  if(['filter','filterPressure','settle'].includes(key)&&['fineParticles','milkyMineral','milkyPressure','particles'].includes(id))cards.push('filter-reading');
  if(key==='product'&&id==='algae')cards.push('shock-choice',...(algaeColor==='black'?['black-algae-brush','black-algae-finish']:[]));
  if(key==='debris-lift'&&id==='heavy-plant-debris')cards.push('water-leaf-or-metal','water-debris-tool');
  if((key==='verify'&&id==='growth-pollen')||key==='growth-skim'&&id==='growth-pollen')cards.push('pollen-growth');
  if(key==='growth-note'||key==='verify'&&['algae','growth-pink-care','growth-white-care'].includes(id))cards.push('water-growth-return');
  if(key==='chem-kit'&&assessment?.waterTestReview?.key==='ph')cards.push('ph-test-number');
  if(key==='balance-trend'&&id==='chlorine-demand-review')cards.push('overnight-chlorine','water-growth-return');
  if(key==='readings'&&['lowSanitizer','particle-review'].includes(id))cards.push('water-cloud-location');
  return cards;
}
