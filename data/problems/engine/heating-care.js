// Copied from Pool-Tonic-Visible-Pool-Problems. Do not edit. Run npm run sync:problems.
import {confirmedHeaterMessage} from './heater-reference.js';
import {heatingTreatment,heaterEquipmentTreatment,heaterLeakTreatment} from './heating-treatment.js';

// Shared external checks. No gas, refrigerant, wiring, sensor or valve repairs.
const tr=(en,es)=>({en,'es-ES':es});
const q=(en,es,options,tip)=>({label:tr(en,es),options:Object.fromEntries(Object.entries(options).map(([k,v])=>[k,tr(...v)])),...(tip?{tip:tr(...tip)}:{})});
export const heatingEntries={
 'HEAT-NO':{title:tr('Pool or spa won’t heat','La piscina o el spa no calienta'),art:'heatPumpType',group:'heating'},
 'HEAT-STOPS':{title:tr('Heating stops too soon','La calefacción se para pronto'),art:'heaterPause',group:'heating'},
 'HEAT-TEMP':{title:tr('Water temperature seems wrong','La temperatura parece incorrecta'),art:'heaterCompare',group:'heating'},
 'HEAT-ALERT':{title:tr('Heater shows a flow or error alert','El calentador muestra un aviso'),art:'heaterAlert',group:'heating'},
 'HEAT-MODE':{title:tr('The wrong pool or spa is heating','Se calienta la piscina o spa equivocado'),art:'poolSpaHeat',group:'heating'},
};
export const isHeatingEntry=id=>Object.hasOwn(heatingEntries,id);
export const heatingQuestions={
 htSafety:q('Have you noticed any warning signs around the heater?','¿Has notado alguna señal de peligro cerca del calentador?',{
  safe:['Yes, no danger signs are visible','Sí: no veo señales de peligro'],
  gas:['Gas smell, smoke, soot, an exhaust concern, or a carbon monoxide alarm','Olor a gas, humo, hollín, gases de salida o alarma de monóxido'],
  electrical:['Wet electrical parts, damaged wires, sparks, or a tripping safety switch','Piezas eléctricas mojadas, cables dañados, chispas o interruptor que salta'],
  hot:['Water is too hot, or heating will not stop','El agua está demasiado caliente o no deja de calentar'],
  tank:['The filter tank, lid, or clamp is leaking or damaged','El depósito, tapa o abrazadera del filtro pierde agua o está dañado'],
  roof:['Water is leaking from roof-mounted solar equipment','Sale agua del equipo solar del tejado'],
  unknown:['I cannot check safely','No puedo comprobarlo con seguridad'],
 }),
 htType:q('What heats your pool or spa?','¿Qué calienta tu piscina o spa?',{
  heatpump:['A heat pump, a large unit with a fan','Una bomba de calor: un equipo grande con ventilador'],
  gas:['A gas heater using natural gas or propane','Un calentador de gas natural o propano'],
  solar:['Solar collectors that heat pool water','Colectores solares que calientan el agua'],
  other:['Another type, or a combined system','Otro tipo o un sistema combinado'],
  unknown:['I do not know the type','No conozco el tipo'],
 }),
 htFocus:q('What is happening now?','¿Qué ocurre ahora?',{
  noheat:['The pool or spa is not warming','La piscina o el spa no se calienta'],
  stops:['Heating stops before I expect it to','La calefacción se para antes de lo esperado'],
  temp:['The displayed temperature or water temperature seems wrong','La temperatura indicada o la del agua parece incorrecta'],
  alert:['A flow, service, or error message appears','Aparece un mensaje de caudal, revisión o error'],
  mode:['The wrong body of water seems to be warming','Parece calentarse el agua de la zona equivocada'],
  water:['Water appears under or around the heater','Aparece agua bajo el calentador o alrededor'],
  normal:['It is heating normally now','Ahora calienta normalmente'],
 }),
 htFlow:q('What have you noticed about the main pump and pool flow?','¿Qué has notado en la bomba principal y el caudal?',{
  normal:['Normal water level, steady pump, and usual return flow','Nivel normal, bomba estable y caudal habitual'],
  weak:['The return jets are weak','Las boquillas tienen poco caudal'],
  off:['The main pump is off','La bomba principal está apagada'],
  prime:['The pump basket loses water or flow keeps stopping','El cesto pierde agua o se corta el caudal'],
  fault:['The pump grinds, overheats, or keeps stopping','La bomba hace ruido de roce, se calienta o se para'],
  low:['Water is below the normal skimmer level','El agua está por debajo del nivel normal del skimmer'],
  unknown:['I cannot confirm','No puedo confirmarlo'],
 },['Normal pool jets do not prove enough water is passing through the heater. Never bypass a flow safety switch.','Las boquillas normales no demuestran que pase suficiente agua por el calentador. Nunca anules un interruptor de seguridad de caudal.']),
 htWaterLoss:q('Is the pool water level also falling?','¿También está bajando el nivel de la piscina?',{
  dropping:['Yes, the pool level keeps dropping','Sí, el nivel de la piscina sigue bajando'],
  stable:['No, the pool level is staying steady','No, el nivel de la piscina se mantiene'],
  unknown:['I have not checked the pool level','No he comprobado el nivel de la piscina'],
 }),
 htCurrentFlow:q('What did the return jets do during the last normal run you saw?','¿Qué hicieron las boquillas durante el último ciclo normal que viste?',{
  normal:['They move water steadily as usual','Mueven el agua con normalidad'],
  weak:['They are weaker than usual','Tienen menos fuerza de lo habitual'],
  stopped:['The pump runs, but water flow stops','La bomba funciona, pero el caudal se corta'],
  unknown:['I cannot tell safely','No puedo comprobarlo con seguridad'],
 }),
 htPrime:q('What did you see through the clear pump lid?','¿Qué viste a través de la tapa transparente de la bomba?',{
  low:['The water level fell or the chamber did not fill','El nivel bajó o la cámara no se llenó'],
  full:['The chamber stayed full of water','La cámara se mantuvo llena de agua'],
  unknown:['I did not see, or I cannot check safely','No lo vi o no puedo comprobarlo con seguridad'],
 }),
 htControl:q('Which control sets the heating mode and target?','¿Qué mando fija el modo y la temperatura deseada?',{
  local:['The heater’s own control panel','El panel del calentador'],
  remote:['A pool/spa controller or app','Un controlador o app de piscina/spa'],
  unknown:['I do not know, or the controls disagree','No lo sé o los mandos no coinciden'],
 }),
 htState:q('What does the normal control show?','¿Qué indica el mando habitual?',{
  off:['OFF, standby, or a scheduled pause','OFF, espera o pausa programada'],
  target:['The water has reached the selected target','El agua alcanzó la temperatura elegida'],
  delay:['A waiting or defrost state explained in this model’s manual','Una espera o desescarche explicado en el manual'],
  active:['Heating is enabled and water is below the target','Está activado y el agua está por debajo del objetivo'],
  alert:['A fault, service, or flow warning','Un aviso de fallo, revisión o caudal'],
  normal:['The original problem is gone and heating works normally','El problema inicial desapareció y la calefacción funciona con normalidad'],
  unknown:['I cannot identify the displayed state','No identifico el estado de la pantalla'],
 },['Copy the exact message. A running fan alone does not prove the heater is heating.','Copia el mensaje exacto. Un ventilador en marcha no demuestra que esté calentando.']),
 htAlert:q('How does the exact manual describe this alert?','¿Cómo describe este aviso el manual exacto?',{
  flow:['The guide confirms a water-flow or pressure alert','El manual confirma un aviso de caudal o presión del agua'],
  safety:['A temperature limit or other safety shutdown','Un límite de temperatura u otra parada de seguridad'],
  ignition:['The manual says the gas heater did not light','El manual indica que el calentador de gas no encendió'],
  sensor:['The manual says there is a water temperature sensor fault','El manual indica un fallo del sensor de temperatura del agua'],
  service:['Another fault that needs service','Otro fallo que necesita revisión'],
  unknown:['I have not confirmed what it means','No he confirmado qué significa'],
 }),
 htFlowResult:q('What happened after the heater flow checks?','¿Qué pasó después de revisar el caudal del calentador?',{
  fixed:['The alert cleared and the right water warms','Se quitó el aviso y se calienta el agua elegida'],
  weak:['The jets still have weak flow','Los chorros siguen débiles'],
  stopped:['The pump is on, but water stopped coming out of the jets','La bomba está encendida, pero dejó de salir agua por las boquillas'],
  repeats:['The jets are steady at the heating setting, but the flow alert stays or returns','Los chorros son constantes con el ajuste de calefacción, pero el aviso de caudal sigue o vuelve'],
  pending:['I have not finished the checks yet','Aún no he terminado las comprobaciones'],
 }),
 htSchedule:q('Is this a normal pause in the documented schedule?','¿Es una pausa normal según el horario guardado?',{
  normal:['Yes, it is not scheduled to heat now','Sí: ahora no debería calentar'],
  unexpected:['No, heating should be on now','No: ahora debería calentar'],
  unknown:['I need to check the schedule','Necesito comprobar el horario'],
 }),
 htTemperature:q('Have you compared the display with a pool thermometer?','¿Comparaste la pantalla con un termómetro de piscina?',{
  same:['They are close when checking the same mixed water and units','Coinciden aproximadamente con la misma agua mezclada y unidades'],
  differentOnce:['One comparison showed different readings','En una comparación salieron lecturas distintas'],
  different:['They still differed on a second check in the same mixed water','Siguieron sin coincidir al repetir la prueba en la misma agua mezclada'],
  notChecked:['Not yet, or the readings are not comparable','Aún no o no son comparables'],
 },['Compare the same body of water in the same units, °F or °C.','Compara la misma piscina o el mismo spa y usa las mismas unidades, °F o °C.']),
 htConnected:q('How are the pool and spa heated?','¿Cómo se calientan la piscina y el spa?',{
  shared:['They share a heater and pool/spa controls','Comparten calentador y mandos'],
  separate:['They have separate heating equipment','Tienen equipos de calefacción separados'],
  unknown:['I do not know the setup','No conozco la instalación'],
 }),
 htMode:q('Does the normal control show the body of water you want to heat?','¿El mando habitual muestra la zona que quieres calentar?',{
  wrong:['No, it shows the other pool or spa mode','No: muestra el otro modo'],
  correct:['Yes, but the other water, or both, seems to warm','Sí: pero parece calentarse la otra zona o ambas'],
  unknown:['I cannot confirm which mode is selected','No puedo confirmar el modo elegido'],
 }),
 htAir:q('What do the heat pump’s conditions look like from the ground?','¿Cómo están las condiciones de la bomba de calor vistas desde el suelo?',{
  allowed:['Weather and clear space meet the model’s instructions','El tiempo y espacio libre cumplen el manual'],
  cold:['It is cool outside, but I have not confirmed a model limit','Hace fresco, pero no he confirmado un límite del modelo'],
  weatherLimit:['The manual or display confirms defrost or an outdoor temperature limit','El manual o la pantalla confirma desescarche o un límite de temperatura exterior'],
  blocked:['Loose objects or plants are crowding its air openings','Objetos o plantas obstruyen sus aberturas de aire'],
  unknown:['I have not checked the manual’s limits','No he comprobado los límites del manual'],
 }),
 htSolar:q('What do the solar controls say about available heat?','¿Qué indican los mandos solares sobre el calor disponible?',{
  available:['The controller says solar heat is available and heating is enabled','Indica calor solar disponible y calefacción activada'],
  unavailable:['The controller says there is not enough solar heat','El controlador indica calor solar insuficiente'],
  weather:['It is night or cloudy, and I have not checked the controller','Es de noche o está nublado y no he consultado el controlador'],
  cooling:['A cooling mode is selected','Hay un modo de enfriamiento elegido'],
  unknown:['I do not know the controller’s meaning','No conozco el significado de la pantalla'],
 },['Read the controller from ground level. Do not climb to check the solar collectors.','Lee el controlador desde el suelo. No subas a comprobar los colectores solares.']),
 htProgress:q('What happened during the last normal heating run?','¿Qué pasó durante el último ciclo normal de calefacción?',{
  warming:['The temperature rose, but more slowly than I expected','Subió la temperatura, pero más despacio de lo esperado'],
  unchanged:['It did not rise as expected under the manual’s conditions','No subió como se esperaba en las condiciones del manual'],
  target:['It stopped when the water reached the target','Se paró al llegar a la temperatura elegida'],
  code:['It stopped below the target and showed a code','Se paró antes del objetivo y salió un código'],
  cycles:['It stopped below the target without a code','Se paró antes del objetivo sin mostrar un código'],
  unknown:['I have not compared a normal run yet','Aún no comparé un ciclo normal'],
 }),
 htOwnerResult:q('What happened after the heating checks?','¿Qué pasó después de revisar la calefacción?',{
  fixed:['The right water now warms and the heater stays on as expected','El agua elegida se calienta y el equipo funciona como debe'],
  flow:['The jets were weaker than usual','Los chorros perdieron fuerza'],
  stopped:['The pump was on, but water stopped coming out of the jets','La bomba seguía encendida, pero dejó de salir agua por las boquillas'],
  alert:['The display now shows an alert','La pantalla muestra un aviso'],
  same:['The checks are complete, but the water still does not warm or heat keeps stopping','Terminé las comprobaciones, pero el agua sigue sin calentarse o el equipo se para'],
  pending:['I have more checks to do','Aún me quedan comprobaciones'],
 }),
};
export const heatingQuestionKeys=Object.keys(heatingQuestions);
const heatingSymptoms={
 noheat:tr('The pool or spa is still not warming','La piscina o el spa sigue sin calentarse'),
 stops:tr('Heating stops earlier than expected','La calefacción se detiene antes de lo esperado'),
 temp:tr('The water temperature seems wrong','La temperatura del agua parece incorrecta'),
 alert:tr('The heater shows an alert','El calentador muestra un aviso'),
 mode:tr('The wrong pool or spa seems to be warming','Parece calentarse la piscina o el spa equivocado'),
 water:tr('Water is appearing around the heater','Aparece agua alrededor del calentador'),
};
const entrySymptoms={'HEAT-NO':'noheat','HEAT-STOPS':'stops','HEAT-TEMP':'temp','HEAT-ALERT':'alert','HEAT-MODE':'mode'};
const symptom=(id,d)=>heatingSymptoms[d.htFocus]??heatingSymptoms[entrySymptoms[id]];
const observation=(id,d)=>({title:symptom(id,d),findingKind:'next'});
const operating={findingKind:'status'};
const weakFlow=tr('Return flow is weaker than usual. The cause is still unclear.','El caudal de retorno es más débil de lo habitual. Aún no se sabe la causa.');
const noFlow=tr('The pump is running, but no water is coming from the jets','La bomba funciona, pero no sale agua por las boquillas');
const intermittentFlow=tr('Water flow keeps stopping while the pump runs','El caudal se corta repetidamente mientras la bomba funciona');

