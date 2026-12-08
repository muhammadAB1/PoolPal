// Copied from Pool-Tonic-Visible-Pool-Problems. Do not edit. Run npm run sync:problems.
import {cleanerEquipmentLabel,cleanerPartModel,readCleanerReference,savedCleanerReference} from './cleaner-reference.js';
import {cleanerReferenceFields} from './cleaner-reference-fields.js';
import {searchableInput} from './searchable-input.js';
import {heaterReferenceFields} from './heater-reference-fields.js';
import {saveHeaterReference,savedHeaterReference} from './heater-reference.js';
const text=(name,en,es)=>({name,label:[en,es],type:'text'});
const number=(name,en,es,min,max)=>({...text(name,en,es),type:'number',min,max});
const date=(name,en,es)=>({...text(name,en,es),type:'datetime-local'});
const choice=(name,en,es,options)=>({...text(name,en,es),type:'select',options});
const bodies=[['pool','Pool','Piscina'],['spa','Spa','Spa']];
const model={control:text('automationModel','Controller or timer brand and model','Marca y modelo del mando o temporizador'),
 lights:text('lightModel','Light brand and model','Marca y modelo de la luz')};
const lightCount=choice('fixtureScope','Which lights changed?','¿Qué luces cambiaron?',[
 ['one','One light','Una luz'],['some','Several lights','Varias luces'],['all','All lights','Todas las luces'],['unknown','I could not tell','No pude saberlo'],
]);
const tempUnits=choice('tempUnit','Temperature unit','Unidad de temperatura',[['F','°F','°F'],['C','°C','°C']]);
const flowUnits=choice('flowUnit','Unit in the cleaner guide','Unidad en el manual del limpiafondos',[
 ['marks','Gauge mark or range','Marca o intervalo del medidor'],['rpm','Wheel turns per minute','Vueltas de la rueda por minuto'],
]);
const cleanerPartFinding=choice('cleanerPartFinding','What did you see on the cleaner?','¿Qué viste en el limpiafondos?',[
 ['collector','A bag or filter panel is torn or missing','Una bolsa o panel filtrante está roto o falta'],
 ['fineDirt','Fine dirt passes through a clean, fitted filter or bag','Pasa suciedad fina por un filtro o una bolsa limpios y bien puestos'],
 ['hose','A hose section is split or stays kinked','Un tramo de manguera está rajado o sigue doblado'],
 ['connector','The clip at the cleaner end is broken','El clip de unión al limpiafondos está roto'],
 ['swivel','A hose swivel leaks or will not turn','Una unión giratoria pierde agua o no gira'],
 ['track','A track is torn or worn out','Una oruga está rota o gastada'],
 ['leaves','Leaves keep clogging the hose after I clear it','Las hojas vuelven a atascar la manguera después de limpiarla'],
 ['none','I have not found a part that needs attention','Aún no he encontrado una pieza que necesite atención'],
]);
const isCleanerObservation=kind=>kind?.startsWith('cleaner');
const fields={
 cleanerStart:[text('charge','What the battery or power light showed','Qué mostró la luz de batería o alimentación'),
  text('cycle','Selected cleaning cycle','Ciclo de limpieza elegido'),number('delay','Startup wait in the guide (minutes)','Espera de arranque del manual (minutos)',0,1440)],
 cleanerSlow:[flowUnits,text('makerTarget','Normal reading from the exact guide','Lectura normal del manual exacto'),text('measured','What your check showed','Qué mostró tu comprobación')],
 cleanerCoverage:[choice('missedArea','Area it misses','Zona que no limpia',[
  ['floor','Floor','Fondo'],['walls','Walls','Paredes'],['steps','Steps','Escalones'],['waterline','Waterline','Línea del agua'],
 ]),text('supported','Areas this model should clean, per the guide','Zonas que debe limpiar este modelo, según el manual')],
 cleanerOther:[],
 cleanerIdentify:[],
 heatRun:[number('pumpSpeed','Normal heating pump speed (RPM, if shown)','Velocidad habitual al calentar (RPM, si aparece)',100,12000),
  choice('body','Water checked','Agua que mediste',bodies),tempUnits,date('at','When the run started','Cuándo empezó el ciclo'),
  number('before','Temperature at the start','Temperatura al empezar',-20,160),number('after','Temperature at the end','Temperatura al terminar',-20,160),
  number('minutes','Minutes before the run ended','Minutos hasta el final del ciclo',0,10080)],
 heatTemp:[choice('body','Water measured','Agua que mediste',bodies),tempUnits,
  date('at','When you took the first pair','Cuándo tomaste las primeras lecturas'),number('display','Display reading','Lectura en pantalla',-20,160),number('thermometer','Thermometer reading','Lectura del termómetro',-20,160),
  date('repeatAt','When you repeated the check','Cuándo repetiste la comprobación'),number('repeatDisplay','Second display reading','Segunda lectura en pantalla',-20,160),number('repeatThermometer','Second thermometer reading','Segunda lectura del termómetro',-20,160)],
 heatMode:[choice('requested','Mode you requested','Modo que elegiste',bodies),choice('display','Mode the control showed','Modo que mostró el mando',bodies),
  choice('heated','Water that actually warmed','Agua que se calentó',[
   ...bodies,['both','Both','Ambas'],['neither','Neither','Ninguna'],['unknown','I could not tell','No pude saberlo'],
  ])],
 heatAlert:[],
 controlSchedule:[model.control,text('device','Equipment on this schedule','Equipo de este horario'),date('expected','Expected next start (local date and time)','Próximo arranque previsto (fecha y hora local)'),
  date('actual','Actual start (local date and time)','Arranque real (fecha y hora local)'),
  choice('outcome','What happened at the expected time?','¿Qué pasó a la hora prevista?',[
   ['pending','I have not seen the next run yet','Aún no he visto el próximo ciclo'],['normal','It ran as scheduled','Funcionó a la hora prevista'],
   ['missed','It did not run as scheduled','No funcionó a la hora prevista'],
  ])],
 controlLights:[model.lights,lightCount],
};

