// Copied from Pool-Tonic-Visible-Pool-Problems. Do not edit. Run npm run sync:problems.
// External, beginner checks only. A symptom never proves a failed part.
const tr=(en,es)=>({en,'es-ES':es});
const q=(en,es,choices,tip)=>({label:tr(en,es),options:Object.fromEntries(Object.entries(choices).map(([key,value])=>[key,tr(...value)])),...(tip?{tip:tr(...tip)}:{})});
export const cleanerEntries={
 'CLN-START':{title:tr('Pool cleaner won’t start','El limpiafondos no arranca'),art:'cleanerRobot',group:'cleaners'},
 'CLN-SLOW':{title:tr('Pool cleaner moves slowly or stops','El limpiafondos va lento o se para'),art:'cleanerSuction',group:'cleaners'},
 'CLN-STUCK':{title:tr('Pool cleaner keeps getting stuck','El limpiafondos se atasca'),art:'cleanerStuck',group:'cleaners'},
 'CLN-COVERAGE':{title:tr('Pool cleaner misses areas','El limpiafondos deja zonas sin limpiar'),art:'cleanerCoverage',group:'cleaners'},
 'CLN-TANGLE':{title:tr('Cleaner hose or cable keeps tangling','Se enreda la manguera o el cable'),art:'cleanerTangle',group:'cleaners'},
 'CLN-DEBRIS':{title:tr('Pool cleaner leaves or releases dirt','El limpiafondos deja o suelta suciedad'),art:'cleanerBag',group:'cleaners'},
};
export const isCleanerEntry=id=>Object.hasOwn(cleanerEntries,id);
export const cleanerQuestions={
 clSafety:q('What have you already noticed about the cleaner?','¿Qué has notado en el limpiafondos?',{
  safe:['I see no damage or warning signs','No veo daños ni señales de peligro'],
  electrical:['The cord is damaged, the power unit is wet, I see sparks, or the safety switch keeps tripping','El cable está dañado, la fuente está mojada, veo chispas o el interruptor de seguridad salta repetidamente'],
  battery:['The battery area is swollen, leaking, smoking, or very hot','La zona de la batería está hinchada, pierde líquido, echa humo o está muy caliente'],
  drain:['A drain cover or suction safety part is missing or broken','Falta una tapa de desagüe o una pieza de seguridad de aspiración, o está rota'],
  tank:['The pool filter’s tank, lid, or clamp is leaking or damaged','El depósito, la tapa o la abrazadera del filtro pierde agua o está dañado'],
  unknown:['I can’t tell or can’t check safely','No lo sé o no puedo comprobarlo con seguridad'],
 }),
 clType:q('What type of pool cleaner do you have?','¿Qué tipo de limpiafondos tienes?',{
  robot:['Robot with a cable to a separate power unit','Robot con cable a una fuente de alimentación'],
  cordless:['Cordless robot that you recharge','Robot sin cable que se recarga'],
  suction:['Hose cleaner connected to the skimmer or suction opening','Limpiafondos con manguera al skimmer o toma de aspiración'],
  pressure:['Hose cleaner powered by water pushed from a wall fitting','Limpiafondos con manguera que recibe agua a presión de la pared'],
  unknown:['I do not know. Help me identify it.','No lo sé: ayúdame a identificarlo'],
 }),
 clSymptom:q('What is the cleaner doing now?','¿Qué hace el limpiafondos ahora?',{
  start:['It will not start','No arranca'],slow:['It moves slowly or stops during cleaning','Va lento o se para durante la limpieza'],
  stuck:['It keeps getting stuck in one place','Se atasca en el mismo sitio'],coverage:['It misses areas or will not climb','Deja zonas sin limpiar o no sube'],
  tangle:['Its hose or cable tangles','Se enreda la manguera o el cable'],debris:['It leaves dirt or releases collected debris','Deja suciedad o suelta lo recogido'],
  normal:['It is working normally now','Ahora funciona normalmente'],
 }),
 clUse:q('Can you run the cleaner now?','¿Puedes usar el limpiafondos ahora?',{
  yes:['Yes. The water conditions allow it, and all treatment wait times are over.','Sí. Las condiciones del agua lo permiten y ya pasaron todos los tiempos de espera del tratamiento.'],
  no:['No. A treatment or the water conditions mean I should leave it off.','No. Debo dejarlo apagado por un tratamiento o por las condiciones del agua.'],
  unknown:['I’m not sure. I don’t know if I can run it yet.','No estoy seguro. No sé si ya puedo usarlo.'],
 },['If you’re using a pool treatment, check when you can use the cleaner again. Leave it off or take it out of the water if the treatment instructions say to.','Si estás aplicando un tratamiento, comprueba cuándo puedes volver a usar el limpiafondos. Déjalo apagado o sácalo del agua si así lo indican las instrucciones del tratamiento.']),
 clPoolFlow:q('How is the pool’s main pump and water flow?','¿Cómo van la bomba principal y el caudal de la piscina?',{
  normal:['Normal level, steady pump, and usual flow','Nivel normal, bomba estable y caudal habitual'],
  weak:['The pool jets are weak','Las boquillas de la piscina tienen poco caudal'],
  prime:['The pump basket loses water or flow keeps stopping','El cesto de la bomba pierde agua o se corta el caudal'],
  off:['The main pump is off','La bomba principal está apagada'],
  fault:['The pump grinds, overheats, or keeps stopping','La bomba hace ruido de roce, se calienta o se para'],
  low:['Water is below the normal skimmer level','El agua está por debajo del nivel normal del skimmer'],
  unknown:['I cannot confirm','No puedo confirmarlo'],
 }),
 clBooster:q('Does this pressure cleaner need a separate booster pump?','¿Este limpiafondos necesita una bomba de refuerzo aparte?',{
  running:['Yes, both pumps run normally during its cleaning time','Sí: ambas bombas funcionan normalmente durante la limpieza'],
  off:['Yes, the booster is off during its cleaning time','Sí: la de refuerzo está apagada durante la limpieza'],
  fault:['Yes, the booster is noisy, hot, or keeps stopping','Sí: la de refuerzo hace ruido, se calienta o se para'],
  none:['No, the manual says it uses the main pump only','No: el manual indica que usa solo la principal'],
  unknown:['I do not know','No lo sé'],
 }),
 clPower:q('What do the cleaner’s normal controls show?','¿Qué muestran sus mandos habituales?',{
  off:['A scheduled pause, standby, or completed cycle','Una pausa programada, espera o ciclo terminado'],
  low:['A low battery reading on a cordless cleaner','Batería baja en un modelo sin cable'],
  alert:['An alert or error message','Un aviso o mensaje de error'],
  dead:['No response when it should be cleaning','No responde cuando debería limpiar'],
  ready:['It starts, but the cleaning problem remains','Arranca, pero sigue el problema de limpieza'],
  unknown:['I do not know','No lo sé'],
 },['Copy the exact message and model. Do not reset a tripping safety switch or bypass an alert.','Copia el mensaje exacto y el modelo. No restablezcas un interruptor que salta ni anules un aviso.']),
 clDebris:q('Where do you actually see the dirt?','¿Dónde ves realmente la suciedad?',{
  trail:['It comes out behind the cleaner while it is moving','Sale por detrás del limpiafondos mientras se mueve'],
  lift:['It falls out when I lift the cleaner','Cae al levantar el limpiafondos'],
  cleaner:['I saw it come out of the cleaner, but I am not sure when','La vi salir del limpiafondos, pero no sé cuándo'],
  jet:['It repeatedly comes out of a pool return jet','Sale repetidamente de una boquilla de retorno'],
  floor:['It stays on the floor; I have not seen it leave the cleaner','Queda en el fondo; no la vi salir del limpiafondos'],
  cloud:['The water is cloudy, without a clear source','El agua está turbia y no veo un origen claro'],
  unknown:['I cannot tell','No puedo distinguirlo'],
 }),
 clCatch:q('What does the cleaner’s debris container look like?','¿Cómo está el recipiente que recoge la suciedad?',{
  full:['Full of dirt or leaves','Lleno de suciedad u hojas'],damaged:['Torn, damaged, missing, or not seated correctly','Roto, dañado, ausente o mal colocado'],
  clean:['Clean and fitted as the manual shows','Limpio y colocado como indica el manual'],unknown:['I have not checked it safely','No lo he revisado con seguridad'],
 }),
 clHose:q('What have you noticed about the suction cleaner’s hose or baskets?','¿Qué has notado en la manguera o los cestos del limpiafondos de aspiración?',{
  catch:['An in-line leaf catcher is full','El recogedor de hojas de la manguera está lleno'],
  hose:['A hose section is loose, bent, or visibly damaged','Hay una sección suelta, doblada o dañada'],
  skimmer:['The skimmer basket is packed with leaves','El cesto del skimmer está lleno de hojas'],
  pump:['The pump basket is packed with debris','El cesto de la bomba está lleno de residuos'],
  none:['No obvious blockage or hose damage','No veo atasco ni daño evidente'],unknown:['I cannot check safely','No puedo comprobarlo con seguridad'],
 }),
 clStuck:q('Where does the cleaner get stuck?','¿Dónde se atasca?',{
  steps:['At the pool steps','En los escalones de la piscina'],
  ladder:['At the ladder','En la escalera de mano'],
  corner:['At a corner','En una esquina'],
  drain:['On an intact drain cover or suction fitting','Sobre una tapa de desagüe o toma intacta'],
  loose:['Around a loose toy or other movable object','Junto a un juguete u objeto suelto'],
  damage:['On a loose tile, torn liner, or damaged surface','En un azulejo suelto, liner roto o superficie dañada'],
  unknown:['I cannot see where','No veo dónde'],
 }),
 clCoverage:q('Which best describes the missed areas?','¿Qué describe mejor las zonas sin limpiar?',{
  early:['The full cleaning cycle has not finished','Aún no terminó el ciclo completo'],
  unsupported:['The manual says it does not clean that area','El manual indica que no limpia esa zona'],
  growth:['I see colored patches or a slippery-looking film','Veo manchas de color o una película de aspecto resbaladizo'],
  missed:['It misses areas the manual says it can clean, even after a full cycle','Deja zonas que debería limpiar incluso tras un ciclo completo'],
  unknown:['I do not know what areas this model should clean','No sé qué zonas debe limpiar este modelo'],
 }),
 clTangle:q('What can you see on the hose or cable?','¿Qué ves en la manguera o el cable?',{
  loops:['Loops, coils, or a kink','Bucles, vueltas o un doblez'],
  damage:['A cut, exposed wire, split hose, or damaged connector','Un corte, cable expuesto, manguera rajada o conector dañado'],
  none:['No obvious tangle or damage now','Ahora no veo enredo ni daños'],
  unknown:['I cannot inspect it safely','No puedo revisarlo con seguridad'],
 }),
 clAfter:q('What happened after the cleaner checks?','¿Qué pasó después de revisar el limpiafondos?',{
  normal:['It finished a full cycle and the problem is gone','Terminó un ciclo completo y ya no hay problema'],
  repeat:['I made the checks and it still won’t start or the problem returned','Hice las comprobaciones y no arranca o volvió el problema'],
  pending:['I still need to finish the checks or run a cycle','Me falta terminar las comprobaciones o hacer un ciclo'],
  warning:['I noticed a new warning sign on the battery, cord, power unit, drain or filter tank','Noté una señal de peligro en la batería, el cable, la fuente, el desagüe o el filtro'],
 }),
};
cleanerQuestions.clAfterWarning=cleanerQuestions.clSafety;
export const cleanerQuestionKeys=Object.keys(cleanerQuestions);
export const cleanerCareRevision=4;
const step=(key,en,es,a,b,cards)=>({key,title:tr(en,es),body:{...tr(a,b),...(cards?{infoCards:cards}:{})}});
function checklist(key,en,es,items,cards){
 const body=step(key,en,es,items.map(x=>x[0]).join(' '),items.map(x=>x[1]).join(' '),cards);
 body.body.blocks=[{type:'ordered',items:items.map(([a,b])=>tr(a,b))}];
 return body;
}
const recheck={ownerRecheckQuestion:'clAfter'};
const manual=step('cleaner-manual','Find your cleaner’s manual','Busca el manual de tu limpiafondos','Save the brand, model, and exact message. Read outside labels only. Use that model’s owner checks, not instructions for a similar-looking cleaner.','Guarda marca, modelo y mensaje exacto. Lee solo las etiquetas exteriores. Usa las comprobaciones de ese modelo, no las de otro parecido.',['cleaner-types']);
const progress=step('verify','Check one full cleaning cycle','Revisa un ciclo completo de limpieza','Use the cleaning mode that fits the area. Check whether the cleaner finishes its cycle and the original problem is gone. Use Verification to save the result.','Usa el modo de limpieza adecuado para la zona. Comprueba si termina el ciclo y desaparece el problema. Guarda el resultado en Verificación.');
function pause(type){const robot=['robot','cordless'].includes(type);return step('cleaner-stop','Turn it off before touching it','Apágalo antes de tocarlo',robot?'Turn the robot off and disconnect its power unit or charger from a safe, dry place, as its manual directs. Retrieve it with the approved handle or tool. Do not lift it by its cable or test it running out of water.':'Turn off the main pump, any booster pump, and their timers before handling the cleaner or hose. Follow the manual to release pressure. Keep hands away from suction openings and leave safety fittings in place.',robot?'Apaga el robot y desconecta su fuente o cargador desde un lugar seco y seguro, según el manual. Sácalo con el asa o útil indicado. No lo levantes por el cable ni lo pruebes funcionando fuera del agua.':'Apaga la bomba principal, la de refuerzo si existe y sus temporizadores antes de tocar el aparato o manguera. Libera la presión según el manual. Aleja las manos de las tomas y deja las piezas de seguridad colocadas.');}
const holdProgress=step('verify','Check your progress','Comprueba tu progreso','Keep the cleaner off. Update your observations when the issue is cleared. Keep everyone out while the pool or equipment is unsafe.','Deja el limpiafondos apagado. Actualiza tus observaciones cuando se resuelva el problema. Impide el baño mientras la piscina o el equipo no sean seguros.');
const holdFindings=new Set(['cleaner-use-conditions','cleaner-safe-access','cleaner-battery-stop','cleaner-mechanical-review','cleaner-control-review','cleaner-type-review']);
function finding(id,en,es,a,b,steps,extra={}){
 const status=extra.status??'stop';
 return {status,assessment:{id,title:tr(en,es),reason:tr(a,b),plan:[...steps,holdFindings.has(id)||extra.safety||extra.holdOperation?holdProgress:progress],
  status,editable:true,requiresChecklist:true,alternatives:[],cleaner:true,cleanerRevision:cleanerCareRevision,noDosing:true,...extra}};
}
const equipment=(answers,details)=>({delegate:{id:'EQ-FLOW',answers:{...answers,details:{...answers.details,eqSafety:'dry',...details}}}});
function container(type){
 return checklist('cleaner-collect','Clean and fit the part that catches dirt','Limpia y coloca la pieza que recoge suciedad',[
  type==='pressure'
   ?['After shutdown and pressure release, remove the cleaner’s bag as shown in the guide. Empty and rinse it.','Tras apagar y liberar la presión, saca la bolsa como indica la guía. Vacíala y enjuágala.']
   :['With the robot off and unplugged, or off and away from its charger, take out the basket or filter panels. Empty and rinse them.','Con el robot apagado y desenchufado, o apagado y lejos de su cargador, saca el cesto o los paneles. Vacíalos y enjuágalos.'],
  ['Look for tears, holes or bent edges. If the part is damaged, fit the exact replacement the guide lists before use.','Busca roturas, agujeros o bordes doblados. Si hay daños, coloca el repuesto exacto que indica la guía antes de usarlo.'],
  ['Check that the bag or basket sits flat and the latch closes all the way.','Comprueba que la bolsa o el cesto quede bien colocado y que el cierre encaje del todo.']
 ],['cleaner-collector']);
}

