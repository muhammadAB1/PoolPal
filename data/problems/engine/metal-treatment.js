// Copied from Pool-Tonic-Visible-Pool-Problems. Do not edit. Run npm run sync:problems.
import {metalNames} from './metal-evidence.js';
import {identifyMetals,metalConditions,copperConditions,captureMetals,circulateMetals,retestMetals} from './approved-treatment-copy.js';
const tr=(en,es)=>({en,'es-ES':es});
export function metalFinding(metal, confirmed) {
  const name=metalNames[metal];
  const english=name?.en.toLowerCase()??'the identified metals';
  const spanish=name?.['es-ES'].toLowerCase()??'los metales identificados';
  const known=!!name;
  const title=name?tr(name.en+(String(metal).includes('-')?' were':' was')+' detected in the pool water',(String(metal).includes('-')?'Se detectaron ':'Se detectó ')+spanish+' en el agua de la piscina')
    :confirmed?tr('Metals were detected in the water','Se detectaron metales en el agua')
    :tr('Dissolved metals may be causing the tint','Los metales disueltos pueden estar causando el color');
  const reason=known
    ?tr('To lower '+english+', use a pool metal-removal pouch or filter medium labeled to capture '+english+'. If your treatment calls for a stain preventer, use one labeled for '+english+'. It does not remove the metal.',
      'Para reducir '+spanish+', usa una bolsa o medio filtrante de piscina indicado para capturar '+spanish+'. Si tu tratamiento requiere un preventivo de manchas, usa uno indicado para '+spanish+'. No elimina el metal.')
    :tr('Identify the metal using the test report or a pool test for copper, iron, and any suspected manganese. You’ll then need a removal pouch or filter medium labeled for the metal found.',
      'Identifica el metal con el informe o una prueba de piscina para cobre, hierro y manganeso si se sospecha. Después necesitarás una bolsa o medio filtrante indicado para el metal detectado.');
  const plan=[];
  if(!known)plan.push({key:'identifyMetal',title:identifyMetals.title,body:identifyMetals});
  const conditions=String(metal).includes('copper')?copperConditions:metalConditions;
  plan.push({key:'metalConditions',title:conditions.title,body:conditions},
    {key:'captureMetal',title:captureMetals.title,body:captureMetals},
    {key:'metalCirculate',title:circulateMetals.title,body:circulateMetals},
    {key:'verify',title:retestMetals.title,body:retestMetals});
  return {id:known?'metal-'+metal:confirmed?'metal-unidentified':'metal-suspected',title,reason,plan,
    confirmation:tr('I retested '+english+' after treatment and the result meets the test and treatment’s target.',
      'Volví a medir '+spanish+' tras el tratamiento y el resultado cumple el objetivo de la prueba y del tratamiento.'),
    requiresChecklist:true,requiresMetalIdentity:!known,metal:known?metal:null,metalRevision:1};
}

