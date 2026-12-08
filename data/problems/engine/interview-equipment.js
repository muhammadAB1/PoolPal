// Copied from Pool-Tonic-Visible-Pool-Problems. Do not edit. Run npm run sync:problems.
import {selectedSurfaceSymptom} from './selected-surface-symptom.js';
// Carry a selected symptom forward only on the issue where the owner chose it.
// A delegated issue id can name a general entry point without proving its symptom.
const families = [
  ['htFocus', { 'HEAT-NO':'noheat', 'HEAT-STOPS':'stops', 'HEAT-TEMP':'temp', 'HEAT-ALERT':'alert', 'HEAT-MODE':'mode' }],
  ['clSymptom', { 'CLN-START':'start', 'CLN-SLOW':'slow', 'CLN-STUCK':'stuck', 'CLN-COVERAGE':'coverage', 'CLN-TANGLE':'tangle', 'CLN-DEBRIS':'debris' }],
  ['ctFocus', { 'CTRL-SCHEDULE':'schedule', 'CTRL-CONNECTION':'app', 'CTRL-MODE':'mode', 'CTRL-LIGHTS':'lights' }],
  ['sgFocus', { 'SALT-LOW':'low', 'SALT-ALERT':'alert', 'SALT-LEVEL':'salt', 'SALT-CELL':'cell' }],
  ['ffLook', { 'FLOAT-FOAM':'foam','FLOAT-FILM':'film','FLOAT-DEBRIS':'loose' }],
  ['lossSymptom', { 'LOSS-FILL':'refill' }],
  ['eqFocus', { 'EQ-FLOW':'weak', 'EQ-FILTER-PRESSURE':'pressure', 'EQ-FILTER-RETURN':'material' }],
  ['pumpState', { 'EQ-PUMP-WATER':'prime' }],
];
const entries = new Map(families.flatMap(([key,choices]) =>
  Object.entries(choices).map(([id,value]) => [id,{key,value}])));

export function entryEquipmentFocus(id) {
  if(entries.has(id))return entries.get(id);
  const surface=selectedSurfaceSymptom(id);
  return surface?{key:surface[0],value:surface[1]}:null;
}

const text = (en,es) => ({en,'es-ES':es});

export function reuseEquipmentObservations(id, answers) {
  if (!answers.equipmentEntryId) return answers;
  const details = {...answers.details};
  const focus = answers.equipmentEntryId === id && entryEquipmentFocus(id);
  // The drain route can end immediately. Ask its local hazard question first,
  // since the homeowner may also have seen a shock or unstable ground.
  if (focus && details[focus.key] == null && (id !== 'SAFE-DRAIN' || details.saSafety === 'safe')) {
    details[focus.key] = focus.value;
  }

  const localKey = id.startsWith('HEAT-') ? 'htFlow' : id.startsWith('CLN-') ? 'clPoolFlow' : null;
  let flow = answers.flow;
  if (localKey && !details[localKey]) {
    // "Normal jets" alone does not establish the skimmer level and pump state.
    if (['weak','off'].includes(flow)) details[localKey] = flow;
    else if (flow === 'abnormal' && ['prime','fault'].includes(details.runningPumpState)) {
      details[localKey] = details.runningPumpState;
    }
  }
  const local = details[localKey];
  if (!flow && ['normal','weak','off'].includes(local)) flow = local;
  const pump = (['prime','fault'].includes(local) && local)
    || (id.startsWith('LOSS-') && details.lossPump)
    || (id.startsWith('EQ-') && details.pumpState);
  if (['prime','fault'].includes(pump) && (!flow || flow === 'abnormal')) {
    flow = 'abnormal';
    details.runningPumpState ??= pump;
  } else if (!flow && pump === 'off') {
    flow = 'off';
  } else if (!flow && id.startsWith('EQ-') && details.pumpState === 'running'
      && ['weak','normal'].includes(details.eqFocus)) {
    flow = details.eqFocus;
  }

  if (id.startsWith('LOSS-') && !details.lossPump) {
    if (['fault','prime'].includes(details.runningPumpState)) details.lossPump = details.runningPumpState;
    else if (details.pumpState === 'running') details.lossPump = 'normal';
  }
  if (id.startsWith('EQ-') && details.eqLevel == null && details.lossLevel === 'normal') {
    details.eqLevel = 'normal';
  }
  return {...answers, ...(flow ? {flow} : {}), details};
}

export function equipmentInterviewQuestion(id, key, question, answers) {
  if (!question || !answers?.equipmentEntryId) return question;
  const d = answers.details ?? {};
  if (key === 'htFocus' && d.ctFocus === 'heating') {
    return {...question,label:text('Which heating problem do you see?', '¿Qué problema de calefacción ves?')};
  }
  if (key === 'flow' && (d.lossPump === 'normal' || d.pumpState === 'running')) {
    return {...question,label:text('How did the return jets flow the last time the pump ran?',
      '¿Cómo salía el agua por las boquillas la última vez que funcionó la bomba?')};
  }
  if (key === 'pfSafety' && d.eqSafety === 'dry') {
    return {...question,label:text('Did anyone see sparks or smoke at the pump, or feel a shock?',
      '¿Alguien vio chispas o humo en la bomba, o sintió una descarga?'),
      options:{...question.options,dry:text('No','No'),electrical:text('Yes','Sí')}};
  }
  if (key === 'hazard' && (d.eqSafety === 'dry' || [d.htSafety,d.clSafety,d.sgSafety,d.ctSafety,d.lossSafety,d.sfSafety,d.saSafety].includes('safe'))) {
    const options = {...question.options};
    if (d.clSafety === 'safe') {
      options.drain = text('I now see a broken or missing drain cover',
        'Ahora veo que una tapa de desagüe está rota o falta');
    }
    options.electrical = text('Another electrical hazard near the pool or equipment',
      'Otro peligro eléctrico cerca de la piscina o del equipo');
    return {...question,label:text('Have you noticed any other hazards at the pool?',
      '¿Has notado algún otro peligro en la piscina?'),options};
  }
  if (key === 'pumpState' && id === 'EQ-PUMP-START') {
    return {...question,label:text('When the pump should be on, does it stay off, start and stop, or run?',
      'Cuando debería estar encendida, ¿la bomba sigue apagada, arranca y se para, o funciona?')};
  }
  if (key === 'pumpState' && id === 'EQ-PUMP-NOISE') {
    return {...question,label:text('When you noticed the noise or heat, was the pump still moving water?',
      'Cuando notaste el ruido o el calor, ¿la bomba seguía moviendo agua?')};
  }
  if (key === 'sfFocus' && id === 'SURF-MARK') {
    return {...question,label:text('Does the mark lie flat, form a crust, or come loose?',
      '¿La marca es plana, forma una costra o se desprende?')};
  }
  return question;
}