const robotMovement=checklist('cleaner-robot-motion','Clear the wheels, tracks and brushes','Limpia las ruedas, orugas y cepillos',[
 ['With the robot off and disconnected, pull loose leaves and hair away from the outside of the wheels, tracks and brushes.','Con el robot apagado y desconectado, quita las hojas y los pelos sueltos de la parte exterior de las ruedas, orugas y cepillos.'],
 ['Check for a worn brush, slipped track or jam. Replace or refit a part only if the guide shows it as an owner task.','Busca un cepillo gastado, una oruga fuera de sitio o un atasco. Cambia o coloca la pieza solo si la guía indica cómo hacerlo.'],
 ['If the guide shows an owner-accessible cover for the small wheel that moves water, use those steps to clear it. Keep the sealed motor and battery closed.','Si la guía muestra una tapa accesible para la rueda que mueve el agua, sigue esos pasos para limpiarla. Deja cerrados el motor y la batería sellados.']
 ],['cleaner-types','cleaner-collector']);

const pressureFlow=checklist('cleaner-pressure-flow','Check what feeds water to the cleaner','Revisa cómo llega el agua al limpiafondos',[
 ['With both pumps off and pressure released, rinse the small screen in the wall connector if the guide shows how to remove it. Refit the screen before use.','Con las bombas apagadas y sin presión, enjuaga la malla del conector de pared si la guía indica cómo retirarla. Vuelve a colocarla antes del uso.'],
 ['Check the hose, connectors and swivels for splits or loose joins. Replace a damaged owner part with the one listed for your model.','Busca grietas o uniones flojas en la manguera, conectores y piezas giratorias. Cambia las piezas accesibles dañadas por las indicadas para el modelo.'],
 ['Watch the backup valve from the deck if your cleaner has one. It should pull the cleaner away at the points set by the model.','Si tiene válvula de retroceso, obsérvala desde el borde. Debe alejar el limpiafondos en los momentos previstos para el modelo.'],
 ['If the guide calls for an owner wheel-speed test, follow its setup and compare the turns per minute to its range. Use only a test you can do from the deck in the way the guide shows.','Si la guía indica que puedes comprobar la velocidad, prepara el equipo como muestra y compara las vueltas por minuto con su rango. Haz solo las pruebas que la guía permite hacer desde el borde.']
 ],['cleaner-collector','cleaner-booster']);