const equipment=(answers,details,flow=answers.flow)=>{
 const d={...answers.details,eqSafety:answers.details?.eqSafety??'dry',...details};
 if(d.eqClue==='material'&&['floor','cloud'].includes(d.eqReturn))d.eqClue='none';
 return {delegate:{id:'EQ-FLOW',answers:{...answers,flow,details:d}},equipment:true};
};

const circulationTitles={
 'equipment-water-level':tr('Water is below the normal skimmer level or the skimmer is drawing air','El agua está por debajo del nivel normal o el skimmer aspira aire'),
 'equipment-skimmer-basket':tr('The skimmer basket is full of debris','El cesto del skimmer está lleno de residuos'),
 'pump-basket':tr('The pump basket is full of debris','El cesto de la bomba está lleno de residuos'),
 'filter-pressure-low':tr('Low filter pressure and weak return flow','Presión baja en el filtro y poco caudal de retorno'),
 'filter-return-restriction':tr('Filter pressure is above the clean reading','La presión del filtro está por encima de la lectura en limpio'),
 'valve-restriction':tr('Flow changed after a valve was moved','El caudal cambió después de mover una válvula'),
 'filter-model-check':tr('Filter pressure reached the cleaning point','La presión del filtro alcanzó el punto de limpieza'),
 'filter-return-unknown':tr('Material repeatedly comes out of a return jet','Sale material repetidamente por una boquilla de retorno'),
 'flow-check':weakFlow,
 'jet-startup-flow':weakFlow,
 'air-feature':weakFlow,
};

