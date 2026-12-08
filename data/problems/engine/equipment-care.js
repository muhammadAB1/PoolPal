// Copied from Pool-Tonic-Visible-Pool-Problems. Do not edit. Run npm run sync:problems.
// Direct equipment entry points reuse the approved pump/filter findings.
// These keys do not activate or renumber the older PT-013+ catalog.
import {refineEquipment,equipmentQuestionKeys} from './problem-refinement.js';
import {pumpFlowStop,pumpSkimmerStep,pumpBasketIfNeeded,pumpPrimeStep,pumpFlowClues} from './pump-water-checks.js';
const tr=(en,es)=>({en,'es-ES':es});
const q=(en,es,options,tip)=>({label:tr(en,es),options:Object.fromEntries(Object.entries(options).map(([k,v])=>[k,tr(...v)])),...(tip?{tip:tr(...tip)}:{})});
export const equipmentEntries={
 'EQ-PUMP-START':{title:tr('Pump won’t start','La bomba no arranca'),art:'pump',group:'equipment'},
 'EQ-PUMP-WATER':{title:tr('Pump runs but loses water flow','La bomba funciona pero pierde el caudal'),art:'pump',group:'equipment'},
 'EQ-FLOW':{title:tr('Weak return jets','Las boquillas tienen poco caudal'),art:'jetWeak',group:'equipment'},
 'EQ-PUMP-NOISE':{title:tr('Pump is noisy, hot, or keeps stopping','La bomba hace ruido, se calienta o se para'),art:'pump',group:'equipment'},
 'EQ-FILTER-PRESSURE':{title:tr('Filter pressure is high or low','La presión del filtro está alta o baja'),art:'gauge',group:'equipment'},
 'EQ-FILTER-RETURN':{title:tr('Sand, powder, or dirt comes from the jets','Sale arena, polvo o suciedad por las boquillas'),art:'filter',group:'equipment'},
};
export const isEquipmentEntry=id=>Object.hasOwn(equipmentEntries,id);
export const equipmentQuestions={
 eqSafety:q('Have you noticed any damage or warning signs?','¿Has notado daños o señales de peligro?',{
  dry:['Yes, it is dry, closed, and has no visible damage','Sí, está seco, cerrado y sin daños visibles'],
  wet:['It was flooded, or I see damaged wiring or a burned area','Se inundó, veo cables dañados o una zona quemada'],
  damaged:['The filter tank, lid, or clamp is damaged or leaking','El depósito, la tapa o la abrazadera del filtro está dañado o pierde agua'],
 }),
 eqFocus:q('With the pump running steadily, what do you notice now?','Con la bomba funcionando de forma estable, ¿qué notas ahora?',{
  weak:['The jets are weaker than usual','Las boquillas tienen menos fuerza de lo habitual'],
  pressure:['The filter gauge reads higher or lower than usual','El manómetro del filtro marca más o menos de lo habitual'],
  material:['Sand, powder, or dirt seems to come from a jet','Parece salir arena, polvo o suciedad por una boquilla'],
  air:['New bubbles keep coming from the jets','Salen burbujas nuevas constantemente por las boquillas'],
  normal:['None of these. Flow looks normal now.','Nada de esto: el caudal parece normal ahora'],
  unknown:['I cannot tell safely','No puedo comprobarlo con seguridad'],
 }),
 eqJets:q('Which return jets got weaker?','¿Qué boquillas de retorno perdieron fuerza?',{
  one:['Just one jet. The others still feel normal.','Solo una. Las demás siguen como siempre.'],
  several:['Several or all of the jets','Varias o todas las boquillas'],
  unknown:['I could not compare the jets','No pude comparar las boquillas'],
 }),
 eqNextRun:q('Did the pump start at its next scheduled time?','¿Arrancó la bomba a la siguiente hora prevista?',{
  normal:['Yes, it started and the jets ran normally','Sí, arrancó y los chorros funcionaron con normalidad'],
  missed:['No, it stayed off when the run was due','No, siguió apagada a la hora prevista'],
  stopped:['It started, but water stopped coming out of the jets','Arrancó, pero dejó de salir agua por las boquillas'],
  fault:['It ground, got very hot, or tripped a breaker','Hizo un ruido de roce, se calentó mucho o saltó el interruptor'],
  pending:['I have not seen the next run yet','Aún no he visto el próximo ciclo'],
 }),
 eqReturnTiming:q('When did material come out of the jet?','¿Cuándo salió material por la boquilla?',{
  brief:['Only briefly, right after filter service. The next full run stayed clear.','Solo un momento tras revisar el filtro. No salió nada en el siguiente ciclo completo.'],
  ongoing:['It kept coming out or returned in the next run','Siguió saliendo o volvió en el próximo ciclo'],
  unknown:['I have not seen a full run since it started','Desde entonces no he visto un ciclo completo'],
 }),
 eqLevel:q('Where is the pool water compared with the skimmer opening?','¿Dónde está el agua respecto a la abertura del skimmer?',{
  normal:['At its normal level, usually halfway up the opening','En su nivel normal, normalmente a mitad de la abertura'],
  low:['Below its normal level or the opening is sucking air','Por debajo del nivel normal o la abertura aspira aire'],
 },['The skimmer is the opening at the waterline that catches floating leaves.','El skimmer es la abertura en la línea del agua que recoge hojas flotantes.']),
 eqSpeed:q('Was the pump at its usual speed and in its usual pool or spa mode?','¿La bomba estaba a su velocidad habitual y en su modo normal de piscina o spa?',{
  same:['Yes, the speed and pool/spa mode are the same','Sí: la velocidad y el modo piscina/spa son los mismos'],
  changed:['No, the speed or pool/spa mode changed','No: cambió la velocidad o el modo piscina/spa'],
  unknown:['I do not know the usual setting','No conozco el ajuste habitual'],
 },['A slower pump can make the jets gentler. Compare with the usual flow at that speed.','A menor velocidad de la bomba, las boquillas pueden tener menos caudal. Compáralo con el caudal normal a esa velocidad.']),
 eqPressure:q('What did you notice on the filter gauge?','¿Qué notaste en el manómetro del filtro?',{
  danger:['Pressure went above the manual’s safe limit or rose very fast','La presión superó el límite seguro del manual o subió muy deprisa'],
  gauge:['The gauge is damaged, unreadable, or did not return to zero after pressure was fully released','El manómetro está dañado, no se lee o no volvió a cero tras liberar toda la presión'],
  clean:['Pressure reached the manual’s cleaning point above the clean reading','La presión alcanzó el punto de limpieza del manual respecto a la lectura en limpio'],
  high:['Pressure was above the clean reading but below the cleaning point','La presión superó la lectura en limpio sin llegar al punto de limpieza'],
  low:['Pressure was below the clean reading, or at zero, with the pump running','La presión estaba por debajo de la lectura en limpio o en cero, con la bomba en marcha'],
  normal:['Pressure was near the usual clean reading','La presión estaba cerca de la lectura en limpio habitual'],
  offOnly:['I only saw the gauge while the pump was off','Solo vi el manómetro con la bomba apagada'],
  unknown:['I don’t know the clean reading or the manual’s cleaning point','No conozco la lectura en limpio o el punto de limpieza del manual'],
 },['Compare with the pressure just after cleaning at the same speed and in the same pool or spa mode. Many filters need cleaning 8 to 10 psi above that reading. Use your manual’s limit.','Compara con la presión justo después de limpiar, a la misma velocidad y en el mismo modo de piscina o spa. Muchos filtros necesitan limpieza entre 8 y 10 psi por encima de esa lectura. Usa el límite del manual.']),
 eqPressureResult:q('What happened after the pressure and flow checks?','¿Qué pasó después de revisar la presión y el caudal?',{
  normal:['Flow returned and pressure is near the clean reading','Volvió el caudal y la presión está cerca de la lectura en limpio'],
  high:['Pressure stayed high and the jets are weak','La presión sigue alta y los chorros tienen poca fuerza'],
  low:['Pressure stayed low and the jets are weak','La presión sigue baja y los chorros tienen poca fuerza'],
  stopped:['The pump is on, but water stopped coming out of the jets','La bomba está encendida, pero dejó de salir agua por las boquillas'],
  danger:['Pressure jumped quickly or passed the safe limit','La presión subió rápido o superó el límite seguro'],
  damaged:['I see a leak or damage at the tank, lid, or clamp','Veo una fuga o un daño en el depósito, la tapa o la abrazadera'],
  pending:['I have not finished the checks yet','Aún no he terminado las comprobaciones'],
 }),
 eqReturn:q('Where is the material actually coming from?','¿De dónde sale realmente el material?',{
  jet:['I repeatedly see it leaving a return jet','Veo que sale repetidamente por una boquilla'],
  floor:['It is already on the pool floor, not coming from a jet','Ya está en el fondo, no sale de una boquilla'],
  cloud:['The water is cloudy, but I have not seen material leave a jet','El agua está turbia, pero no vi salir material por una boquilla'],
  unknown:['I cannot confirm where it comes from','No puedo confirmar de dónde sale'],
 },['Never test suction with your hand.','Nunca pruebes la aspiración con la mano.']),
 eqClue:q('Which other clue can you see?','¿Qué otra pista puedes ver?',{
  skimmer:['The skimmer basket at the pool edge is packed with leaves','El cesto del skimmer en el borde está lleno de hojas'],
  pumpBasket:['Debris fills the pump basket under its clear lid','Hay residuos en el cesto de la bomba bajo la tapa transparente'],
  air:['New bubbles keep entering the pump basket or leaving the jets','Entran burbujas nuevas en el cesto o salen por las boquillas'],
  valve:['The flow changed after a valve was moved','El caudal cambió tras mover una válvula'],
  material:['Material repeatedly leaves a return jet','Sale material repetidamente por una boquilla'],
  none:['None of these, or I cannot check safely','Nada de esto o no puedo comprobarlo con seguridad'],
 },['The pump basket is under the clear lid on many models.','En muchos modelos, el cesto de la bomba está bajo la tapa transparente.']),
};
export const directEquipmentQuestionKeys=[...equipmentQuestionKeys,...Object.keys(equipmentQuestions)];
export const equipmentDetails=values=>Object.fromEntries(['pumpModel','filterModel','equipmentMessage'].map(k=>[k,String(values[k]??'').trim().slice(0,160)]));
const step=(key,en,es,a,b,cards)=>({key,title:tr(en,es),body:{...tr(a,b),...(cards?{infoCards:cards}:{})}});
const manual=step('equipment-manual','Find the right manual','Busca el manual correcto','Read the model label from outside. Keep the exact screen message, if any. Use that model’s manual for controls, cleaning, and startup. Do not remove a cover to find a label.','Lee la etiqueta desde fuera. Guarda el mensaje exacto de la pantalla, si lo hay. Usa el manual de ese modelo para controles, limpieza y arranque. No quites una tapa para buscar la etiqueta.',['equipment-model']);
const stop=step('equipment-stop','Turn the pump off safely','Apaga la bomba con seguridad','Use a safe, dry control and stop the timer. Do not touch wet wiring or open the pump or filter. A tank can hold pressure after the pump stops.','Usa un mando seco y seguro y para el temporizador. No toques cables mojados ni abras la bomba o el filtro. El depósito puede guardar presión tras parar la bomba.');
function own(id,title,reason,plan,extra={}){return {status:extra.status??'stop',assessment:{id,title,reason,plan,status:extra.status??'stop',editable:true,requiresChecklist:true,alternatives:[],...extra,equipment:true,equipmentEntry:true,equipmentRevision:3,noDosing:true}};}
export function mechanicalEquipmentResult(result){
 if(!result?.assessment)return result;
 const a=result.assessment;
 // Direct mechanical care does not require a second water test or offer chemicals.
 return {...result,assessment:{...a,...(a.id==='pump-off'?{reason:tr('Check the normal controls and schedule before assuming the pump has failed.','Comprueba los controles y el horario antes de dar por hecho que la bomba está averiada.')}:{}),equipmentEntry:true,equipmentRevision:3,noDosing:true,plan:a.jetCare?a.plan:a.plan.filter(s=>!['verify','readings'].includes(s.key))}};
}
const reuse=mechanicalEquipmentResult;
const gaugeZero=step('equipment-gauge-zero','Check whether the gauge returns to zero','Comprueba si el manómetro vuelve a cero',
 'Turn off the pump. Switch off its breaker and any auto start controls. If the tank looks sound and you can safely reach the air valve, stand to the side and let the pressure out as your manual shows. The gauge should read 0 psi after all pressure is gone. Keep the lid and clamp closed. If you cannot release the pressure safely or the gauge looks wrong, leave the pump off.',
 'Apaga la bomba. Corta la corriente en su interruptor y apaga los mandos de arranque automático. Si el tanque está en buen estado y puedes llegar con seguridad a la purga de aire, ponte a un lado y libera la presión según el manual. El manómetro debe marcar 0 psi cuando no quede presión. Deja cerradas la tapa y la abrazadera. Si no puedes liberar la presión con seguridad o el manómetro falla, deja la bomba apagada.');
