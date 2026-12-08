// Copied from Pool-Tonic-Visible-Pool-Problems. Do not edit. Run npm run sync:problems.
import {confirmedSaltAlert} from './salt-reference.js';
// Owner checks only. Operating ranges and service procedures belong to the exact manual.
import {chemistryAssessment} from './chemistry-care.js';
import {saltChlorineCorrection,saltSalinityCheck,saltAddAmount,saltProgressCheck,saltWaterBalance,saltFlowTemperature,saltProductionHours,saltCellInspection} from './approved-treatment-copy.js';
const tr=(en,es)=>({en,'es-ES':es});
const q=(en,es,options)=>({label:tr(en,es),options:Object.fromEntries(Object.entries(options).map(([k,v])=>[k,tr(...v)]))});
const step=(key,en,es,a,b,cards=[])=>({key,title:tr(en,es),body:{...tr(a,b),infoCards:cards}});
export const saltEntries={
 'SALT-LOW':{title:tr('Salt system is not keeping chlorine up','El sistema salino no mantiene el cloro'),art:'saltCell',group:'salt'},
 'SALT-ALERT':{title:tr('Salt system shows an alert','El sistema salino muestra un aviso'),art:'equipmentLabel',group:'salt'},
 'SALT-LEVEL':{title:tr('Salt reading looks wrong','La lectura de sal parece incorrecta'),art:'saltCrystal',group:'salt'},
 'SALT-CELL':{title:tr('Cell needs inspection or cleaning','La célula necesita revisión o limpieza'),art:'saltCell',group:'salt'},
};
export const isSaltEntry=id=>Object.hasOwn(saltEntries,id);
export const saltEquipmentFields=[
 ['saltBrand','Salt system brand','Marca del sistema salino'],
 ['saltModel','Salt controller model','Modelo del controlador salino'],
 ['saltCellModel','Salt cell model','Modelo de la célula salina'],
 ['equipmentMessage','Exact message or code','Mensaje o código exacto'],
];
export const saltQuestions={
 sgSafety:q('Can you check the outside of the equipment safely?','¿Puedes mirar el exterior del equipo sin peligro?',{
  safe:['Yes, the area and electrical parts are dry and undamaged','Sí, la zona y las partes eléctricas están secas y sin daños'],
  electrical:['Floodwater, damaged wiring, a burning smell, or repeated power trips','Inundación, cable dañado, olor a quemado o cortes repetidos'],
  pressure:['A damaged or leaking filter tank, lid, or clamp','Depósito, tapa o abrazadera del filtro dañados o con fugas'],
 }),
 sgFocus:q('What have you noticed on the salt system?','¿Qué has observado en el sistema salino?',{
  low:['Free chlorine stays low','El cloro libre sigue bajo'],alert:['An alert or stopped production','Un aviso o producción detenida'],salt:['A salt reading that seems wrong','Una lectura de sal que parece incorrecta'],cell:['An inspection reminder or buildup in the cell','Un recordatorio de revisión o depósitos en la célula'],normal:['The original problem is gone','Ya no está el problema original'],unknown:['I need help identifying it','Necesito ayuda para identificarlo'],
 }),
 sgManual:q('Do you have the instructions for this controller and cell?','¿Tienes las instrucciones de este controlador y célula?',{yes:['Yes, I checked the exact model and cell type','Sí, comprobé el modelo exacto y el tipo de célula'],no:['Not yet, or I do not know the model','Aún no, o no sé el modelo']}),
 sgControl:q('Which control sets chlorine production?','¿Qué mando ajusta la producción de cloro?',{local:['The salt system’s own controls, confirmed in its manual','Los mandos del sistema salino, confirmado en el manual'],automation:['A pool controller or official app, confirmed in its manual','Un controlador o app oficial, confirmado en el manual'],unknown:['I do not know which control is in charge','No sé qué mando tiene el control']}),
 sgState:q('What does the display show during its normal run?','¿Qué muestra la pantalla durante el funcionamiento habitual?',{generating:['It reports normal production with no alert','Indica producción normal sin avisos'],paused:['Output is off or outside its usual schedule','La producción está apagada o fuera del horario habitual'],cycle:['A normal on/off cycle, confirmed in the manual','Un ciclo normal de encendido y apagado, confirmado en el manual'],alert:['An alert or fault message','Un aviso o mensaje de avería'],dark:['No display or no power indication','Pantalla apagada o sin indicación de alimentación'],unknown:['I have not confirmed what it means','No he confirmado qué significa']}),
 sgAlert:q('What kind of message is shown?','¿Qué tipo de mensaje aparece?',{flow:['No flow or a flow warning','Sin caudal o aviso de caudal'],salt:['Low salt, high salt, or check salt','Sal baja, alta o comprobar sal'],temperature:['Water too cold or too hot','Agua demasiado fría o caliente'],cell:['Inspect or clean cell','Revisar o limpiar la célula'],service:['Service fault or another code','Avería de servicio u otro código'],noMessage:['No message is showing now','Ahora no aparece ningún mensaje'],unknown:['Another message, or I am not sure what it means','Otro mensaje, o no sé qué significa']}),
 sgTemperature:q('Is the measured water temperature in this model’s operating range?','¿La temperatura medida está en el rango de este modelo?',{within:['Yes, I compared a water reading with its manual','Sí: comparé una medición del agua con su manual'],outside:['No, it is outside that range','No: está fuera de ese rango'],unknown:['I have not measured or checked the range','No he medido o comprobado el rango']}),
 sgSalt:q('What does a separate salt test show?','¿Qué indica una prueba de sal independiente?',{low:['Below this model’s range, confirmed with a suitable test','Por debajo del rango de este modelo, confirmado con una prueba adecuada'],high:['Above this model’s range, confirmed with a suitable test','Por encima del rango de este modelo, confirmado con una prueba adecuada'],within:['Within this model’s range, but the display disagrees','En el rango de este modelo, pero no coincide con la pantalla'],match:['Within its range and the display agrees','En su rango y coincide con la pantalla'],unknown:['I have not confirmed the salt level and model’s range','No he confirmado el nivel ni el rango del modelo']}),
 sgMixed:q('Has the water finished mixing since the last salt addition or refill?','¿Terminó de mezclarse el agua tras añadir sal o rellenar?',{done:['Yes, the manual’s mixing and retest time is complete','Sí: terminó el tiempo de mezcla y análisis del manual'],pending:['No, that time is not complete','No: aún no terminó ese tiempo'],none:['No recent salt addition or refill','No añadí sal ni rellené recientemente'],unknown:['I am not sure','No lo tengo claro']}),
 sgCellAfter:q('If the cell was inspected or cleaned, what happened next?','Si se revisó o limpió la célula, ¿qué ocurrió después?',{notDone:['It has not been checked during a normal run yet','Aún no se comprobó durante un ciclo normal'],working:['It now runs normally without the warning','Ahora funciona con normalidad y sin el aviso'],persistent:['The warning or lack of chlorine remains after cleaning','Sigue el aviso o falta cloro después de limpiarla']}),
 sgCell:q('What is already known about the cell?','¿Qué sabes ya de la célula?',{reminder:['Only an inspection reminder. No buildup is confirmed.','Solo un recordatorio: no se confirman depósitos'],buildup:['Deposits were seen during a safe inspection','Se vieron depósitos en una revisión segura'],clean:['A proper inspection found no deposits','Una revisión adecuada no encontró depósitos'],damage:['Damage or wear was reported','Se indicaron daños o desgaste'],unknown:['It has not been checked safely','No se ha revisado de forma segura']}),
};
const progress={key:'verify',title:saltProgressCheck.title,body:saltProgressCheck};
const manual=step('salt-model','Check the instructions for your salt system','Consulta las instrucciones de tu sistema salino','Find the user manual in your paperwork or on the maker’s website. Match the controller and cell. Use it for warning meanings, salt range, cleaning and safe restart. You can save the model if you know it.','Busca el manual en tus documentos o en la web del fabricante. Debe corresponder al controlador y la célula. Úsalo para avisos, rango de sal, limpieza y arranque seguro. Puedes guardar el modelo si lo conoces.',['salt-system']);
const readings={key:'salt-salinity',title:saltSalinityCheck.title,body:saltSalinityCheck,illustration:'salt-compare'};
const restoreChlorine={key:'salt-restore',title:saltChlorineCorrection.title,body:saltChlorineCorrection};
const balance={key:'salt-balance',title:saltWaterBalance.title,body:saltWaterBalance};
const operatingConditions={key:'salt-operating',title:saltFlowTemperature.title,body:saltFlowTemperature};
const output={key:'salt-output',title:saltProductionHours.title,body:saltProductionHours};
const cellCheck={key:'salt-low-cell',title:saltCellInspection.title,body:saltCellInspection};

