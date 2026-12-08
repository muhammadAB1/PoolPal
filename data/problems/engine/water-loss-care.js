// Copied from Pool-Tonic-Visible-Pool-Problems. Do not edit. Run npm run sync:problems.
import {highWaterQuestions,highWaterAssessment} from './high-water-care.js';
// Bounded physical-pool checks. Symptoms are not proof of a failed part.
const tr=(en,es)=>({en,'es-ES':es});
const q=(en,es,options,tip)=>({label:tr(en,es),options:Object.fromEntries(Object.entries(options).map(([k,v])=>[k,tr(...v)])),...(tip?{tip:tr(...tip)}:{})});
export const waterLossEntries={
 'LOSS-LEVEL':{title:tr('Pool water level keeps dropping','El nivel de la piscina sigue bajando'),art:'skimmerLow',group:'waterLoss'},
 'LOSS-EQUIPMENT':{title:tr('Water around the pump, filter, or pipes','Agua alrededor de la bomba, filtro o tuberías'),art:'leak',group:'waterLoss'},
 'LOSS-FILL':{title:tr('The pool refill won’t stop','El llenado de la piscina no se detiene'),art:'refill',group:'waterLoss'},
 'LOSS-SPA':{title:tr('Spa water drops when the pump is off','El nivel del spa baja con la bomba apagada'),art:'spaLevel',group:'waterLoss'},
};
export const isWaterLossEntry=id=>Object.hasOwn(waterLossEntries,id);
export const waterLossQuestions={
 ...highWaterQuestions,
 lossSafety:q('Can you check from a safe, dry spot?','¿Puedes comprobarlo desde un lugar seco y seguro?',{
  safe:['Yes, no damaged equipment or unstable ground is visible','Sí: no veo equipo dañado ni suelo inestable'],
  electrical:['Water reached electrical parts, or wires look damaged','El agua llegó a piezas eléctricas o veo cables dañados'],
  tank:['The filter tank, lid, or clamp is leaking or damaged','El depósito, tapa o abrazadera del filtro pierde agua o está dañado'],
  urgent:['Water is dropping quickly, or the ground is sinking or washing away','El agua baja rápidamente o el suelo se hunde o se desgasta'],
  unknown:['I cannot check safely','No puedo comprobarlo con seguridad'],
 },['Stay away from standing water near powered equipment and from a leaking filter tank.','Aléjate del agua acumulada cerca de equipos eléctricos y de un depósito del filtro con fugas.']),
 lossSymptom:q('What are you seeing now?','¿Qué ves ahora?',{
  refill:['The refill keeps adding water','El llenado sigue añadiendo agua'],
  level:['The pool level keeps getting lower','El nivel de la piscina sigue bajando'],
  equipment:['Water is appearing around equipment or pipes','Aparece agua alrededor del equipo o las tuberías'],
  high:['The pool is too full or overflowing.','La piscina está demasiado llena o se desborda.'],
  spa:['The spa loses water when it is not running','El spa pierde agua cuando no funciona'],
  none:['The level and equipment look normal now','El nivel y el equipo parecen normales ahora'],
  unknown:['I cannot tell where the water is going','No sé adónde va el agua'],
 }),
 lossLevel:q('Is there enough water for the pump to work normally?','¿Hay suficiente agua para que la bomba funcione normalmente?',{
  normal:['Yes, water is at or above the normal skimmer level.','Sí, el agua alcanza o supera el nivel normal del skimmer.'],
  low:['No, it is below that level or the pump is taking in air','No, está por debajo de ese nivel o la bomba aspira aire'],
  unknown:['I do not know the normal level','No conozco el nivel normal'],
 },['The skimmer is the opening at the waterline that catches leaves. For many pools, normal is about halfway up the opening. Check your manual.','El skimmer es la abertura que recoge hojas en la línea del agua. En muchas piscinas, el nivel normal está a media altura de la abertura. Consulta tu manual.']),
 lossPump:q('What have you noticed about the pump?','¿Qué has notado en la bomba?',{
  normal:['It runs steadily, or it is in its normal off period','Funciona de forma estable o está en su horario normal de parada'],
  prime:['Its clear basket loses water or flow keeps stopping','Su cesto transparente pierde agua o el caudal se corta'],
  fault:['It grinds, overheats, or keeps tripping or stopping','Hace ruido de roce, se sobrecalienta o se para repetidamente'],
  unknown:['I cannot check it safely','No puedo comprobarlo con seguridad'],
 }),
 lossRefill:q('Is water being added during your level check?','¿Se añade agua mientras compruebas el nivel?',{
  off:['No, the hose and automatic refill are off','No: la manguera y el llenado automático están cerrados'],
  active:['Yes, water is still being added','Sí: se sigue añadiendo agua'],
  unknown:['I do not know whether there is an automatic refill','No sé si hay llenado automático'],
 }),
 lossRecent:q('Was water recently used or removed?','¿Se usó o retiró agua recientemente?',{
  use:['There was swimming, splashing, or a running water feature','Hubo bañistas, salpicaduras o una fuente funcionando'],
  waste:['The filter was backwashed or water was sent to waste','Se hizo un contralavado o se envió agua al desagüe'],
  weather:['Rain, wind, or another change affected the check','La lluvia, el viento u otro cambio afectó la comprobación'],
  none:['No known change explains the drop','No conozco un cambio que explique la bajada'],
  unknown:['I am not sure','No lo tengo claro'],
 }),
 lossCompare:q('Have you compared pool water loss with a bucket test?','¿Comparaste la pérdida de agua con una prueba del cubo?',{
  more:['The pool lost more water than the bucket','La piscina perdió más agua que el cubo'],
  same:['They lost about the same amount','Perdieron aproximadamente la misma cantidad'],
  notDone:['Not yet','Todavía no'],
  unclear:['The result was unclear or the check was interrupted','El resultado fue dudoso o la prueba se interrumpió'],
 },['This checks evaporation, when water dries into the air. It cannot locate a leak. See the optional guide before trying it.','Compara la evaporación: agua que pasa al aire. No localiza una fuga. Lee la guía opcional antes de intentarlo.']),
 lossCompareValid:q('Was the comparison made under the guide’s conditions?','¿Se hizo la comparación según las condiciones de la guía?',{
  valid:['Yes, both levels were marked and checked after an undisturbed 24 hours','Sí: se marcaron ambos niveles y se compararon tras 24 horas sin cambios'],
  changed:['No, rain, refill, swimming, equipment, or another change affected it','No: influyeron la lluvia, llenado, bañistas, equipo u otro cambio'],
  unknown:['I cannot confirm how it was done','No puedo confirmar cómo se hizo'],
 }),
 lossLeakSource:q('Where can you see water appearing?','¿Dónde ves aparecer el agua?',{
  joint:['At a pipe joint or valve outside the equipment','En una unión de tubería o válvula exterior'],
  pump:['Under the pump or around its closed lid','Bajo la bomba o alrededor de su tapa cerrada'],
  tank:['At the filter tank, lid, or clamp','En el depósito, tapa o abrazadera del filtro'],
  heater:['Under a heat pump while it heats the water','Bajo una bomba de calor mientras calienta el agua'],
  waste:['From the waste or backwash outlet','Por la salida de desagüe o contralavado'],
  rain:['It seems to be leftover rain or sprinkler water','Parece agua de lluvia o riego'],
  unknown:['I cannot see the source','No veo el origen'],
 }),
 lossHeatWater:q('When does the water under the heat pump appear?','¿Cuándo aparece el agua bajo la bomba de calor?',{
  heating:['Only during heating and briefly afterward','Solo mientras calienta y poco después'],
  continues:['It continues with the heat off while the filter pump runs normally','Sigue saliendo con la calefacción apagada y la bomba del filtro en marcha normal'],
  unknown:['I do not know','No lo sé'],
 }),
 lossFillType:q('What is adding the water?','¿Qué añade el agua?',{
  hose:['A garden hose or manual fill tap','Una manguera o grifo manual'],
  float:['An automatic refill with a float','Un llenado automático con flotador'],
  electronic:['An electronic water-level control','Un control electrónico del nivel'],
  unknown:['I do not know the refill type','No conozco el tipo de llenado'],
  none:['I do not see water being added now','Ahora no veo que se añada agua'],
 }),
 lossFillLevel:q('What is happening to the water level while it fills?','¿Qué le ocurre al nivel mientras se llena?',{
  rising:['It rises past its normal level or overflows','Sube por encima del nivel normal o se desborda'],
  low:['It stays low or falls despite refilling','Sigue bajo o baja a pesar del llenado'],
  normal:['It reaches the normal level and then stops','Llega al nivel normal y se detiene'],
  unknown:['I cannot confirm','No puedo confirmarlo'],
 }),
 lossSpaLayout:q('How is the spa connected to the pool?','¿Cómo se conecta el spa con la piscina?',{
  raised:['It is raised above the pool and shares its equipment','Está más alto que la piscina y comparte equipo'],
  shared:['They are at a similar level and share equipment','Están a una altura parecida y comparten equipo'],
  separate:['It is a separate spa with its own equipment','Es un spa independiente con su propio equipo'],
  unknown:['I do not know','No lo sé'],
 }),
 lossSpaTiming:q('When do you notice the spa level dropping?','¿Cuándo notas que baja el nivel del spa?',{
  off:['After the pump stops','Después de parar la bomba'],
  running:['While the pump runs or the mode changes','Con la bomba en marcha o al cambiar de modo'],
  both:['Both while running and while off','Con la bomba encendida y apagada'],
  unknown:['I am not sure','No lo tengo claro'],
 }),
 lossSpaPool:q('What happens to the pool level as the spa drops?','¿Qué pasa con el nivel de la piscina cuando baja el spa?',{
  rises:['The pool level rises','Sube el nivel de la piscina'],
  both:['Both pool and spa levels fall','Bajan ambos niveles'],
  same:['I do not see a change in the pool','No veo cambios en la piscina'],
  unknown:['I have not compared them','No los he comparado'],
 }),
};
export const waterLossQuestionKeys=Object.keys(waterLossQuestions);