const cycle=checklist('cleaner-recheck','Run one cycle and check the result','Haz un ciclo y comprueba el resultado',[
 ['Fit all required parts before starting. Choose the mode for the floor, walls or waterline, as your model allows.','Coloca todas las piezas necesarias antes de arrancar. Elige el modo de fondo, paredes o línea del agua que admita tu modelo.'],
 ['Watch from the deck. Check that it starts, keeps moving and finishes the cycle. Check whether the missed area is clean or dirt still comes out of the cleaner.','Observa desde el borde. Comprueba que arranque, siga moviéndose y termine el ciclo. Mira si limpió la zona pendiente o sigue soltando suciedad.'],
 ['Select Report what changed to get the next check.','Pulsa Indica qué cambió para ver la siguiente comprobación.']
 ],['cleaner-coverage','cleaner-dirt-source']);

function cleanerAfter(d,type){
 if(d.clAfter==='normal')return finding('cleaner-normal','The cleaner finished a normal cycle','El limpiafondos terminó un ciclo normal',
  'The cleaner now starts, finishes the cycle and handles the reported area or dirt.','El limpiafondos ya arranca, termina el ciclo y limpia la zona o recoge la suciedad indicada.',
  [step('cleaner-watch','Save the result','Guarda el resultado','Use Verification to mark the problem resolved. Empty the dirt collector on its usual schedule.','Usa Verificación para marcar el problema como resuelto. Vacía el recogedor según el horario habitual.')],{status:'more'});
 if(d.clAfter!=='repeat')return null;
 if(d.clSymptom==='tangle'||d.clSymptom==='stuck'){
  return finding('cleaner-route-review','Check why the cleaner keeps catching','Revisa por qué sigue atascándose',
   'A repeat at the same place helps narrow the cause.','Si se atasca en el mismo sitio, eso ayuda a saber la causa.',[
    checklist('cleaner-route-result','Use the place where it catches','Fíjate en el sitio donde se atasca',[
     ['Write down where it stops or where the hose or cable forms a loop. Compare the start point and length against the guide.','Anota dónde se para o dónde se hace una vuelta en el cable o la manguera. Compara el punto de salida y la longitud con la guía.'],
     ['If a hose connector or swivel is damaged, check the part number for your model. Replace it only if the guide shows it as an owner task.','Si hay un conector o pieza giratoria dañados, busca la referencia para tu modelo. Cámbiala solo si la guía indica que lo puede hacer el usuario.'],
     ['If it still catches on a fixed feature, clean that area by hand. The maker can check if your model has a compatible guide wheel or guard. Leave drain covers alone.','Si sigue atascándose en una pieza fija, limpia esa zona a mano. El fabricante puede comprobar si hay una rueda guía o protector compatible. No toques las tapas de desagüe.'],
    ],['cleaner-stick-point',type==='robot'?'cleaner-cable-layout':'cleaner-layout'])
   ],recheck);
 }
 const robot=['robot','cordless'].includes(type);
 if(!robot){
  return finding('cleaner-flow-recheck','Separate a flow problem from a cleaner fault','Distingue entre un problema de caudal y un fallo del limpiafondos',
   'Compare the cleaner’s flow with its guide after the hose and basket checks.','Compara el caudal del limpiafondos con su guía tras revisar la manguera y los cestos.',[
    step('cleaner-flow-result','Use the flow result to choose the next check','Elige la comprobación según el caudal',
     'If the pool jets also became weak, select Report what changed and update the main pump answer. If the jets are normal but the cleaner flow is out of range, check the model’s flow setting and hose seals. If cleaner flow is in range but it still cannot move or reverse, ask the maker to check the drive or backup valve for your model.',
     'Si también bajó el caudal de las boquillas, pulsa Indica qué cambió y actualiza la respuesta sobre la bomba principal. Si las boquillas funcionan bien pero el caudal del limpiafondos está fuera de rango, comprueba su ajuste y las juntas de la manguera. Si el caudal es correcto pero aún no avanza o retrocede, pide al fabricante que revise el mecanismo o la válvula de retroceso de tu modelo.',['cleaner-pool-flow','cleaner-booster'])
   ],{ownerRecheckQuestion:'clPoolFlow'});
 }
 return finding('cleaner-mechanical-review','Use the result to check the right robot part','Usa el resultado para revisar la pieza correcta',
  'The problem remains after setup and cleaning. Note what the robot can still do.','El problema sigue tras preparar y limpiar el robot. Anota qué puede hacer todavía.',[
   manual,
   checklist('cleaner-drive-result','Match what failed','Fíjate en lo que falló',[
    ['No response with the right power or charge: ask the maker to check the power unit or battery. Leave the case closed.','Sin respuesta con alimentación o carga correctas: pide al fabricante que revise la fuente o la batería. Deja la carcasa cerrada.'],
    ['It powers on but the wheels stay still after cleaning: ask the maker which drive parts can be checked or replaced for your model.','Enciende pero las ruedas no giran después de limpiar: pregunta qué piezas de tracción se pueden revisar o cambiar en tu modelo.'],
    ['It moves but still leaves dirt: confirm the right filter is seated and the cycle covers that area. Check the pool jets if dirt comes from a return.','Se mueve pero deja suciedad: comprueba que el filtro correcto esté bien colocado y que el ciclo cubra esa zona. Si sale suciedad de una boquilla, revisa el caudal.']
   ],['cleaner-collector','cleaner-dirt-source'])
  ],recheck);
}

