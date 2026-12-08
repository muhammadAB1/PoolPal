// Copied from Pool-Tonic-Visible-Pool-Problems. Do not edit. Run npm run sync:problems.
import {highChlorineHandoff,supplyProblemNeedsDetail,withChemistryObservations} from './chemistry-observations.js';
import {chlorineChartEvidence,chlorineFindingCopy,chlorineReadingNeeded,freeChlorineEvidence} from './free-chlorine-finding.js';
import {lowChlorineNotice,lowChlorineSteps,lowChlorineTitle} from './low-chlorine-plan.js';
import {balanceEntries,balanceAssessment,isBalanceEntry,balanceQuestions} from './balance-care.js';
// Approved continuation uses stable chemistry keys, not the older SEP300 PT IDs.
import {combined,diagnose} from './diagnosis.js';
import {combinedChlorineReviewThreshold} from './combined-chlorine.js';
import {balanceReading,stripReadings,validWaterReading,waterReadingLabels,waterTestCandidate,waterTestSteps,waterTestSubtitle,waterTestTitle} from './water-test-review.js';
import {productDoseCheck,productDoseQuestions} from './product-dose-review.js';
const tr=(en,es)=>({en,'es-ES':es});
const q=(a,b,options)=>({label:tr(a,b),options:Object.fromEntries(Object.entries(options).map(([k,v])=>[k,tr(...v)]))});
export const chemistryEntries={
 ...balanceEntries,
 'CHEM-TEST':{title:tr('A water-test result looks wrong','Un resultado del agua parece incorrecto'),art:'testPair',group:'chemistry'},
 'CHEM-LOW':{title:tr('Chlorine is too low','El cloro está demasiado bajo'),art:'testCl',group:'chemistry'},
 'CHEM-HIGH':{title:tr('Chlorine is too high','El cloro está demasiado alto'),art:'testCl',group:'chemistry'},
};
export const isChemistryEntry=id=>Object.hasOwn(chemistryEntries,id);
export const chemistryContext=(settings={},tests=[])=>({...settings,savedTests:tests});
export function savedChemistryTest(answers,settings){return (settings.savedTests??[]).find(t=>t.id===answers.savedTestId)??null;}
export function recentChemistryTest(tests=[],now=Date.now()){
 const latest=[...tests].sort((a,b)=>Date.parse(b.sampleAt)-Date.parse(a.sampleAt))[0];
 const taken=Date.parse(latest?.sampleAt);
 return latest&&taken<=now&&now-taken<=8*3600000&&(!latest.hazard||latest.hazard==='none')
  &&['dpd','strip','other'].includes(latest.method)&&validWaterReading(latest,'fc')&&validWaterReading(latest,'ph')
  &&(!Number.isFinite(latest.readings.tc)||latest.readings.tc>=latest.readings.fc)?latest:null;
}
export const chemistryQuestions={
 chemReading:{label:tr('Which reading looks wrong?','¿Qué valor parece incorrecto?'),options:waterReadingLabels},
 chemConcern:q('What seems wrong with the result?','¿Qué parece incorrecto en el resultado?',{
  unexpected:['A low or zero reading after I may have added a lot of chlorine','Un valor bajo o cero después de que quizá añadiera mucho cloro'],range:['It is outside the test’s measuring range','Está fuera del rango de la prueba'],disagree:['Two tests give different results','Dos pruebas dan resultados distintos'],pair:['Total chlorine is lower than free chlorine','El cloro total es menor que el libre'],other:['Something else','Otra cosa'],unknown:['I’m not sure.','No estoy seguro.'],
 }),
 chemMethod:q('How did you test the water?','¿Cómo analizaste el agua?',{
  strip:['A test strip','Una tira de análisis'],
  color:['A drop-test kit with a color chart','Un kit de gotas con tabla de colores'],
  count:['A kit that counts drops','Un kit de recuento de gotas'],
  digital:['A digital tester','Un medidor digital'],
  store:['A pool store or lab','Una tienda de piscinas o un laboratorio'],
 }),
 chemSample:q('Does this sample reflect the water now?','¿La muestra refleja el estado actual del agua?',{
  current:['Yes, I took it after the last change and waited for the required mixing time.','Sí, tomé la muestra después del último cambio y esperé el tiempo de mezcla indicado.'],
  changed:['No, or I can’t confirm. Products, rain, refill water, or swimming may have changed the water since then.','No, o no puedo confirmarlo. Puede que desde entonces hayan cambiado el agua los productos, la lluvia, el llenado o el baño.'],
 }),
 chemChlorineResult:q('What did the chlorine test show?','¿Qué mostró la prueba de cloro?',{
  within:['The color fell between the lowest and highest marks.','El color quedó entre la marca más baja y la más alta.'],
  lowest:['It showed zero or the lowest mark.','Mostró cero o la marca más baja.'],
  outside:['It matched the highest mark or was darker than the chart.','Coincidió con la marca más alta o era más oscuro que la tabla.'],
  unreadable:['I could not match the color.','No pude encontrar un color que coincidiera.'],
  unknown:['I’m not sure.','No estoy seguro.'],
 }),
 chemDropResult:q('What result did you get after counting drops?','¿Qué resultado obtuviste al contar las gotas?',{
  within:['I followed the kit’s steps and got a reading within its range.','Seguí las instrucciones del kit y obtuve un valor dentro de su rango.'],
  lowest:['I got zero or the lowest reading the kit can measure.','Obtuve cero o el valor más bajo que mide el kit.'],
  outside:['The reading reached or exceeded the kit’s upper limit.','El valor llegó al límite superior del kit o lo superó.'],
  unreadable:['I could not tell when to stop counting the drops.','No pude saber cuándo dejar de contar las gotas.'],
  unknown:['I’m not sure.','No estoy seguro.'],
 }),
 chemNumericResult:q('What chlorine result did the tester or report give you?','¿Qué resultado de cloro dio el medidor o el informe?',{
  within:['It gave a number within the measuring range.','Dio un número dentro del rango de medición.'],
  lowest:['It reported zero or the lowest measurable reading.','Indicó cero o el valor más bajo que puede medir.'],
  outside:['It showed the upper limit, an over-range result, or “HI”.','Indicó el límite superior, un valor fuera de rango o «HI».'],
  unreadable:['I could not read the result, or it showed an error.','No pude leer el resultado o apareció un error.'],
  unknown:['I’m not sure.','No estoy seguro.'],
 }),
 chemDpdInterference:q('Did the test briefly turn pink and then fade unexpectedly, or did you recently add a large or unknown amount of chlorine?','¿La prueba se tiñó de rosa y perdió el color inesperadamente, o añadiste hace poco una cantidad grande o desconocida de cloro?',{
  none:['No, neither happened.','No, no pasó ninguna de las dos cosas.'],
  suspected:['Yes, I noticed one of those signs.','Sí, noté una de esas señales.'],
  unknown:['I’m not sure.','No estoy seguro.'],
 }),
 chemContact:balanceQuestions.balContact,
 chemDoseInstructions:{...productDoseQuestions.productDoseInstructions,options:{
  label:tr('I know the pool chlorine product and amount. The label covers that amount and calls for waiting and retesting.','Conozco el producto de cloro y la cantidad. La etiqueta cubre esa cantidad e indica esperar y volver a medir.'),
  ...productDoseQuestions.productDoseInstructions.options,
 }},
 chemDelivery:q('How does this pool get chlorine?','¿Cómo recibe cloro esta piscina?',{manual:['I add chlorine by hand','Añado cloro a mano'],feeder:['A feeder adds chlorine tablets','Un dosificador añade pastillas de cloro'],profile:['My saved pool profile is correct','El perfil guardado de mi piscina es correcto'],changed:['The method has changed','El método ha cambiado'],unknown:['I need to check the pool profile','Necesito comprobar el perfil']}),
 chemSymptom:q('What else have you seen while checking the pool?','¿Qué más has visto al revisar la piscina?',{
  none:['I only have a chlorine reading. I see no patches, haze, or change in color.','Solo tengo un resultado de cloro. No veo manchas, turbidez ni cambios de color.'],
  growth:['I see patches or growth on the walls, steps, or floor.','Veo manchas o crecimiento en las paredes, los escalones o el fondo.'],
  green:['I see green water with no patches. It looks cloudy, or I can’t tell how clear it is.','Veo agua verde sin manchas. Se ve turbia o no puedo distinguir si está clara.'],
  cloud:['The water is cloudy or hazy, with no green tint.','El agua está turbia o con neblina, sin tono verde.'],
  tint:['I can see through the water, and it has a green or turquoise tint.','Puedo ver a través del agua y tiene un tono verde o turquesa.'],
 }),
};
chemistryQuestions.chemSymptom.tip=tr('Look from the deck. If chlorine keeps dropping, note whether any patches or haze also stay or come back.','Mira desde el borde. Si el cloro sigue bajando, fíjate si también quedan o vuelven manchas o turbidez.');
chemistryQuestions.chemChlorineResult.tip=tr('Look at the chlorine color chart and choose the closest answer.','Mira la tabla de colores del cloro y elige la respuesta más cercana.');
chemistryQuestions.chemDropResult.tip=tr('Follow your kit’s instructions. In some kits, the color is supposed to disappear at the end of the drop count.','Sigue las instrucciones de tu kit. En algunos kits, el color debe desaparecer al final del recuento.');
chemistryQuestions.chemNumericResult.tip=tr('Use the number or message on the tester or report. Check the test’s range and units.','Usa el número o mensaje del medidor o informe. Comprueba el rango y la unidad de la prueba.');
chemistryQuestions.chemDpdInterference.tip=tr('High chlorine can make some DPD tests briefly turn pink and then show a false low or zero. This is different from the expected color change at the end of a drop-count test.','El cloro alto puede hacer que algunas pruebas DPD se tiñan brevemente de rosa y luego den un resultado falsamente bajo o de cero. Esto es distinto del cambio de color esperado al terminar el recuento de gotas.');
export const chlorineResultQuestions=['chemChlorineResult','chemDropResult','chemNumericResult'];
export const waterTestReviewPending=assessment=>!!(assessment?.chlorineReadingPending||assessment?.chlorineReadback||assessment?.stripGuidance||assessment?.readingLog||assessment?.chlorinePrep)||(assessment?.id==='pump-check'&&assessment.reportedProblem?.id==='CHEM-TEST');
export function canCloseChlorineReview(assessment){
 return assessment?.id==='test-result-check'&&assessment.chlorineReadingPending&&assessment.noDosing
  &&!assessment.safety&&!assessment.urgentInterruption&&!assessment.saltCare
  &&(!assessment.treatmentPrerequisite||assessment.treatmentPrerequisite.ready===true);
}
export function chlorineTestMode(record){
 if(record.assessment?.waterTestReview)return record.assessment.waterTestReview.mode;
 if(record.assessment?.needsAlternateTest)return record.id==='BAL-CC'||record.answers.details?.balFocus==='cc'?'paired':'alternate';
 if(['higher','low'].includes(record.assessment?.stripGuidance))return 'range';
 const {chemConcern,balFocus}=record.answers.details??{};
 return record.id==='BAL-CC'||balFocus==='cc'||chemConcern==='pair'?'paired':'strip';
}
export const testProblemLabels={
 procedure:tr('I missed a step or read the result too soon or too late.','Me salté un paso o leí el resultado demasiado pronto o demasiado tarde.'),
 supplies:tr('My test supplies may be expired, damp, or damaged.','Puede que el material de la prueba esté caducado, húmedo o dañado.'),
 changed:tr('It rained, I added water or chemicals, or people swam after I tested.','Después de la prueba llovió, añadí agua o productos, o hubo gente bañándose.'),
 disagree:tr('The result was off the chart, or two tests gave different answers.','El resultado quedó fuera de la escala o dos pruebas dieron resultados distintos.'),
 unknown:tr('I’m not sure.','No lo tengo claro.'),
};
export const stripCheckQuestions=['chemConcern','chemMethod','chemSample',...chlorineResultQuestions,'chemDpdInterference','chemTestIssue','balRecent','balMeasure','balPair','balHardness','balCya','balTrend'];
const possibleFalseLow=tr('This reading may be falsely low. Before adding chlorine, retest with a kit that can read higher levels. If you cannot measure it at home, a pool store can test a fresh sample.','Este resultado podría ser falsamente bajo. Antes de añadir cloro, repite la prueba con un kit que mida niveles más altos. Si no puedes medirlo en casa, una tienda de piscinas puede analizar una muestra nueva.');
const valid=(key,d)=>Object.hasOwn(chemistryQuestions[key].options,d[key]);
const step=(key,a,b,en,es,cards)=>({key,title:tr(a,b),body:{...tr(en,es),...(cards?{infoCards:cards}:{})}});
const progress=step('verify','Check your progress','Comprueba tu progreso','After the required checks and waiting time, use Verification to save progress or confirm the problem is resolved. Check Swim Status separately before swimming.','Tras las comprobaciones y la espera necesarias, usa Verificación para guardar el progreso o confirmar que se resolvió. Revisa por separado el estado de baño antes de nadar.');
const retest=step('chem-retest','Save a fresh water test','Guarda un análisis nuevo','After the label’s mixing and waiting time, test free chlorine, total chlorine, and pH with a suitable method. Save the results in Weekly Test. Test stabilizer (CYA) too, unless you know the water has none.','Tras el tiempo de mezcla y espera de la etiqueta, mide cloro libre, cloro total y pH con un método adecuado. Guarda los resultados en Análisis semanal. Mide también estabilizante (CYA), salvo que sepas que no hay.',['water-tests']);
const testSteps=[
 {
  key:'chem-kit',title:tr('Choose the right test','Elige la prueba adecuada'),
  body:{infoCards:['test-range'],blocks:[
   {text:tr('Use a fresh test strip or a kit with unexpired supplies. If your last result was off the chart, use a kit that can measure that level. Dilute the sample only if the kit gives directions for it. If you cannot confirm the result at home, a pool store can test a fresh sample. Note what you added and when.','Usa una tira nueva o un kit con material sin caducar. Si el último valor quedó fuera de escala, usa un kit que pueda medirlo. Diluye la muestra solo si el kit indica cómo. Si no puedes confirmarlo en casa, una tienda de piscinas puede analizar una muestra nueva. Anota qué añadiste y cuándo.')},
  ]},
 },
 {
  key:'chem-save',title:tr('Test your water and save the results','Analiza el agua y guarda los resultados'),
  body:{infoCards:['water-tests'],blocks:[
   {text:tr('If you recently added chemicals, follow the mixing and waiting times on the product label before taking a fresh sample. Follow the test directions and read the result at the time shown.','Si hace poco añadiste productos químicos, respeta los tiempos de mezcla y espera de la etiqueta antes de tomar una muestra nueva. Sigue las instrucciones de la prueba y lee el resultado en el momento indicado.')},
   {text:tr('Save your **free chlorine, total chlorine, and pH** readings. Check **stabilizer (CYA)** if you don’t have a current reading and aren’t sure whether your pool contains it.','Guarda los valores de **cloro libre, cloro total y pH**. Mide el **estabilizante (CYA)** si no tienes un valor actual y no sabes si tu piscina lo contiene.')},
  ]},
 },
 {
  key:'verify',title:tr('Review your updated plan','Revisa tu plan actualizado'),
  body:{blocks:[
   {text:tr('Pool Tonic will update your diagnosis after you save a usable result. Follow any treatment steps, then use **Verification** to save your progress or confirm the problem is fixed.','Pool Tonic actualizará el diagnóstico cuando guardes un resultado válido. Sigue los pasos del tratamiento y usa **Verificación** para guardar tu progreso o confirmar que el problema se ha resuelto.')},
   {text:tr('Check **Swim Status** separately before swimming.','Consulta por separado el **Estado de baño** antes de bañarte.')},
  ]},
 },
].map(({body,...item})=>({...item,body:{
 ...body,
 ...tr(body.blocks.map(block=>block.text.en).join('\n\n'),body.blocks.map(block=>block.text['es-ES']).join('\n\n')),
}}));
export function chlorineWait(answers,now=Date.now()){
 const until=Date.parse(answers.details?.chlorineWaitUntil);
 return {until,remaining:Number.isFinite(until)?Math.max(0,Math.ceil((until-now)/60000)):0};
}
function newestTest(tests=[]){
 return tests.filter(test=>Number.isFinite(Date.parse(test.sampleAt))).sort((a,b)=>Date.parse(b.sampleAt)-Date.parse(a.sampleAt))[0];
}
export function postWaitCandidate(tests,answers,now=Date.now()){
 const sample=newestTest(tests),taken=Date.parse(sample?.sampleAt);
 if(answers.details?.unusableSampleAt&&taken<=Date.parse(answers.details.unusableSampleAt))return null;
 const {until,remaining}=chlorineWait(answers,now);
 const {fc,tc}=sample?.readings??{};
 if(remaining||taken>now||now-taken>8*3600000||Number.isFinite(until)&&taken<until
    ||!['dpd','strip','other'].includes(sample?.method)||!Number.isFinite(fc)||fc<0||fc>50||Number.isFinite(tc)&&tc<fc||sample.hazard&&sample.hazard!=='none')return null;
 return sample;
}
function finding(id,title,reason,plan,extra={}){return {status:extra.status??'more',assessment:{id,title,reason,plan,status:extra.status??'more',editable:true,alternatives:[],requiresChecklist:true,chemistryRevision:1,chlorineCheckRevision:6,...extra}};}

