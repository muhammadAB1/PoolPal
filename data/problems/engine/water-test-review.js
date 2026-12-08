// Copied from Pool-Tonic-Visible-Pool-Problems. Do not edit. Run npm run sync:problems.
import {limits} from './diagnosis.js';

const tr=(en,es)=>({en,'es-ES':es});
export const waterReadingLabels={
 fc:tr('Free chlorine','Cloro libre'),tc:tr('Total chlorine','Cloro total'),
 cc:tr('Combined chlorine','Cloro combinado'),ph:tr('pH','pH'),
 salt:tr('Salt','Sal'),ta:tr('Total alkalinity','Alcalinidad total'),
 ch:tr('Calcium hardness','Dureza cálcica'),cya:tr('Stabilizer (CYA)','Estabilizante (CYA)'),
 other:tr('Another reading or I’m not sure','Otro valor o no lo tengo claro'),
};
export const balanceReading={'BAL-PH':'ph','BAL-TA':'ta','BAL-CH':'ch','BAL-CYA':'cya'};
export const stripReadings=['fc','tc','ph','ta','cya'];
export const waterTestTitle=tr('Recheck the reading that looks wrong','Vuelve a comprobar el valor que parece incorrecto');
export const waterTestSubtitle=tr('Confirm the reading before adding chemicals to change it.','Confirma el valor antes de añadir productos para cambiarlo.');
export const falseLowWarning=tr(
 'If you may have added a lot of chlorine and your test shows low or zero, wait before adding more. Very high chlorine can make some tests read low or zero. Retest with a kit for higher chlorine levels. If you cannot confirm the result at home, take a fresh sample to a pool store.',
 'Si puede que hayas añadido mucho cloro y la prueba da un nivel bajo o cero, espera antes de añadir más. Un nivel muy alto de cloro puede hacer que algunas pruebas den un valor bajo o cero. Repite la prueba con un kit para niveles más altos. Si no puedes confirmarlo en casa, lleva una muestra nueva a una tienda de piscinas.'
);
export function waterTestSteps(review){
 const fresh=tr(
  'If you recently added a pool product, follow its label for how long to mix the water and wait before testing. Use fresh test supplies and follow the test directions, including when to read the result.',
  'Si hace poco añadiste un producto a la piscina, respeta los tiempos de mezcla y espera de la etiqueta antes de medir. Usa material en buen estado y sigue las instrucciones de la prueba, incluido el momento de leer el resultado.'
 );
 const retry=tr(
  'Check the unit and measuring range. If the result is still off the chart or two tests disagree, use a different test that can measure that level. Dilute the sample only if your exact kit explains how. If you cannot confirm the result at home, a pool store or lab can check a fresh sample. Note what you added and when.',
  'Comprueba la unidad y el rango de medición. Si el resultado sigue fuera de escala o dos pruebas no coinciden, usa otra prueba que mida ese nivel. Diluye la muestra solo si tu kit exacto indica cómo. Si no puedes confirmarlo en casa, una tienda de piscinas o un laboratorio puede analizar una muestra nueva. Anota qué añadiste y cuándo.'
 );
 const specific=review.key==='salt'?tr('Use an independent salt test. Compare the result in the same units as your salt system’s manual.','Usa una prueba de sal independiente. Compara el resultado en las mismas unidades que indica el manual del clorador.')
  :review.key==='ch'?tr('Use a test that measures calcium hardness specifically. A total hardness result measures something different.','Usa una prueba que mida la dureza cálcica en concreto. La dureza total mide otra cosa.')
  :review.key==='cc'?tr('Use a suitable DPD or FAS-DPD test. Measure free and total chlorine from the same sample.','Usa una prueba DPD o FAS-DPD adecuada. Mide el cloro libre y el total en la misma muestra.')
  :review.key==='other'?tr('If you’re unsure what was measured, look for the reading name and units on the test kit or report.','Si no sabes qué se midió, busca el nombre del valor y su unidad en el kit o el informe.'):null;
 const paragraphs=[fresh,retry,...(specific?[specific]:[])];
 const body={...tr(paragraphs.map(p=>p.en).join('\n\n'),paragraphs.map(p=>p['es-ES']).join('\n\n')),blocks:paragraphs.map(text=>({text}))};
 return [
  {key:'chem-kit',title:tr('Test a fresh sample','Analiza una muestra reciente'),body},
  {key:'chem-save',title:tr('Save the confirmed result','Guarda el resultado confirmado'),body:tr(
   'Save the new reading in Pool Tonic. If you already have a reliable result and the water hasn’t changed since you tested, use that result.',
   'Guarda el valor nuevo en Pool Tonic. Si ya tienes un resultado fiable y el agua sigue igual que cuando hiciste la prueba, usa ese resultado.'
  )},
  {key:'verify',title:tr('Review your updated plan','Revisa tu plan actualizado'),body:tr(
   'If the new result confirms a water problem, follow the updated treatment plan. In **Verification**, save your progress or mark the problem fixed once the checks are complete. Check **Swim Status** separately before swimming.',
   'Si el resultado nuevo confirma un problema del agua, sigue el plan de tratamiento actualizado. En **Verificación**, guarda el progreso o marca el problema como resuelto cuando termines las comprobaciones. Consulta por separado el **Estado de baño** antes de bañarte.'
  )},
 ];
}
export const validWaterReading=(test,key)=>{
 const value=test?.readings?.[key];
 return Number.isFinite(value)&&value>=0&&value<=limits[key];
};
export function waterTestMethod(review,method){
 if(review.key==='cc')return method==='dpd';
 if(['range','alternate'].includes(review.mode)||!stripReadings.includes(review.key))return ['dpd','other'].includes(method);
 return ['strip','dpd','other'].includes(method);
}
export function waterTestCandidate(tests,review,{now=Date.now(),rejectId,caseId}={}){
 const latestChange=tests.filter(t=>t?.hazard&&t.hazard!=='none').reduce((t,item)=>Math.max(t,Date.parse(item.sampleAt)||0),0);
 return tests.filter(test=>{
  const sampled=Date.parse(test.sampleAt);
  if(test.id===rejectId||sampled<latestChange||sampled>now||!(now-sampled<=8*3600000)||test.hazard&&test.hazard!=='none')return false;
  if(review.afterSampleAt&&!(sampled>Date.parse(review.afterSampleAt)))return false;
  if(review.repeatOf&&(test.combinedRepeatOf!==review.repeatOf||caseId&&test.guidedCaseId!==caseId))return false;
  if(!waterTestMethod(review,test.method))return false;
  if(review.mode==='range'&&!test.higherRangeConfirmed||review.mode==='alternate'&&review.differentTest&&test.confirmedWaterReading!==review.key)return false;
  if(review.key==='cc'&&test.readings?.tc<test.readings?.fc)return false;
  // A linked result already witnessed by the case can be used without another water test.
  if(review.freshSample&&!(test.confirmedWaterReading===review.key&&test.guidedCaseId===caseId))return false;
  return review.key==='other'?!!test.otherWaterReading?.name&&!!test.otherWaterReading?.result
   :review.keys.every(key=>validWaterReading(test,key));
 }).sort((a,b)=>Date.parse(b.sampleAt)-Date.parse(a.sampleAt))[0]??null;
}