function observationKind(record){
 const d=record.answers?.details??{};
 if(record.assessment?.equipmentEntry&&!record.assessment?.heating)return null;
 if(record.assessment?.cleaner&&d.clType){
  if(d.clType==='unknown')return 'cleanerIdentify';
  if(d.clSymptom==='slow'&&['pressure','suction'].includes(d.clType))return 'cleanerSlow';
  if(d.clSymptom==='start')return 'cleanerStart';
  return d.clSymptom==='coverage'?'cleanerCoverage':'cleanerOther';
 }
 if(record.assessment?.heating){
  if(record.id==='HEAT-ALERT'||d.htState==='alert'||d.htFocus==='alert'||d.htProgress==='code'||d.htOwnerResult==='alert')return 'heatAlert';
  if(d.htFocus==='mode')return 'heatMode';
  if(d.htFocus==='temp'||d.htState==='target')return 'heatTemp';
  return 'heatRun';
 }
 if(record.assessment?.controls){
  if(d.ctFocus==='schedule')return 'controlSchedule';
  if(d.ctFocus==='lights')return 'controlLights';
 }
 return null;
}

function keyFor(kind){
 return kind.startsWith('cleaner')?'cleaner':kind.startsWith('heat')?'heat':kind==='controlLights'?'lights':'control';
}
function savedDevice(record,settings,kind){
 const d=record.answers?.details??{};
 const deviceClass=kind.startsWith('cleaner')?d.clType:kind.startsWith('heat')?d.htType:d.ctType;
 return settings?.deviceProfile?.[keyFor(kind)+':'+(deviceClass??'unknown')]??{};
}
export function cleanerProductObservation(record,settings) {
 const kind=record&&observationKind(record);
 if(!isCleanerObservation(kind))return {};
 const saved=record.answers.deviceObservations?.[kind];
 return {
  model:cleanerPartModel(record.answers.equipment,savedDevice(record,settings,kind)),
  part:saved?.cleanerPartFinding,
 };
}