function readingReview(review,reason,extra={}){
 return finding('test-result-check',waterTestTitle,reason,waterTestSteps(review),{
  waterTestReview:review,planTitle:waterTestTitle,planSubtitle:waterTestSubtitle,
  noDosing:true,needsSavedTest:true,measurementReady:false,requiresRestorationReview:true,
  chlorineReadingPending:true,allowRecentReading:true,...extra,
 });
}

function reviewedBalance(id,answers,settings,sample,options){
 const care=balanceAssessment(id,answers,settings,sample,options);
 if(care.assessment)Object.assign(care.assessment,{
  chlorineCheckRevision:6,
  balanceContext:{testId:sample.id,readings:sample.readings,type:settings.type,volume:settings.volumeGallons,ranges:settings.ranges??{}},
 });
 return care;
}

function targetedWaterAssessment(id,answers,settings,sample){
 const d=answers.details??{},r=sample?.readings??{};
 const inferred=d.chemConcern==='unexpected'?'fc':d.chemConcern==='pair'?'cc':d.balFocus&&Object.hasOwn(waterReadingLabels,d.balFocus)?d.balFocus:balanceReading[id];
 const key=valid('chemReading',d)?(['fc','tc'].includes(d.chemReading)&&d.chemConcern==='pair'?'cc':d.chemReading):inferred;
 if(!key)return {status:'more',question:'chemReading'};
 const chlorine=['fc','tc','cc'].includes(key);
 if(chlorine&&!sample&&!d.chemTestIssue&&!valid('chemConcern',d))return {status:'more',question:'chemConcern'};
 const policy=sample?diagnose(sample,settings):null;
 const reportedLow=chlorineResultQuestions.some(question=>d[question]==='lowest');
 const low=reportedLow||Number.isFinite(r.fc)&&r.fc<(policy?.minimum??1);
 const confirmedRange=sample?.higherRangeConfirmed===true&&sample.id!==d.waterReviewRejectedTest;
 const warning=chlorine&&!confirmedRange&&(d.chemConcern==='unexpected'||d.chemDpdInterference==='suspected'||(d.chemPriorLow===true||d.chemDpdInterference==='unknown')&&low);
 const range=warning||d.chemConcern==='range'||chlorine&&chlorineResultQuestions.some(question=>d[question]==='outside');
 const differentTest=d.chemConcern==='disagree'||d.chemTestIssue==='disagree';
 const freshSample=['changed','procedure','supplies'].includes(d.chemTestIssue)||d.chemSample==='changed'||d.chemKit==='expired';
 const mode=range?'range':key==='cc'?'paired':differentTest||!stripReadings.includes(key)?'alternate':'strip';
 const keys=key==='cc'?['fc','tc']:key==='other'?[]:[key];
 const review={key,keys,mode,warning,differentTest,freshSample};
 const afterSafetyChange=sample&&(settings.savedTests??[]).some(test=>
  test.hazard&&test.hazard!=='none'&&Date.parse(test.sampleAt)>Date.parse(sample.sampleAt));
 const good=sample&&!afterSafetyChange&&waterTestCandidate([sample],review,{
  now:settings.assessmentNow,rejectId:d.waterReviewRejectedTest,
  caseId:sample.confirmedWaterReading===key?sample.guidedCaseId:undefined,
 });
 const unconfirmed=sample?.confirmedWaterReading!==key&&(freshSample||differentTest||d.chemDpdInterference==='unknown'&&chlorine);
 if(!good||unconfirmed)return readingReview(review,waterTestSubtitle,warning?{status:'stop'}:{});

 const profileRange=settings.ranges?.[key];
 const out=Array.isArray(profileRange)&&profileRange.length===2&&profileRange.every(Number.isFinite)
  &&(r[key]<profileRange[0]||r[key]>profileRange[1]);
 const targetId={ph:'BAL-PH',ta:'BAL-TA',ch:'BAL-CH',cya:'BAL-CYA'}[key];
 const combinedReading=key==='cc'?combined(r.fc,r.tc):null;
 const clauses={...d,chemConcern:'other',chemSample:'current',chemTestIssue:undefined,
  chemPriorLow:undefined,chemDpdInterference:'none',chemChlorineResult:undefined,chemDropResult:undefined,chemNumericResult:undefined};
 const delegate=(id,details)=>({delegate:{id,answers:{...answers,details}}});
 if(key==='fc'){
  const evidence=freeChlorineEvidence(sample,settings);
  if(evidence?.kind==='high'||evidence?.kind==='aboveLimit')
   return highChlorineHandoff({...answers,details:{...clauses,chlorinePostWaitTest:sample.id}});
  if(evidence?.kind==='low')return delegate('CHEM-LOW',clauses);
  if(evidence?.kind==='within'){
   const copy=chlorineFindingCopy.within;
   return finding('chlorine-recheck',copy.title,copy.reason,[progress],{noDosing:true,chlorineInRange:true,chlorineEvidence:evidence,savedTestId:sample.id,status:policy.status==='stop'?'stop':'more'});
  }
  if(evidence?.stabilizerKnown&&!evidence.valid)return readingReview(review,tr(
   'Your confirmed free chlorine is saved. Review the pool’s chlorine target and stabilizer settings before deciding what to change.',
   'El cloro libre confirmado está guardado. Revisa el objetivo de cloro y los ajustes del estabilizante antes de decidir qué cambiar.'
  ),{needsProfile:true,savedTestId:sample.id,waterTestContext:'profile'});
  if(!evidence?.stabilizerKnown){
   return readingReview({...review,mode:'alternate',keys:['fc','cya']},tr(
    'The free chlorine reading is saved. Confirm stabilizer use or measure CYA so Pool Tonic can use the right chlorine target.',
    'El cloro libre está guardado. Confirma si usas estabilizante o mide el CYA para que Pool Tonic use el objetivo de cloro adecuado.'
   ),{savedTestId:sample.id,waterTestContext:'stabilizer'});
  }
 }
 if(key==='cc'&&combinedReading>combinedChlorineReviewThreshold)return delegate('BAL-CC',{...clauses,balFocus:'cc'});
 if(key==='salt'&&settings.type==='salt')return delegate('SALT-LEVEL',{...clauses,sgFocus:'salt'});
 if(targetId&&(key==='ph'?r.ph<7||r.ph>7.8:out||key==='cya'&&r.cya>100)){
  const contextKeys=[...new Set([key,'fc','ph',...(['ph','ch'].includes(key)||validWaterReading(sample,'ph')&&(r.ph<7||r.ph>7.8)?['ta']:[])])];
  if(contextKeys.some(field=>!validWaterReading(sample,field)))return readingReview({...review,mode:'alternate',keys:contextKeys},tr(
   'The flagged reading is saved. Add the readings shown here from the same current sample so the balance plan can account for them.',
   'El valor señalado está guardado. Añade los valores que se muestran aquí de la misma muestra actual para incluirlos en el plan de equilibrio.'
  ),{savedTestId:sample.id,waterTestContext:'balance'});
  if(id!==targetId)return delegate(targetId,{...clauses,balFocus:key,waterReviewBalance:true});
  return reviewedBalance(id,{...answers,details:{...clauses,balFocus:key}},settings,sample,{targeted:true});
 }
 const title=tr('The reading is saved','El valor está guardado');
 const reading=key==='other'?tr('For this reading, compare the saved result with the guidance for your pool or ask the test provider to explain it.','Para este valor, compara el resultado guardado con las indicaciones de tu piscina o pide al proveedor de la prueba que te lo explique.')
  :key==='salt'?tr('Compare the saved salt result with your system’s manual before making changes.','Compara el resultado de sal guardado con el manual del clorador antes de hacer cambios.')
  :tr('Review the saved reading against your pool’s target or the test instructions before making an adjustment.','Compara el valor guardado con el objetivo de tu piscina o con las instrucciones de la prueba antes de hacer un ajuste.');
 return finding('water-reading-confirmed',title,reading,waterTestSteps(review).slice(-1),{noDosing:true,measurementReady:true,savedTestId:sample.id,status:policy.status==='stop'?'stop':'more',confirmedWaterReading:key});
}