function robotPower(type){
 const items=[
  type==='cordless'
   ?['Let the robot finish its normal charge in the dry spot shown in its guide. Use its approved charger. Check that its charge light shows ready.','Deja que termine la carga en el lugar seco que indica la guía. Usa su cargador aprobado. Comprueba que el indicador de carga diga que está listo.']
   :['With the power unit unplugged, check that the dry connector is fully seated. Put the unit where the guide shows and use its approved protected outlet. Skip extension cords.','Con la fuente desenchufada, comprueba que el conector seco esté bien puesto. Coloca la fuente donde indica la guía y usa la toma protegida que admite. No uses alargadores.'],
  ['Check for standby, a finished cycle or a delayed start. Select a normal cycle. Wait the full startup delay for your model before deciding it did not start.','Comprueba si está en espera, terminó el ciclo o tiene un inicio retrasado. Elige un ciclo normal. Espera todo el tiempo de arranque de tu modelo antes de concluir que no arranca.'],
  ['Use water depth and setup allowed for the model. Watch for a start light and movement. Never bypass a warning or keep resetting a safety switch.','Respeta la profundidad y la colocación permitidas para el modelo. Fíjate si se enciende y se mueve. Nunca anules un aviso ni restablezcas varias veces un interruptor de seguridad.']
 ];
 return checklist('cleaner-power','Check the charge, power and start mode','Revisa la carga, la alimentación y el modo de arranque',items,['cleaner-types']);
}

