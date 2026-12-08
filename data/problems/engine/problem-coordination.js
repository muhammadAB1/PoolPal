// Copied from Pool-Tonic-Visible-Pool-Problems. Do not edit. Run npm run sync:problems.
// Keep the selected problem separate from contributing equipment evidence.
// This module is shared by the browser and the server's clinical bundle.
const tr=(en,es)=>({en,'es-ES':es});
export const diagnosisPriorityRevision=1;
export function pumpObservation(answers){
  // New intake choices are precise. Old `stopped` remains ambiguous and must
  // still ask pumpState; never migrate it into a claim of a failed pump.
  if(answers.flow==='off')return {...answers,details:{...answers.details,pumpState:'off'}};
  if(answers.flow==='abnormal'&&answers.details?.runningPumpState)return {...answers,details:{...answers.details,pumpState:answers.details.runningPumpState}};
  return answers;
}
export const supportIsUrgent=a=>a?.id==='pump-electrical-trip'||a?.id==='pump-check'||a?.id==='filter-damage-stop';
export const supportIsNormal=a=>a?.id==='pump-scheduled';
export const supportReady=(support,answers)=>answers.details?.[support.confirmation?'treatmentRepair':'treatmentFlow']==='normal';
export function equipmentNotice(support){
  if(!support||supportIsNormal(support))return null;
  return tr('Address the circulation problem before adding treatment. If the pump loses water, overheats, or makes unusual noise, keep it off. Do not restart it to answer questions. You can continue assessing the original problem from your earlier observations.',
    'Resuelve el problema de circulación antes de añadir tratamiento. Si la bomba pierde agua, se sobrecalienta o hace ruidos extraños, déjala apagada. No la reinicies para responder. Puedes seguir evaluando el problema original con tus observaciones anteriores.');
}
const flowBody=tr('The timer being off does not mean the pump is broken. Before adding products, use the normal controls and the exact pump manual to run circulation safely. Confirm steady flow at the jets and a full pump chamber. If it will not run normally, update the pump observations before dosing. Follow the treatment label for run time; its mixing or filtering time may be longer than the usual timer setting.',
  'Que el temporizador esté apagado no significa que la bomba esté averiada. Antes de añadir productos, usa los mandos normales y el manual exacto para poner en marcha la circulación con seguridad. Confirma caudal constante en las boquillas y una cámara de bomba llena. Si no funciona con normalidad, actualiza las observaciones antes de dosificar. Respeta el tiempo de mezcla o filtración de la etiqueta, aunque supere el horario habitual.');
export function coordinateProblem(result,{rootId,rootTitle,support},answers){
  if(!support)return result.assessment?{...result,assessment:{...result.assessment,reportedProblem:{id:rootId,title:rootTitle},diagnosisPriorityRevision}}:(['prime','fault'].includes(answers.details?.pumpState)?{...result,immediateNotice:equipmentNotice({})}:result);
  const reportedProblem={id:rootId,title:rootTitle};
  if(!result.assessment)return {...result,equipmentContext:support,immediateNotice:equipmentNotice(support)};
  const a=result.assessment;
  // A genuine urgent hazard interrupts the water assessment, with an explicit
  // route back to the original problem. Normal timer context never does this.
  if(a.safety||supportIsUrgent(support)){
    const resume={key:'resume-primary',title:tr('Return to the original problem after clearance','Vuelve al problema original tras la autorización'),body:tr('This safety issue comes first. It does not explain or clear the original pool problem. Once the equipment is safe, use Update observations on this same issue. Confirm its current flow and continue the original diagnosis and water-treatment plan.',
      'Este peligro se atiende primero. No explica ni resuelve el problema original de la piscina. Cuando el equipo sea seguro, usa Actualizar observaciones en este mismo problema. Confirma el caudal actual y continúa su diagnóstico y tratamiento del agua.')};
    const testResult=rootId==='CHEM-TEST'&&a.id==='pump-check';
    const paragraphs=(...pairs)=>({en:pairs.map(pair=>pair[0]).join(' '),'es-ES':pairs.map(pair=>pair[1]).join(' '),blocks:pairs.map(pair=>({type:'paragraph',text:tr(...pair)}))});
    const returnStep=testResult?{...resume,title:tr('Return to the water-test problem','Vuelve al problema del análisis del agua'),body:paragraphs(
      ['Once the equipment is safe and normal water flow is restored, select **Update observations** on this page.','Cuando el equipo sea seguro y se restablezca el caudal normal, selecciona **Actualizar observaciones** en esta página.'],
      ['Update the pump and water-flow details. Then continue checking the original water-test result and follow any treatment steps provided.','Actualiza los datos de la bomba y el caudal. Luego sigue comprobando el resultado original y sigue los pasos de tratamiento que aparezcan.'],
    )}:resume;
    const steps=a.plan.filter(s=>s.key!=='verify'&&!(testResult&&s.key==='pump-access-return'));
    const finalSteps=a.plan.filter(s=>s.key==='verify');
    return {...result,assessment:{...a,reportedProblem,urgentInterruption:true,requiresRestorationReview:true,diagnosisPriorityRevision,plan:[...steps,returnStep,...finalSteps]}};
  }
  const normal=supportIsNormal(support),ready=supportReady(support,answers);
  if(normal&&a.noDosing&&!a.phOnly&&!a.requiresNormalFlow)return {...result,assessment:{...a,reportedProblem,diagnosisPriorityRevision,normalObservations:[{id:support.id,title:support.title,reason:support.reason}]}};
  const question=support.confirmation?'treatmentRepair':null;
  const requirement=!ready&&question?{requirement:{question,text:support.confirmation}}:{};
  const gate={key:normal?'flow':'equipment-ready',title:normal?tr('Run circulation before adding treatment','Pon en marcha la circulación antes de tratar'):tr('Restore normal circulation','Restablece la circulación normal'),body:normal?flowBody:tr('Finish the equipment checks above before adding products or running filtration. Use Update observations once the water is flowing normally and the equipment is safe. If the equipment needs a qualified check, keep it off until it is cleared for use.',
    'Completa las revisiones del equipo antes de añadir productos o filtrar. Usa Actualizar observaciones cuando el agua circule con normalidad y el equipo sea seguro. Si el equipo necesita una revisión cualificada, déjalo apagado hasta que se autorice su uso.'),...requirement};
  // Retain the exact approved water cards. Equipment work comes first; replace
  // the overlapping general circulation card and keep just one final check.
  const equipmentSteps=normal?[]:support.plan.filter(s=>!['verify','readings','help','flow'].includes(s.key));
  const waterSteps=a.plan.filter(s=>s.key!=='flow');
  const plan=[...equipmentSteps,gate,...waterSteps].filter((s,i,all)=>all.findIndex(other=>other.key===s.key)===i);
  return {...result,status:'stop',assessment:{...a,status:'stop',reportedProblem,diagnosisPriorityRevision,plan,
    requiresChecklist:true,requiresNormalFlow:true,
    requiresRestorationReview:!!a.requiresRestorationReview||!ready,
    noDosing:!!a.noDosing||!ready,
    ...(support.confirmation?{confirmation:a.confirmation?tr(a.confirmation.en+' '+support.confirmation.en,a.confirmation['es-ES']+' '+support.confirmation['es-ES']):support.confirmation}:{}),
    treatmentPrerequisite:{id:support.id,ready,normal,question},
    ...(normal?{normalObservations:[{id:support.id,title:support.title,reason:support.reason}]}:{contributingFindings:[{id:support.id,title:support.title,reason:support.reason,pumpEvidence:support.pumpEvidence}],equipmentNotice:equipmentNotice(support)}),
  }};
}