const returnPath=step('equipment-return-path','Look for a blocked path back to the pool','Busca qué puede bloquear el agua de vuelta a la piscina',
 'With the pump off, look for a plug or debris at a return jet from the deck. Compare labeled return valves with their usual positions. Leave the filter, heater, and chlorine feeder closed. If you do not know what a valve does, leave it in place.',
 'Con la bomba apagada, mira desde el borde si hay un tapón o residuos en una boquilla. Compara las válvulas de retorno con sus posiciones habituales. Deja cerrados el filtro, el calentador y el dosificador de cloro. Si no sabes qué hace una válvula, déjala como está.');
const comparePressure=step('equipment-baseline','Compare at the same speed and mode','Compara a la misma velocidad y en el mismo modo',
 'Find the pressure you noted just after cleaning the filter. With safe equipment and a working gauge, compare during a normal run at the same speed and in the same pool or spa mode. If pressure shoots up, passes the safe limit in your manual, or the jets stop, turn the pump off.',
 'Busca la presión que anotaste justo tras limpiar el filtro. Si el equipo está en buen estado y el manómetro funciona, compara durante un ciclo a la misma velocidad y en el mismo modo. Si la presión sube de golpe, supera el límite seguro del manual o las boquillas dejan de dar agua, apaga la bomba.',['filter-reading']);