const suctionFlow=checklist('cleaner-suction','Check the suction cleaner’s hose and flow','Revisa la manguera y el caudal del limpiafondos de aspiración',[
 ['With the pumps off, empty an accessible leaf catcher as the guide shows. Check for bent, split or loose hose sections.','Con las bombas apagadas, vacía el recogedor de hojas accesible como muestra la guía. Busca tramos de manguera doblados, rajados o sueltos.'],
 ['Fit the correct number of hose sections. Check the float or weights if your model has them. Replace a split section with the part in the guide.','Coloca el número correcto de tramos. Revisa el flotador o las pesas si tu modelo los lleva. Cambia un tramo rajado por el repuesto de la guía.'],
 ['Check any exposed tracks for a tear or worn tread. If leaves keep blocking the hose, check whether the manual allows a leaf catcher.','Busca roturas o desgaste en las orugas visibles. Si las hojas siguen atascando la manguera, comprueba si el manual permite un recogedor.'],
 ['If your model uses a flow gauge, follow its setup and compare the reading with the marks in its guide. Stop the pump before fitting or removing the gauge.','Si tu modelo usa un medidor de caudal, prepáralo como indica la guía y compara la lectura con sus marcas. Apaga la bomba antes de poner o quitar el medidor.'],
 ['Do not feel suction with your hand, open a suction fitting or guess valve settings.','No pruebes la aspiración con la mano, no abras una toma de aspiración ni muevas válvulas al azar.'],
 ],['cleaner-collector','cleaner-pool-flow']);

