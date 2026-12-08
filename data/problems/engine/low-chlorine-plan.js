// Copied from Pool-Tonic-Visible-Pool-Problems. Do not edit. Run npm run sync:problems.
import {chlorineLimits} from './free-chlorine-finding.js';
import {combined,combinedChlorineReviewThreshold} from './combined-chlorine.js';
const tr=(en,es)=>({en,'es-ES':es});
const step=(key,title,body,infoCards)=>({key,title,body,...(infoCards?{infoCards}:{})});

export const lowChlorineTitle=tr('Raise your chlorine level and keep it steady','Sube el nivel de cloro y mantenlo estable');
export const lowChlorineNotice=tr('Keep everyone out of the pool while chlorine is too low and during treatment.','Mantén a todos fuera de la piscina mientras el cloro esté bajo y durante el tratamiento.');

export function lowChlorineSteps(type){
 return [
  step('chem-ph',tr('Check your water balance','Comprueba el equilibrio del agua'),tr(
   'Use your saved free chlorine, pH, and stabilizer (CYA) results. If the chlorine label calls for a pH adjustment, follow your pH product’s directions, allow it to mix, and retest before adding chlorine. Change alkalinity or stabilizer only if your results show a need. Choose a chlorine target that fits your pool, CYA level, and product label.',
   'Usa tus resultados guardados de cloro libre, pH y estabilizante (CYA). Si la etiqueta del cloro indica ajustar el pH, sigue las instrucciones del producto de pH, deja que se mezcle y vuelve a medir antes de añadir cloro. Ajusta la alcalinidad o el estabilizante solo si los resultados lo indican. Elige un objetivo de cloro adecuado para tu piscina, el CYA y la etiqueta.',
  ),['chlorine-target']),
  step('chem-clean',tr('Remove dirt and check for algae','Retira la suciedad y revisa si hay algas'),tr(
   'From the deck, skim out leaves and debris. Brush the walls, steps, and floor with a brush suitable for the pool finish, then vacuum settled dirt. If you see algae, update your observations to get the algae treatment plan before adding chlorine.',
   'Desde el borde, retira hojas y residuos con una red. Cepilla paredes, escalones y fondo con un cepillo adecuado para el revestimiento. Después aspira la suciedad del fondo. Si ves algas, actualiza tus observaciones para ver el plan contra algas antes de añadir cloro.',
  )),
  step('chem-boost',tr('Add the right amount of chlorine','Añade la cantidad adecuada de cloro'),tr(
   'For this routine correction, choose a compatible pool chlorine product and match its strength to the label. Calculate the amount needed for your pool size, current free chlorine, and confirmed target. Use the dose allowed by the product label. Wear the protection listed on the label, add products separately, and follow their application and mixing directions.',
   'Para esta corrección habitual, elige un cloro compatible con tu piscina y comprueba su concentración en la etiqueta. Calcula la cantidad según el volumen, el cloro libre actual y el objetivo confirmado. Usa la dosis que permite la etiqueta. Usa la protección indicada, añade los productos por separado y sigue las instrucciones de aplicación y mezcla.',
  ),['chlorine']),
  step('chem-retest',tr('Circulate the water and test again','Haz circular el agua y vuelve a medir'),tr(
   'Run the working pump and filter to mix the treatment. Follow the product’s mixing and waiting times. The first retest is after the full mixing and wait time on the label. Check free chlorine and pH before adding more. If chlorine stays low or drops again quickly, look for the cause before repeating treatment.',
   'Usa la bomba y el filtro si funcionan bien para mezclar el tratamiento. Respeta los tiempos de mezcla y espera de la etiqueta. Vuelve a medir el cloro libre y el pH tras toda la mezcla y espera de la etiqueta. Hazlo antes de añadir más. Si el cloro sigue bajo o baja pronto, busca la causa antes de repetir el tratamiento.',
  ),['chlorine-demand']),
  step('chem-delivery',tr('Adjust your regular chlorine supply','Ajusta el aporte habitual de cloro'),type==='salt'?tr(
   'With normal circulation, check that the salt chlorine generator is producing chlorine. Follow its manual to address any salt or flow alert. Never bypass a safety switch. Adjust output or pump run time gradually as directed. Test again at the stated interval to make sure chlorine holds at your target.',
   'Con circulación normal, comprueba que el clorador salino produce cloro. Sigue el manual si hay avisos de sal o caudal. Nunca anules un interruptor de seguridad. Ajusta poco a poco la producción o el tiempo de la bomba según el manual. Vuelve a medir en el plazo indicado para comprobar que el cloro se mantiene en el objetivo.',
  ):tr(
   'Check your normal chlorine supply. If you have a feeder, make sure it has the correct product using its manual. Adjust output or pump run time gradually as directed. If you add chlorine by hand, review when you add it and how much the label allows. Test again at the stated interval to make sure chlorine holds at your target.',
   'Revisa el aporte habitual de cloro. Si tienes dosificador, comprueba según su manual que tenga el producto correcto. Ajusta poco a poco el aporte o el tiempo de la bomba. Si añades cloro a mano, revisa cuándo lo añades y cuánto permite la etiqueta. Vuelve a medir en el plazo indicado para comprobar que el cloro se mantiene en el objetivo.',
  )),
 ];
}