export function heatingEquipmentResult(result,id,answers,{stopped=false}={}){
 const a=result?.assessment;
 if(!a||a.safety&&!a.equipment)return result;
 const d=answers.details??{};
 let title=circulationTitles[a.id]??a.title;
 let reason=a.reason;
 let findingKind;
 if(a.id==='pump-prime'&&d.htPrime!=='low'){
  title=stopped||d.htCurrentFlow==='stopped'?noFlow:intermittentFlow;
  reason=tr('Water is not moving as it should. The water level under the pump lid and the pool’s water path can help find the cause.',
    'El agua no circula como debería. El nivel bajo la tapa de la bomba y el paso del agua pueden ayudar a encontrar la causa.');
 }else if(['equipment-off-recheck','pump-scheduled'].includes(a.id)){
  title=tr('The pump is in a scheduled pause','La bomba está en una pausa programada');
  findingKind='status';
 }else if(['pump-schedule-check','equipment-speed-check','filter-return-check','floating-bubble-check'].includes(a.id)){
  title=symptom(id,d);
  findingKind='next';
 }else if(['floating-feature','jet-startup'].includes(a.id)){
  title=a.id==='jet-startup'?tr('The bubbles stopped shortly after startup','Las burbujas se acabaron poco después del arranque'):title;
  findingKind='status';
 }else if(['filter-return-sand','milkyMedia','filter-return-cartridge','filter-return-unknown'].includes(a.id)){
  findingKind='related';
 }
 const {jetCheck,jetQuestion,...equipmentFinding}=a;
 return {...result,assessment:{...equipmentFinding,title,reason,...(findingKind?{findingKind}:{}),heating:true,heatingRevision:2,heaterCirculation:true,noDosing:true,
  ...(['floor','cloud'].includes(d.eqReturn)?{heatingWaterObservation:d.eqReturn}:{}),
  plan:heaterEquipmentTreatment(a)}};
}