export function cleanerAssessment(id,answers){
 if(!isCleanerEntry(id))return null;
 const d=answers.details??{},ask=question=>({status:'stop',question});
 const safety=d.clSafety==='safe'&&d.clAfter==='warning'?d.clAfterWarning:d.clSafety;
 if(safety==='electrical'||d.clType==='robot'&&d.clTangle==='damage')return {hazard:'electrical'};
 if(safety==='drain')return {hazard:'drain'};
 if(safety==='tank')return equipment(answers,{eqSafety:'damaged'});
 if(safety==='battery')return finding('cleaner-battery-stop','Keep away from the damaged battery','Aléjate de la batería dañada','A swollen, leaking, smoking, or unusually hot battery is not a routine cleaning problem.','Una batería hinchada, con fugas, humo o calor extraño no es un problema de limpieza normal.',[step('cleaner-battery-help','Stop use and get help','Deja de usarlo y pide ayuda','Keep people away. Do not charge, open, move, or try to repair the damaged unit. If there is smoke, fire, or immediate danger, call the local emergency number from a safe place. Otherwise, contact the manufacturer for safe handling and service.','Aleja a las personas. No cargues, abras, muevas ni intentes reparar el aparato dañado. Si hay humo, fuego o peligro inmediato, llama al número local de emergencias desde un lugar seguro. Si no, pide al fabricante instrucciones de manejo y revisión.')],{safety:true,confirmation:tr('The damaged battery or cleaner has been safely handled and the equipment is cleared for use.','Se gestionó de forma segura la batería o aparato dañado y se autorizó su uso.')});
 const invalid=cleanerQuestionKeys.find(k=>d[k]!=null&&!Object.hasOwn(cleanerQuestions[k].options,d[k]));if(invalid)return ask(invalid);
 if(!d.clSafety)return ask('clSafety');
 if(d.clAfter==='warning'&&!d.clAfterWarning)return ask('clAfterWarning');
 if(safety==='unknown')return finding('cleaner-safe-access','Check from the deck or wait','Revisa desde el borde o espera','Keep the cleaner off if you cannot see the cord or unit from the deck.','Deja apagado el limpiafondos si no ves el cable o la unidad desde el borde.',[
  step('cleaner-access','Check what you can see','Comprueba lo que puedas ver','Use the manual or an outside label to identify the parts. Wait until you can see and reach the normal controls without stepping into water. If you notice wet wiring, sparks or a damaged cord, leave it alone and use the electrical warning above.','Usa la guía o una etiqueta exterior para identificar las piezas. Espera hasta poder ver y alcanzar los mandos sin pisar el agua. Si ves cables mojados, chispas o un cable dañado, no lo toques y elige el aviso eléctrico.')
 ],{ownerRecheckQuestion:d.clAfter==='warning'?'clAfterWarning':'clSafety'});
 if(!d.clType)return ask('clType');
 const type=d.clType,robot=['robot','cordless'].includes(type);
 if(type==='unknown')return finding('cleaner-identify','Identify the cleaner before checking parts','Identifica el limpiafondos antes de revisar piezas','Robots, suction cleaners, and pressure cleaners use different power and dirt-collection systems.','Robots, limpiafondos de aspiración y de presión usan sistemas distintos.',[manual,step('cleaner-identify','Read the label or look up the model','Lee la etiqueta o busca el modelo','Use the outside label or your records. A robot uses its own power. A suction cleaner pulls water through a hose. A pressure cleaner receives pushed water. Do not disconnect a hose to test which it is. Update this same issue when you know.','Consulta la etiqueta exterior o tus documentos. El robot tiene su propia alimentación. El de aspiración absorbe agua por la manguera; el de presión la recibe impulsada. No desconectes una manguera para distinguirlo. Actualiza este problema cuando lo sepas.',['cleaner-types'])],{ownerRecheckQuestion:'clType'});
 if(!d.clSymptom)return ask('clSymptom');
 if(d.clUse&&d.clUse!=='yes')return finding('cleaner-use-conditions','Check when the cleaner can be used','Comprueba cuándo se puede usar','Keep the cleaner off until the water conditions and treatment wait times allow use.','Deja el limpiafondos apagado hasta que las condiciones del agua y los tiempos de espera permitan usarlo.',[manual,step('cleaner-wait','Wait for the manual’s allowed conditions','Espera las condiciones permitidas','Keep the cleaner out of use until the water and treatment wait meet its manual and the product label. Do not shorten a shock-treatment wait to test it. Update this issue once it can be used safely.','No lo uses hasta que el agua y la espera cumplan el manual y la etiqueta del producto. No acortes una espera de tratamiento para probarlo. Actualiza este problema cuando sea seguro usarlo.')],{ownerRecheckQuestion:'clUse'});
 if(d.clSymptom==='normal')return finding('cleaner-normal','No current cleaner fault is confirmed','No se confirma un fallo actual','Your current observation shows normal cleaning.','Ahora observas una limpieza normal.',[step('cleaner-watch','Watch its next normal cycle','Observa el próximo ciclo normal','If the symptom returns, update this same issue with what you see. Do not buy parts based only on the problem heading you selected.','Si vuelve el síntoma, actualiza este problema con lo que veas. No compres piezas solo por el título que elegiste.')],{status:'more'});
 if(!d.clUse)return ask('clUse');
 if(!robot){
  if(!d.clPoolFlow)return ask('clPoolFlow');
  if(d.clPoolFlow!=='normal')return equipment(answers,{pumpState:({off:'off',prime:'prime',fault:'fault',unknown:'unknown'})[d.clPoolFlow]??'running',eqFocus:'weak',...(d.clPoolFlow==='low'?{eqLevel:'low'}:{})});
  if(type==='pressure'){
   if(!d.clBooster)return ask('clBooster');
   if(['off','unknown','fault'].includes(d.clBooster)){
    const fault=d.clBooster==='fault';
    return finding('cleaner-booster-check',fault?'Leave the faulty booster pump off':'Check the cleaner’s pump setup',
     fault?'Deja apagada la bomba de refuerzo averiada':'Comprueba las bombas del limpiafondos',
     fault?'The booster pump runs hot, makes unusual noise or keeps stopping.':'Some pressure cleaners need a booster pump. The model tells you what to look for.',
     fault?'La bomba de refuerzo se calienta, hace ruidos anormales o se para a menudo.':'Algunos limpiafondos de presión necesitan una bomba de refuerzo. El modelo indica qué debes buscar.',[
      pause(type),manual,checklist('cleaner-booster','Check the main pump and booster schedule','Revisa el horario de las bombas',[
       ['Never run a required booster without water from the main pump.','Nunca uses una bomba de refuerzo sin agua de la bomba principal.'],
       fault
        ?['Keep the booster off. A pool equipment technician can check the pump for a drive or water supply fault. Use an electrician if the breaker keeps tripping.','Deja apagada la bomba de refuerzo. Un técnico puede revisar el motor o el suministro de agua. Si el interruptor eléctrico salta a menudo, llama a un electricista.']
        :['Check the cleaner label and guide to see if it needs a booster. If it does, compare both schedules. Watch the next normal cleaning run to see whether both pumps run in the order the guide lists.','Mira la etiqueta y la guía para saber si hace falta una bomba de refuerzo. Si hace falta, compara los horarios. Observa el próximo ciclo para ver si las bombas arrancan en el orden que indica la guía.']
      ],['cleaner-booster','cleaner-pool-flow'])
     ],fault?{safety:true,confirmation:tr('The booster-pump fault has been corrected and the equipment is cleared to restart.','Se corrigió la avería de la bomba de refuerzo y se autorizó reiniciarla.')}:{ownerRecheckQuestion:'clBooster'});
   }
  }
 }
 if(robot){
  if(!d.clPower)return ask('clPower');
  if(d.clPower==='low'&&type!=='cordless')return finding('cleaner-control-review','Check the message for this model','Comprueba el mensaje de este modelo','The low-battery answer may describe another device or the wrong cleaner type.','La batería baja puede ser de otro equipo o de otro tipo de limpiafondos.',[manual],{ownerRecheckQuestion:'clType'});
  if(d.clPower==='alert')return finding('cleaner-power-check','Check the displayed alert','Revisa el aviso de la pantalla',
   'Use the alert to decide whether the next check is for the owner.','Usa el aviso para saber si puedes hacer la siguiente comprobación.',
   [pause(type),manual,checklist('cleaner-power','Match the exact message','Busca el mensaje exacto',[
     ['Find the full alert in the guide. It may point to a full basket, blocked movement, charge level or a service fault.','Busca el aviso completo en la guía. Puede indicar un cesto lleno, un atasco, la carga o una avería.'],
     ['Follow the owner check listed for the alert. Leave the cleaner off if the guide calls for service or the alert is not listed.','Haz la comprobación indicada para el usuario. Deja apagado el limpiafondos si la guía pide servicio o no recoge el aviso.'],
     ['Select Report what changed and update what the normal controls show.','Pulsa Indica qué cambió y actualiza lo que muestran los mandos habituales.'],
    ],['cleaner-types','cleaner-model-label'])],{holdOperation:true,ownerRecheckQuestion:'clPower'});
  const recheckedPower=cleanerAfter(d,type);
  if(d.clPower!=='ready'&&recheckedPower)return recheckedPower;
  if(d.clPower!=='ready')return finding('cleaner-power-check',d.clPower==='off'?'Check the normal cleaning schedule':'Check the robot’s normal power controls',
   d.clPower==='off'?'Comprueba el horario normal':'Comprueba los mandos normales del robot',
   'Check what the normal controls show and see whether the robot starts.','Mira qué muestran los mandos habituales y comprueba si el robot arranca.',
   [pause(type),manual,container(type),robotMovement,robotPower(type),cycle],recheck);
 }
 if(d.clSymptom==='debris'){
  if(!d.clDebris)return ask('clDebris');
  if(d.clDebris==='jet')return equipment(answers,{pumpState:'running',eqFocus:'material',eqReturn:'jet'});
  if(['floor','cloud'].includes(d.clDebris))return {delegate:{id:'PT-001',answers:{...answers,clue:'none',details:{...d,sample:d.clDebris==='floor'?'settles':'stays'}}}};
  if(['trail','lift'].includes(d.clDebris)){
   const checked=cleanerAfter(d,type);
   if(checked)return checked;
   const drops=d.clDebris==='lift';
   const check=step('cleaner-debris-timing',drops?'Check the collector when lifting':'Check what escapes while it moves',drops?'Revisa el recogedor al levantarlo':'Revisa qué sale mientras se mueve',
    drops?'Turn the cleaner off and lift it with the handle or tool in the guide. Keep the bag or basket upright as you lift. Make sure its latch closes and any flap in the manual moves freely.':
     'With the cleaner off, check for a torn bag, a loose basket, or a gap at the filter edge. If fine dust passes through a clean, fitted collector, use a finer collector only if the guide lists one for your model.',
    drops?'Apaga el limpiafondos y levántalo con el asa o el útil de la guía. Mantén la bolsa o cesta derecha al levantarla. Comprueba que el cierre encaje y que cualquier compuerta del manual se mueva libremente.':
     'Con el limpiafondos apagado, busca una bolsa rota, cesta suelta o hueco en el borde del filtro. Si pasa polvo fino por un recogedor limpio y bien puesto, usa uno más fino solo si la guía lo admite para tu modelo.',
    ['cleaner-collector']);
   return finding(drops?'cleaner-debris-lift':'cleaner-debris-trail',drops?'Dirt falls out during lifting':'Dirt escapes during cleaning',drops?'Sale suciedad al levantar el equipo':'Sale suciedad durante la limpieza',
    drops?'Check how the collector closes and how the guide says to lift the cleaner.':'Check the collector and look at the size of the dirt that gets through.',
    drops?'Comprueba cómo cierra el recogedor y cómo indica la guía que levantes el equipo.':'Revisa el recogedor y mira el tamaño de la suciedad que pasa.',
    [pause(type),manual,check,...(type==='suction'?[suctionFlow]:[container(type)]),cycle],recheck);
  }
  if(d.clDebris==='unknown')return finding('cleaner-dirt-source','Find where the dirt comes from first','Mira primero de dónde viene la suciedad','Dirt may come from the cleaner, a pool jet or loose debris on the floor.','La suciedad puede salir del limpiafondos, de una boquilla o venir de restos sueltos en el fondo.',[step('cleaner-source','Watch from the deck','Observa desde el borde','During a normal cycle, note whether dirt leaves the cleaner, comes from a return jet, or stays on the floor. Update this same issue when you know.','Durante un ciclo normal, observa si la suciedad sale del limpiafondos, sale de una boquilla o queda en el fondo. Actualiza este problema cuando lo sepas.')],{ownerRecheckQuestion:'clDebris'});
 }
 if(d.clSymptom==='stuck'){
  if(!d.clStuck)return ask('clStuck');
  if(d.clStuck==='damage')return finding('cleaner-surface-stop','Stop the cleaner near damaged surfaces','Para el limpiafondos cerca de superficies dañadas','Loose tiles or a damaged liner can be made worse by repeated cleaning.','El uso repetido puede empeorar azulejos sueltos o un liner dañado.',[pause(type),step('cleaner-surface','Have the surface checked first','Pide revisar primero la superficie','Keep the cleaner off that area. Have the pool surface and cleaner compatibility checked before using it again. Do not scrape, patch underwater, or force the cleaner past the damage.','No lo uses en esa zona. Pide revisar la superficie y la compatibilidad antes de usarlo de nuevo. No rasques, parches bajo el agua ni lo fuerces a pasar.')],{safety:true,confirmation:tr('The damaged surface has been assessed and cleared for cleaner use.','Se revisó la superficie dañada y se autorizó usar el limpiafondos.')});
  const checked=cleanerAfter(d,type);
  if(checked)return checked;
  return finding('cleaner-obstacle','Check the obstacle and setup','Revisa el obstáculo y la colocación','Steps, ladders, hose setup and pool shape can affect movement.','Los escalones, las escaleras, la posición de la manguera y la forma de la piscina afectan al recorrido.',[
   pause(type),manual,checklist('cleaner-obstacle','Check where the cleaner catches','Revisa dónde se atasca',[
    ['Remove a loose toy you can reach from the deck. Leave ladders and suction fittings in place. Never modify a drain cover.','Retira un juguete suelto si lo alcanzas desde el borde. Deja las escaleras y tomas de aspiración en su sitio. Nunca modifiques una tapa de desagüe.'],
    d.clStuck==='ladder'
     ?['Check how the cable or hose passes the ladder. Follow the guide for a new start point or a compatible guard. Leave the ladder in place.','Revisa cómo pasa el cable o la manguera junto a la escalera. Sigue la guía para cambiar el punto de inicio o usar un protector compatible. Deja la escalera en su sitio.']
     :d.clStuck==='drain'
      ?['Keep the cover in place. Use only a change allowed for the cleaner and this pool. If the cover looks damaged or loose, keep the pool closed and report that warning.','Deja la tapa en su sitio. Haz solo un cambio permitido para el limpiafondos y esta piscina. Si la tapa parece dañada o suelta, mantén cerrada la piscina e indica ese aviso.']
      :['If it catches at a step or corner, check the mode, start point and any hose or cable layout in the guide. Use only a guard the model and pool setup allow.','Si se atasca en un escalón o esquina, revisa el modo, el punto de inicio y la posición de la manguera o cable. Usa solo un protector admitido por el modelo y la piscina.'],
    ['Watch that spot on its next pass. If the cleaner catches again, turn it off and record the exact spot.','Observa ese punto cuando vuelva a pasar. Si se atasca otra vez, apágalo y anota el lugar exacto.']
   ],['cleaner-stick-point','cleaner-coverage']),
   robot?robotMovement:type==='pressure'?pressureFlow:suctionFlow,cycle,
  ],recheck);
 }
 if(d.clSymptom==='coverage'){
  if(!d.clCoverage)return ask('clCoverage');
  if(d.clCoverage==='growth')return {delegate:{id:'PT-003',answers:{...answers,clue:'growth',details:d}}};
  if(d.clCoverage!=='missed')return finding('cleaner-coverage-check','Check what this model should clean','Comprueba qué zonas limpia este modelo','The guide lists which areas the cleaner can reach.','La guía indica a qué zonas puede llegar el limpiafondos.',[manual,
   checklist('cleaner-cycle','Compare after the allowed full cycle','Compara tras el ciclo completo permitido',[
    ['Check which modes cover the floor, walls or waterline. Let the chosen cycle finish.','Comprueba qué modos limpian el fondo, las paredes o la línea del agua. Deja que acabe el ciclo elegido.'],
    ['For steps or other spots the cleaner cannot reach, use a brush suited to your pool finish or a manual vacuum from the deck.','En escalones u otras zonas donde no llega, usa un cepillo apto para el acabado o un aspirador manual desde el borde.'],
    ['If it still misses spots it should reach, select Report what changed.','Si sigue sin llegar a zonas que debería limpiar, pulsa Indica qué cambió.'],
   ],['cleaner-coverage'])
  ],{status:'more',ownerRecheckQuestion:'clCoverage'});
 }
 if(d.clSymptom==='tangle'){
  if(type==='cordless')return finding('cleaner-type-review','Check where the cordless robot stops or misses','Revisa dónde se para o no llega el robot sin cable',
   'For a cordless robot, choose the issue you saw while it was cleaning.','Para un robot sin cable, elige el problema que viste durante la limpieza.',
   [pause(type),manual],{ownerRecheckQuestion:'clSymptom'});
  if(!d.clTangle)return ask('clTangle');
  const checked=cleanerAfter(d,type);
  if(checked)return checked;
  return finding('cleaner-hose-layout',robot?'Check the floating cable layout':'Check the hose layout',robot?'Revisa la colocación del cable flotante':'Revisa la colocación de la manguera',
   robot?'The cable may have loops or may not reach the whole pool.':'The hose may have loops, loose joins, or the wrong length.',
   robot?'El cable puede tener vueltas o no llegar a toda la piscina.':'La manguera puede tener vueltas, uniones sueltas o una longitud incorrecta.',[
   pause(type),manual,checklist('cleaner-layout',robot?'Set out the cable':'Set out the hose',robot?'Coloca el cable':'Coloca la manguera',[
    robot
     ?['Lay the cable straight with the robot off. Put only the length the guide calls for in the pool. Keep the power unit in its listed spot.','Estira el cable sin tirar de él y con el robot apagado. Pon en la piscina solo la longitud que indica la guía. Deja la fuente en su lugar previsto.']
     :['Check the hose length, connectors, floats and weights against the guide. Remove loops and replace a split section with the correct part.','Compara la longitud, las uniones, los flotadores y las pesas con la guía. Quita las vueltas y cambia los tramos rajados por los correctos.'],
    robot?['During the next full run, see if it reaches the far end without a tight cable.','En el siguiente ciclo completo, mira si llega al otro extremo sin que el cable quede tirante.']:['During the next full run, see if it reaches the far end without a tight hose.','En el siguiente ciclo completo, mira si llega al otro extremo sin que la manguera quede tirante.']
   ],[robot?'cleaner-cable-layout':'cleaner-layout']),cycle
  ],recheck);
 }
 if(type==='suction'){
  if(!d.clHose)return ask('clHose');
  if(['skimmer','pump'].includes(d.clHose))return equipment(answers,{pumpState:'running',eqFocus:'weak',eqClue:d.clHose==='pump'?'pumpBasket':'skimmer'});
  const checked=cleanerAfter(d,type);
  if(checked)return checked;
  return finding('cleaner-suction-check','Check the suction cleaner’s water path','Revisa el paso del agua al limpiafondos','A blocked catcher, a hose leak or low flow can slow the cleaner.','Un recogedor lleno, una fuga en la manguera o poco caudal pueden frenarlo.',[pause(type),manual,suctionFlow,cycle],recheck);
 }
 if(!d.clCatch)return ask('clCatch');
 const checked=cleanerAfter(d,type);
 if(checked)return checked;
 return finding('cleaner-collection-check',d.clCatch==='damaged'?'Check the cleaner’s bag or basket fit':'Check dirt collection and movement',d.clCatch==='damaged'?'Revisa la bolsa o el cesto del limpiafondos':'Revisa la recogida y el movimiento','A full or poorly fitted collector can reduce cleaning.','Un recipiente lleno o mal colocado puede reducir la limpieza.',[
  pause(type),container(type),robot?robotMovement:pressureFlow,
  ...(type==='robot'&&d.clSymptom==='coverage'?[step('cleaner-reach','Check cable reach','Revisa el alcance del cable','Keep the power unit in the spot listed in the guide. Let out enough cable to reach the missed area without a tight line or extra loops.','Deja la fuente en el sitio que indica la guía. Suelta el cable necesario para llegar a la zona pendiente sin tirantez ni vueltas.',['cleaner-cable-layout'])]:[]),
  cycle
 ],recheck);
}