export function linkedChlorineFollowup(record,tests){
 const caseId=record.cloudId??record.caseId;
 return caseId&&tests.find(test=>test.id===record.chlorineFollowupId&&test.guidedCaseId===caseId
   &&test.chlorineFollowup===true);
}

export function chlorineDiagnosisEvidence(record,tests,now=Date.now()){
 if(!record.assessment?.chlorineVerification)return {savedTests:tests};
 const initialAt=initialChlorineSampleTime(record,tests);
 if(Number.isFinite(initialAt)&&initialAt<=now)
  return {savedTests:tests.filter(test=>Date.parse(test.sampleAt)<=initialAt),assessmentNow:initialAt};
 const followupAt=Date.parse(linkedChlorineFollowup(record,tests)?.sampleAt);
 const markedAt=Date.parse(record.chlorineDoseAt);
 const cutoffs=[markedAt,followupAt].filter(time=>Number.isFinite(time)&&time<=now);
 if(!cutoffs.length)return {savedTests:tests};
 const assessmentNow=Math.min(...cutoffs);
 // Keep the reading that justified treatment when a follow-up was saved on the same case.
 return {savedTests:tests.filter(test=>Date.parse(test.sampleAt)<=assessmentNow&&Date.parse(test.sampleAt)!==followupAt),assessmentNow};
}

function initialChlorineTest(record,assessment,tests){
 return tests.find(test=>test.id===(assessment.savedTestId??record.answers?.savedTestId));
}

export const initialChlorineSampleTime=(record,tests)=>Date.parse(initialChlorineTest(record,record.assessment,tests)?.sampleAt);

export function chlorineFollowupStatus(record,assessment,settings,tests=[],now=Date.now()){
 return chlorineSampleStatus(record,assessment,settings,tests,linkedChlorineFollowup(record,tests),now);
}

export function chlorineSampleStatus(record,assessment,settings,tests,entry,now){
 const original=initialChlorineTest(record,assessment,tests);
 const taken=Date.parse(entry?.sampleAt),initial=Date.parse(original?.sampleAt);
 // The user attests to the product wait on the sample. The time the app
 // checklist was clicked is not necessarily the time the product was added.
 if(!entry||entry.labelWaitComplete!==true||!Number.isFinite(taken)||taken>now||now-taken>8*3600000
   ||Number.isFinite(initial)&&taken<=initial||tests.some(test=>Date.parse(test.sampleAt)>taken))return 'missing';
 const {fc,ph,tc,cya}=entry.readings??{};
 const stabilizer={...entry,readings:{...entry.readings,cya:cya??original?.readings?.cya},cyaMode:entry.cyaMode==='unknown'||!entry.cyaMode?original?.cyaMode:entry.cyaMode};
 const {minimum,maximum}=chlorineLimits(stabilizer,settings);
 const target=record.chlorineTreatmentTarget;
 if(entry.hazard!=='none'||entry.appearance!=='clear'||!Number.isFinite(fc)||!Number.isFinite(ph)
   ||assessment.chlorineVerification==='algae'&&entry.cyaMode!=='no'&&!Number.isFinite(cya)
   ||tc!=null&&(!Number.isFinite(tc)||tc<fc)||ph<7||ph>7.8||fc>maximum)return 'review';
 if(fc<Math.max(minimum,Number.isFinite(target)?target:minimum))return 'low';
 if(assessment.chlorineVerification==='combined'){
  const cc=combined(fc,tc);
  if(entry.method!=='dpd'||cc==null||cc>combinedChlorineReviewThreshold)return 'review';
 }
 return 'passed';
}