export function heaterGuideModel(record,settings){
 return record.assessment?.heating?record.answers.equipment?.heaterModel||savedDevice(record,settings,'heatAlert').heaterModel:'';
}
function valueFor(field,value){
 if(typeof value!=='string')return '';
 const clean=value.trim().slice(0,160);
 if(!clean)return '';
 if(field.options)return field.options.some(([id])=>id===clean)?clean:'';
 if(field.type==='number')return Number.isFinite(Number(clean))&&Number(clean)>=field.min&&Number(clean)<=field.max?clean:'';
 if(field.type==='datetime-local')return /^\d{4}-\d\d-\d\dT\d\d:\d\d$/.test(clean)&&Number.isFinite(Date.parse(clean))?clean:'';
 return clean;
}

export function saveDeviceObservation(record,settings,values){
 const kind=observationKind(record);
 if(!kind)return false;
 const cleaner=isCleanerObservation(kind);
 const observationFields=cleaner&&kind!=='cleanerIdentify'?[...fields[kind],cleanerPartFinding]:fields[kind];
 const entries=observationFields.map(field=>[field.name,valueFor(field,values[field.name])]);
 if(kind==='cleanerSlow'&&record.answers.details.clType==='suction'&&values.flowUnit==='rpm')return false;
 const saved=Object.fromEntries(entries.filter(([,value])=>value));
 const heater=kind.startsWith('heat');
 const cleanerProfile=cleaner?savedDevice(record,settings,kind):null;
 if(cleaner&&Object.hasOwn(values,'brandText')){
  const equipment=record.answers.equipment??{};
  const prior=savedCleanerReference(equipment,cleanerProfile);
  const reference=readCleanerReference(values);
  const returningLegacyModel=!equipment.cleanerReference&&!cleanerProfile.cleanerReference
    &&prior.modelText&&prior.modelText===reference.modelText&&!reference.brandText&&!reference.modelId;
  record.answers.equipment={...equipment,cleanerModel:cleanerEquipmentLabel(reference),
   ...(returningLegacyModel?{}:{cleanerReference:reference})};
  if(reference.modelId!==prior.modelId||reference.modelText!==prior.modelText||reference.brandText!==prior.brandText){
   // A finding for the old equipment must not reappear if the issue changes branches.
   for(const [key,previous] of Object.entries(record.answers.deviceObservations??{})){
    if(isCleanerObservation(key)&&key!==kind&&previous.cleanerPartFinding){
     const {cleanerPartFinding:oldPart,...rest}=previous;
     record.answers.deviceObservations[key]=rest;
    }
   }
  }
 }else if(cleaner&&Object.hasOwn(values,'cleanerModel')){
  record.answers.equipment={...record.answers.equipment,cleanerModel:valueFor({},values.cleanerModel)};
  delete record.answers.equipment.cleanerReference;
 }
 if(heater&&(Object.hasOwn(values,'brandText')||Object.hasOwn(values,'heaterModel'))){
  const submitted=Object.hasOwn(values,'brandText')?values:{modelText:values.heaterModel,modelId:'',
    ...(Object.hasOwn(values,'equipmentMessage')?{messageText:values.equipmentMessage,messageId:''}:{})};
  const prior=savedHeaterReference(record.answers,settings);
  const reference=saveHeaterReference(record.answers,submitted,prior);
  const changed=['brandText','brandId','modelText','modelId','messageText','messageId','source']
   .some(key=>(prior[key]??'')!==reference[key]);
  if(changed&&record.answers.details?.htAlert){
   record.answers.details.htAlert='unknown';
   delete record.answers.details.htFlowResult;
  }
  Object.assign(saved,{heaterModel:record.answers.equipment.heaterModel,equipmentMessage:reference.messageText,source:reference.source});
 }
 if(kind==='controlSchedule'&&saved.expected&&saved.outcome&&saved.outcome!=='pending'&&Date.parse(saved.expected)>Date.now())return false;
 record.answers.deviceObservations={...record.answers.deviceObservations,[kind]:saved};
 const d=record.answers.details??={};
 const modelFields=['heaterModel','automationModel','lightModel','equipmentMessage'];
 record.answers.equipment={...record.answers.equipment,...Object.fromEntries(entries.filter(([key])=>modelFields.includes(key)))};
 if(kind==='controlSchedule'){
  if(saved.outcome==='normal')d.ctAfter='normal';
  if(saved.outcome==='missed')d.ctAfter='repeat';
  if(saved.outcome==='pending'&&['normal','repeat'].includes(d.ctAfter))delete d.ctAfter;
 }
 if(values.remember==='on'){
  const family=keyFor(kind), deviceClass=family==='heat'?d.htType:family==='cleaner'?d.clType:d.ctType;
  const key=family+':'+(deviceClass??'unknown');
  const details=Object.fromEntries(entries.filter(([name,value])=>name!=='equipmentMessage'&&value&&(modelFields.includes(name)||name==='pumpSpeed')));
  if(cleaner&&Object.hasOwn(values,'brandText')){
   details.cleanerModel=record.answers.equipment.cleanerModel;
   details.cleanerReference=record.answers.equipment.cleanerReference??null;
  }else if(cleaner&&Object.hasOwn(values,'cleanerModel')){
   details.cleanerModel=record.answers.equipment.cleanerModel;
   details.cleanerReference=null;
  }
  if(heater&&record.answers.equipment.heaterReference){
   const {brandId,brandText,modelId,modelText}=record.answers.equipment.heaterReference;
   Object.assign(details,{heaterModel:record.answers.equipment.heaterModel,heaterReference:{brandId,brandText,modelId,modelText}});
  }
  if(Object.keys(details).length)settings.deviceProfile={...settings.deviceProfile,[key]:{...settings.deviceProfile?.[key],...details}};
 }
 return true;
}