function currentWaterLossDetails(details){
 if(details.lossSymptom!=='fill')return details;
 const overfill=details.lossFillLevel==='rising';
 const current={...details};
 for(const key of waterLossQuestionKeys){
  if(key!=='lossSafety'&&!(overfill&&Object.hasOwn(highWaterQuestions,key)))delete current[key];
 }
 if(overfill)current.lossSymptom='high';
 return current;
}

export function updateLegacyRefillAnswer(record){
 const details=record.answers.details??{};
 const current=currentWaterLossDetails(details);
 const drafts=record.followupDrafts;
 if(drafts?.lossSymptom==='fill')delete drafts.lossSymptom;
 if(current===details)return false;
 record.answers.details=current;
 // The retired reply only meant the refill was running. Keep an overflow
 // answer only when the homeowner also reported a rise above normal.
 if(record.followupHistory)record.followupHistory=record.followupHistory
  .map(item=>item.question==='lossSymptom'?{...item,answer:current.lossSymptom}:item)
  .filter(item=>Object.hasOwn(current,item.question));
 if(drafts)for(const key of waterLossQuestionKeys)delete drafts[key];
 if(waterLossQuestionKeys.includes(record.editQuestion))delete record.editQuestion;
 return true;
}
const step=(key,en,es,a,b,cards)=>({key,title:tr(en,es),body:{...tr(a,b),...(cards?{infoCards:cards}:{})}});
function checklist(key,en,es,items,infoCards){
 const pairs=items.map(pair=>tr(...pair));
 const body={...tr(pairs.map(item=>item.en).join(' '),pairs.map(item=>item['es-ES']).join(' ')),blocks:[{type:'ordered',items:pairs}],infoCards};
 return {key,title:tr(en,es),body};
}
const progress=step('verify','Check your progress','Comprueba tu progreso','Use Verification to save your progress or confirm the water-loss problem is resolved. Check Swim Status separately before swimming.','Usa Verificación para guardar el progreso o confirmar que se resolvió la pérdida de agua. Revisa por separado el estado de baño antes de nadar.');
const protect=step('loss-protect','Protect the pump and stay on dry ground','Protege la bomba y quédate en suelo seco','If water is too low or the pump is not moving water, stop it and its timer from a safe, dry control. Keep away from wet electrical parts. Do not drain the pool to find a leak.','Si falta agua o la bomba no mueve agua, apágala junto con su temporizador desde un mando seco y seguro. Aléjate de piezas eléctricas mojadas. No vacíes la piscina para buscar una fuga.');
const observe=step('loss-record','Record the level and what changed','Anota el nivel y qué cambió','Mark or photograph the water level from the deck. Note rain, refill water, swimming, filter cleaning, pump mode, and the time. Do not enter the pool to look for a leak.','Marca o fotografía el nivel desde el borde. Anota lluvia, llenado, bañistas, limpieza del filtro, modo de la bomba y hora. No entres para buscar una fuga.',['water-loss']);
const manual=step('loss-manual','Keep the model and manual handy','Ten a mano el modelo y el manual','Copy outside labels and any exact screen message. Use the manual for your refill, pump, filter, or spa controls. Do not open a panel or guess valve positions.','Copia las etiquetas exteriores y el mensaje exacto de la pantalla. Usa el manual del llenado, bomba, filtro o mandos del spa. No abras un panel ni adivines posiciones de válvulas.',['equipment-model']);
function finding(id,en,es,a,b,steps,extra={}){return {status:extra.status??'stop',assessment:{id,title:tr(en,es),reason:tr(a,b),plan:[...steps,progress],status:extra.status??'stop',editable:true,requiresChecklist:true,alternatives:[],noDosing:true,waterLoss:true,waterLossRevision:2,...extra}};}
function equipment(answers,patch){return {delegate:{id:'EQ-FLOW',answers:{...answers,details:{...answers.details,eqSafety:'dry',...patch}}}};}
function levelCheck(d,ask){
 if(!d.lossRefill)return ask('lossRefill');
 if(d.lossRefill!=='off')return finding('loss-refill-masks','Check whether refill water is hiding the loss','Comprueba si el llenado oculta la pérdida','An automatic refill can replace lost water, so a steady level does not rule out a leak.','El llenado automático puede reponer el agua perdida: un nivel estable no descarta una fuga.',[protect,checklist('loss-fill-pause','Find and pause the refill','Localiza y pausa el llenado',[
  ['Look for a hose left running or a refill marked in your pool records. Check the labeled supply or the refill screen to see if it is adding water.','Busca una manguera abierta o un llenado indicado en los documentos de la piscina. Revisa la llave marcada o la pantalla para ver si está añadiendo agua.'],
  ['If you know the dry, reachable shutoff, pause the refill. Leave pipes, wiring, and unknown valves alone.','Si conoces la llave y puedes alcanzarla desde un lugar seco, pausa el llenado. No toques tuberías, cables ni válvulas que no conozcas.'],
  ['Once you confirm the refill is off, update this answer to continue to the water loss check.','Cuando confirmes que el llenado está cerrado, actualiza esta respuesta y sigue con la comprobación de la pérdida.'],
 ],['autofill']),observe],{ownerRecheckQuestion:'lossRefill'});
 if(!d.lossRecent)return ask('lossRecent');
 if(!d.lossCompare)return ask('lossCompare');
 if(['same','more'].includes(d.lossCompare)&&!d.lossCompareValid)return ask('lossCompareValid');
 const valid=d.lossCompareValid==='valid';
 if(d.lossCompare==='more'&&valid)return finding('loss-exceeds-evaporation','A leak may be causing extra water loss','Una fuga puede causar una pérdida adicional','The pool lost more than the comparison bucket. This supports a possible leak, but does not locate it or prove a cracked shell.','La piscina perdió más agua que el cubo. Apunta a una posible fuga, pero no la localiza ni demuestra una grieta en el vaso.',[protect,observe,checklist('loss-locate','Look for where water escapes','Busca por dónde sale el agua',[
  ['After rain and sprinklers stop, check for a fresh drip around equipment or water at the filter’s waste outlet during a normal pump cycle. Stay out of standing water.','Tras parar la lluvia y el riego, busca un goteo nuevo cerca del equipo o agua en el desagüe del filtro durante un ciclo normal. No pises agua acumulada.'],
  ['If you find a wet spot at the equipment, update the symptom to water around the pump, filter, or pipes. If the loss continues with no visible source, a leak specialist can check hidden pipes and the shell. Share your marked levels and timing.','Si ves una zona mojada junto al equipo, cambia el síntoma a agua alrededor de la bomba, filtro o tuberías. Si sigue la pérdida sin origen visible, un especialista en fugas puede revisar las tuberías ocultas y el vaso. Comparte los niveles y horarios.'],
 ],['water-loss','drip-notes'])],{ownerRecheckQuestion:'lossSymptom'});
 if(d.lossCompare==='same'&&valid)return finding('loss-evaporation-check','The comparison fits evaporation','La comparación encaja con evaporación','Similar drops can fit water evaporating into the air. This single check does not rule out every leak.','Bajadas parecidas pueden encajar con agua que pasa al aire. Una sola prueba no descarta todas las fugas.',[observe,step('loss-monitor','Watch the next normal water-level checks','Observa las próximas comprobaciones del nivel','Keep the usual water level. Note splashing and water used for filter cleaning. If the drop grows or refill use increases, repeat the comparison when conditions allow. Update your answer if the pool starts losing more than the bucket.','Mantén el nivel habitual. Anota las salpicaduras y el agua usada al limpiar el filtro. Si aumenta la pérdida o el llenado, repite la comparación cuando las condiciones lo permitan. Actualiza tu respuesta si la piscina empieza a perder más que el cubo.')],{status:'more',ownerRecheckQuestion:'lossCompare'});
 return finding('loss-measure-first','Compare the water loss before choosing a repair','Compara la pérdida antes de elegir una reparación','Rain, splashing, refill water, and filter cleaning can change the level. The current information does not confirm a leak.','Lluvia, salpicaduras, llenado y limpieza del filtro cambian el nivel. Los datos actuales no confirman una fuga.',[protect,observe,checklist('loss-compare','Compare the pool with a bucket','Compara la piscina con un cubo',[
  ['Use the bucket guide on a calm, dry day. Check that you can set the bucket from dry ground and pause the listed equipment.','Usa la guía del cubo en un día seco y tranquilo. Comprueba que puedes colocar el cubo desde suelo seco y pausar el equipo indicado.'],
  ['Mark both water levels. Open Verification to save the start. Return after 24 hours to add the two final levels. If rain, refill, or swimming changed the levels, repeat the test on another day.','Marca ambos niveles. Abre Verificación para guardar el inicio. Vuelve tras 24 horas para añadir los dos niveles finales. Si la lluvia, el llenado o el baño cambiaron los niveles, repite la prueba otro día.'],
  ['If you cannot set up the bucket, keep a timed record of the pool level and any refill. Update this issue with what you observe.','Si no puedes colocar el cubo, anota el nivel y la hora y si hubo llenado. Actualiza este caso con lo que observes.'],
 ],['bucket-test'])],{ownerRecheckQuestion:'lossCompare'});
}
function refillAssessment(d,ask){
  if(!d.lossFillType)return ask('lossFillType');
  if(d.lossFillType!=='none'&&!d.lossFillLevel)return ask('lossFillLevel');
  if(d.lossFillLevel==='rising')return highWaterAssessment(d,ask);
  if(d.lossFillLevel==='low')return finding('loss-refill-with-loss','Refill water may be replacing an ongoing loss','El llenado puede estar reponiendo una pérdida','A refill that runs while the level stays low does not prove that its valve is stuck.','Un llenado que funciona mientras el nivel sigue bajo no demuestra que su válvula esté atascada.',[protect,observe,step('loss-fill-monitor','Compare the level after pausing the refill','Compara el nivel tras pausar el llenado','Use the known refill shutoff. Note the level and time. If the pool keeps falling, change the symptom to a dropping pool level to open the comparison guide. If the drop is fast or the ground changes, stop and get help.','Usa la llave conocida del llenado. Anota el nivel y la hora. Si el agua sigue bajando, cambia el síntoma a nivel de piscina que baja para abrir la guía de comparación. Si baja rápido o cambia el suelo, para y pide ayuda.',['autofill','water-loss'])],{ownerRecheckQuestion:'lossSymptom'});
  if(d.lossFillType==='none'||d.lossFillLevel==='normal')return finding('loss-refill-recheck','No continuous overfill is confirmed','No se confirma un llenado excesivo continuo','The refill is not adding water now, or it stopped at the normal level.','Ahora no añade agua o se detuvo en el nivel normal.',[observe,manual,step('loss-fill-watch','Watch the next normal refill','Observa el próximo llenado normal','Check that it stops at the intended level. If it overfills or keeps running, note the type and model and update this same issue.','Comprueba que pare en el nivel previsto. Si se desborda o no para, anota el tipo y modelo y actualiza este mismo problema.')],{status:'more'});
  const refillChecks={
   hose:['Check whether a hose timer is set to keep running. Turn off the tap and check that the water stops.','Comprueba si el temporizador de la manguera está programado para seguir. Cierra el grifo y verifica que pare el agua.'],
   float:['With the supply off, check for loose leaves blocking a visible float. Clear them only if the owner guide allows it. Leave the float in its usual position.','Con el suministro cerrado, busca hojas sueltas que bloqueen el flotador visible. Retíralas solo si lo permite la guía. Deja el flotador en su posición habitual.'],
   electronic:['Read the controller’s display. Check if a manual fill is on or the usual level setting was changed. Follow the guide for owner settings. Keep the wiring cover closed.','Lee la pantalla del control. Comprueba si el llenado manual está activo o si cambió el nivel habitual. Sigue la guía para los ajustes de usuario. Mantén cerrada la tapa del cableado.'],
  };
  return finding('loss-refill-control','Stop unwanted refill water safely','Detén el llenado no deseado con seguridad','The refill control needs checking. The exact cause depends on whether it uses a tap, float, or electronic sensor.','Hay que revisar el control de llenado. La causa depende de si usa grifo, flotador o sensor electrónico.',[step('loss-fill-stop','Use the known supply shutoff','Usa la llave de suministro conocida','If safely reachable and clearly identified, turn off the hose tap or refill supply. Do not shut random pool valves, force a float, open wiring, or block the overflow. If you cannot stop it safely, call a pool technician or plumber.','Si es accesible y está bien identificada, cierra la manguera o el suministro de llenado. No cierres válvulas al azar, fuerces el flotador, abras cables ni tapes el rebosadero. Si no puedes pararlo con seguridad, llama a un técnico o fontanero.'),checklist('loss-fill-service','Check the refill and watch when it stops','Revisa el llenado y comprueba cuándo se corta',[
   refillChecks[d.lossFillType]??['Use your pool records or the refill label to find out whether it uses a hose, a float, or a sensor. Keep the supply off until you know.','Usa los documentos de la piscina o la etiqueta para saber si el llenado usa una manguera, un flotador o un sensor. Mantén cerrado el suministro hasta saberlo.'],
   ['When the level is back to normal, watch the next refill. It should stop at the normal line. If the tap, float valve, or sensor still fails to stop it, close the supply and have that part checked.','Cuando el nivel vuelva a la normalidad, observa el siguiente llenado. Debe cortarse en el nivel habitual. Si el grifo, flotador o sensor aún falla, cierra el suministro y pide que revisen esa pieza.'],
  ],['autofill','equipment-model'])],{ownerRecheckQuestion:d.lossFillType==='unknown'?'lossFillType':'lossFillLevel'});
}
export function waterLossAssessment(id,answers){
 if(!isWaterLossEntry(id))return null;
 const d=currentWaterLossDetails(answers.details??{}),ask=question=>({status:'stop',question});
 // Invalid/stale answers are re-asked rather than accepted as evidence.
 const invalid=waterLossQuestionKeys.find(k=>d[k]!=null&&!Object.hasOwn(waterLossQuestions[k].options,d[k]));if(invalid)return ask(invalid);
 if(!d.lossSafety)return ask('lossSafety');
 if(d.lossSafety==='electrical')return {hazard:'electrical'};
 if(d.lossSafety==='tank')return equipment(answers,{eqSafety:'damaged'});
 if(d.lossSafety==='urgent')return finding('loss-urgent','Keep away and arrange urgent help','Aléjate y pide ayuda urgente','Fast water loss or ground movement can damage the pool and nearby structures.','Una pérdida rápida o movimiento del suelo puede dañar la piscina y las estructuras cercanas.',[protect,step('loss-urgent-help','Have the pool and ground assessed','Pide una revisión de la piscina y el suelo','Keep people away from the affected area. Stop refill water only with a known, safely reachable control. Have a qualified pool repair or leak specialist assess it promptly. Do not dig, drain, or keep adding water to hide the loss.','Aleja a las personas de la zona afectada. Cierra el llenado solo con un mando conocido y accesible. Pide pronto una revisión a un especialista en reparaciones o fugas. No excaves, vacíes ni sigas añadiendo agua para ocultar la pérdida.')],{safety:true,confirmation:tr('The rapid loss or ground damage has been assessed, corrected, and cleared for use.','Se evaluó y corrigió la pérdida rápida o el daño del suelo y se autorizó su uso.')});
 if(d.lossSafety==='unknown')return finding('loss-safe-check','Get a safe view before checking the loss','Busca una forma segura de revisar la pérdida','The area has not been confirmed safe to approach.','No se ha confirmado que sea seguro acercarse.',[protect,step('loss-access','Leave unsafe areas alone','No te acerques a zonas inseguras','Keep equipment closed. Do not step through water to reach a switch or inspect a leak. Ask for help checking the area, then update your observations.','Deja el equipo cerrado. No cruces agua acumulada para llegar a un interruptor o revisar una fuga. Pide ayuda para revisar la zona y actualiza tus observaciones.')]);
 if(!d.lossSymptom)return ask('lossSymptom');
 if(d.lossSymptom==='high')return highWaterAssessment(d,ask);
 if(d.lossSymptom==='refill'||id==='LOSS-FILL'&&['none','unknown'].includes(d.lossSymptom))return refillAssessment(d,ask);
 if(d.lossSymptom==='none')return finding('loss-not-observed','No ongoing water-loss problem is confirmed','No se confirma una pérdida de agua continua','Your current observation does not show the problem you selected.','Lo que observas ahora no muestra el problema elegido.',[observe,step('loss-watch','Check again during normal use','Vuelve a comprobar durante el uso normal','If the level falls again, refill runs on, or a wet spot returns, update this same issue. Do not replace parts based only on the entry you chose.','Si vuelve a bajar el nivel, no para el llenado o reaparece una zona mojada, actualiza este problema. No cambies piezas solo por la opción inicial elegida.')],{status:'more'});
 if(!d.lossLevel)return ask('lossLevel');
 if(d.lossLevel!=='normal')return finding('loss-low-water','Protect the pump before checking the water loss','Protege la bomba antes de revisar la pérdida','Low water can let air enter the pump. Confirm the normal level before running equipment.','Un nivel bajo puede dejar entrar aire en la bomba. Confirma el nivel normal antes de usar el equipo.',[protect,step('loss-level-restore','Check the normal level safely','Comprueba el nivel normal con seguridad','Use the pool and pump manuals. If safe, restore only the normal level and watch it; do not leave a hose unattended. If it drops quickly or the ground changes, stop the check and get help. Restart only as the pump manual directs.','Usa los manuales de la piscina y la bomba. Si es seguro, recupera solo el nivel normal y vigílalo; no dejes una manguera sin supervisión. Si baja rápido o cambia el suelo, para la comprobación y pide ayuda. Reinicia solo según el manual.')]);
 if(!d.lossPump)return ask('lossPump');
 if(d.lossPump!=='normal')return equipment(answers,{pumpState:d.lossPump==='prime'?'prime':d.lossPump==='fault'?'fault':'unknown'});
 if(d.lossSymptom==='level'||d.lossSymptom==='unknown')return levelCheck(d,ask);
 if(d.lossSymptom==='equipment'){
  if(!d.lossLeakSource)return ask('lossLeakSource');
  if(d.lossLeakSource==='tank')return equipment(answers,{eqSafety:'damaged'});
  if(d.lossLeakSource==='heater'){
   if(!d.lossHeatWater)return ask('lossHeatWater');
   return finding(d.lossHeatWater==='heating'?'loss-condensation':'loss-heater-review',d.lossHeatWater==='heating'?'Heat-pump condensation may explain the wet area':'Check whether the water stops with the heat off',d.lossHeatWater==='heating'?'La condensación puede explicar la zona mojada':'Comprueba si deja de salir agua al apagar la calefacción','A heat pump can collect water from the air while heating. A puddle alone does not prove a pool leak.','Una bomba de calor puede recoger agua del aire al calentar. Un charco por sí solo no demuestra una fuga de la piscina.',[protect,checklist('loss-heater-check','Compare with the heat off','Haz la comparación con la calefacción apagada',[
    ['If the heat pump’s guide allows this check, turn heat off at its normal control and leave the filter pump running if the equipment is safe. Note the pool level and where the water is coming from.','Si la guía de la bomba de calor permite esta prueba, apaga la calefacción en su mando habitual y deja la bomba del filtro en marcha si es seguro. Anota el nivel y de dónde sale el agua.'],
    ['Wait the time in the guide. If water stops coming from the heat pump and the pool level holds steady, condensation is likely. Keep the cover closed.','Espera el tiempo de la guía. Si deja de salir agua de la bomba de calor y el nivel queda estable, es probable que sea condensación. Mantén cerrada la tapa.'],
    ['If water keeps coming from the unit after the check, leave heat off. A heater technician can check for a leak inside it. If the pool loses water with no visible source, use the water level comparison.','Si tras comprobarlo sigue saliendo agua del equipo, deja apagada la calefacción. Un técnico de calentadores puede buscar una fuga interna. Si la piscina pierde agua sin origen visible, usa la comparación de niveles.'],
   ],['equipment-model','drip-notes'])],{status:d.lossHeatWater==='heating'?'more':'stop',ownerRecheckQuestion:'lossHeatWater'});
  }
  if(['rain','unknown'].includes(d.lossLeakSource))return finding('loss-wet-area-check','Confirm where the wet area comes from','Confirma de dónde viene la zona mojada','Rain or sprinkler water can look like an equipment leak. The source is not confirmed.','El agua de lluvia o riego puede parecer una fuga del equipo. El origen no está confirmado.',[protect,observe,checklist('loss-wet-watch','Track where the water returns','Anota dónde reaparece el agua',[
   ['Wait for rain or sprinkler water to dry. If the equipment is safe to use, note where a fresh drip appears during its usual cycle.','Espera a que se seque el agua de lluvia o riego. Si el equipo se puede usar con seguridad, anota dónde aparece un goteo nuevo durante su ciclo habitual.'],
   ['Update the source if you see water at the lid, a pipe joint, or the waste outlet. If everything stays dry, check again at the next normal cycle.','Actualiza el origen si ves agua en la tapa, una unión de tubería o la salida de desagüe. Si todo sigue seco, vuelve a mirar en el siguiente ciclo normal.'],
  ],['drip-notes'])],{ownerRecheckQuestion:'lossLeakSource'});
  const leakChecks={
   waste:step('loss-equipment-service','Check the filter setting','Comprueba la posición del filtro','Stop the pump before any filter-valve change. Check the documented normal FILTER setting in your manual. If water still escapes in that setting, have the valve checked. Do not plug the waste pipe.','Apaga la bomba antes de cambiar la válvula. Revisa la posición normal FILTER documentada en el manual. Si sigue saliendo agua en esa posición, pide que revisen la válvula. No tapes la tubería de desagüe.',['drip-notes','equipment-model']),
   pump:checklist('loss-equipment-service','Check the pump lid seal','Revisa la junta de la tapa de la bomba',[
    ['Look for where a fresh drip starts. A drip at the closed lid can come from the rubber seal under the lid. Water from the motor or pump body needs a pump repair technician.','Mira dónde empieza el goteo. Si gotea por la tapa cerrada, puede fallar la junta de goma de abajo. Si sale agua del motor o del cuerpo de la bomba, llama a un técnico de bombas.'],
    ['For a seal the pump guide lists as an owner part, shut off power at the breaker and turn off automatic starts. Let the pump cool and follow the guide to release all pressure. Open the lid only after a working gauge reads 0 psi and all pressure is gone.','Si la guía indica que puedes revisar la junta, corta la corriente en el cuadro y desactiva el arranque automático. Deja enfriar la bomba y sigue la guía para liberar toda la presión. Abre la tapa solo cuando un manómetro que funcione marque 0 psi y no quede presión.'],
    ['Clean and seat the seal as the guide shows. Replace a worn seal only with the exact part for your model. Leave the lid closed if you cannot use the guide safely.','Limpia y coloca la junta como indica la guía. Si está gastada, usa solo el repuesto exacto para tu modelo. Deja cerrada la tapa si no puedes seguir la guía con seguridad.'],
   ],['drip-notes','equipment-model']),
   joint:checklist('loss-equipment-service','Find the joint that leaks','Localiza la unión que pierde agua',[
    ['Look for a fresh drip on a threaded connector or glued pipe joint. Record the location. Turn off the pump before any work on the pipes.','Busca un goteo nuevo en un conector roscado o en una unión pegada. Anota dónde está. Apaga la bomba antes de trabajar en las tuberías.'],
    ['If the guide identifies an owner-replaceable seal, use its steps to isolate the equipment, cut power, and release all pressure before touching the joint. Use only the exact part listed for the model. A glued joint or hidden pipe leak needs a repair technician.','Si la guía identifica una junta que puedes cambiar, sigue sus pasos para aislar el equipo, cortar la corriente y liberar toda la presión antes de tocar la unión. Usa solo el repuesto exacto del modelo. Si la fuga está en una unión pegada o tubería oculta, llama a un técnico.'],
   ],['drip-notes','equipment-model']),
  };
  return finding('loss-equipment-leak',d.lossLeakSource==='waste'?'Water may be escaping through the waste outlet':'An equipment leak needs a closer check',d.lossLeakSource==='waste'?'Puede salir agua por el desagüe del filtro':'Una fuga del equipo necesita revisión','Your observation narrows the area, but does not identify the failed seal, pipe, or valve.','Tu observación acota la zona, pero no identifica qué junta, tubería o válvula falla.',[protect,manual,leakChecks[d.lossLeakSource],step('loss-repair-recheck','Recheck after the repair','Comprueba después de la reparación','Restart only as the manual directs. Check for leaks, normal flow, and a stable pool level. Stop again if water continues escaping.','Reinicia solo según el manual. Comprueba fugas, caudal normal y un nivel estable. Para de nuevo si sigue escapando agua.')],{ownerRecheckQuestion:'lossLeakSource'});
 }
 if(!d.lossSpaLayout)return ask('lossSpaLayout');
 if(d.lossSpaLayout==='separate')return levelCheck(d,ask);
 if(!d.lossSpaTiming)return ask('lossSpaTiming');
 if(!d.lossSpaPool)return ask('lossSpaPool');
 const backflow=d.lossSpaLayout==='raised'&&d.lossSpaTiming==='off'&&d.lossSpaPool==='rises';
 return finding(backflow?'loss-spa-transfer':'loss-spa-review',backflow?'Spa water may be moving back into the pool':'Check the spa’s water loss and controls',backflow?'El agua del spa puede estar volviendo a la piscina':'Revisa la pérdida y los mandos del spa',backflow?'A raised spa dropping as the pool rises can point to water moving through shared plumbing. It does not prove a broken check valve.':'The level change does not identify whether water is moving between the pool and spa or escaping elsewhere.',backflow?'Si baja un spa elevado y sube la piscina, el agua puede pasar por las tuberías compartidas. No demuestra una válvula antirretorno rota.':'El cambio de nivel no identifica si el agua pasa entre piscina y spa o se escapa por otro lugar.',[protect,observe,checklist('loss-spa-service','Compare both levels during one normal cycle','Compara ambos niveles en un ciclo normal',[
  ['Note the pool and spa levels and the mode shown while the pump is running. Check the settings in the guide for your setup. Leave the valves alone.','Anota los niveles de la piscina y del spa y el modo que muestra la pantalla con la bomba en marcha. Revisa los ajustes en la guía de tu instalación. Deja las válvulas en su sitio.'],
  ['When the pump stops on its own, measure both levels again. Open Verification to save both times and levels.','Cuando la bomba se pare sola, vuelve a medir ambos niveles. Abre Verificación para guardar las dos horas y los niveles.'],
  backflow?['If the spa still drains into the pool with the usual settings, have a pool technician check the valves that keep water from flowing back. Share the timing and both levels.','Si el spa sigue perdiendo agua hacia la piscina con los ajustes habituales, pide a un técnico que revise las válvulas que impiden el retorno. Comparte los tiempos y ambos niveles.']:['If both levels drop, use the pool water loss comparison. If only the spa drops repeatedly, keep a record of when it happens. That helps locate a leak if there is no visible source.','Si bajan ambos niveles, usa la comparación de pérdida de agua. Si solo baja el spa una y otra vez, anota cuándo ocurre. Eso ayuda a localizar una fuga si no se ve el origen.'],
 ],['spa-transfer','pool-spa-water-path'])],{ownerRecheckQuestion:'lossSpaPool'});
}
