// Copied from Pool-Tonic-Visible-Pool-Problems. Do not edit. Run npm run sync:problems.
import {compareFilterPressure,highFilterPressure,lowFilterPressure,stoppedJetFlow} from './filter-flow-guidance.js';
import {weeklyGreenTitle} from './weekly-algae.js';
import {chlorineLimits,chlorineFindingCopy,freeChlorineEvidence} from './free-chlorine-finding.js';
import {lowChlorineSteps} from './low-chlorine-plan.js';
import {accessHazardGuide} from './access-care.js';
import {householdIncidents,incidentGuides,incidentQuestion} from './pool-incidents.js';
import {checkDisinfection} from './disinfection.js';
import {chemicalReactionGuide} from './chemical-reaction.js';
import {wetEquipmentGuide} from './flood-care.js';
import {combined, combinedChlorineReviewThreshold, combinedChlorineStopThreshold} from './combined-chlorine.js';
export {combined} from './combined-chlorine.js';

export const limits = {fc: 50, tc: 50, ph: 14, ta: 1500, ch: 3000, cya: 500, salt: 15000};
export const readingKeys = Object.keys(limits);
export const essential = ['fc', 'tc', 'ph', 'cya'];
export const optionalTargets = ['fc', 'ta', 'ch', 'cya', 'salt'];
export const en = (english, spanish) => ({en: english, 'es-ES': spanish});
export const balanceRetestCopy = en(
  'Follow the mixing and waiting times on the label. Then test the reading you corrected and save the new result.',
  'Respeta los tiempos de mezcla y espera de la etiqueta. Después, vuelve a medir el valor que has corregido y guarda el resultado.'
);

const hazard = (title, confirmation, steps, status='stop') => ({
  title:en(...title), confirmation:en(...confirmation), steps:steps.map(pair=>en(...pair)), status,
});
const electrical=hazard(
  ['Reported electrical hazard','Peligro eléctrico indicado'],
  ['A licensed electrician resolved the original electrical problem.','Un electricista autorizado resolvió el problema eléctrico original.'],
  [
    ['Keep everyone away from the pool and affected equipment. If there is a shock or immediate danger, call emergency services.','Mantén a todos lejos de la piscina y del equipo afectado. Si hay una descarga o un peligro inmediato, llama a emergencias.'],
    ['Have a licensed electrician who works on pools check and resolve the fault. Leave the wiring and equipment untouched.','Pide a un electricista autorizado con experiencia en piscinas que revise y resuelva la avería. No toques el cableado ni el equipo.'],
    ['After the electrical problem is resolved, recheck water clarity and take a fresh water test.','Una vez resuelto el problema eléctrico, comprueba la claridad y haz un análisis nuevo.'],
  ],'professional',
);
const drain=hazard(
  ['Damaged or missing drain cover','Tapa de desagüe dañada o ausente'],
  ['The damaged or missing drain cover was replaced and is secured.','La tapa dañada o ausente se sustituyó y quedó bien sujeta.'],
  [
    ['Close the pool and leave the drain untouched.','Cierra la piscina y no toques el desagüe.'],
    ['Use the drain manufacturer’s instructions to identify the correct replacement cover. Leave the pool closed until the cover is installed and secured.','Consulta las instrucciones del fabricante para identificar la tapa de repuesto correcta. Mantén la piscina cerrada hasta que quede instalada y bien sujeta.'],
    ['After the cover is secured, confirm normal circulation, clear water, and fresh water readings.','Con la tapa bien sujeta, confirma que el agua circula con normalidad, está clara y pasa un análisis reciente.'],
  ],
);
export const poolHazards = {
  access:accessHazardGuide,
  electrical:{
    ...electrical, stepTitles:[en('Keep everyone away from the electrical hazard','Mantén a todos lejos del peligro eléctrico'),en('Have the pool wiring checked','Haz revisar el sistema eléctrico de la piscina'),en('Retest after the electrical fault is repaired','Repite el análisis tras reparar la avería eléctrica')],
  },
  wetEquipment:wetEquipmentGuide,
  drain:{
    ...drain, stepTitles:[en('Close access to the drain','Cierra el acceso al desagüe'),en('Replace the damaged or missing cover','Sustituye la tapa dañada o ausente'),en('Verify the cover, circulation, and water','Verifica la tapa, la circulación y el agua')],
  },
  equipment:{
    ...electrical,
    title:en('Reported electrical or drain hazard','Peligro eléctrico o en el desagüe indicado'),
    confirmation:en('The original electrical problem or drain cover fault was resolved.','El problema eléctrico o el de la tapa del desagüe quedó resuelto.'),
    stepTitles:[en('Close off the affected area','Cierra el acceso a la zona afectada'),en('Repair the wiring or replace the drain cover','Repara el sistema eléctrico o sustituye la tapa del desagüe'),en('Retest after the repair','Repite el análisis tras la reparación')],
    steps:[
      electrical.steps[0],
      en('For an electrical fault, have a licensed pool electrician resolve it. For a damaged or missing drain cover, use the manufacturer’s instructions to identify the correct replacement.','Si hay una avería eléctrica, pide que la resuelva un electricista autorizado con experiencia en piscinas. Si la tapa está dañada o falta, consulta al fabricante para identificar el repuesto correcto.'),
      drain.steps[2],
    ],
  },
  ...incidentGuides(en),
  fumes:chemicalReactionGuide(en),
};