const clearance=tr('The salt-system fault is corrected, its required manual checks are complete, and normal flow and operation are restored.','Se corrigió el fallo del sistema salino, se completaron las comprobaciones del manual y se recuperaron el caudal y funcionamiento normales.');
function result(id,en,es,a,b,steps,extra={}){return {status:extra.status??'more',assessment:{id,title:tr(en,es),reason:tr(a,b),plan:[...steps,progress],status:extra.status??'more',editable:true,requiresChecklist:true,alternatives:[],saltCare:true,saltRevision:6,noDosing:true,confirmation:clearance,...extra}};}
export const saltResult=r=>r?.assessment?{...r,assessment:{...r.assessment,saltCare:true,saltRevision:6}}:r;
const service=step('salt-service','Get the remaining fault checked','Pide revisar el fallo que sigue','If the same fault stays after the owner checks, give a salt-system technician the model, exact warning, recent tests and what you tried. Ask them to test the cell, sensor, power and controls before replacing parts. Keep electrical covers closed and leave safety switches in place.','Si el mismo fallo sigue tras las comprobaciones, da a un técnico del sistema salino el modelo, el aviso exacto, los análisis y lo que probaste. Pide que revise la célula, el sensor, la alimentación y los mandos antes de cambiar piezas. Deja cerradas las tapas eléctricas y conserva los interruptores de seguridad.');
const saltCompare={key:'salt-compare',title:saltSalinityCheck.title,body:saltSalinityCheck,illustration:'salt-compare'};
const confirmedSaltAddition={key:'salt-change',title:saltAddAmount.title,body:saltAddAmount,saltAddition:true};
const repeatCellBuildup=step('salt-cell-balance','If scale returns, test the water','Si vuelve la costra, analiza el agua',
  'Measure pH, total alkalinity and calcium hardness. Save the readings and compare them with your pool finish and cell manual before cleaning the cell again.',
  'Mide el pH, la alcalinidad total y la dureza cálcica. Guarda los valores y compáralos con las indicaciones del revestimiento y del manual de la célula antes de volver a limpiarla.',['water-tests','salt-cell-care']);