export function equipmentPressureStop(gauge=false){
 const title=gauge?tr('The filter gauge may be faulty','El manómetro del filtro puede estar fallando')
   :tr('Filter pressure rose too fast or went above the safe limit','La presión del filtro subió muy rápido o superó el límite seguro');
 const reason=gauge?tr('A gauge that sticks, is hard to read, or is damaged cannot give you a safe reading.',
   'Un manómetro atascado, difícil de leer o dañado no da una lectura segura.')
   :tr('A dirty filter, a closed valve, or a blocked return can slow the water. Keep the pump off while you look for a cause.',
   'Un filtro sucio, una válvula cerrada o una boquilla tapada pueden frenar el agua. Deja la bomba apagada mientras buscas la causa.');
 const next=gauge?step('equipment-gauge-replace','Replace a bad gauge before running the pump','Cambia un manómetro averiado antes de usar la bomba',
   'If you cannot read the gauge, it is damaged, or it stays above 0 psi after all pressure is gone, it needs a replacement. Use the part and steps in your filter manual. If you cannot confirm that all pressure is gone, leave the gauge, lid, and clamp in place. Keep the pump off until the gauge works.',
   'Si no puedes leer el manómetro, está dañado o queda por encima de 0 psi tras liberar toda la presión, hay que cambiarlo. Usa la pieza y los pasos del manual. Si no puedes saber si queda presión, deja el manómetro, la tapa y la abrazadera en su sitio. Deja la bomba apagada hasta que el manómetro funcione.')
   :step('equipment-pressure-limit','Read your filter’s safe limit','Busca el límite seguro de tu filtro',
    'Find the model on the outside label. Look up the safe pressure limit in the manual. A rise of 8 to 10 psi over the clean reading is a common cue to clean. It is a separate limit. If you cannot find and fix the cause of the spike, leave the pump off and ask a pool tech to check the system.',
    'Busca el modelo en la etiqueta de fuera y el límite seguro en el manual. Una subida de 8 a 10 psi sobre la lectura en limpio suele indicar que toca limpiar. Es otro límite. Si no puedes encontrar y corregir la causa de la subida, deja la bomba apagada y pide a un técnico que revise el sistema.',['equipment-model']);
 return own(gauge?'filter-gauge-check':'filter-pressure-stop',title,reason,
   [stop,gaugeZero,...(gauge?[]:[returnPath]),next],
   {safety:true,confirmation:tr('The pressure or gauge fault has been repaired and the equipment is cleared to restart.','Se reparó el fallo de presión o del manómetro y se autorizó reiniciar el equipo.')});
}