const catalog = {
  visibility: {
    title: en('Poor visibility in the deep end', 'Mala visibilidad en la zona profunda'),
    alternatives: [en('Suspended debris or a filtration problem', 'Suciedad en suspensión o un problema de filtración'), en('Algae or a water-balance problem', 'Algas o un desequilibrio del agua')],
    steps: [
      en('Look at the deep end from the deck in daylight and note where visibility drops off.', 'Mira la zona profunda desde el borde a la luz del día y fíjate dónde se pierde la visibilidad.'),
      en('Test with a fresh sample. Observe return flow and the filter gauge from the outside.', 'Analiza agua recién cogida. Observa el caudal y el manómetro del filtro desde fuera.'),
      en('Check the water level and visible skimmer debris. Recheck water clarity and chemistry after correcting any confirmed problem.', 'Comprueba el nivel y si hay residuos visibles en el skimmer. Revisa la claridad y los valores después de corregir el problema confirmado.')
    ]
  },
  treatment: {
    title: en('A treatment waiting period is active', 'Hay un plazo de espera tras un tratamiento'),
    steps: [
      en('Check the product label for the full waiting period and note when it ends.', 'Consulta el plazo completo de la etiqueta y anota cuándo termina.'),
      en('Use the product’s required circulation time. For algae cleanup, the usual checkpoint is 24–48 hours; ordinary storm cleanup uses 12–24 hours.', 'Completa el tiempo de circulación del producto. Para algas, el periodo habitual es de 24–48 horas; para una tormenta normal, de 12–24 horas.'),
      en('After the wait, take new chlorine and pH readings and confirm the water is clear.', 'Cuando termine la espera, vuelve a medir el cloro y el pH y confirma que el agua está clara.')
    ]
  },
  sample: {
    title: en('Chlorine readings conflict', 'Los valores de cloro no cuadran'),
    alternatives: [en('Strip resolution or color timing', 'Resolución de la tira o tiempo de lectura'), en('Expired reagents or a sampling error', 'Reactivos caducados o un error de muestreo')],
    steps: [
      en('Check that the free and total readings are in the right fields and both are in ppm.', 'Comprueba que el cloro libre y el total están en sus campos y ambos en ppm.'),
      en('Use fresh reagents and repeat both tests on the same fresh sample with a DPD kit.', 'Usa reactivos en buen estado y repite ambas pruebas con el mismo agua recién cogida y un kit DPD.'),
      en('Wait for a consistent pair before deciding whether the pool needs treatment.', 'Espera a tener dos valores coherentes antes de decidir si hace falta tratar el agua.')
    ]
  },
  lowFC: {
    title: chlorineFindingCopy.low.title,
    alternatives: [en('Sun, debris, or swimmer load used up chlorine', 'El sol, la suciedad o los bañistas consumieron el cloro'), en('Chlorine feed or salt-cell output fell', 'Bajó la aportación de cloro o la producción de la célula')],
    steps: lowChlorineSteps().map(step=>({...step.body,infoCards:step.infoCards}))
  },
  highFC: {
    title: chlorineFindingCopy.high.title,
    alternatives: [en('A recent chlorine addition or higher feed setting', 'Una adición reciente de cloro o un ajuste alto del dosificador'), en('The kit is outside its test range', 'El kit está fuera de su rango de medida')],
    steps: [
      en('Check the most recent product label and when you added it.', 'Revisa la etiqueta del último producto y cuándo lo añadiste.'),
      en('Verify the reading with a fresh sample and a kit that covers the expected range.', 'Confirma el resultado con una muestra nueva y un kit que cubra el rango esperado.'),
      en('Pause manual chlorine additions and reduce or pause the feeder or salt-cell output while free chlorine is above your target. Retest before adding more chlorine.', 'Pausa las adiciones manuales y reduce o pausa el dosificador o el clorador mientras el cloro supere tu objetivo. Vuelve a medir antes de añadir más.'),
      en('Wait until the label allows re-entry and verify chlorine and pH again.', 'Espera a que la etiqueta permita el baño y vuelve a comprobar cloro y pH.')
    ]
  },
  ph: {
    title: en('pH is outside the screening range', 'El pH está fuera del intervalo de referencia'),
    alternatives: [en('Alkalinity is contributing to pH drift', 'La alcalinidad favorece cambios de pH'), en('A recent treatment, refill, or aeration changed pH', 'Un tratamiento, un aporte de agua o la aireación cambió el pH')],
    verify: ['ta'],
    steps: [
      en('Confirm pH with a fresh test.', 'Confirma el pH con un análisis nuevo.'),
      en('Measure alkalinity and check your recent treatment log.', 'Mide la alcalinidad y revisa los tratamientos recientes.'),
      en('Choose a compatible pH increaser or reducer based on the confirmed reading. Follow the product label for your pool volume and keep products separate.', 'Según el valor confirmado, elige un producto compatible para subir o bajar el pH. Sigue la etiqueta para el volumen de tu piscina y mantén los productos separados.'),
      balanceRetestCopy
    ]
  },
  cc: {
    title: en('Combined chlorine needs checking', 'Hay que comprobar el cloro combinado'),
    alternatives: [en('Organic load from swimmers or debris', 'Carga orgánica de bañistas o suciedad'), en('A coarse strip reading or expired reagents', 'Una tira poco precisa o reactivos caducados')],
    steps: [
      en('Measure free and total chlorine from a fresh sample with a suitable DPD kit. Look up its ppm per drop or the gap between marks. Repeat a small difference before choosing a product.', 'Mide el cloro libre y el total en una muestra nueva con un kit DPD adecuado. Busca los ppm por gota o la diferencia entre marcas. Si la diferencia es pequeña, repite la prueba antes de elegir un producto.'),
      en('Skim loose debris and check flow. For an indoor pool, bring in fresh outdoor air and vent the pool air outside. Move to fresh air if you feel irritation.', 'Retira los residuos sueltos y revisa el caudal. En una piscina cubierta, deja entrar aire fresco y expulsa fuera el aire de la piscina. Sal al aire libre si notas molestias.'),
      en('If combined chlorine is still high, review the label of a treatment intended for combined chlorine and compatible with your pool. Follow the amount and waiting period on the label.', 'Si el cloro combinado sigue alto, revisa la etiqueta de un producto indicado para ese problema y compatible con tu piscina. Sigue la cantidad y el plazo de la etiqueta.'),
      en('Retest free and total chlorine and pH after treatment and any label waiting period.', 'Vuelve a medir cloro libre, cloro total y pH tras el tratamiento y el plazo de la etiqueta.')
    ]
  },
  green: {
    title: weeklyGreenTitle,
    steps: [
      en('Continue diagnosis. First check whether you can see clearly through the green water. Then check for growth on the walls, steps, or floor. Your saved readings carry over.', 'Continúa el diagnóstico. Primero comprueba si se ve bien a través del agua verde. Luego busca crecimiento en las paredes, los escalones o el fondo. Tus resultados se conservan.')
    ]
  },
  cloud: {
    title: en('Cloudiness may be related to filtration', 'La turbidez puede deberse a la filtración'),
    alternatives: [en('Fine debris or air bubbles', 'Partículas finas o burbujas'), en('Water balance or early algae growth', 'Desequilibrio del agua o inicio de algas')],
    verify: ['ta','ch'],
    steps: [
      {...compareFilterPressure,infoCards:['filter-reading']},
      stoppedJetFlow,
      {...highFilterPressure,infoCards:['filter-reading']},
      {...lowFilterPressure,infoCards:['normal-water-level','which-basket']},
      en('If the gauge seems stuck, the pressure is unknown, or the jets stay weak, open Troubleshoot weak return jets. Once flow is normal, recheck clarity and test chlorine, pH, alkalinity, and calcium before you choose a product.',
         'Si el manómetro parece atascado, no conoces la presión o los chorros siguen débiles, abre Revisar el caudal de las boquillas. Cuando el caudal sea normal, revisa la claridad y mide cloro, pH, alcalinidad y calcio antes de elegir un producto.')
    ]
  },
  cya: {
    title: en('Stabilizer needs review', 'Hay que revisar el estabilizante'),
    alternatives: [en('Stabilized tablets added CYA over time', 'Las pastillas estabilizadas acumularon CYA'), en('A refill or test-method limitation affected the reading', 'Un aporte de agua o una limitación del kit afectó el resultado')],
    steps: [
      en('Confirm CYA with a fresh sample and a kit that covers the observed range.', 'Confirma el CYA con una muestra nueva y un kit que cubra el rango observado.'),
      en('Check chlorine product ingredients for dichlor or trichlor and compare with your pool’s target.', 'Busca dicloro o tricloro en los ingredientes y compara el resultado con el objetivo de tu piscina.'),
      en('If CYA is low, follow the label of a stabilizer compatible with your pool. If it is high, check your pool’s water-replacement instructions and local discharge rules before removing water.', 'Si el CYA está bajo, sigue la etiqueta de un estabilizante compatible. Si está alto, consulta las instrucciones de renovación de agua de tu piscina y las normas locales de vertido antes de sacar agua.'),
      en('After a correction, follow the applicable mixing and waiting instructions. Then retest CYA and free chlorine and save the new results.', 'Después de la corrección, sigue las instrucciones de mezcla y espera que correspondan. Vuelve a medir el CYA y el cloro libre y guarda los resultados.')
    ]
  },
  salt: {
    title: en('Salt reading needs checking', 'Hay que revisar la lectura de sal'),
    verify: ['salt'],
    steps: [
      en('Confirm salinity using a separate water test in ppm.', 'Confirma la salinidad con un análisis independiente en ppm.'),
      en('Look up your exact generator model and compare its target range and alerts.', 'Busca el modelo exacto del clorador y compara el intervalo y los avisos.'),
      en('Continue diagnosis to check mixing and flow before changing the salt level.', 'Continúa el diagnóstico para revisar la mezcla y el caudal antes de cambiar el nivel de sal.')
    ]
  },
  balance: {
    title: en('A water-balance reading is outside your target', 'Un valor de equilibrio está fuera de tu objetivo'),
    alternatives: [en('Fill water differs from your pool water', 'El agua de llenado difiere del agua de la piscina'), en('A recent product or refill shifted the balance', 'Un producto reciente o un aporte de agua cambió el equilibrio')],
    verify: ['ta','ch'],
    steps: [
      en('Repeat the outlying test and compare it with the guidance for your pool surface and equipment.', 'Repite el análisis fuera de rango y compáralo con las indicaciones del revestimiento y el equipo.'),
      en('Review pH and your recent additions before making one adjustment following the relevant product label.', 'Revisa el pH y las adiciones recientes antes de hacer un único ajuste según la etiqueta correspondiente.'),
      balanceRetestCopy
    ]
  },
  incomplete: {
    title: en('The latest check is incomplete', 'La última comprobación está incompleta'),
    steps: [
      en('Fill in the missing observations or readings shown below.', 'Completa las observaciones o los valores indicados abajo.'),
      en('Use a fresh sample and a DPD kit for chlorine. Read each test at the time your kit specifies.', 'Usa una muestra nueva y un kit DPD para el cloro. Lee cada prueba en el momento que indique el kit.'),
      en('Record the new results and check Swim status again.', 'Anota los nuevos valores y vuelve a consultar el estado del baño.')
    ]
  },
  ready: {
    title: en('Current readings pass the screening checks', 'Los valores actuales superan las comprobaciones'),
    steps: [
      en('Keep your usual circulation and cleaning routine.', 'Mantén tu rutina habitual de depuración y limpieza.'),
      en('Check water clarity and use current chlorine and pH readings before swimming.', 'Comprueba la claridad y usa mediciones recientes de cloro y pH antes del baño.'),
      en('Add a check after heavy use, a storm, or a treatment and keep your weekly care day.', 'Haz una comprobación extra tras mucho uso, una tormenta o un tratamiento y mantén tu día semanal.')
    ]
  }
};

