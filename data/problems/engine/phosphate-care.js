// Copied from Pool-Tonic-Visible-Pool-Problems. Do not edit. Run npm run sync:problems.
import {recentChemistryTest} from './chemistry-care.js';
import {diagnose, limits, number} from './diagnosis.js';

const tr=(en,es)=>({en,'es-ES':es});
const step=(en,es,a,b)=>({title:tr(en,es),body:tr(a,b)});

export const phosphateCopy={
  intro:tr('Save a result you already have. Enter the units and type of phosphate shown on the kit or report.','Guarda un resultado que ya tengas. Introduce las unidades y el tipo de fosfato que indica el kit o el informe.'),
  value:tr('Phosphate reading','Valor de fosfatos'),
  unit:tr('Unit on the report or kit','Unidad en el informe o kit'),
  basis:tr('What does the test report?','¿Qué indica la prueba?'),
  range:tr('Was the result in the test’s range?','¿Estaba el resultado dentro del rango de la prueba?'),
  method:tr('Kit name, pool shop, or lab','Nombre del kit, tienda o laboratorio'),
  sampleAt:tr('When did you take the sample?','¿Cuándo tomaste la muestra?'),
  priorTreatment:tr('I finished the full algae treatment and brushed any visible growth. The pool cleared, then green or mustard algae came back. At the time, chlorine, pH, and stabilizer (CYA) were in range for my pool, and the water flowed normally.','Terminé todo el tratamiento y cepillé las algas visibles. El agua se aclaró y luego volvieron las algas verdes o mostaza. El cloro, el pH y el estabilizante (CYA) estaban en el rango de mi piscina y el agua circulaba bien.'),
  priorBasics:tr('Before the algae came back, free chlorine, pH, and stabilizer (CYA) were in range, and water flowed normally.','Antes de que volvieran las algas, el cloro libre, el pH y el estabilizante (CYA) estaban en rango y el agua circulaba bien.'),
  currentTreatment:tr('I finished the latest algae treatment and waited the full time on the label. The water is clear and I see no algae. I took my latest water test after the wait.','Terminé el último tratamiento y esperé todo el tiempo indicado en la etiqueta. El agua está clara y no veo algas. Hice el último análisis de agua después de la espera.'),
  target:tr('Your documented prevention target in ppb as PO₄','Tu objetivo de prevención documentado en ppb como PO₄'),
  targetSource:tr('Where did you find this target?','¿Dónde encontraste este objetivo?'),
  example:step(
    'Example for regular PHOSfree','Ejemplo para PHOSfree normal',
    'Natural Chemistry says to treat algae first and test phosphate only when chlorine is below 5 ppm. Keep chlorine at your pool’s target. This product calls for 48 hours of filtration, then filter cleaning and a new test. For a D.E. filter, follow the pressure directions on the label.',
    'Natural Chemistry indica tratar primero las algas y medir los fosfatos solo con el cloro por debajo de 5 ppm. Mantén el cloro en el rango de tu piscina. Este producto indica filtrar 48 horas, limpiar el filtro y volver a medir. Si tienes filtro de tierra de diatomeas, sigue las indicaciones de presión de la etiqueta.',
  ),
};

// Keep this measurement separate from the readings that determine Swim Status.
export function normalizePhosphateReading(raw,{now=Date.now()}={}){
  if(!raw)return null;
  const {unit,basis,range}=raw;
  const method=typeof raw.method==='string'?raw.method.trim():'';
  const sampleAt=typeof raw.sampleAt==='string'&&/^\d{4}-\d{2}-\d{2}T/.test(raw.sampleAt)
    ?Date.parse(raw.sampleAt):NaN;
  const value=number(raw.value);
  const ppb=value==null?null:unit==='ppm'?value*1000:value;
  if(!['ppb','ppm'].includes(unit)||!['po4','p','unknown'].includes(basis)
    ||!['in-range','above-range','below-range','unknown'].includes(range)
    ||!method||method.length>120||!Number.isFinite(sampleAt)||sampleAt>now
    ||(range==='in-range'&&value==null)||(value!=null&&(!Number.isFinite(ppb)||ppb<0)))return null;
  return {value,unit,basis,range,method,sampleAt:new Date(sampleAt).toISOString(),
    ppb:range==='in-range'&&basis==='po4'?ppb:null};
}