function highPressureCheck({afterCleaning=false}={}){
 return own('filter-return-restriction',tr('Water may be slow to return to the pool','Puede que el agua vuelva despacio a la piscina'),
  afterCleaning?tr('Pressure is still high after cleaning. Check the gauge and the path back to the pool before replacing parts.',
    'La presión sigue alta después de limpiar. Revisa el manómetro y el paso de agua hacia la piscina antes de cambiar piezas.'):
   tr('The reading is above your clean pressure but below the point to clean the filter. Start with the gauge and the path back to the pool.',
      'La presión está por encima de la lectura en limpio sin llegar al punto de limpieza. Empieza por el manómetro y el paso de agua hacia la piscina.'),[
  gaugeZero,returnPath,comparePressure,
  step('equipment-pressure-bypass','Use RECIRCULATE only if your manual shows a test','Usa RECIRCULATE solo si el manual indica una prueba',
   'If your sand or D.E. filter has a RECIRCULATE setting and the manual shows how to test it, use it only if the system runs safely. Turn the pump off before each valve change. Stronger jets in this mode can point to the filter or its valve. Use the jets to compare flow. With the pump off, return the valve to FILTER. Keep cartridges in place.',
   'Si tu filtro de arena o de tierra de diatomeas tiene RECIRCULATE y el manual indica cómo probarlo, usa esa opción solo si el equipo funciona de forma segura. Apaga la bomba antes de cada cambio de válvula. Si sale más agua por las boquillas en ese modo, el problema puede estar en el filtro o su válvula. Compara el caudal en las boquillas. Con la bomba apagada, vuelve a FILTER. Deja los cartuchos en su sitio.'),
  ...(afterCleaning?[step('equipment-pressure-after-clean','Use the result to choose the next check','Usa el resultado para elegir qué revisar',
   'If steady flow comes back and pressure is near the clean reading in FILTER, record it in Verification. If pressure stays high after the return checks, leave the pump off. A filter technician can check the gauge and look for a blockage in the filter valve or return pipes.',
   'Si vuelve el caudal continuo y la presión queda cerca de la lectura en limpio en FILTER, anótalo en Verificación. Si sigue alta tras revisar el retorno, deja la bomba apagada. Un técnico puede revisar el manómetro y buscar un atasco en la válvula del filtro o en las tuberías de retorno.')]:[]),
 ]);
}

function pressureRestored(id){
 return own(id,tr('Filter pressure and flow returned to normal','La presión y el caudal volvieron a la normalidad'),
  tr('The jets are steady and pressure is near the clean reading.','Los chorros son constantes y la presión está cerca de la lectura en limpio.'),[
  step('equipment-pressure-recheck','Save the clean reading','Guarda la lectura en limpio',
    'Write down the clean pressure, pump speed, and Pool or Spa mode. During the next normal run, confirm the jets stay steady and the tank stays dry. Record the result in Verification.',
    'Anota la presión en limpio, la velocidad de la bomba y el modo Piscina o Spa. En el próximo ciclo normal, comprueba que los chorros sean constantes y que el depósito siga seco. Anota el resultado en Verificación.'),
 ],{ownerRecheckQuestion:'eqPressureResult'});
}