export function number(raw) {
  if (raw === undefined || raw === null || raw === '') return null;
  const value = String(raw).trim().replace(',', '.');
  return /^\d+(\.\d+)?$|^\.\d+$/.test(value) ? Number(value) : NaN;
}

export function collectReadings(form, type) {
  const readings = {};
  const invalid = [];
  for (const key of readingKeys) {
    if (key === 'salt' && type !== 'salt') continue;
    readings[key] = number(form[key]);
    if (readings[key] !== null && (!Number.isFinite(readings[key]) || readings[key] < 0 || readings[key] > limits[key])) invalid.push(key);
  }
  return {readings, invalid};
}

export function diagnose(entry, settings) {
  const {readings:r, appearance, hazard, method, cyaMode} = entry;
  const cc = combined(r.fc,r.tc);
  const chlorine=chlorineLimits(entry,settings);
  const {stabilizerKnown:knownCya,minimum:minimumKnown,swimmingMax:cap}=chlorine;
  const chlorineEvidence=freeChlorineEvidence(entry,settings);
  const missing = essential.filter(key => r[key] == null && !(key === 'cya' && cyaMode === 'no'));
  const conflicts = r.tc != null && r.fc != null && r.tc < r.fc;
  const ranges = settings.ranges ?? {};
  const rangeOutside = key => {
    const [min,max] = ranges[key] ?? [];
    return r[key] != null && ((min != null && r[key] < min) || (max != null && r[key] > max));
  };
  const candidates = [];
  const add = (condition,id,status,detail) => { if(condition) candidates.push({id,status,detail}); };
  const reportedIncident=householdIncidents.has(hazard);
  const reportedHazard=Object.hasOwn(poolHazards,hazard)?(reportedIncident?incidentGuides(en,entry)[hazard]:poolHazards[hazard]):null;
  add(reportedHazard, 'hazard',reportedHazard?.status);
  add(appearance === 'opaque', 'visibility','stop');
  add(hazard === 'treatment', 'treatment','stop');
  add((chlorineEvidence?.kind==='low'||r.fc!=null&&r.fc<(chlorine.stabilized?2:1))&&!conflicts,'lowFC','stop',chlorineEvidence?.kind==='low'?minimumKnown:chlorine.stabilized?2:1);
  add(Number.isFinite(r.fc)&&r.fc>cap&&!conflicts,'highFC','stop',cap);
  add(r.ph != null && (r.ph < 7 || r.ph > 7.8),'ph','stop');
  add(cc != null && cc > combinedChlorineStopThreshold && method === 'dpd','cc','stop',cc);
  add(chlorineEvidence?.kind==='high'&&!conflicts,'highFC','more',chlorine.maximum);
  add(conflicts,'sample','more');
  add(r.fc != null&&chlorineEvidence?.kind==='check'&&(!chlorine.valid||r.fc<minimumKnown)&&!conflicts,'incomplete','more');
  add(appearance === 'green','green','more');
  add(appearance === 'haze','cloud','more');
  add(r.cya > 100 || rangeOutside('cya'),'cya','more',r.cya);
  add(settings.type === 'salt' && (r.salt == null || !ranges.salt || rangeOutside('salt')),'salt','more',r.salt);
  const balanceReadings=['ta','ch'].filter(rangeOutside);
  add(balanceReadings.length,'balance','more',balanceReadings);
  add(cc != null && cc > combinedChlorineReviewThreshold,'cc','more',cc);
  add(missing.length || !knownCya || appearance !== 'clear' || hazard !== 'none' || method !== 'dpd','incomplete','more');
  const primary = candidates[0] ?? {id:'ready',status:'ready'};
  const definition = primary.id==='hazard'?reportedHazard:catalog[primary.id];
  const title = primary.id==='highFC'&&chlorineEvidence?.kind==='aboveLimit'?chlorineFindingCopy.aboveLimit.title
    :primary.id==='balance'&&balanceReadings.length===1
      ?balanceReadings[0]==='ta'?en('Alkalinity needs checking','Hay que revisar la alcalinidad'):en('Calcium hardness needs checking','Hay que revisar la dureza cálcica')
      :definition.title;
  const secondary = candidates.filter((item,index,list) => item.id !== primary.id && item.id !== 'incomplete' && list.findIndex(x=>x.id===item.id)===index).map(item=>catalog[item.id].title);
  const alternatives = [...secondary,...(definition.alternatives??[])].slice(0,2);
  const verify = [...new Set([...essential.filter(key=>key!=='cya' || cyaMode!=='no' || r.cya>0),...(definition.verify??[]),...(settings.type==='salt'?['salt']:[])])];
  let treatmentSteps=definition.steps;
  if(primary.id==='lowFC')treatmentSteps=lowChlorineSteps(settings.sanitizerKnown===false?undefined:settings.type).map(step=>({...step.body,infoCards:step.infoCards}));
  return {...primary,...(definition.accessCare?{accessCare:true}:{}),...(definition.accessCare||definition.noDosing?{noDosing:true}:{}), title, ...(['lowFC','highFC','ready'].includes(primary.id)&&chlorineEvidence?.kind!=='check'?{chlorineEvidence}:{}), clearance:definition.confirmation, contactMinutes:definition.contactMinutes, disinfection:definition.requiresFloodPlan?undefined:definition.disinfection, chemicalSource:!!definition.chemicalSource,requiresSourceClearance:!!definition.requiresSourceClearance,requiresRestorationReview:!!definition.requiresRestorationReview, requiresFloodPlan:!!definition.requiresFloodPlan, requiresSewagePlan:definition.sewageStage==='prepare', steps:treatmentSteps, alternatives, verify, cc, minimum:minimumKnown, cap, missing,
    ...(reportedIncident?{cleanupScope:definition.cleanupScope,cleanupNote:definition.cleanupNote,incidentQuestion:incidentQuestion(hazard,entry)}:{})};
}

export function followUpNeeds(result,original,entry) {
  const missing = original.verify.filter(key => entry.readings[key] == null);
  const contactPassed=checkDisinfection(original.disinfection,entry.contactEvidence,Date.now(),entry.sampleAt).accepted;
  const spaWaterReady=original.disinfection?.scope!=='spa-stool'||entry.readings.fc>=3&&entry.readings.ph>=7&&entry.readings.ph<=7.8;
  return { missing, accepted: (!original.requiresRestorationReview||original.requiresSewagePlan&&entry.sewagePlanCompleted===true||original.requiresFloodPlan&&entry.floodPlanCompleted===true) && (!original.requiresSourceClearance||entry.sourceCleared===true) && contactPassed && spaWaterReady && (!original.requiresFloodPlan||entry.floodPlanCompleted===true) && (!original.requiresSewagePlan||entry.sewagePlanCompleted===true) && result.id === 'ready' && missing.length === 0 && (!original.clearance && original.status !== 'professional' || entry.proCleared === true) };
}