export function normalizePhosphateTarget(raw){
  const value=number(raw?.verifiedPreventionTargetPpb);
  const source=typeof raw?.targetSource==='string'?raw.targetSource.trim():'';
  return Number.isFinite(value)&&value>=0&&source&&source.length<=120
    ?{verifiedPreventionTargetPpb:value,targetSource:source}:null;
}

const noRecurrence=['first','still','unknown'];

export function confirmedAlgaeRecurrence(details={}){
  return details.algaeRecurrence==='returned'||!noRecurrence.includes(details.algaeRecurrence)
    &&['greenWater','greenPatches','mustard'].includes(details.persistentCloud);
}

const copy={
  info:step('About phosphate','Sobre los fosfatos',
    'Algae can use phosphate to grow. Phosphate does not directly use up chlorine. Save this test if you already have a result.','Las algas pueden usar los fosfatos para crecer. Los fosfatos no consumen cloro de forma directa. Guarda el análisis si ya tienes un resultado.'),
  monitor:step('Phosphate result saved','Resultado de fosfatos guardado',
    'If the water is clear, chlorine is holding, and algae has stayed away, keep your usual water checks. Save this result to compare with a later test.','Si el agua está clara, el cloro se mantiene y las algas no vuelven, sigue con tus análisis habituales. Guarda el resultado para compararlo con otro más adelante.'),
  trend:step('Keep checking the cause of chlorine loss','Sigue buscando la causa de la pérdida de cloro',
    'Compare your chlorine tests. Check the chlorine supply, sunlight, recent swimming or debris, stabilizer, and filtration. If you see algae return after a full treatment, open Growth keeps coming back.','Compara tus análisis de cloro. Revisa el aporte de cloro, el sol, el uso reciente de la piscina o los residuos, el estabilizante y la filtración. Si ves que las algas vuelven tras un tratamiento completo, abre El crecimiento vuelve una y otra vez.'),
  measure:step('An optional phosphate test may help','Un análisis opcional de fosfatos puede ayudar',
    'You can check phosphate now that the algae is gone. Use a dedicated pool test that reports orthophosphate as PO₄, or use a pool store’s test. Check the kit’s range and chlorine limit. Keep chlorine at your pool’s target. Save the result and its units.','Puedes medir los fosfatos ahora que ya no hay algas. Usa un kit para piscinas que mida ortofosfato como PO₄ o el análisis de una tienda de piscinas. Revisa el rango del kit y el límite de cloro. Mantén el cloro en el rango de tu piscina. Guarda el resultado y sus unidades.'),
  savedUnclear:step('Phosphate result saved','Resultado de fosfatos guardado',
    'This result has no exact value as PO₄ to compare. You can keep it in your history.','Este resultado no da un valor exacto como PO₄ para comparar. Puedes guardarlo en tu historial.'),
  confirm:step('Check the report before using this result','Revisa el informe antes de usar este resultado',
    'If you need this number to make a choice, ask for a result as PO₄ from a test that can read your level. A result outside the test range does not give an exact amount.','Si necesitas este valor para decidir, pide un resultado como PO₄ de una prueba que pueda medir tu nivel. Un valor fuera del rango de la prueba no da una cantidad exacta.'),
  fresh:step('Use a result after the treatment wait','Usa un resultado de después de la espera',
    'The saved sample was taken before the full treatment wait had passed. If you want to review phosphate, use a new sample taken after that wait.','Tomaste la muestra guardada antes de que terminara toda la espera del tratamiento. Si quieres revisar los fosfatos, usa una muestra nueva tomada después de esa espera.'),
  target:step('Check for a prevention target for your pool','Busca un objetivo de prevención para tu piscina',
    'Keep your normal pool care. If your product instructions or pool care plan give a target as PO₄, enter it here.','Sigue con el cuidado habitual de tu piscina. Si las instrucciones de tu producto o tu plan de cuidado indican un objetivo como PO₄, introdúcelo aquí.'),
  inTarget:step('Keep your usual pool care','Sigue cuidando la piscina como siempre',
    'The phosphate result is at or below your documented target. Keep checking chlorine, pH, and the return of algae.','El valor de fosfatos está en tu objetivo documentado o por debajo. Sigue midiendo el cloro y el pH y mira si vuelven las algas.'),
  optional:step('Phosphate removal is an optional next step','Bajar los fosfatos es un paso opcional',
    'Your result is above your documented target. If your pool care plan calls for it, a phosphate remover may help keep algae from coming back.','El resultado supera tu objetivo documentado. Si tu plan de cuidado lo indica, un eliminador de fosfatos puede ayudar a evitar que vuelvan las algas.'),
};