export function heatingLeakResult(result,answers){
 const a=result?.assessment;
 if(!a)return result;
 const d=answers.details??{};
 const levelDropping=d.htWaterLoss==='dropping';
 const title=levelDropping
  ?tr('The pool level is dropping and water is appearing near the heater','Baja el nivel de la piscina y aparece agua cerca del calentador')
  :a.id==='loss-heater-review'&&d.lossHeatWater==='continues'
  ?tr('Water still appears after the heat pump drains','Sigue apareciendo agua después de que escurra la bomba de calor')
  :a.id==='loss-condensation'?a.title:heatingSymptoms.water;
 const reason=levelDropping
  ?tr('A falling pool level calls for a leak check. The wet area alone cannot show where the pool is losing water.',
    'Si baja el nivel de la piscina, conviene revisar si hay una fuga. La zona mojada por sí sola no indica dónde se pierde el agua.')
  :a.reason;
 return {...result,assessment:{...a,title,reason,findingKind:'related',heating:true,heatingRevision:2,noDosing:true,plan:heaterLeakTreatment(d,a)}};
}

export function heatingAssessment(id,answers){
 if(!isHeatingEntry(id))return null;
 const d=answers.details??{},ask=question=>({status:'stop',question});
 const finding=(key,title,reason,extra={})=>{
  const status=extra.status??'stop';
  return {status,assessment:{id:key,title,reason,plan:heatingTreatment(key,d),status,editable:true,
   requiresChecklist:true,alternatives:[],heating:true,heatingRevision:2,noDosing:true,...extra}};
 };
 const service=(key,title,reason)=>finding(key,title,reason,{safety:true,
  confirmation:tr('The heater fault has been fixed and the heater is safe to use.','Se corrigió la avería y el calentador se puede usar con seguridad.')});
 const normal=()=>finding('heater-normal',tr('No current heating fault is confirmed','No se confirma un fallo actual'),
  tr('You said heating works normally now.','Indicaste que ahora calienta con normalidad.'),{status:'more',...operating});
 const message=confirmedHeaterMessage(answers.equipment?.heaterReference);
 const alert=()=>{
  if(message?.kind==='status')return finding('heater-display-status',tr('The heater is showing an operating status','El calentador muestra un estado de funcionamiento'),
    message.meaning,{status:'more',findingKind:'next',ownerRecheckQuestion:'htAlert'});
  if(d.htAlert==='flow'){
   if(d.htFlowResult==='fixed')return normal();
   if(d.htFlowResult==='weak')return equipment(answers,{pumpState:'running',eqFocus:'weak'},'weak');
   if(d.htFlowResult==='stopped')return equipment(answers,{pumpState:'prime',eqFocus:'weak'},'noFlow');
   if(d.htFlowResult==='repeats')return service('heater-flow-service',tr('The flow alert remains after the heating checks','El aviso de caudal sigue tras revisar la calefacción'),
    tr('The jets can look steady while too little water goes through the heater. A technician can measure the flow and check the switch.','Los chorros pueden parecer constantes aunque pase poca agua por el calentador. Un técnico puede medir el caudal y revisar el interruptor.'));
   return finding('heater-flow-alert',tr('The heater reports a water-flow problem','El calentador indica un problema de caudal'),
    tr('The jets can look steady while too little water goes through the heater.','Los chorros pueden parecer constantes aunque pase poca agua por el calentador.'),{heaterCirculation:true,ownerRecheckQuestion:'htFlowResult'});
  }
  if(!d.htAlert||d.htAlert==='unknown')return finding('heater-alert-unconfirmed',heatingSymptoms.alert,
   tr('Check the guide for your exact model to find out what the alert means.','Consulta el manual de tu modelo para saber qué significa el aviso.'),{findingKind:'next',ownerRecheckQuestion:'htAlert'});
  return service('heater-alert-review',tr('Have the exact heater alert checked','Pide revisar el aviso exacto'),
   tr('The code tells you what to check in the guide for your model.','El código indica qué revisar en el manual de tu modelo.'));
 };
 if(!Object.hasOwn(heatingQuestions.htSafety.options,d.htSafety))return ask('htSafety');
 if(d.htSafety==='gas')return finding('heater-gas-danger',tr('Move away from the heater and get help','Aléjate del calentador y pide ayuda'),
  tr('You may have a gas leak or a problem with fumes.','Puede haber una fuga de gas o un problema con los gases de salida.'),{safety:true,
   confirmation:tr('The gas or exhaust hazard has been fixed and the area is safe.','Se corrigió el peligro de gas o de salida de gases y la zona es segura.')});
 if(d.htSafety==='electrical')return {hazard:'electrical'};
 if(d.htSafety==='tank')return equipment(answers,{eqSafety:'damaged'});
 if(d.htSafety==='hot')return service('heater-too-hot',tr('Keep everyone out of the hot water','Impide el baño en el agua caliente'),
  tr('The water is too hot or the heater will not stop.','El agua está demasiado caliente o el calentador no se para.'));
 if(d.htSafety==='roof')return finding('heater-roof-leak',tr('Water is leaking from the rooftop solar equipment','Hay una fuga de agua en el equipo solar del tejado'),
  tr('Falling water or wet wires can make this area unsafe.','El agua que cae o los cables mojados pueden hacer que la zona sea peligrosa.'),{safety:true,
   confirmation:tr('The rooftop leak and any affected equipment have been made safe.','Se reparó la fuga del tejado y se dejó seguro el equipo afectado.')});
 if(d.htSafety==='unknown')return finding('heater-safe-access',tr('The heater cannot be checked safely right now','Ahora no se puede revisar el calentador con seguridad'),
  tr('Only check the heater if you can do it from dry ground.','Revisa el calentador solo si puedes hacerlo desde suelo seco.'),{findingKind:'safe'});
 const invalid=heatingQuestionKeys.find(k=>d[k]!=null&&!Object.hasOwn(heatingQuestions[k].options,d[k]));if(invalid)return ask(invalid);
 if(!d.htType)return ask('htType');
 const type=d.htType;
 const typeUnclear=['other','unknown'].includes(type);
 // Older alert cases could end at the heater type question, without a recorded symptom.
 const focus=d.htFocus??(typeUnclear&&id==='HEAT-ALERT'?'alert':undefined);
 if(!focus)return ask('htFocus');
 if(focus==='normal')return normal();
 const reportsAlert=d.htState==='alert'||d.htProgress==='code'||focus==='alert'&&d.htState!=='normal';
 if(!d.htFlow&&!(reportsAlert&&typeUnclear))return ask('htFlow');
 const flowsDisagree=answers.primaryQuestionsFirst&&(
  d.htFlow==='weak'&&answers.flow==='normal'||d.htFlow==='normal'&&answers.flow==='weak'
 );
 if(flowsDisagree&&!d.htCurrentFlow)return ask('htCurrentFlow');
 const currentFlow=flowsDisagree?d.htCurrentFlow:d.htFlow==='unknown'&&reportsAlert
  ?({weak:'weak',off:'off',abnormal:'fault'})[answers.flow]??d.htFlow
  :d.htFlow;
 if(['prime','stopped'].includes(currentFlow)){
  if(!d.htPrime)return ask('htPrime');
  return equipment(answers,{pumpState:'prime',eqFocus:'weak'},'weak');
 }
 if(d.htFocus==='water'&&currentFlow!=='fault'){
  if(!d.htWaterLoss)return ask('htWaterLoss');
  return {delegate:{id:'LOSS-EQUIPMENT',answers:{...answers,details:{...d,lossSafety:'safe',lossSymptom:'equipment',lossLevel:'normal',lossPump:'normal',lossLeakSource:type==='heatpump'&&d.htWaterLoss!=='dropping'?'heater':'unknown'}}}};
 }
 if(currentFlow&&currentFlow!=='normal'&&!(reportsAlert&&currentFlow==='unknown'))return equipment(answers,{pumpState:({off:'off',fault:'fault',unknown:'unknown'})[currentFlow]??'running',eqFocus:'weak',...(currentFlow==='low'?{eqLevel:'low'}:{})},currentFlow==='off'?'off':'weak');
 if(d.htOwnerResult==='flow')return equipment(answers,{pumpState:'running',eqFocus:'weak'},'weak');
 if(d.htOwnerResult==='stopped')return equipment(answers,{pumpState:'prime',eqFocus:'weak'},'noFlow');
 if(d.htState==='normal')return normal();
 if(reportsAlert||d.htOwnerResult==='alert'){
  if(!d.htState&&!typeUnclear&&d.htProgress!=='code'&&!(answers.equipmentEntryId&&focus==='alert'))return ask('htState');
  if(!d.htAlert&&answers.equipmentEntryId)return ask('htAlert');
  if(!d.htAlert&&!typeUnclear)return ask('htAlert');
  return alert();
 }
 if(!d.htControl)return ask('htControl');
 if(d.htControl==='unknown'&&!['temp','mode'].includes(focus))return finding('heater-control-owner',symptom(id,d),
  tr('The app and the heater may show different settings if one is in charge of the other. This does not prove a bad sensor.',
     'La app y el calentador pueden mostrar ajustes distintos si uno controla al otro. Eso no demuestra un fallo del sensor.'),observation(id,d));
 if(!d.htState)return ask('htState');
 if(d.htFocus==='mode'){
  if(!d.htConnected)return ask('htConnected');
  if(!d.htMode)return ask('htMode');
  const mode=d.htMode==='wrong'
   ?tr('The controller is set to heat the other body of water','El controlador está ajustado para calentar la otra zona')
   :d.htMode==='correct'
     ?tr('The wrong water is warming despite the selected mode','Se calienta la otra zona aunque el modo elegido es correcto')
     :symptom(id,d);
  return finding('heater-mode-check',mode,
   tr('The control setting and the path water takes can differ. This does not prove a failed valve.',
      'El ajuste del mando y el paso del agua pueden ser distintos. Eso no demuestra que falle una válvula.'),
   d.htMode==='unknown'?{findingKind:'next'}:{});
 }
 if(d.htFocus==='temp'||d.htState==='target'){
  if(!d.htTemperature)return ask('htTemperature');
  const comparison=['different','differentOnce'].includes(d.htTemperature)
   ?tr('The displayed temperature differs from the thermometer','La temperatura de la pantalla difiere del termómetro')
   :d.htTemperature==='same'&&d.htState==='target'
     ?tr('The water has reached the heating target','El agua alcanzó la temperatura programada')
     :d.htTemperature==='same'
       ?tr('The thermometer and display show similar temperatures','El termómetro y la pantalla muestran temperaturas similares')
       :symptom(id,d);
  return finding('heater-temperature-check',comparison,
   tr('The target is what you set. The current reading is what the heater measures.',
      'El ajuste es la temperatura que eliges. La lectura actual es lo que mide el calentador.'),
   {status:d.htTemperature==='same'?'more':'stop',...(d.htTemperature==='same'?operating:d.htTemperature==='notChecked'||d.htTemperature==='differentOnce'?{findingKind:'next',ownerRecheckQuestion:'htTemperature'}:{})});
 }
 if(d.htState==='off'){
  if(!d.htSchedule)return ask('htSchedule');
  const schedule=d.htSchedule==='normal'
   ?tr('The heater is outside its scheduled run time','El calentador está fuera de su horario de funcionamiento')
   :d.htSchedule==='unexpected'
     ?tr('The heater is off or in standby when it should heat','El calentador está apagado o en espera cuando debería calentar')
     :symptom(id,d);
  return finding('heater-schedule',schedule,
   tr('Check the hours when heat is meant to run.','Revisa a qué horas debería calentar.'),
   {status:d.htSchedule==='normal'?'more':'stop',...(d.htSchedule==='normal'?operating:d.htSchedule==='unknown'?{findingKind:'next'}:{})});
 }
 if(d.htState==='delay')return finding('heater-waiting',
  tr('The heater is in a documented wait or defrost period','El calentador está en una espera o desescarche indicado en el manual'),
  tr('The guide for your model explains how long to wait.','El manual de tu modelo indica cuánto esperar.'),{status:'more',...operating});
 if(d.htState==='unknown')return finding('heater-state-check',symptom(id,d),
  tr('Read the screen to tell if the heater is waiting or has stopped.','Mira la pantalla para saber si está en espera o se ha parado.'),observation(id,d));
 if(type==='heatpump'){
  if(!d.htAir)return ask('htAir');
  if(d.htAir!=='allowed'){
   const air=d.htAir==='blocked'
    ?tr('Airflow around the heat pump appears blocked','El paso de aire alrededor de la bomba de calor parece bloqueado')
    :d.htAir==='weatherLimit'
      ?tr('The heat pump is in defrost or at an outdoor temperature limit','La bomba de calor está en desescarche o ha alcanzado un límite de temperatura exterior')
      :symptom(id,d);
   return finding('heater-air-check',air,
    tr('Cold air or blocked air space can slow heating. These signs do not prove a refrigerant fault.',
       'El frío o el aire bloqueado pueden reducir la calefacción. Estas señales no demuestran una avería del refrigerante.'),
    d.htAir==='blocked'?{}:d.htAir==='weatherLimit'?{status:'more',...operating}:{findingKind:'next'});
  }
 }
 if(type==='solar'){
  if(!d.htSolar)return ask('htSolar');
  if(d.htSolar!=='available'){
   const solar=d.htSolar==='unavailable'
    ?tr('The solar controller reports insufficient heat','El controlador solar indica calor insuficiente')
    :d.htSolar==='cooling'
      ?tr('Solar cooling is selected','Está seleccionado el enfriamiento solar')
      :symptom(id,d);
   return finding('heater-solar-availability',solar,
    tr('Solar heat needs enough sun. Cooling mode and freeze protection are separate settings.',
       'La calefacción solar necesita suficiente sol. El modo de enfriamiento y la protección contra heladas tienen sus propios ajustes.'),
    {status:d.htSolar==='unavailable'?'more':'stop',...(['unavailable','cooling'].includes(d.htSolar)?operating:{findingKind:'next'})});
  }
 }
 if(!d.htProgress)return ask('htProgress');
 if(d.htOwnerResult==='fixed')return normal();
 if(d.htProgress==='target')return finding('heater-stopped-at-target',tr('The heater stopped at its target','El calentador se paró al llegar al objetivo'),
  tr('The water reached the set temperature. Check that it warms again when heat is needed.','El agua llegó a la temperatura elegida. Comprueba que vuelva a calentar cuando haga falta.'),{status:'more',...operating});
 if(['unchanged','cycles'].includes(d.htProgress)||d.htOwnerResult==='same'){
  const title=d.htProgress==='cycles'?tr('Heating stopped below the target without a code','La calefacción se paró antes del objetivo sin un código')
   :tr('The water did not warm during a normal heating run','El agua no se calentó durante un ciclo normal');
  const reason=tr('Compare the settings, water flow, and temperature during the same run to see what stopped the heat.',
    'Compara los ajustes, el caudal y la temperatura durante el mismo ciclo para saber qué paró la calefacción.');
  if(d.htOwnerResult==='same')return service('heater-performance-service',title,reason);
  return finding('heater-performance-review',title,reason,{ownerRecheckQuestion:'htOwnerResult'});
 }
 const trend=d.htProgress==='warming'?tr('The water is warming more slowly than expected','El agua se calienta más despacio de lo esperado'):symptom(id,d);
 return finding('heater-progress-check',trend,
  tr('A large pool, cold air, or wind can slow heating. Check if the water is getting warmer during a normal run.',
     'Una piscina grande, el frío o el viento pueden hacer que tarde más. Comprueba si el agua se calienta durante un ciclo normal.'),
  {status:'more',ownerRecheckQuestion:'htOwnerResult',...(d.htProgress==='unknown'?{findingKind:'next'}:{})});
}