function lowPressureCheck(checked){
 if(checked==='normal')return pressureRestored('filter-pressure-low');
 if(checked==='low')return own('filter-pressure-low',tr('Pressure and flow are still low','La presión y el caudal siguen bajos'),
  tr('The jets are still weak after the water supply checks at the same speed and mode.','Los chorros siguen débiles tras revisar el paso de agua a la misma velocidad y en el mismo modo.'),[
  step('equipment-low-flow-next','Check the last clues before restarting','Revisa las últimas pistas antes de arrancar',
   'Check that the marked inlet valves match their normal setup. If the level, baskets, lid seal, and valve settings are all right but flow remains weak, keep the pump off. A technician can look for an obstruction in the inlet pipe or the impeller.',
   'Comprueba que las válvulas de entrada marcadas coincidan con su posición habitual. Si el nivel, los cestos, la junta de la tapa y las válvulas están bien pero el caudal sigue débil, deja la bomba apagada. Un técnico puede buscar atascos en la tubería de entrada o en el impulsor.',['filter-reading','pump-weak-jets']),
 ],{ownerRecheckQuestion:'eqPressureResult',requiresRestorationReview:true});
 return own('filter-pressure-low',tr('Low filter pressure: check the water going to the pump','Presión baja: revisa el paso de agua hacia la bomba'),
  tr('Low pressure and weak jets can mean too little water is getting to the pump. If the jets are steady and the clear pump basket stays full, check the gauge first.',
     'La presión baja y el poco caudal pueden indicar que llega poca agua a la bomba. Si el cesto de la bomba está lleno de agua y el caudal es normal, revisa el manómetro.'),[
  gaugeZero,pumpSkimmerStep,pumpBasketIfNeeded,pumpPrimeStep,pumpFlowClues,
 ],{ownerRecheckQuestion:'eqPressureResult'});
}

const ask=question=>({status:'stop',question});
const pressureNeedsComparison=value=>['clean','high','low'].includes(value);

const offChecks={
 'EQ-PUMP-START':tr('Check whether the pump starts on schedule','Comprueba si la bomba arranca a su hora'),
 'EQ-PUMP-WATER':tr('Recheck whether the pump loses water flow','Comprueba si la bomba vuelve a perder caudal'),
 'EQ-FLOW':tr('Recheck the return jets during a normal run','Vuelve a comprobar las boquillas durante un ciclo normal'),
 'EQ-PUMP-NOISE':tr('Check when the pump makes noise or stops','Comprueba cuándo hace ruido o se para la bomba'),
};

function scheduledEquipmentCheck(id){
 return own('equipment-off-recheck',offChecks[id],
  tr('The pump is off on its timer. Use what you saw during its last run to check the problem you reported.',
     'La bomba está apagada por su horario. Usa lo que viste en el último ciclo para revisar el problema que indicaste.'),[
  step('pump-schedule','Check the next normal run if it is safe','Comprueba el próximo ciclo si es seguro',
    'Leave the pump off if it ran dry, got hot, made grinding noises, or tripped a breaker. Otherwise, observe the next normal run from dry ground. Select Update observations if the problem returns or the pump misses its start time.',
    'Deja apagada la bomba si funcionó en seco, se calentó, hizo un ruido de roce o saltó el interruptor. Si es seguro, observa el próximo ciclo desde un lugar seco. Pulsa Actualizar observaciones si vuelve el problema o la bomba no arranca a su hora.'),
 ],id==='EQ-PUMP-START'?{needsScheduledRun:true,ownerRecheckQuestion:'eqNextRun'}:{});
}