export function chemistryAssessment(id,answers,settings={}){
 if(!isChemistryEntry(id))return null;
 answers=withChemistryObservations(id,answers,settings);
 const d=answers.details??{};
 let sample=savedChemistryTest(answers,settings);
 const ask=key=>({status:'more',question:key});
 if(id==='CHEM-TEST')return targetedWaterAssessment(id,answers,settings,sample);
 if(isBalanceEntry(id)){
  if(!Object.hasOwn(balanceQuestions.balContact.options,d.balContact))return ask('balContact');
  if(d.balContact!=='none')return {delegate:{id:'PT-009',answers:{...answers,clue:'multiple',details:{...d,products:d.balContact==='mixed'?'mixed':'dose',productDose:d.balContact==='extra'?'extra':'unknown'}}}};
  if(d.waterReviewBalance&&sample)return reviewedBalance(id,answers,settings,sample,{targeted:true});
 }
 if(balanceReading[id]){
  const key=d.chemReading??(Object.hasOwn(waterReadingLabels,d.balFocus)?d.balFocus:balanceReading[id]);
  const explicitlyChlorine=d.chemConcern==='unexpected'||d.chemDpdInterference==='suspected'||d.chemPriorLow===true
   ||chlorineResultQuestions.some(question=>d[question]==='outside');
  if(sample?.confirmedWaterReading===key||!validWaterReading(sample,key)&&!explicitlyChlorine)
   return targetedWaterAssessment(id,answers,settings,sample);
 }
 const highEntry=id==='CHEM-HIGH';
 const doseConcern=highEntry&&['extra','unknown'].includes(d.chemContact);
 if(highEntry){
  if(!valid('chemContact',d))return ask('chemContact');
  if(doseConcern){
   const review=productDoseCheck(id,{...answers,details:{...d,products:'dose',productDose:d.chemContact}},{chlorine:true});
   if(review)return review;
  }
 }
 const wait=chlorineWait(answers,settings.assessmentNow);
 // Even after the steps are complete, the reading has to come from water
 // sampled after the required wait or be confirmed as such for this case.
 const hadSavedReading=Boolean(sample);
 const postWait=highEntry;
 if(postWait){
  const candidate=postWaitCandidate(settings.savedTests,answers,settings.assessmentNow);
  sample=candidate&&(Number.isFinite(wait.until)||candidate.id===d.chlorinePostWaitTest||candidate.id===answers.savedTestId&&d.chemSample==='current')?candidate:null;
 }
 const finished=doseConcern&&d.productDoseReview==='complete';
 const readingNeeded=finished||highEntry&&hadSavedReading?tr('Your chlorine level needs rechecking','Hay que volver a comprobar el nivel de cloro')
  :isBalanceEntry(id)?tr('Your water-test result needs checking','Hay que comprobar el resultado del análisis'):chlorineReadingNeeded;
 const waitCopy=tr('Follow the product’s required wait before taking a sample. Check your free chlorine once the wait ends.','Respeta la espera exigida para el producto antes de tomar una muestra. Mide el cloro libre cuando termine la espera.');
 const recheck=finished?tr('You’ve finished the steps for the product you added. Check your free chlorine again to see if it’s still high.','Has terminado los pasos del producto que añadiste. Vuelve a medir el cloro libre para ver si sigue alto.'):hadSavedReading
  ?tr('Use the saved result if you took the sample after the full wait and the water has not changed. Otherwise, check free chlorine again.','Usa el resultado guardado si tomaste la muestra después de toda la espera y el agua no ha cambiado. Si no, vuelve a medir el cloro libre.')
  :waitCopy;
 const check=(kind,reason,extra={})=>{
  const key=balanceReading[id]&&(d.balFocus&&Object.hasOwn(waterReadingLabels,d.balFocus)?d.balFocus:balanceReading[id]);
  if(key&&d.chemConcern!=='unexpected'&&d.chemDpdInterference!=='suspected'&&d.chemPriorLow!==true
    &&!chlorineResultQuestions.some(question=>d[question]==='outside')){
   const mode=key==='cc'?'paired':stripReadings.includes(key)&&d.chemTestIssue!=='disagree'?'strip':'alternate';
   return readingReview({key,keys:key==='cc'?['fc','tc']:[key],mode,differentTest:d.chemTestIssue==='disagree',freshSample:['changed','procedure','supplies'].includes(d.chemTestIssue)},waterTestSubtitle);
  }
  return finding('test-result-check',readingNeeded,reason,doseConcern?[
  step('chem-save','Check free chlorine and save the reading','Mide el cloro libre y guarda el resultado',
   finished?'Use a test that covers the expected level, or save a usable reading taken after the full wait.':'Once the required wait ends, use a test that covers the expected level. Save the result from that sample.',
   finished?'Usa una prueba que mida el nivel esperado o guarda un resultado válido tomado después de toda la espera.':'Cuando termine la espera, usa una prueba que mida el nivel esperado. Guarda el resultado de esa muestra.',['test-range']),
  testSteps[2],
 ]:testSteps,{
  noDosing:true,needsSavedTest:true,measurementReady:false,requiresRestorationReview:true,stripGuidance:kind,chlorineReadingPending:true,
  chlorineFalseLowWarning:reason===possibleFalseLow||extra.chlorineChartNote===possibleFalseLow,...extra,
  ...(postWait?{chlorinePostWait:true,allowRecentReading:true,status:'stop'}:{}),
  planTitle:tr('Check your chlorine level','Comprueba el nivel de cloro'),
  planSubtitle:highEntry
   ?tr('Confirm the reading before adjusting chlorine.','Confirma el resultado antes de ajustar el cloro.')
   :tr('Get a reliable test result before adding more chlorine.','Obtén un resultado fiable antes de añadir más cloro.'),
 });
 };
 const testHelp=tr('Take a fresh sample. Check the kit’s range, units, read time and expiry date. If you still can’t read the result, try another suitable kit or take the sample to a pool store.','Toma una muestra nueva. Comprueba el rango, la unidad, el tiempo de lectura y la fecha de caducidad del kit. Si aún no puedes leer el resultado, prueba otro kit adecuado o lleva la muestra a una tienda de piscinas.');
 const higherRange=tr('Use a test that can measure above the old kit’s limit. If you cannot confirm it at home, a pool store can test a fresh sample.','Usa una prueba que mida por encima del límite del kit anterior. Si no puedes confirmarlo en casa, una tienda de piscinas puede analizar una muestra nueva.');
 const sampleChanged=tr('Use a fresh sample after the latest change and any required mixing time.','Usa una muestra reciente después del último cambio y del tiempo de mezcla indicado.');
 const method=sample?.testMethod??(sample?.method==='strip'?'strip':d.chemMethod??(sample?.method==='dpd'?'dpd':null));
 const resultQuestion=method==='count'?'chemDropResult':['store','digital'].includes(method)?'chemNumericResult':'chemChlorineResult';
 const testResult=d[resultQuestion],r=sample?.readings??{};
 const outside=d.chlorineRangeNeeded===true||d.chemConcern==='range'||(postWait
  ?chlorineResultQuestions.some(key=>d[key]==='outside'):testResult==='outside');
 const rangeConfirmed=postWait&&sample?.higherRangeConfirmed===true;
 if(postWait&&wait.remaining)return check(outside?'higher':undefined,waitCopy);
 if(postWait&&outside&&!rangeConfirmed)return check('higher',recheck,{chlorineChartNote:chlorineChartEvidence.outside});
 if(postWait&&doseConcern&&(r.fc===0||chlorineResultQuestions.some(key=>d[key]==='lowest'))&&!rangeConfirmed)
  return check('higher',recheck,{chlorineChartNote:possibleFalseLow});
 if(postWait&&!sample&&(doseConcern||Number.isFinite(wait.until)||hadSavedReading))return check(undefined,recheck);

 const policy=sample?diagnose(sample,settings):null;
 const lowReading=testResult==='lowest'||r.fc===0||Number.isFinite(r.fc)&&r.fc<policy?.minimum;
 if(d.chemConcern==='unexpected'||d.chemPriorLow===true&&lowReading||d.chemDpdInterference==='suspected')return check('higher',possibleFalseLow);
 if(outside&&!rangeConfirmed)return check('higher',higherRange,{
  chlorineChartNote:resultQuestion==='chemChlorineResult'?chlorineChartEvidence[testResult]:undefined,
 });
 if(d.chemDpdInterference==='unknown')return check('low',possibleFalseLow);
 if(d.chemSample==='changed'||d.chemTestIssue==='changed')return check('guided',sampleChanged);
 if(d.chemTestIssue==='supplies'||d.chemKit==='expired')return check('guided',tr('Replace expired, damaged, or improperly stored supplies before testing again.','Sustituye el material caducado, dañado o mal guardado antes de repetir el análisis.'));
 if(d.chemTestIssue==='procedure')return check('guided',tr('Take a new sample. Follow the test instructions and read the result at the time on the label.','Toma una muestra nueva. Sigue las instrucciones y lee el resultado en el momento indicado en la etiqueta.'));
 if(d.chemTestIssue==='unreadable')return check('guided',testHelp,{needsAlternateTest:true});
 if(d.chemTestIssue==='unknown'||d.chemKit==='unknown'||d.chemConcern==='unknown'||['unknown','unreadable'].includes(testResult))return check('guided',testHelp,{chlorineChartNote:resultQuestion==='chemChlorineResult'?chlorineChartEvidence[testResult]:undefined});
 if(d.chemConcern==='disagree'||d.chemTestIssue==='disagree')return readingReview(
  {key:'fc',keys:['fc'],mode:'alternate',differentTest:true},waterTestSubtitle);
 if(d.chemConcern==='pair')return check('guided',tr('Check free and total chlorine from the same sample. The total should be at least as high as the free chlorine reading.','Mide cloro libre y total en la misma muestra. El cloro total debe ser igual o mayor que el libre.'));

 if((testResult==='lowest'||r.fc===0)&&!rangeConfirmed&&!valid('chemDpdInterference',d))return ask('chemDpdInterference');
 if(!sample)return check(undefined,postWait?recheck:tr(
  'We need a current free chlorine reading to compare with your pool’s target. Enter the results you already have if the water has not changed and the required mixing time had passed.',
  'Necesitamos un valor actual de cloro libre para compararlo con el objetivo de tu piscina. Introduce los valores que ya tienes si el agua no ha cambiado y ya había pasado el tiempo de mezcla indicado.',
 ),{readingLog:true,allowRecentReading:true,chlorineChartNote:resultQuestion==='chemChlorineResult'?chlorineChartEvidence[testResult]:undefined});
 const taken=Date.parse(sample.sampleAt),now=settings.assessmentNow??Date.now();
 const newest=newestTest(settings.savedTests);
 const fresh=taken<=now&&now-taken<=8*3600000&&(!newest||newest.id===sample.id);
 if(!fresh||sample.hazard&&sample.hazard!=='none'||d.unusableSampleAt&&taken<=Date.parse(d.unusableSampleAt))return check('guided',tr(
  'The selected reading is out of date. Use the latest saved test if it reflects the water now, or test again.',
  'La lectura seleccionada ya no está al día. Usa el último análisis guardado si refleja el agua actual o vuelve a medir.',
 ),{allowRecentReading:true});
 const evidence=freeChlorineEvidence(sample,settings);
 if(!evidence||Number.isFinite(r.tc)&&r.tc<r.fc)return check('guided',tr(
  'We need a readable free chlorine result. If you also measure total chlorine, it should be at least as high as free chlorine.',
  'Necesitamos un valor legible de cloro libre. Si también mides el cloro total, debe ser igual o mayor que el cloro libre.',
 ));
 if(!method&&!['dpd','strip','other'].includes(sample.method))return check('guided',testHelp);
 const {kind}=evidence;
 const isHigh=kind==='high'||kind==='aboveLimit';
 if(!isHigh&&(!evidence.stabilizerKnown||!evidence.valid)){
  if(evidence.stabilizerKnown)return check(undefined,tr(
   'The saved chlorine range conflicts with the minimum for this pool’s stabilizer use. Check your product directions and pool settings.',
   'El rango guardado de cloro no coincide con el mínimo para el uso de estabilizante de esta piscina. Revisa las instrucciones del producto y los ajustes de la piscina.',
  ),{needsProfile:true});
  return check('guided',tr(
   'Confirm whether the pool uses stabilizer (CYA) or stabilized chlorine so we can compare your result with the right range.',
   'Confirma si la piscina usa estabilizante (CYA) o cloro estabilizado para comparar el resultado con el rango correcto.',
  ));
 }
 if(!isHigh&&!(postWait&&kind==='within')&&(!Number.isFinite(r.ph)||r.ph<0||r.ph>14||sample.cyaMode!=='no'&&!Number.isFinite(r.cya)||!['chlorine','salt'].includes(settings.type)))
  return check('guided',tr('Check pH and measure stabilizer (CYA) if it is used or present. Use a current sample before choosing treatment.','Comprueba el pH y mide el estabilizante (CYA) si se usa o está presente. Usa una muestra actual antes de elegir el tratamiento.'));
 if(isHigh&&id!=='CHEM-HIGH')return highChlorineHandoff(answers);
 if(id==='BAL-CC'&&d.balFocus==='cc'&&kind==='low')return {delegate:{id:'CHEM-LOW',answers:{...answers,savedTestId:sample.id}}};
 if(kind==='within'&&sample.method==='dpd'&&policy.cc>.4&&!isBalanceEntry(id))
  return {delegate:{id:'BAL-CC',answers:{...answers,details:{...d,balFocus:'cc'}}}};
 if(!isBalanceEntry(id)){
  const copy=chlorineFindingCopy[kind];
  const title=postWait&&isHigh?chlorineFindingCopy.high.title:copy.title;
  const measured={chlorineEvidence:evidence,savedTestId:sample.id,...(postWait?{chlorinePostWait:true}:{})};
  if(isHigh)return finding('chlorine-high',title,copy.reason,[
   step('chem-feed','Pause chlorine additions','Pausa las adiciones de cloro','Stop adding chlorine by hand. If you use a feeder or salt chlorine generator, follow its manual to reduce or pause output using its normal controls. Leave the feeder closed.','Deja de añadir cloro a mano. Si usas un dosificador o clorador salino, sigue su manual para reducir o pausar la producción con los controles habituales. Deja el dosificador cerrado.'),
   step('chem-retest','Wait, then retest and save the results','Espera, vuelve a medir y guarda los resultados',
    'Keep normal filtration running if the equipment is safe and water is flowing normally. Follow the product label’s mixing and waiting times. Then test free chlorine, total chlorine, and pH with a method that can measure the expected level. Save the results here. For this wait-and-retest plan, leave the water in place and skip neutralizer.',
    'Mantén la filtración normal si el equipo es seguro y el agua circula con normalidad. Respeta los tiempos de mezcla y espera de la etiqueta. Luego mide el cloro libre, el cloro total y el pH con una prueba que mida el nivel esperado. Guarda aquí los resultados. Para este plan de espera y análisis, deja el agua en la piscina y no uses neutralizante.',['test-range','water-tests']),
   step('verify','Review your updated plan','Revisa tu plan actualizado',
    'If chlorine is still above target, keep additions paused and follow the updated plan. Once the reading returns to target, follow your equipment manual to resume your usual chlorine supply. Use Verification to save your progress and check Swim Status separately before swimming.',
    'Si el cloro sigue por encima del objetivo, mantén en pausa las adiciones y sigue el plan actualizado. Cuando vuelva al objetivo, sigue el manual del equipo para reanudar el aporte habitual. Usa Verificación para guardar tu progreso y consulta por separado el Estado de baño antes de bañarte.'),
  ],{...measured,chlorineNext:copy.next,
   planTitle:tr('Bring chlorine back to its target','Devuelve el cloro a su nivel objetivo'),planSubtitle:title,
   planNotice:kind==='aboveLimit'?tr('Keep everyone out of the pool until the water meets the product label’s re-entry limits and Swim Status checks are complete.','Mantén a todos fuera de la piscina hasta que el agua cumpla los límites de baño de la etiqueta y se completen las comprobaciones de Estado de baño.'):undefined,
   status:kind==='aboveLimit'||policy.status==='stop'?'stop':'more',noDosing:true,chlorineReadback:true});
  if(kind==='low'&&id!=='CHEM-LOW')return {delegate:{id:'CHEM-LOW',answers:{...answers,savedTestId:sample.id}}};
  if(kind==='within')return finding('chlorine-recheck',copy.title,postWait?tr('Your latest free chlorine reading is within the range shown below. Check the product’s swimming limits and Swim Status separately before swimming.','El último valor de cloro libre está dentro del rango indicado. Antes de bañarte, comprueba por separado los límites de baño del producto y el estado de baño.'):copy.reason,[progress],
   {...measured,status:policy.status==='stop'?'stop':'more',noDosing:true,chlorineInRange:true,...(id==='CHEM-HIGH'?{chlorineNext:tr('Return your feeder or salt cell to its usual setting as the manual directs. Check free chlorine again after the next normal run.','Vuelve al ajuste habitual del dosificador o clorador según su manual. Mide el cloro libre tras el siguiente ciclo normal.')}:{} )});
 }
 if(!valid('chemDelivery',d)||d.chemDelivery==='profile'&&supplyProblemNeedsDetail(id,answers,settings))return ask('chemDelivery');
 if(!['profile','manual','feeder'].includes(d.chemDelivery)||settings.sanitizerKnown===false||['manual','feeder'].includes(d.chemDelivery)&&settings.type!=='chlorine'){
  const task=tr('Confirm how chlorine is added before choosing a dose','Confirma cómo se añade cloro antes de elegir una dosis');
  const low=id==='CHEM-LOW'?chlorineFindingCopy.low:null;
  return finding('chlorine-profile-check',low?.title??task,
   low?.reason??tr('The chlorine plan needs the correct sanitizer and delivery method.','El plan de cloro necesita el desinfectante y el método de aporte correctos.'),[step('chem-profile','Update your pool profile','Actualiza el perfil de tu piscina','Check whether chlorine comes from liquid or granules you add, a feeder, or a salt system. Correct that setting in Settings, then return to this problem. This prevents a dose for the wrong chlorine system. Do not add chemicals until the fresh test and product label support it.','Comprueba si añades cloro líquido o granulado, si usas un dosificador o un sistema salino. Corrige ese dato en Ajustes y vuelve aquí. Así evitas una dosis para otro sistema. No añadas productos sin un análisis nuevo y las indicaciones de la etiqueta.'),retest,progress],{
    noDosing:true,needsProfile:true,...(low?{status:'stop',chlorineEvidence:evidence,savedTestId:sample.id,planSubtitle:task,chlorineNext:tr('Confirm your chlorine supply before using a dose.','Confirma el aporte de cloro antes de usar una dosis.')}:{}),
   });
 }

 if(!valid('chemSymptom',d))return ask('chemSymptom');
 if(d.chemSymptom!=='none'){
  const target=['growth','green'].includes(d.chemSymptom)?'PT-003':d.chemSymptom==='cloud'?'PT-001':'PT-004';
  return {delegate:{id:target,answers:{...answers,clue:d.chemSymptom==='growth'?'patches':d.chemSymptom==='tint'?'colored':'none',details:{...d,...(d.chemSymptom==='green'?{growthObserved:'no'}:{})}}}};
 }
 if(isBalanceEntry(id))return reviewedBalance(id,answers,settings,sample);
 const lowFinding=chlorineFindingCopy.low;
 const lowEvidence={chlorineEvidence:evidence,savedTestId:sample.id};
 const ph=step('chem-ph','Check pH before adding chlorine','Comprueba el pH antes de añadir cloro','Compare your measured pH with the starting range on the chlorine label. If it needs adjusting, use the pH product’s dose for your pool size. Add it separately, run safe circulation for the label’s mixing time, and retest before adding chlorine.','Compara el pH medido con el rango inicial de la etiqueta del cloro. Si hay que ajustarlo, usa la dosis del producto de pH para tu piscina. Añádelo por separado, haz circular de forma segura el tiempo indicado y vuelve a medir antes de añadir cloro.',['ph']);
 if(r.ph<7||r.ph>7.8)return finding('chlorine-ph-start',lowFinding.title,lowFinding.reason,[ph,retest,progress],{...lowEvidence,chlorineNext:tr('Your plan starts by adjusting pH and retesting before adding chlorine.','Tu plan empieza por ajustar el pH y volver a medir antes de añadir cloro.'),planSubtitle:ph.title,status:'stop',phOnly:true,chlorinePrep:true});
 if(sample.method==='dpd'&&policy.cc>.4){
  // A paired result can point to combined chlorine, with its own label and interference check.
  const combined=balanceAssessment('BAL-CC',{...answers,details:{...d,balFocus:'cc'}},settings,sample);
  if(combined.assessment){
   const assessment={...combined.assessment,chlorineCheckRevision:6,savedTestId:sample.id};
   return {...combined,assessment};
  }
  return combined;
 }
 const repeatCheck=step('chem-repeat','Find what is using up chlorine','Averigua qué consume el cloro',
  'Check the last dose against the bottle strength, pool size and chlorine target. Compare the latest test with the earlier result after the full label wait. Look for new algae, haze or debris. Review pump hours, the feeder or salt system, and stabilizer (CYA). If chlorine falls again, use Update observations to report what changed before repeating treatment.',
  'Comprueba la última dosis según la concentración del envase, el volumen y el objetivo de cloro. Compara el último análisis con el anterior tras toda la espera de la etiqueta. Busca algas nuevas, turbidez o residuos. Revisa las horas de la bomba, el dosificador o clorador y el estabilizante (CYA). Si el cloro vuelve a bajar, indica qué cambió en Actualizar observaciones antes de repetir el tratamiento.',['chlorine-demand','overnight-chlorine','test-range']);
 return finding('chlorine-low',lowFinding.title,lowFinding.reason,[
  ...(d.chemRepeatReview?[repeatCheck]:[]),...lowChlorineSteps(settings.type),progress,
 ],{...lowEvidence,chlorineNext:lowFinding.next,status:'stop',chlorineBoost:true,chlorineVerification:'routine',planTitle:tr('Treatment checklist','Lista de tratamiento'),planSubtitle:lowChlorineTitle,planNotice:d.chemRepeatReview?tr(
  'Keep everyone out while chlorine is low. Start with the checks for why it dropped before adding another dose.',
  'Impide el baño mientras el cloro esté bajo. Antes de añadir otra dosis, empieza por comprobar por qué bajó.',
 ):lowChlorineNotice});
}
const screeningEntries={lowFC:'CHEM-LOW',highFC:'CHEM-HIGH',sample:'CHEM-TEST',ph:'BAL-PH',cc:'BAL-CC',cya:'BAL-CYA',salt:'SALT-LEVEL'};
const balanceScreeningEntries={ta:'BAL-TA',ch:'BAL-CH'};
export function chemistryEntriesForResult(result){
 if(result?.id==='balance'){
  const readings=Array.isArray(result.detail)?result.detail.filter(key=>Object.hasOwn(balanceScreeningEntries,key)):[];
  return readings.length?readings.map(key=>balanceScreeningEntries[key]):['BAL-TA'];
 }
 return Object.hasOwn(screeningEntries,result?.id)?[screeningEntries[result.id]]:[];
}
export const chemistryEntryForResult=result=>chemistryEntriesForResult(result)[0]??null;
export function guidedChemistryRecord(issue,test,now=new Date().toISOString(),selected){
 const entries=chemistryEntriesForResult(test?.result??issue.result);
 const id=selected==null?entries[0]:entries.find(entry=>entry===selected);
 if(!id)throw new Error('NOT_CHEMISTRY_SCREENING');
 const source=structuredClone(issue);for(const k of ['cloudId','cloudRevision','_legacy'])delete source[k];
 const details=id==='CHEM-TEST'&&Number.isFinite(test?.readings?.fc)&&Number.isFinite(test?.readings?.tc)&&test.readings.tc<test.readings.fc
  ?{chemReading:'cc',chemConcern:'pair'}:id==='SALT-LEVEL'?{sgFocus:'salt'}
  :['BAL-TA','BAL-CH'].includes(id)?{balFocus:balanceReading[id]}:{};
 return {id,caseId:issue.cloudId??issue.id,stage:'edit',needsIntake:true,answers:{hazard:test?.hazard??'',bottom:'',flow:'',clue:'',savedTestId:test?.id??issue.latestId,details},checked:[],prep:null,assessment:null,assessmentVersion:21,hold:issue.hold??issue.result.status??'more',openedAt:issue.openedAt??now,updatedAt:now,sourceTestId:test?.id??issue.latestId,sourceChemistry:source};
}
