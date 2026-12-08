// Copied from Pool-Tonic-Visible-Pool-Problems. Do not edit. Run npm run sync:problems.
import {chemicalMove,chemicalMixture,chemicalRetest} from './owner-treatment-copy.js';

const hazardSelections=({hazard,details}={})=>[
  ...(Array.isArray(hazard)?hazard:[hazard]),
  ...(Array.isArray(details?.safety)?details.safety:[details?.safety]),
];
export const reportedDrainHazard=answers=>hazardSelections(answers??{}).some(value=>value==='drain'||value==='fumesDrain');
export const reportedReactionHazard=answers=>hazardSelections(answers??{}).some(value=>value==='fumes'||value==='fumesDrain');
export const reportedReactionSigns=details=>['active','exposure'].includes(details?.reactionSigns);
export const recordedChemicalContact=({details}={})=>details?.products==='mixed'||details?.chemContact==='mixed'||details?.ffProduct==='mixed';
export function reportedReactionWithDrain(answers) {
  return reportedDrainHazard(answers)&&(reportedReactionSigns(answers.details)||recordedChemicalContact(answers)
    ||reportedReactionHazard(answers)&&answers.details?.reactionSigns!=='none');
}

export const drainClearanceQuestion={
  en:'Has the damaged or missing drain cover been replaced and secured?',
  'es-ES':'¿Se sustituyó y quedó bien sujeta la tapa del desagüe dañada o ausente?',
};
export const chemicalReactionClearance={
  en:'The chemical source was safely isolated and removed using the product-specific spill response; the area is free of active heat, fumes, or splashing, and any exposure was addressed.',
  'es-ES':'Se aisló y retiró el origen con el procedimiento para esos productos; no hay calor, gases ni salpicaduras activos y se atendió cualquier exposición.',
};

export function chemicalReactionGuide(tr,mode='unknown'){
  const exposure=mode==='exposure',active=mode==='active';
  return {
    title:tr(exposure?'Chemical exposure was reported':active?'An active chemical reaction was reported':'Concentrated chemicals contacted one another',exposure?'Se indicó una exposición química':active?'Se indicó una reacción química activa':'Hubo contacto entre productos concentrados'),
    reason:tr('This concerns chemical contact or release, rather than water color alone. Keep the source isolated; do not add a pool treatment to the mixture.','Se trata de contacto o liberación de productos, no solo del color del agua. Aísla el origen y no añadas un tratamiento de piscina a la mezcla.'),
    confirmation:chemicalReactionClearance,
    status:'stop',editable:true,
    stepTitles:[chemicalMove.title,chemicalMixture.title,chemicalRetest.title],
    steps:[
      exposure||active?tr(exposure?'Move to fresh air without entering the fumes to assist someone. If breathing is affected, call your local emergency number from a safe place. For chemical contact with skin or eyes, rinse with running water; do not apply another chemical.':'Stay upwind and keep everyone away from the heating, fuming, or splashing source. Do not touch the container, feeder, pump, or nearby switches. An ongoing release or fire needs emergency responders from a safe location.',
        exposure?'Sal al aire libre sin entrar en los gases para ayudar a otra persona. Si afecta a la respiración, llama al número local de emergencias desde un lugar seguro. Si tocó la piel o los ojos, enjuaga con agua corriente; no apliques otro producto.':'Ponte a barlovento y aleja a todos del origen del calor, gases o salpicaduras. No toques el recipiente, dosificador, bomba ni interruptores cercanos. Una liberación activa o un incendio necesita respuesta de emergencia desde un lugar seguro.'):chemicalMove,
      chemicalMixture,
      chemicalRetest,
    ],
  };
}