const preventionSteps=[
  step('Check your product first','Revisa primero tu producto',
    'Finish algae treatment and any water-balance fixes first. Wait the full time on each label. Check that the exact remover fits your pool size, filter, and current readings. Follow its dose, pump setting, and cleanup steps. Add it by itself.','Termina primero el tratamiento contra las algas y los ajustes del agua. Respeta toda la espera de cada etiqueta. Comprueba que el eliminador sea adecuado para el volumen, el filtro y los valores de tu piscina. Sigue su dosis y sus pasos de bombeo y limpieza. Añádelo por separado.'),
  step('Watch the filter and test again','Vigila el filtro y vuelve a medir',
    'The water may turn cloudy. Check and clean the filter as the label directs. When the wait is over, test phosphate, free chlorine, and pH. Check that flow is normal and you can see the deepest part of the pool. Wait for Swim Status and the label to allow swimming.','El agua puede ponerse turbia. Revisa y limpia el filtro según la etiqueta. Al terminar la espera, mide fosfatos, cloro libre y pH. Comprueba que el caudal sea normal y se vea la parte más profunda. Espera a que lo permitan el Estado del baño y la etiqueta.'),
];

export const phosphateFilterStep=step(
  'Filter the cloud as the product directs','Filtra la turbidez según el producto',
  'Use the pump and filter only if they are safe to run. Follow the exact label for how long to filter and when to clean or backwash. Follow the label if the particles need a different cleanup. Keep everyone out while you cannot see the deepest part of the pool.',
  'Usa la bomba y el filtro solo si es seguro. Sigue la etiqueta para saber cuánto tiempo filtrar y cuándo limpiar o contralavar. Respeta la etiqueta si las partículas necesitan otra limpieza. Impide el baño mientras no se vea la parte más profunda.',
);

export const phosphateVerifyStep=step(
  'Check the water after the label wait','Revisa el agua tras la espera de la etiqueta',
  'When the label wait is over, check that the water is clear and flow is normal. Test free chlorine and pH. Retest phosphate when the product directs if you are tracking it. Check Swim Status before swimming.',
  'Tras la espera de la etiqueta, comprueba que el agua esté clara y el caudal sea normal. Mide el cloro libre y el pH. Si controlas los fosfatos, vuelve a medirlos cuando indique el producto. Revisa el Estado del baño antes de nadar.',
);

function currentWaterPasses(settings,tests,now,treatedAt){
  const comparable=tests.filter(test=>test?.readings&&Number.isFinite(Date.parse(test.sampleAt)));
  const current=recentChemistryTest(comparable,now);
  if(!current||settings.sanitizerKnown===false||current.settings?.type&&current.settings.type!==settings.type)return false;
  if(current.appearance!=='clear'||current.method!=='dpd'||Date.parse(current.sampleAt)<treatedAt)return false;
  const fields=['fc','tc','ph',...(current.cyaMode==='no'&&current.readings.cya==null?[]:['cya'])];
  if(fields.some(key=>!Number.isFinite(current.readings[key])||current.readings[key]<0||current.readings[key]>limits[key]))return false;
  return diagnose(current,settings).status==='ready';
}

