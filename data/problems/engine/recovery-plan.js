// Copied from Pool-Tonic-Visible-Pool-Problems. Do not edit. Run npm run sync:problems.
import {checkDisinfection,recordedFilterCleanup} from './disinfection.js';
const confirmedMethod=['complete','timed','drain'];

export function normalizeRecoveryPlan(values,scope){
  if(!['flood','sewage'].includes(scope)||values?.recoveryConfirmed!=='on'||!confirmedMethod.includes(values.recoveryMethod))return null;
  const authority=String(values.recoveryAuthority??'').trim().slice(0,160);
  if(authority.length<3)return null;
  if(values.recoveryMethod==='complete')return values.recoverySafe==='on'
    ?{scope,authority,method:'complete',equipmentSafe:true}:null;
  if(scope==='sewage'&&values.recoveryMethod==='drain'&&values.recoveryWaste==='on'&&values.recoverySafe==='on')return {scope,authority,method:'drain',wasteApproved:true,equipmentSafe:true};
  if(values.recoveryMethod!=='timed'||Number(values.recoveryChlorine)!==20||Number(values.recoveryHours)!==28||values.recoveryWaste!=='on'||values.recoverySafe!=='on')return null;
  return {scope,authority,method:'timed',chlorine:20,hours:28,wasteApproved:true,equipmentSafe:true};
}

export function validRecoveryPlan(plan,scope){
  return plan?.scope===scope&&typeof plan.authority==='string'&&plan.authority.trim().length>=3
    &&plan.equipmentSafe===true&&(plan.method==='complete'||plan.wasteApproved===true
      &&(scope==='sewage'&&plan.method==='drain'||plan.method==='timed'&&plan.chlorine===20&&plan.hours===28));
}

export function recoveryPlanForm({id,draft={},lang,escape,allowTimed,allowDrain}){
  const s=(en,es)=>lang==='en'?en:es;
  const selected=key=>draft.recoveryMethod===key?'selected':'';
  const checked=key=>draft[key]==='on'?'checked':'';
  return `<form id="recovery-plan" class="incident-contact-form" data-problem="${escape(id)}" novalidate>
    <label>${s('Who assessed this pool and gave you the cleanup plan?','¿Quién evaluó esta piscina y te dio el plan de limpieza?')}
      <input name="recoveryAuthority" maxlength="160" value="${escape(draft.recoveryAuthority)}">
    </label>
    <label>${s('What does your plan call for?','¿Qué indica tu plan?')}
      <select name="recoveryMethod"><option value="">${s('Choose an option','Elige una opción')}</option>
        <option value="complete" ${selected('complete')}>${s('The cleanup is complete and the provider has cleared the pool','La limpieza terminó y quien la hizo autorizó el uso de la piscina')}</option>
        ${allowTimed?`<option value="timed" ${selected('timed')}>${s('A written plan calls for chlorine treatment in this pool','Un plan escrito indica un tratamiento con cloro en esta piscina')}</option>`:''}
        ${allowDrain?`<option value="drain" ${selected('drain')}>${s('The written plan calls for draining and cleaning this pool','El plan escrito indica vaciar y limpiar esta piscina')}</option>`:''}
      </select>
    </label>
    ${allowTimed?`<div class="context-grid">
      <label>${s('Free chlorine target on the written plan (ppm)','Objetivo de cloro libre del plan escrito (ppm)')}<input name="recoveryChlorine" type="number" inputmode="decimal" value="${escape(draft.recoveryChlorine)}"></label>
      <label>${s('Time on the written plan (hours)','Tiempo indicado en el plan escrito (horas)')}<input name="recoveryHours" type="number" inputmode="decimal" value="${escape(draft.recoveryHours)}"></label>
    </div>`:''}
    ${allowTimed||allowDrain?`<label class="check-row"><input name="recoveryWaste" type="checkbox" ${checked('recoveryWaste')}><span>${s('I have an approved way to collect and dispose of dirty water and filter waste.','Tengo una forma autorizada de recoger y desechar el agua sucia y los residuos del filtro.')}</span></label>`:''}
    <label class="check-row"><input name="recoverySafe" type="checkbox" ${checked('recoverySafe')}><span>${s('The equipment is safe to use. An electrician checked any equipment that flooded.','El equipo se puede usar con seguridad. Un electricista revisó el equipo que se inundó.')}</span></label>
    <label class="check-row"><input name="recoveryConfirmed" type="checkbox" ${checked('recoveryConfirmed')}><span>${s('A qualified cleanup provider or local health authority gave this plan for this pool and what entered it.','Un profesional cualificado o la autoridad sanitaria local dio este plan para esta piscina y para lo que entró en ella.')}</span></label>
    <p class="form-error" role="alert" hidden></p>
    <button type="submit" class="button secondary small">${s('Save cleanup plan','Guarda el plan de limpieza')}</button>
  </form>`;
}

export function guidedRecoveryRecord(issue,test,now=new Date().toISOString()){
  const scope=test?.hazard;
  if(!['flood','sewage'].includes(scope))return null;
  const source=structuredClone(issue);
  for(const key of ['cloudId','cloudRevision','_legacy'])delete source[key];
  return {
    id:'PT-012',caseId:issue.cloudId??issue.id,stage:'assessment',
    answers:{hazard:scope,clue:scope==='flood'?'runoff':'rain',bottom:test.appearance==='opaque'?'no':'unknown',flow:'unknown',
      details:{contaminant:scope}},
    checked:[],assessment:null,assessmentVersion:21,hold:issue.result?.status??'stop',
    openedAt:issue.openedAt??now,updatedAt:now,sourceTestId:test.id,sourceChemistry:source,
  };
}

export function recoveryPlanPending(record,assessment=record.assessment,now=Date.now()){
  if(!assessment?.recoveryPlanScope){
    // A converted or older case has a safety obligation even while its source questions are open.
    return !assessment&&['flood','sewage'].includes(record.answers?.hazard);
  }
  if(!validRecoveryPlan(record.answers?.details?.recoveryPlan,assessment.recoveryPlanScope))return true;
  if(assessment.requiresRestorationReview||record.floodStart?.flowReview)return true;
  if(assessment.disinfection)return (assessment.disinfection.scope==='flood'&&JSON.stringify(record.contactEvidence?.recoveryPlan)!==JSON.stringify(record.answers.details.recoveryPlan))
    ||!checkDisinfection(assessment.disinfection,record.contactEvidence,now).accepted
    ||assessment.disinfection.needsFilter&&!recordedFilterCleanup({...record,assessment});
  if(assessment.sewageStage==='drain')return !assessment.plan.slice(0,-1).every(step=>record.checked?.includes(step.key));
  return false;
}