export function deviceObservationsCard(record,{lang,settings,escape}){
 const kind=observationKind(record);
 if(!kind||record.closedAt||record.assessment?.safety&&!['heater-alert-review','heater-flow-service'].includes(record.assessment.id))return '';
 const en=lang==='en', l=(a,b)=>en?a:b;
 const cleaner=isCleanerObservation(kind);
 const saved=record.answers.deviceObservations?.[kind]??{};
 const equipment=Object.fromEntries(Object.entries(record.answers.equipment??{}).filter(([,value])=>value));
 const values={...savedDevice(record,settings,kind),...equipment,...saved};
 values.tempUnit??=settings.country&&settings.country!=='US'?'C':'F';
 if(kind==='cleanerSlow')values.flowUnit??=record.answers.details.clType==='pressure'?'rpm':'marks';
 const show=field=>{
  const label=field.label[en?0:1],value=values[field.name]??'';
  const options=field.name==='flowUnit'&&record.answers.details?.clType==='suction'?field.options.filter(([id])=>id!=='rpm'):field.options;
  if(['automationModel','lightModel'].includes(field.name))return searchableInput({
   name:field.name,id:'device-'+field.name,catalog:field.name,value,label,escape,
  });
  return `<label>${label}${options?`<select name="${field.name}"><option value="">${l('Choose','Elige')}</option>${options.map(([id,eng,es])=>`<option value="${id}" ${id===value?'selected':''}>${l(eng,es)}</option>`).join('')}</select>`
   :`<input name="${field.name}" type="${field.type}" value="${escape(value)}" ${field.type==='number'?`min="${field.min}" max="${field.max}" step="any"`:field.type==='text'?'maxlength="160"':''}>`}</label>`;
 };
 const title=kind==='cleanerIdentify'?l('Save your cleaner brand and model','Guarda la marca y el modelo del limpiafondos'):cleaner?l('Save your cleaner model and what you found','Guarda el modelo y lo que encontraste'):kind==='controlSchedule'?l('Expected next run','Próximo ciclo previsto'):l('Save what you noticed','Guarda lo que notaste');
 const hint=kind==='heatAlert'?l('Copy the message and check it in the guide for this model.','Copia el mensaje y búscalo en el manual de este modelo.')
  :kind==='cleanerSlow'?l('Use only a test and unit listed for this model. Copy the normal reading beside yours.','Usa solo la prueba y la unidad indicadas para este modelo. Anota la lectura normal junto a la tuya.')
  :cleaner&&kind!=='cleanerIdentify'?l('Choose the exact model on the label to check for matching parts.','Elige el modelo exacto de la etiqueta para buscar repuestos compatibles.')
  :kind==='heatTemp'?l('Record the two readings taken at the same time and in the same mixed water. Repeat the pair before assuming a sensor fault.','Anota las dos lecturas tomadas a la vez en la misma agua mezclada. Repite la prueba antes de pensar que falla el sensor.')
  :kind==='controlSchedule'?l('Use the next start shown on the controller for this equipment. Record what happened after it was due.','Usa el próximo arranque que muestra el mando para este equipo. Anota qué pasó después de la hora prevista.'):null;
 const schedule=kind==='controlSchedule'&&saved.expected&&Number.isFinite(Date.parse(saved.expected))&&saved.device
  ?`<p><strong>${escape(saved.device)}</strong> · <time datetime="${escape(saved.expected)}">${escape(new Intl.DateTimeFormat(lang,{dateStyle:'full',timeStyle:'short'}).format(new Date(saved.expected)))}</time></p>`
  :'';
 const coverage=kind==='cleanerCoverage'&&saved.missedArea&&saved.supported
  ?`<p><strong>${l('Missed area','Zona sin limpiar')}</strong> ${escape(fields.cleanerCoverage[0].options.find(([id])=>id===saved.missedArea)?.[en?1:2]??'')}<br><strong>${l('Model should clean','Zonas que debe limpiar el modelo')}</strong> ${escape(saved.supported)}</p>`:'';
 const knownModel=kind.startsWith('heat')&&values.heaterModel?`<p>${l('Use the guide for','Usa el manual de')} <strong>${escape(values.heaterModel)}</strong>.</p>`:'';
 return `<details class="filter-care" ${Object.keys(saved).length||cleaner&&record.answers.equipment?.cleanerModel?'open':''}>
  <summary>${title}</summary>${schedule}${coverage}${knownModel}${hint?`<p class="muted">${hint}</p>`:''}
  <form id="device-observations" data-problem="${escape(record.id)}" ${kind.startsWith('heat')?'data-heater-observations':cleaner?'data-cleaner-observations':''} novalidate>
    ${kind.startsWith('heat')?heaterReferenceFields(record,{lang,settings,escape,prefix:'saved-heater'}):''}
    ${cleaner?cleanerReferenceFields(savedCleanerReference(record.answers.equipment,savedDevice(record,settings,kind)),{
      lang,escape,type:record.answers.details.clType}):''}
    <div class="context-grid">${fields[kind].map(show).join('')}${cleaner&&kind!=='cleanerIdentify'?show(cleanerPartFinding):''}</div>
    <label class="check-row"><input type="checkbox" name="remember"><span>${kind==='heatRun'?l('Remember the model and heating pump speed for this pool','Recuerda el modelo y la velocidad al calentar en esta piscina'):l('Remember the model for this pool','Recuerda el modelo para esta piscina')}</span></label>
    <p class="form-error" role="alert" hidden></p>
    <button type="submit" class="button secondary small">${l('Save observations','Guarda las observaciones')}</button>
  </form>
 </details>`;
}