function pressureCleaning(d,settings){
 const configuredKind=['sand','de','cartridge'].includes(settings.filterType)?settings.filterType:null;
 const kind=d.filterKind??configuredKind;
 if(!['sand','de','cartridge','unknown'].includes(kind))return ask('filterKind');
 if(kind==='unknown')return own('filter-model-check',tr('Identify the filter before cleaning it','Identifica el filtro antes de limpiarlo'),
  tr('The pressure reached the cleaning point. Find the filter type and model to choose how to clean it.',
     'La presión alcanzó el punto de limpieza. Busca el tipo y modelo del filtro para saber cómo limpiarlo.'),[
  manual,step('equipment-identify','Read the outside label','Lee la etiqueta exterior',
    'Keep the tank closed. Look for cartridge, sand, or D.E. on the outside label. Use Update observations when you know the type.',
    'Deja el depósito cerrado. Busca cartucho, arena o D.E. en la etiqueta exterior. Pulsa Actualizar observaciones cuando sepas el tipo.'),
 ]);
 if(d.eqPressureResult==='high')return highPressureCheck({afterCleaning:true});
 if(d.eqPressureResult==='normal')return pressureRestored('filter-cleaning-due');
 if(d.eqPressureResult==='low')return lowPressureCheck();
 return own('filter-cleaning-due',tr('Filter cleaning is due','Es hora de limpiar el filtro'),
  tr('At the same pump speed and pool/spa mode, pressure reached your filter’s cleaning point. Dirt, algae, or oils may be slowing water through the filter.',
     'A la misma velocidad y en el mismo modo, la presión alcanzó el punto de limpieza del filtro. La suciedad, las algas o los aceites pueden frenar el paso del agua.'),[
  manual,
  step('equipment-filter-clean','Clean the filter for your model','Limpia el filtro según tu modelo',
    'Use the steps below and your model’s manual. Before loosening any lid or clamp, cut power so the pump cannot start, release all pressure as the manual directs, and confirm a working gauge reads 0 psi. Trapped pressure can blow the lid off.',
    'Sigue los pasos de abajo y el manual de tu modelo. Antes de aflojar una tapa o abrazadera, corta la corriente para que la bomba no arranque, libera toda la presión según el manual y confirma que un manómetro que funcione marque 0 psi. La presión atrapada puede lanzar la tapa.',['filter-reading']),
  step('equipment-pressure-recheck','Recheck pressure and return flow','Vuelve a comprobar la presión y el caudal',
    'Follow the manual to restart from the side of the tank. If flow is normal, there are no leaks, and pressure is back near the clean reading, record it at the usual speed and in the usual mode.',
    'Sigue el manual para arrancar desde un lado del depósito. Si el caudal es normal, no hay fugas y la presión volvió cerca de la lectura en limpio, anótala a la velocidad y en el modo habituales.'),
  step('equipment-pressure-persistent','If pressure stays high, stop and check the cause','Si la presión sigue alta, para y comprueba la causa',
    'Stop the pump. Compare labeled return valves with their normal settings and look for visible debris at the return jets. Leave valves you cannot match to your setup guide in place. Oil or scale may need a cleaner approved for your filter. Follow its label and your manual. Report what changed to get the next check. If the gauge stays above 0 psi after full pressure release, leave the tank closed and have the gauge checked.',
    'Para la bomba. Compara las válvulas de retorno marcadas con sus ajustes normales y mira si hay residuos en las boquillas. Deja como están las válvulas que no puedas identificar en tu guía. El aceite o la cal pueden exigir un limpiador apto para tu filtro. Sigue la etiqueta y el manual. Indica qué pasó para ver la próxima comprobación. Si el manómetro sigue por encima de 0 psi tras liberar toda la presión, deja el depósito cerrado y pide que revisen el manómetro.',['return-jet','filter-reading','filter-air-relief']),
 ],{filterKind:kind,ownerRecheckQuestion:'eqPressureResult'});
}

function pressureAssessment(d,settings){
 if(!Object.hasOwn(equipmentQuestions.eqPressure.options,d.eqPressure))return ask('eqPressure');
 if(pressureNeedsComparison(d.eqPressure)&&!Object.hasOwn(equipmentQuestions.eqSpeed.options,d.eqSpeed))return ask('eqSpeed');
 if(d.eqSpeed==='same'){
  if(d.eqPressure==='clean')return pressureCleaning(d,settings);
  if(d.eqPressure==='high')return highPressureCheck();
  if(d.eqPressure==='low')return lowPressureCheck(d.eqPressureResult);
 }
 return own('filter-pressure-baseline',tr('Check pressure during a normal pump run','Comprueba la presión durante un ciclo normal'),
  d.eqPressure==='normal'&&d.eqSpeed==='same'
   ?tr('Your last reading was below the filter’s cleaning point. Recheck if the pressure rises again.','La última lectura estaba por debajo del punto de limpieza del filtro. Vuelve a comprobar si la presión sube otra vez.')
   :tr('Use a running reading and compare it with the clean pressure at the same speed and in the same mode.','Usa una lectura con la bomba en marcha. Compárala con la presión en limpio a la misma velocidad y en el mismo modo.'),[
  gaugeZero,comparePressure,
 ]);
}