export const isConfirmedSaltAdditionStep=item=>item.key==='salt-change'&&(item.saltAddition===true
 ||['Add only the confirmed amount',saltAddAmount.title.en].includes(item.title?.en)
 ||['Añade solo la cantidad confirmada',saltAddAmount.title['es-ES']].includes(item.title?.['es-ES']));
function cellCare(d){
 const damage=d.sgCell==='damage',persistent=d.sgCellAfter==='persistent',working=d.sgCellAfter==='working';
 const shutdown=step('salt-inspect','Turn everything off before opening the cell','Apaga todo antes de abrir la célula','Only do this if the manual allows owner cleaning and you can follow its steps. Turn off the pump, timer, automation and salt-system power at the breaker. Follow the filter manual to release pressure; stand to the side and wait for zero on the gauge. Do not loosen anything while pressure remains. If unsure, ask a pool professional to do the cleaning.','Hazlo solo si el manual permite limpieza por el usuario y puedes seguir sus pasos. Corta en el interruptor la alimentación de bomba, temporizador, automatización y clorador. Libera la presión según el manual del filtro; ponte a un lado y espera cero en el manómetro. No aflojes nada con presión. Si dudas, pide la limpieza a un profesional.',['salt-cell-care']);
 const rinse=step('salt-rinse','Look for white buildup and rinse it out','Busca depósitos blancos y enjuágalos','Follow the cell manual to disconnect and remove it. Look between the thin metal plates for white crust or trapped dirt. Flush the open ends with a garden hose as directed. Keep electrical connections dry. Do not use a pressure washer, scrape the plates or push tools between them. If it is clean, skip chemical cleaning.','Sigue el manual para desconectarla y retirarla. Busca costra blanca o suciedad entre las placas metálicas. Enjuaga por los extremos con una manguera según el manual. Mantén secas las conexiones. No uses hidrolimpiadora, rasques ni metas herramientas entre las placas. Si está limpia, omite la limpieza química.',['salt-cell-care']);
 const clean=step('salt-clean','Use cell cleaner only if crust remains','Usa limpiador de células solo si queda costra','Use only the cleaner and cleaning stand approved for your cell. Follow the exact label and manual for dilution, contact time and disposal. Wear chemical-resistant gloves and eye protection and work in fresh air. If an acid mix is required, add acid to water, never water to acid. Never mix cleaner with chlorine or other products. Keep electronics out of the liquid; rinse thoroughly afterward. No instructions or safe setup? Have a professional do this step.','Usa solo limpiador y soporte aprobados para tu célula. Sigue etiqueta y manual para dilución, tiempo y eliminación. Usa guantes resistentes a productos químicos, protección ocular y ventilación. Si se requiere mezclar ácido, añádelo al agua, nunca al revés. Nunca mezcles limpiador con cloro u otros productos. No mojes la electrónica y enjuaga bien después. Si faltan instrucciones o un lugar seguro, pide ayuda profesional.',['salt-cell-care']);
 const recheck=step('salt-recheck','Refit it, then check whether it works','Vuelve a montarla y comprueba el funcionamiento','Refit the cell and seals as the manual shows. Start the pump using its safe startup steps, check for leaks and steady flow, then restore chlorine production. Reset only a routine inspection reminder, as directed. Verify salt with a separate test and test chlorine in Test My Water. Report what happened on the next normal run. If the warning stays, the plan will check flow, salt and temperature before it points to service.','Monta célula y juntas según el manual. Arranca la bomba con sus pasos de seguridad, comprueba fugas y caudal constante y activa la producción. Reinicia solo un recordatorio rutinario según el manual. Comprueba la sal con una prueba independiente y mide el cloro en Analizar mi agua. Indica qué pasó en el siguiente ciclo normal. Si sigue el aviso, el plan revisará el caudal, la sal y la temperatura antes de indicar una revisión.',['water-tests','salt-cell-care']);
 if(damage)return result('salt-cell-damage','The damaged cell needs a professional check','La célula dañada necesita revisión profesional','Reported damage needs inspection before use. It does not identify which part must be replaced.','El daño indicado necesita revisión antes de usarla. No identifica qué pieza hay que cambiar.',[step('salt-cell-stop','Keep the damaged salt system off','Mantén apagado el sistema salino dañado','Use a dry, safe control to turn chlorine production off. Do not reconnect damaged cables, open electrical covers or acid-clean damaged parts. If the pump or filter is damaged too, keep it off.','Apaga la producción desde un mando seco y seguro. No conectes cables dañados, abras tapas eléctricas ni limpies con ácido piezas dañadas. Si también hay daños en bomba o filtro, déjalos apagados.'),service,readings],{status:'stop',requiresRestorationReview:true});
 if(persistent)return result('salt-cell-persistent','Cleaning did not resolve the salt-system problem','La limpieza no resolvió el problema salino','The remaining fault could involve the cell, sensor, power or controls. Replacement needs a proper test.','El fallo puede estar en célula, sensor, alimentación o mandos. Hay que comprobarlo antes de cambiar piezas.',[readings,step('salt-cell-conditions','Check flow and measured water temperature','Comprueba caudal y temperatura medida','Keep production off if there is a flow or temperature warning. Confirm normal pump flow and compare a thermometer reading with the manual’s allowed range. Do not bypass a sensor or keep acid-cleaning a clean cell.','Mantén apagada la producción si hay aviso de caudal o temperatura. Confirma caudal normal y compara el termómetro con el rango del manual. No anules sensores ni sigas limpiando con ácido una célula limpia.'),service],{requiresRestorationReview:true});
 if(working)return result('salt-cell-restored','The cell is running normally after care','La célula funciona con normalidad tras revisarla','The warning has cleared. Confirm chlorine in the water before closing the problem.','Desapareció el aviso. Confirma el cloro del agua antes de cerrar el problema.',[readings,step('salt-cell-watch','Watch for the warning to return','Vigila si vuelve el aviso','Keep the usual pump and chlorine settings. Note the next inspection date. If buildup comes back soon, measure pH, alkalinity and calcium hardness in Test My Water. Correct any reading that the app confirms is out of range, then check the cell at the next inspection.','Mantén los ajustes habituales de la bomba y del cloro. Anota la próxima fecha de revisión. Si vuelve pronto la costra, mide el pH, la alcalinidad y la dureza cálcica en Analizar mi agua. Corrige los valores que la app confirme fuera de rango y revisa la célula en la siguiente inspección.')],{confirmation:null});
 if(d.sgCell==='clean')return result('salt-cell-check','Check a clean cell on its next run','Comprueba la célula limpia en el próximo ciclo','The plates are clean. Check flow and chlorine output before changing parts.','Las placas están limpias. Comprueba el caudal y la producción de cloro antes de cambiar piezas.',[recheck,readings],{requiresRestorationReview:true,ownerRecheckQuestion:'sgCellAfter'});
 return result('salt-cell-check','Inspect the cell and clean it if needed','Revisa la célula y límpiala si hace falta','A reminder can simply mean an inspection is due. White buildup can reduce output, but a warning alone does not prove the cell is worn out.','El aviso puede ser solo un recordatorio. La costra puede reducir la producción, pero el aviso por sí solo no demuestra desgaste.',
  [manual,shutdown,rinse,...(d.sgCell==='buildup'?[clean,repeatCellBuildup]:[]),recheck],
  {requiresRestorationReview:true,ownerRecheckQuestion:d.sgCell==='buildup'?'sgCellAfter':'sgCell'});
}
function assessSaltFinding(id,answers,settings,{coordinateFlow}){
 if(!isSaltEntry(id))return null;
 const observations=answers.details??{};
 const matched=confirmedSaltAlert(answers.equipment?.saltReference);
 const d=matched?.kind==='status'&&observations.sgState==='alert'&&observations.sgFocus==='low'
  ?{...observations,sgState:'cycle'}:observations;
 const ask=question=>({status:'more',question}),valid=k=>Object.hasOwn(saltQuestions[k].options,d[k]);
 if(d.sgSafety==='electrical')return {hazard:'electrical'};
 if(d.sgSafety==='pressure')return {delegate:{id:'EQ-FLOW',answers:{...answers,details:{...d,eqSafety:'damaged'}}}};
 if(d.sgAccess==='help'||d.sgSafety==='unknown')return result('salt-safe-view','Get help checking the equipment safely','Pide ayuda para revisar el equipo con seguridad','Leave equipment alone if safe access is uncertain. Do not approach it to answer questions.','Deja el equipo si no sabes si el acceso es seguro. No te acerques para responder preguntas.',[step('salt-safe-help','Keep away and arrange a safe check','Aléjate y pide una revisión segura','Keep people away from flooded or damaged equipment. A pool professional can inspect the equipment; a licensed electrician must clear electrical damage before use. You can return to this same problem afterward.','Aleja a todos de equipo inundado o dañado. Un profesional puede revisar el equipo; un electricista autorizado debe aprobar daños eléctricos antes de usarlo. Después puedes continuar este mismo problema.')],{status:'stop',requiresRestorationReview:true});
 if(!valid('sgSafety'))return ask('sgSafety');
 if(!coordinateFlow&&answers.flow!=='normal')return {delegate:{id:'EQ-FLOW',answers:{...answers,details:{...d,eqSafety:'dry'}}}};
 if(!valid('sgFocus'))return ask('sgFocus');
 if(d.sgFocus==='normal')return result('salt-no-current-fault','No current salt-system fault is reported','No se indica un fallo actual del sistema salino','A normal display does not confirm safe water.','Una pantalla normal no confirma que el agua sea segura.',[readings],{confirmation:null});
 let focus=d.sgFocus;
 if(['low','alert'].includes(focus)){
  // The catalog alert is an explicit report of a message. Classify it first.
  // A stopped cell without a message still needs the production-state check.
  const namedAlert=answers.equipmentEntryId==='SALT-ALERT'&&focus==='alert'&&!d.sgState;
  const alertRecorded=(namedAlert||observations.sgState==='alert')&&valid('sgAlert')&&d.sgAlert!=='noMessage';
  if(alertRecorded&&matched?.kind==='status'&&focus==='alert')return result(
   'salt-display-status','The display shows an operating status','La pantalla muestra un estado de funcionamiento',
   matched.meaning.en,matched.meaning['es-ES'],[readings],{confirmation:null,ownerRecheckQuestion:'sgAlert'});
  if(namedAlert&&!valid('sgAlert'))return ask('sgAlert');
  if(!valid('sgState')&&!(namedAlert&&d.sgAlert!=='noMessage'))return ask('sgState');
  if(d.sgState==='alert'&&d.sgAlert==='noMessage')return result('salt-alert-cleared','The salt alert is no longer showing','El aviso de sal ya no aparece',
   'Watch the display during its next normal run. If the message returns, copy its exact words. Test free chlorine to check whether the pool has enough sanitizer.','Mira la pantalla en su próximo ciclo normal. Si vuelve a aparecer el aviso, copia las palabras exactas. Mide el cloro libre para comprobar si hay suficiente desinfectante.',
   [manual,readings],{ownerRecheckQuestion:'sgState'});
  if((d.sgState==='alert'||namedAlert)&&d.sgAlert!=='noMessage'){
   if(!valid('sgAlert'))return ask('sgAlert');
   const category=matched?.route??d.sgAlert;
   if(['salt','cell','temperature'].includes(category))focus=category;
   else if(category==='flow')return result('salt-flow-alert','Restore water flow before making chlorine','Recupera el caudal antes de producir cloro','The cell is reporting too little flow. A moving pool jet alone does not clear that warning.','La célula indica poco caudal. Ver agua en una boquilla no elimina ese aviso.',[step('salt-flow','Check water level, baskets and filter','Comprueba nivel, cestos y filtro','Keep chlorine production off. From the deck, check that water is near the middle of the skimmer opening. Turn off the pump and timer before emptying an accessible skimmer basket. Clean the filter only when its pressure and manual call for it. If the pump loses water, stop it and use the pump-flow guide.','Deja apagada la producción. Desde el borde, mira si el agua está a mitad de la abertura del skimmer. Apaga bomba y temporizador antes de vaciar un cesto accesible. Limpia el filtro solo según su presión y manual. Si la bomba pierde agua, párala y usa la guía de caudal.',['normal-water-level','which-basket','filter-reading']),step('salt-flow-service','If normal flow returns but the warning stays','Si vuelve el caudal normal pero sigue el aviso','Have a pool professional check the flow sensor, cell and plumbing. Never bridge or bypass the flow switch. Restore production only after the warning is cleared and the manual permits it.','Pide a un profesional revisar sensor de caudal, célula y tuberías. Nunca anules el interruptor de caudal. Activa la producción solo cuando desaparezca el aviso y lo permita el manual.'),readings],{status:'stop',requiresRestorationReview:true});
   else if(category==='unknown'&&answers.equipment?.saltReference?.alertText&&!matched)return result(
    'salt-alert-unconfirmed','Check what the salt system is showing','Comprueba qué muestra el sistema salino',
    'Use the manual for the exact controller or cell. Test the water before acting on an unfamiliar alert.',
    'Usa el manual del controlador o la célula exactos. Analiza el agua antes de actuar por un aviso desconocido.',
    [manual,readings],{requiresRestorationReview:true,ownerRecheckQuestion:'sgAlert'});
   else return result('salt-service-alert','The salt system needs a fault check','El sistema salino necesita una revisión','This warning has not identified a failed cell.','Este aviso no identifica una célula averiada.',[manual,step('salt-screen','Check only the normal outside controls','Mira solo los mandos exteriores normales','Note the message and whether the pump is scheduled to run. Do not reset the system repeatedly, change service settings or open a power box. For smoke, damaged wiring or repeated trips, keep away and use a licensed electrician.','Anota el aviso y si la bomba debería funcionar. No reinicies repetidamente, cambies ajustes de servicio ni abras cajas eléctricas. Si hay humo, cables dañados o cortes repetidos, aléjate y acude a un electricista autorizado.'),service,readings],{requiresRestorationReview:true});
  }else if(['dark','unknown'].includes(d.sgState))return result('salt-production-check','Check why the salt system is not showing production','Comprueba por qué no indica producción','A dark display or unclear status does not prove the cell has failed.','Una pantalla apagada o estado dudoso no demuestra una célula averiada.',[manual,step('salt-power','Compare with the normal pump schedule','Compara con el horario normal de la bomba','The salt unit may be off when the pump is scheduled off. During the next normal run, check the pump schedule and whether the local panel or app has chlorine production paused. If the display comes on, use Update observations to report what it shows. If it stays dark during an expected run, get the power and controls checked. Leave wiring, fuses and covers closed.','El clorador puede apagarse con el horario de la bomba. Durante el siguiente ciclo normal, revisa el horario y si el panel o la app tiene la producción en pausa. Si la pantalla se enciende, indica qué muestra en Actualizar observaciones. Si sigue apagada cuando debería funcionar, pide que revisen la alimentación y los mandos. Deja cerrados el cableado, los fusibles y las tapas.'),readings],{requiresRestorationReview:true,ownerRecheckQuestion:'sgState'});
 }
 if(focus==='cell'){
  if(!valid('sgCell'))return ask('sgCell');
  if(['buildup','clean'].includes(d.sgCell)&&!valid('sgCellAfter'))return ask('sgCellAfter');
  return cellCare(d);
 }
 if(focus==='salt'){
  if(!valid('sgSalt'))return ask('sgSalt');
  if(!valid('sgMixed'))return ask('sgMixed');
  const pending=!['done','none'].includes(d.sgMixed),low=d.sgSalt==='low',high=d.sgSalt==='high';
  if(low&&!pending&&!valid('sgManual'))return ask('sgManual');
  if(low&&!pending&&d.sgManual!=='yes')return result('salt-need-model-range','Check the salt target for your model','Comprueba el objetivo de sal de tu modelo',
   'Find the range for your exact controller and cell before you add salt.','Busca el rango de tu controlador y célula antes de añadir sal.',
   [manual,saltCompare],{requiresRestorationReview:true,ownerRecheckQuestion:'sgManual'});
  const title=pending?tr('Let the salt finish mixing','Deja que termine de mezclarse la sal')
   :low?tr('The separate test confirms low salt','La prueba independiente confirma sal baja')
   :high?tr('The separate test confirms high salt','La prueba independiente confirma sal alta')
   :d.sgSalt==='within'?tr('The display and salt test disagree','La pantalla y la prueba de sal no coinciden')
   :tr('Check the salt level before changing it','Comprueba la sal antes de cambiarla');
  let next;
  if(pending)next=step('salt-change','Wait before adding more','Espera antes de añadir más',
   'Follow the salt label and system manual for mixing. Retest after that time. Do not add another dose while salt is still mixing.',
   'Sigue la etiqueta y el manual para la mezcla. Repite la prueba después. No añadas otra dosis mientras se mezcla.',['salt-reading']);
  else if(low)next=confirmedSaltAddition;
  else if(high)next=step('salt-change','Stop salt additions and plan a safe correction','Deja de añadir sal y planifica la corrección',
   'Do not add more salt. Follow the manual for pausing production. Test the refill water for salt and use the planning check below. Do not drain or lower an in-ground pool if groundwater is high or unknown. A pool contractor can assess those conditions.',
   'No añadas más sal. Sigue el manual para pausar la producción. Mide la sal del agua de relleno y usa la guía de planificación de abajo. No vacíes ni bajes el agua de una piscina enterrada si el agua subterránea está alta o no sabes su nivel. Un contratista de piscinas puede evaluar estas condiciones.',['salt-reading','fill-water-test','water-exchange-plan']);
  else if(d.sgSalt==='match')next=step('salt-change','If salt is in range, check chlorine','Si la sal está en rango, mide el cloro',
   'The salt level is in range. Leave it alone and test chlorine. If chlorine is low, check pump hours, output and what is using chlorine.',
   'La sal está en rango. No la cambies y mide el cloro. Si está bajo, revisa las horas de la bomba, la producción y qué consume cloro.',['salt-reading','salt-output-percent']);
  else if(d.sgSalt==='unknown')next=step('salt-change','Get a separate salt test','Haz una prueba de sal independiente',
   'After the full mixing time, test salt with a separate kit or pool store test. Find the range for your exact controller and cell. Compare in the same units and update your observations. Wait for the result before changing the salt level.',
   'Tras el tiempo de mezcla, mide la sal con un kit aparte o en una tienda de piscinas. Busca el rango de tu controlador y célula. Compara en la misma unidad y actualiza tus observaciones. Espera el resultado antes de cambiar el nivel de sal.',['salt-reading']);
  else next=step('salt-change','Compare the test and the display','Compara la prueba y la pantalla',
   'Check that the units match. Measure water temperature and confirm the cell type set on the controller matches the label. If an inspection is due, follow the cell guide. Retest after the full wait. Use maker support for a display fault that stays after these checks.',
   'Comprueba que las unidades coincidan. Mide la temperatura y verifica que el tipo de célula en el controlador coincida con la etiqueta. Si toca una revisión, sigue la guía de la célula. Vuelve a medir tras toda la espera. Si sigue el fallo de pantalla, consulta al fabricante.',['salt-reading','salt-cell-care']);
  return result('salt-reading-check',title.en,title['es-ES'],'Use the water test and your own system’s range. A warning alone is not a salt dose.','Usa la prueba del agua y el rango de tu sistema. Un aviso por sí solo no indica una dosis de sal.',[saltCompare,next],{requiresNormalFlow:low&&!pending,requiresRestorationReview:pending||d.sgSalt==='unknown'||d.sgSalt==='within'||high,ownerRecheckQuestion:pending?'sgMixed':'sgSalt'});
 }
 if(focus==='temperature'||['low','alert'].includes(focus)){
  if(!valid('sgTemperature'))return ask('sgTemperature');
  if(focus==='temperature'||d.sgTemperature!=='within'){
   const next=d.sgTemperature==='within'?{
    id:'salt-temperature-conflict',title:tr('The temperature reading and the salt-system warning disagree','La temperatura medida y el aviso del clorador no coinciden'),
    check:step('salt-temperature-service','Have the warning checked','Pide que revisen el aviso','Keep the pause in place. Record the water temperature, manual range, and exact message. Ask the maker or a pool professional to check the sensor or controls.','Mantén la pausa. Anota la temperatura del agua, el rango del manual y el mensaje exacto. Pide al fabricante o a un profesional que revise el sensor o los controles.'),
   }:d.sgTemperature==='outside'?{
    id:'salt-temperature-pause',title:tr('Water temperature is outside the system’s range','La temperatura del agua está fuera del rango del sistema'),
    check:step('salt-temperature-wait','Wait for the water to return to range','Espera a que el agua vuelva al rango','Leave production paused as directed by the manual. When the water returns to the model’s operating range, check whether the warning clears.','Mantén la producción en pausa según el manual. Cuando el agua vuelva al rango del modelo, comprueba si desaparece el aviso.'),
   }:{
    id:'salt-temperature-check',title:tr('Check the water temperature','Comprueba la temperatura del agua'),
    check:step('salt-temperature','Measure the water temperature','Mide la temperatura del agua','Use a pool thermometer and compare the reading with the operating range in the model’s manual. Leave production paused until you know what the reading means.','Usa un termómetro de piscina y compara la lectura con el rango operativo del manual del modelo. Mantén la producción en pausa hasta interpretar el resultado.'),
   };
   return result(next.id,next.title.en,next.title['es-ES'],'Keep the system’s temperature protection in place.','Mantén activa la protección de temperatura del sistema.',[next.check,readings,step('salt-backup','Maintain chlorine while production is paused','Mantén el cloro mientras está parada la producción','Follow the fresh water-test guidance. If it calls for chlorine, use a compatible liquid pool chlorine and its label dose for your pool size and current reading. A salt unit cannot make chlorine while paused. Do not mix chemicals.','Sigue el análisis nuevo. Si necesita cloro, usa cloro líquido compatible y la dosis de etiqueta según volumen y medición. El clorador no produce mientras está parado. No mezcles productos.')],{requiresRestorationReview:true});
  }
 }
 if(focus==='unknown')return result('salt-identify','Identify what the salt system is reporting','Identifica qué indica el sistema salino','Check the outside display and water before assuming a cell fault.','Comprueba pantalla exterior y agua antes de suponer una avería.',[manual,readings,step('salt-observe','Check the next normal run','Comprueba el siguiente ciclo normal','Compare the message with the manual. Use Update observations to choose a salt reading, cell reminder, or other alert based on what the display shows.','Compara el mensaje con el manual. En Actualizar observaciones, elige una lectura de sal, un recordatorio de célula u otro aviso según la pantalla.')],{requiresRestorationReview:true,ownerRecheckQuestion:'sgFocus'});
 if(!valid('sgControl'))return ask('sgControl');
 if(!valid('sgManual'))return ask('sgManual');
 if(d.sgControl==='unknown'||d.sgManual!=='yes'||d.sgState==='paused'||d.sgState==='cycle')return result(
  d.sgState==='paused'?'salt-output-settings':'salt-control','Check chlorine and the active production settings','Comprueba el cloro y los ajustes activos',
  'The system may be paused or not running enough to meet demand.','Puede estar parado o funcionar poco para la demanda.',
  [readings,balance,operatingConditions,output,cellCheck],
  {requiresRestorationReview:true,needsProfile:settings.type!=='salt'||settings.sanitizerKnown===false});
 if(settings.type!=='salt'||settings.sanitizerKnown===false)return result('salt-setup-check','Check chlorine while confirming the salt-system setup','Comprueba el cloro y la configuración salina','This pool reports a salt system, but its saved chlorine setting does not match. That setting must be corrected before a dose is calculated; it does not prove a cell failure.','Indicas sistema salino, pero el dato guardado no coincide. Corrígelo antes de calcular dosis; no demuestra una célula averiada.',[readings,balance,operatingConditions,output,cellCheck],{needsProfile:true,requiresRestorationReview:true});
 return saltResult(chemistryAssessment('CHEM-LOW',answers,settings));
}