function latestPhosphate(record,tests,now){
  return [record?.phosphate,...tests.map(entry=>entry?.phosphate??entry)]
    .map(raw=>normalizePhosphateReading(raw,{now}))
    .filter(Boolean)
    .sort((a,b)=>Date.parse(b.sampleAt)-Date.parse(a.sampleAt))[0]??null;
}

export function phosphateReview(record,settings={},tests=[],{now=Date.now()}={}){
  const assessment=record?.assessment;
  const answers=record?.answers??{};
  const details=answers.details??{};
  const evidence=details.phosphatePrevention??{};
  const reading=latestPhosphate(record,tests,now);
  const advisory=(id,description,{steps=[],canLog=false,canConfirm=false,canSetTarget=false}={})=>
    ({id,title:description.title,body:description.body,reading,steps,canLog,canConfirm,canSetTarget});

  if(!record){
    if(!reading)return advisory('phosphate-info',copy.info,{canLog:true});
    return reading.ppb==null?advisory('phosphate-recheck',copy.savedUnclear,{canLog:true})
      :advisory('phosphate-monitor',copy.monitor,{canLog:true});
  }
  if(!assessment||assessment.safety||assessment.chemicalSource||assessment.requiresSourceClearance
    ||assessment.urgentInterruption||assessment.requiresRestorationReview
    ||assessment.treatmentPrerequisite&&!assessment.treatmentPrerequisite.ready
    ||answers.hazard!=='none')return null;
  if(assessment.id==='chlorine-demand-review')return advisory('phosphate-trend',copy.trend);
  if(assessment.id!=='algae'||!['green','yellow'].includes(assessment.algaeColor)
    ||noRecurrence.includes(details.algaeRecurrence))return null;

  const flow=assessment.treatmentPrerequisite?.ready===true||answers.flow==='normal';
  const loggedDoseAt=Date.parse(record.chlorineDoseAt);
  const labelWaitUntil=Date.parse(details.chlorineWaitUntil);
  const waitEndedAt=Date.parse(evidence.currentTreatmentEndedAt);
  const waitPassed=Number.isFinite(waitEndedAt)&&waitEndedAt<=now
    &&(!Number.isFinite(loggedDoseAt)||waitEndedAt>loggedDoseAt)
    &&(!Number.isFinite(labelWaitUntil)||waitEndedAt>=labelWaitUntil);
  const priorTreatmentComplete=confirmedAlgaeRecurrence(details)
    ?evidence.priorBasicsChecked===true:evidence.priorTreatmentComplete===true;
  const ready=flow&&waitPassed&&currentWaterPasses(settings,tests,now,waitEndedAt)
    &&priorTreatmentComplete&&evidence.currentTreatmentComplete===true;
  if(!ready)return advisory('phosphate-treat-first',copy.info,{canConfirm:true});
  if(!reading)return advisory('phosphate-test',copy.measure,{canLog:true,canConfirm:true});
  if(Date.parse(reading.sampleAt)<waitEndedAt)
    return advisory('phosphate-recheck',copy.fresh,{canLog:true,canConfirm:true});
  if(reading.ppb==null)return advisory('phosphate-recheck',copy.confirm,{canLog:true,canConfirm:true});

  const target=normalizePhosphateTarget(evidence);
  const flags={canLog:true,canConfirm:true,canSetTarget:true};
  if(!target)return advisory('phosphate-target-review',copy.target,flags);
  if(reading.ppb<=target.verifiedPreventionTargetPpb)return advisory('phosphate-monitor',copy.inTarget,flags);
  return advisory('phosphate-prevention',copy.optional,{...flags,steps:preventionSteps});
}