export function equipmentAssessment(id,answers,settings={}){
 if(!isEquipmentEntry(id))return null;
 const d=answers.details??{};
 const valid=key=>Object.hasOwn(equipmentQuestions[key].options,d[key]);
 if(d.eqSafety==='wet')return {hazard:'electrical'};
 if(d.eqSafety==='damaged'||d.eqPressureResult==='damaged')return own('filter-damage-stop',tr('Keep damaged filter equipment off','Mantén apagado el filtro dañado'),tr('A leaking or damaged tank, lid, or clamp needs a service check before restart.','Una fuga o daño en el depósito, tapa o abrazadera requiere una revisión antes de reiniciar.'),[stop,manual,step('equipment-service','Arrange a filter safety check','Pide una revisión de seguridad del filtro','Have a qualified pool technician check the damaged part. Do not tighten a clamp or patch a pressurized tank. Restart only when the repair and safe startup checks are complete.','Pide a un técnico cualificado que revise la pieza dañada. No aprietes una abrazadera ni parches un depósito a presión. Reinicia solo tras la reparación y las comprobaciones de arranque seguro.')],{safety:true,confirmation:tr('The damaged filter equipment has been repaired and cleared to restart.','Se reparó el filtro dañado y se autorizó reiniciarlo.')});
 if(d.eqAccess==='help'||d.eqSafety==='unknown')return reuse(refineEquipment(id,{...answers,details:{...d,pumpAccess:'help'}},settings));
 if(!valid('eqSafety'))return ask('eqSafety');
 if(d.eqSafety==='unknown')return reuse(refineEquipment(id,{...answers,details:{pumpState:'unknown'}},settings));
 if(d.pumpAccess==='help')return reuse(refineEquipment(id,answers,settings));
 if(d.eqPressureResult==='danger')return equipmentPressureStop();
 if(['danger','gauge'].includes(d.eqPressure))return equipmentPressureStop(d.eqPressure==='gauge');
 if(d.eqPressureResult==='stopped')return reuse(refineEquipment(id,{...answers,details:{...d,pumpState:'prime'}},settings));
 if(!['off','prime','fault','running','unknown'].includes(d.pumpState))return ask(answers.flow==='abnormal'?'runningPumpState':'pumpState');
 const highPressure=id==='EQ-FILTER-PRESSURE';
 const scheduledOff=d.pumpState==='off'&&d.pumpSchedule==='scheduled';
 const reportedMaterial=d.eqFocus==='material'||d.eqClue==='material';
 const returned=reportedMaterial||scheduledOff&&id==='EQ-FILTER-RETURN';
 if(scheduledOff){
  if(highPressure||d.eqFocus==='pressure'||pressureNeedsComparison(d.eqPressure))return pressureAssessment(d,settings);
  if(!returned){
   if(id==='EQ-PUMP-START'){
    if(d.eqNextRun==='normal')return own('equipment-scheduled-start-confirmed',tr('The pump started at the next scheduled time','La bomba arrancó a la siguiente hora prevista'),tr('The pump started by itself and the jets ran as usual.','La bomba arrancó sola y los chorros funcionaron como siempre.'),[
     step('pump-schedule-result','Save the next-run result','Guarda lo que pasó en el siguiente ciclo','Use Verification to save the result. If it misses another start, update this problem with the time and what the screen shows.','Usa Verificación para guardar el resultado. Si vuelve a faltar un arranque, actualiza el problema con la hora y lo que muestra la pantalla.'),
    ],{status:'more'});
    if(d.eqNextRun==='missed')return reuse(refineEquipment(id,{...answers,details:{...d,pumpSchedule:'unexpected'}},settings));
    if(d.eqNextRun==='stopped')return reuse(refineEquipment(id,{...answers,details:{...d,pumpState:'prime'}},settings));
    if(d.eqNextRun==='fault')return reuse(refineEquipment(id,{...answers,details:{...d,pumpState:'fault'}},settings));
   }
   return scheduledEquipmentCheck(id);
  }
 }else{
  if(d.pumpState!=='running')return reuse(refineEquipment(id,answers,settings));
  if(!valid('eqFocus'))return ask('eqFocus');
  if(d.eqFocus==='pressure'||highPressure&&['normal','unknown'].includes(d.eqFocus))return pressureAssessment(d,settings);
  if(d.eqFocus==='unknown')return reuse(refineEquipment(id,{...answers,details:{pumpState:'unknown'}},settings));
 }
 if(!scheduledOff&&d.eqFocus==='normal')return own('equipment-normal',tr('No equipment fault is confirmed right now','Ahora no se confirma una avería'),tr('The symptom you selected is not enough to diagnose a fault. Your current observation shows steady operation.','El síntoma que elegiste no basta para diagnosticar una avería. Ahora observas un funcionamiento estable.'),[step('equipment-watch','Check during the usual run','Comprueba durante el ciclo habitual','Watch flow, pressure, and the display at the normal speed and mode. If the symptom returns, update your observations on this same problem. Do not buy parts based only on the entry you chose.','Observa el caudal, la presión y la pantalla a la velocidad y modo habituales. Si vuelve el síntoma, actualiza este mismo problema. No compres piezas solo por la opción inicial que elegiste.')],{status:'more'});
 if(returned){
  if(!valid('eqReturn'))return ask('eqReturn');
  if(d.eqReturn==='jet'){
   if(answers.primaryQuestionsFirst&&!valid('eqReturnTiming')&&!d.filterReturnResult)return ask('eqReturnTiming');
   if(d.eqReturnTiming==='brief'&&!d.filterReturnResult)return own('filter-return-after-service',tr('The jets cleared after filter service','Las boquillas se aclararon tras revisar el filtro'),tr('A short burst after service that is gone after a full run is less likely to be a filter fault.','Si salió material un momento tras revisar el filtro y no volvió en un ciclo completo, es menos probable que falle el filtro.'),[
    step('filter-return-watch','Watch the next usual run','Observa el próximo ciclo habitual','Keep the tank closed. If fresh material comes out of a jet again, choose Report what changed. The next check depends on your filter type.','Deja cerrado el depósito. Si vuelve a salir material por una boquilla, pulsa Indica qué cambió. La siguiente comprobación depende de tu filtro.',['filter-media-or-debris']),
   ],{status:'more',ownerRecheckQuestion:'eqReturnTiming'});
   return reuse(refineEquipment(id,{...answers,details:{...d,equipmentClue:'material'}},settings));
  }
  if(['floor','cloud'].includes(d.eqReturn)&&!scheduledOff){
   const details={...d};
   for(const key of equipmentQuestionKeys){
    if(key==='airSource'&&(d.ffBubbles==='jets'||['jets','oilyJets'].includes(d.ffWaterline)))continue;
    delete details[key];
   }
   // Preserve completed equipment checks if weak flow still needs attention.
   if(answers.flow!=='normal'||d.cloudFilter==='weak'){details.pumpState='running';details.equipmentClue='none';}
   details.sample=d.eqReturn==='floor'?'settles':'stays';
   return {delegate:{id:'PT-001',answers:{...answers,clue:'none',details}}};
  }
  return own('filter-return-check',tr('Confirm where the material comes from','Confirma de dónde sale el material'),tr('Dirt on the floor or cloudy water does not prove that the filter is damaged.','La suciedad del fondo o el agua turbia no demuestra que el filtro esté dañado.'),[step('equipment-watch','Watch from the deck','Observa desde el borde','During a normal run, watch for material coming out of a jet. Update this problem if you see it. If the issue is cloudy water or debris already in the pool, use the matching water problem.','Durante un ciclo normal, mira si sale material por una boquilla. Actualiza este problema si lo ves. Si hay agua turbia o residuos que ya están en la piscina, elige el problema de agua correspondiente.')]);
 }
 for(const key of ['eqLevel','eqSpeed','eqPressure']){
  if(!valid(key))return ask(key);
  if(key==='eqLevel'&&d.eqLevel!=='normal')return own('equipment-water-level',tr('Check the water supply to the pump','Comprueba el suministro de agua a la bomba'),tr('Low pool water can let air enter the skimmer and interrupt flow.','Un nivel bajo puede dejar entrar aire por el skimmer y cortar el caudal.'),[
   pumpFlowStop,
   {...pumpSkimmerStep,body:tr(
    pumpSkimmerStep.body.en+' If the level keeps falling, leave the pump off and have the water loss checked.',
    pumpSkimmerStep.body['es-ES']+' Si sigue bajando el nivel, deja apagada la bomba y pide que revisen la pérdida.')},
   pumpBasketIfNeeded,pumpPrimeStep,pumpFlowClues,
  ]);
  if(key==='eqSpeed'&&d.eqSpeed!=='same')return own('equipment-speed-check',tr('Compare at the usual pump setting','Compara al ajuste habitual de la bomba'),tr('Changing speed or pool/spa mode changes flow and pressure. It does not prove a blockage.','Cambiar la velocidad o el modo piscina/spa cambia el caudal y la presión. No demuestra un atasco.'),[manual,step('equipment-settings','Check normal settings, then compare','Comprueba los ajustes habituales y compara','Use only the manual’s normal controls and documented settings. Do not guess a speed, move unknown valves, or bypass an alert. Compare the jets and gauge again at the usual setting. Update this problem if flow is still weak.','Usa solo los controles y ajustes habituales del manual. No adivines una velocidad, muevas válvulas desconocidas ni anules avisos. Compara las boquillas y el manómetro al ajuste habitual. Actualiza este problema si sigue habiendo poco caudal.')]);
 }
 if(pressureNeedsComparison(d.eqPressure))return pressureAssessment(d,settings);
 if(id==='EQ-FLOW'&&d.eqFocus==='weak'&&d.eqPressure==='normal'){
  if(answers.primaryQuestionsFirst&&!valid('eqJets'))return ask('eqJets');
  if(d.eqJets==='one')return own('equipment-single-return',tr('One weak jet points to a local return check','Una sola boquilla débil apunta a un problema local'),tr('The other jets and filter pressure are normal. Start at the jet that changed.','Las demás boquillas y la presión del filtro están normales. Empieza por la boquilla que cambió.'),[
   returnPath,
   step('equipment-watch-local-return','Compare that jet again','Vuelve a comparar esa boquilla','Leave the fittings in place. If that jet stays weak, or more jets get weaker, report which jets changed and what the gauge shows at the same speed.','Deja las piezas en su sitio. Si la boquilla sigue débil o pierden fuerza otras, indica cuáles cambiaron y qué marca el manómetro a la misma velocidad.',['return-jet','filter-reading']),
  ],{status:'more',ownerRecheckQuestion:'eqJets'});
 }
 if(d.eqFocus!=='air'&&!valid('eqClue'))return ask('eqClue');
 if(d.eqClue==='skimmer')return own('equipment-skimmer-basket',tr('Leaves may be blocking the skimmer basket','Puede que las hojas bloqueen el cesto del skimmer'),tr('A full basket at the pool edge can slow the water going to the pump.','Un cesto lleno en el borde puede frenar el agua hacia la bomba.'),
  [pumpFlowStop,pumpSkimmerStep,pumpBasketIfNeeded,pumpPrimeStep,pumpFlowClues]);
 return reuse(refineEquipment(id,{...answers,details:{...d,equipmentClue:d.eqFocus==='air'?'air':d.eqClue}},settings));
}