export function saltAssessment(id,answers,settings={},{coordinateFlow=false}={}){
 const finding=assessSaltFinding(id,answers,settings,{coordinateFlow});
 const assessment=finding?.assessment;
 if(!assessment||answers.details?.sgFocus!=='low')return finding;
 const {plan}=assessment;
 if(['salt-safe-view','salt-flow-alert','salt-cell-damage'].includes(assessment.id))return finding;
 if(assessment.id==='chlorine-low')return {...finding,assessment:{...assessment,plan:[...plan.slice(0,-2),readings,...plan.slice(-2)]}};
 if(assessment.id==='chlorine-recheck'||assessment.id==='chlorine-ph-start'){
  return {...finding,assessment:{...assessment,plan:[
   ...plan.filter(item=>item.key!=='verify'),readings,balance,operatingConditions,output,cellCheck,progress
  ]}};
 }
 if(['test-result-check','chlorine-profile-check'].includes(assessment.id)){
  return {...finding,assessment:{...assessment,plan:[
   restoreChlorine,...plan.filter(item=>item.key!=='verify'),readings,balance,operatingConditions,output,cellCheck,progress
  ]}};
 }
 return {...finding,assessment:{...assessment,plan:[restoreChlorine,...plan.filter(item=>item.key!=='salt-backup')]}};
}
