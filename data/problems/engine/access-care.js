// Copied from Pool-Tonic-Visible-Pool-Problems. Do not edit. Run npm run sync:problems.
// Shared protective guidance. This is not an inspection or a code-compliance check.
const tr=(en,es)=>({en,'es-ES':es});
const question=(en,es,options,tip)=>({label:tr(en,es),options:Object.fromEntries(Object.entries(options).map(([key,pair])=>[key,tr(...pair)])),...(tip?{tip:tr(...tip)}:{})});
const step=(key,en,es,a,b,cards=[])=>({key,title:tr(en,es),body:{...tr(a,b),infoCards:cards}});
export const accessEntries={
 'SAFE-BARRIER':{title:tr('A pool gate or barrier is not secure','La puerta o barrera no es segura'),art:'safetyGate',group:'access'},
 'SAFE-COVER':{title:tr('Pool cover is damaged or stuck','Cubierta dañada o atascada'),art:'safetyCover',group:'access'},
 'SAFE-ENTRY':{title:tr('Steps, ladder, or pool access feel unsafe','Escalones, escalera o acceso inseguros'),art:'safetyEntry',group:'access'},
 'SAFE-DRAIN':{title:tr('Drain or suction cover looks unsafe','Tapa de desagüe o aspiración insegura'),art:'surfaceDrain',group:'access'},
};
export const isAccessEntry=id=>Object.hasOwn(accessEntries,id);
export const accessQuestions={
 saSafety:question('Can you look safely without touching the problem?','¿Puedes mirar sin peligro y sin tocar el problema?',{
  safe:['Yes, from a dry, stable place','Sí: desde un lugar seco y firme'],
  electrical:['Wet or damaged electrical parts, a shock, or tingling','Partes eléctricas mojadas o dañadas, descarga o cosquilleo'],
  drain:['A loose, broken, or missing drain or suction cover','Tapa de desagüe o aspiración suelta, rota o ausente'],
  ground:['Moving ground, a bulging wall, or a collapsing edge','Suelo que se mueve, pared abombada o borde que cede'],
  unknown:['I cannot check safely','No puedo mirar con seguridad'],
 }),
 saFocus:question('Which safety concern needs attention?','¿Qué problema de seguridad necesitas revisar?',{
  barrier:['A gate, fence, door alarm, or above-ground access','Puerta, valla, alarma de puerta o acceso elevado'],
  cover:['The cover over the pool or spa','La cubierta de la piscina o spa'],
  entry:['The steps, ladder, rail, or path to the pool','Escalones, escalera, pasamanos o camino de acceso'],
  drain:['A drain or suction cover','Una tapa de desagüe o aspiración'],
  electrical:['An electrical part or pool light','Una parte eléctrica o luz de piscina'],
  normal:['The original problem is gone','Ya no está el problema original'],
  unknown:['I need help identifying the concern','Necesito ayuda para identificar el problema'],
 }),
 saBarrier:question('Which part is affected?','¿Qué parte está afectada?',{
  gate:['Pool gate or its latch','Puerta de piscina o su cierre'],
  fence:['Fence or removable barrier','Valla o barrera desmontable'],
  alarm:['Door or pool alarm','Alarma de puerta o piscina'],
  ladder:['Above-ground pool access ladder or steps','Escalera o escalones de una piscina elevada'],
  unknown:['I need to check the records','Necesito consultar los documentos'],
 }),
 saBarrierState:question('What have you already noticed?','¿Qué has observado ya?',{
  open:['The gate will not shut or stay latched','La puerta no cierra o no queda enganchada'],
  damaged:['A gap, loose part, or damage in the barrier','Un hueco, pieza suelta o daño en la barrera'],
  climb:['Objects nearby make it easier to climb over','Hay objetos cerca que facilitan trepar'],
  normal:['It appears to shut and stay secured','Parece cerrar y quedar asegurada'],
  unknown:['I have not confirmed how it works','No he confirmado cómo funciona'],
 },['Do not have a child test it. Do not pull, climb, or force a damaged part.','No pidas a un niño probarla. No tires, trepes ni fuerces una pieza dañada.']),
 saAlarm:question('What is happening with the alarm?','¿Qué ocurre con la alarma?',{
  off:['It is off, bypassed, or does not sound','Está apagada, anulada o no suena'],
  battery:['It reports a low battery','Indica batería baja'],
  normal:['It passed the maker’s owner test','Pasó la prueba del usuario indicada por el fabricante'],
  unknown:['I have not checked it with its instructions','No la he comprobado con sus instrucciones'],
 }),
 saLadder:question('What is wrong with the above-ground access?','¿Qué ocurre con el acceso elevado?',{
  unsecured:['It cannot be secured against unwanted access','No se puede asegurar para impedir el acceso'],
  damage:['It is loose, broken, or damaged','Está suelto, roto o dañado'],
  normal:['It is secure and no damage is reported','Está asegurado y no se indican daños'],
  unknown:['I do not know how it should be secured','No sé cómo debe asegurarse'],
 }),
 saCoverType:question('What type of cover do you have?','¿Qué tipo de cubierta tienes?',{
  automatic:['An automatic safety cover, confirmed by its records','Cubierta automática de seguridad, confirmada en documentos'],
  manual:['A manual safety cover, confirmed by its records','Cubierta manual de seguridad, confirmada en documentos'],
  solar:['A floating solar or bubble cover','Manta solar o de burbujas flotante'],
  ordinary:['A winter or other cover not confirmed as a safety cover','Cubierta de invierno u otra sin seguridad confirmada'],
  unknown:['I do not know its type','No sé de qué tipo es'],
 },['A motor, thick fabric, or tight appearance does not prove a cover is a safety cover.','Un motor, tejido grueso o aspecto tenso no demuestra que sea de seguridad.']),
 saCoverState:question('What have you noticed about the cover?','¿Qué has observado en la cubierta?',{
  torn:['A tear, damaged anchor, loose edge, or gap','Desgarro, anclaje dañado, borde suelto o hueco'],
  water:['Water has collected on top','Se acumuló agua encima'],
  stuck:['It is stuck, uneven, or stops before finishing','Se atasca, queda torcida o no termina de moverse'],
  partly:['Part of the cover remains over the water before swimming','Queda parte de la cubierta sobre el agua antes del baño'],
  normal:['No damage or operating problem is reported','No se indican daños ni fallos de funcionamiento'],
  unknown:['Its condition is not confirmed','No se confirma su estado'],
 }),
 saEntry:question('What makes getting in or out unsafe?','¿Qué hace inseguro entrar o salir?',{
  damage:['Loose, sharp, broken, or missing steps, rail, or edge','Escalones, pasamanos o borde sueltos, cortantes, rotos o ausentes'],
  obstacle:['An ordinary object blocks an otherwise intact, dry path','Un objeto corriente bloquea un camino seco que parece intacto'],
  slippery:['The path or steps look slippery','El camino o los escalones parecen resbaladizos'],
  cover:['A cover remains over part of the water','Queda una cubierta sobre parte del agua'],
  normal:['No entry or exit problem remains','Ya no hay problemas para entrar o salir'],
  unknown:['I cannot confirm a safe way in and out','No confirmo una entrada y salida seguras'],
 }),
 saEntryPart:question('Which part looks damaged?','¿Qué parte parece dañada?',{
  rail:['Ladder, steps, handrail, or its attachment','Escalera, escalones, pasamanos o fijación'],
  edge:['Pool edge or tile','Borde o azulejo de la piscina'],
  ground:['Ground or deck is moving or giving way','El suelo se mueve o cede'],
  unknown:['An opening or part I cannot identify','Una abertura o pieza que no identifico'],
 }),
 saContain:question('Can you keep people away while this is corrected?','¿Puedes impedir el acceso mientras se corrige?',{
  yes:['Yes, access is controlled for now','Sí: el acceso está controlado por ahora'],
  no:['No, the area cannot be secured','No: no se puede asegurar la zona'],
  unknown:['I am not sure','No estoy seguro'],
 },['This is a short-term protective step. It does not mean the barrier, cover, or entry is repaired.','Es una protección temporal. No significa que se reparara la barrera, cubierta o entrada.']),
};
export const accessQuestionKeys=Object.keys(accessQuestions);
const protect=step('access-protect','Keep people away from the unsafe area','Impide el acceso a la zona insegura','Keep everyone out until safe access is restored. Keep children away with an attentive adult while you arrange a reliable barrier. Do not leave a gate propped open or rely on an alarm alone.','Impide el baño hasta recuperar un acceso seguro. Mantén a los niños lejos con un adulto atento mientras consigues una barrera fiable. No dejes la puerta abierta ni dependas solo de una alarma.',['access-layers']);
const record=step('access-record','Find the model and note what you see','Busca el modelo y anota lo que ves','Find the model in your records or on a label you can see. Note what looks stuck, loose, or out of place. Use the exact model to find its owner checks.','Busca el modelo en tus documentos o en una etiqueta visible. Anota qué parece atascado, suelto o fuera de sitio. Busca las comprobaciones para ese modelo.',['equipment-model']);
const progress=step('verify','Save your progress after the checks or repair','Guarda tu progreso tras revisar o reparar','Use Verification to say whether the original problem is resolved or you are still working on it. Closing an issue does not clear physical hazards or confirm the pool is safe for swimming.','Usa Verificación para indicar si se resolvió o sigues trabajando. Cerrar un problema no elimina peligros físicos ni confirma que sea seguro bañarse.');
const clearance=tr('The original access or safety-device fault has been corrected, the required protection works, and any needed installer or qualified-service checks are complete.','Se corrigió el fallo original del acceso o dispositivo, funciona la protección necesaria y se completaron las revisiones del instalador o servicio cualificado.');
function result(id,en,es,a,b,steps,extra={}){return {status:extra.status??'stop',assessment:{id,title:tr(en,es),reason:tr(a,b),plan:[...steps,progress],status:extra.status??'stop',safety:true,editable:true,requiresChecklist:true,alternatives:[],accessCare:true,accessRevision:2,noDosing:true,confirmation:clearance,...extra}};}
const handoff=(id,answers,defaults={})=>({delegate:{id,answers:{...answers,hazard:answers.hazard==='access'?'none':answers.hazard,details:{...answers.details,...defaults,...(['drain','electrical','movement','sharp'].includes(answers.details?.sfSafety)?{sfSafety:answers.details.sfSafety}:{})}}}});
export const accessResult=r=>r?.assessment?{...r,assessment:{...r.assessment,accessCare:true,noDosing:true}}:r;
// Used by the Weekly Test hazard result. Visible-problem cases use the focused interview below.
export const accessHazardGuide={title:tr('Pool access or safety equipment needs attention','Hay que revisar el acceso o equipo de seguridad'),status:'stop',confirmation:clearance,accessCare:true,steps:[protect.body,record.body,step('access-help','Restore the required protection','Recupera la protección necesaria','Have the barrier, cover, alarm, or entry checked using its exact instructions. Keep the area closed while a fault or its condition is uncertain. A normal water test cannot confirm physical safety.','Pide revisar barrera, cubierta, alarma o entrada según sus instrucciones exactas. Mantén cerrada la zona si hay un fallo o dudas sobre su estado. Un análisis normal no confirma la seguridad física.',['access-layers','cover-safety']).body],stepTitles:[protect.title,record.title,tr('Restore the required protection','Recupera la protección necesaria')]};
export function accessAssessment(id,answers){
 if(!isAccessEntry(id)&&answers.hazard!=='access'&&answers.details?.safety!=='access')return null;
 const d=answers.details??{},ask=question=>({status:'stop',question});
 if(d.saSafety==='electrical'||d.saFocus==='electrical'||d.sfSafety==='electrical'||d.sfFitting==='light')return {hazard:'electrical'};
 if(d.saSafety==='drain'||d.saFocus==='drain'||d.sfSafety==='drain'||d.sfFitting==='drain')return {hazard:'drain'};
 if(d.saSafety==='ground'||d.saEntryPart==='ground')return handoff('SURF-FINISH',answers,{sfSafety:'movement'});
 if(!Object.hasOwn(accessQuestions.saSafety.options,d.saSafety))return ask('saSafety');
 if(d.saSafety==='unknown')return result('access-safe-view','Wait for a safe inspection','Espera una revisión segura','Safe access or visibility is not confirmed.','No se confirma acceso ni visibilidad seguros.',[protect,step('access-view','Do not approach to find out','No te acerques para averiguarlo','Ask the installer or a qualified pool service to check from a safe place. Do not enter cloudy water, cross unstable ground, or step onto a cover.','Pide al instalador o servicio cualificado una revisión segura. No entres en agua turbia, cruces suelo inestable ni pises una cubierta.')],{requiresRestorationReview:true});
 const invalid=accessQuestionKeys.find(k=>d[k]!=null&&!Object.hasOwn(accessQuestions[k].options,d[k]));if(invalid)return ask(invalid);
 if(!d.saFocus)return ask('saFocus');
 if(d.saFocus==='normal')return result('access-no-current-fault','No current access fault is reported','No se indica un fallo actual de acceso','You report the original problem is gone. This is not a safety inspection.','Indicas que ya no está el problema. Esto no es una inspección de seguridad.',[step('access-routine','Keep the normal safety checks','Mantén las comprobaciones habituales','Follow the maker’s routine checks for barriers, covers, alarms, and entry points. If the fault returns, update this issue. Review Swim Status separately.','Sigue las revisiones habituales del fabricante para barreras, cubiertas, alarmas y accesos. Si vuelve el fallo, actualiza este caso. Revisa por separado el estado de baño.',['access-layers'])],{status:'more',safety:false,confirmation:null});
 if(d.saFocus==='unknown')return result('access-identify','Identify the safety concern first','Identifica primero el problema de seguridad','The affected protection has not been identified.','No se ha identificado la protección afectada.',[protect,record,step('access-identify','Match what you see to the safety guide','Compara lo que ves con la guía de seguridad','Use your records or the picture guide to compare the gate, fence, cover, alarm, and entry. Update your observations once you know which part has a problem. Keep access closed until you confirm the device works.','Usa tus documentos o la guía con dibujos para comparar la puerta, valla, cubierta, alarma y entrada. Actualiza tus observaciones cuando sepas qué pieza tiene el problema. Mantén el acceso cerrado hasta confirmar que funciona.',['access-layers','access-entry'])],{requiresRestorationReview:true});
 if(d.saFocus==='entry'){
  if(!d.saEntry)return ask('saEntry');
  if(d.saEntry==='damage'){
   if(!d.saEntryPart)return ask('saEntryPart');
   return handoff('SURF-FITTING',answers,d.saEntryPart==='edge'?{sfSafety:'safe',sfFocus:'tile',sfTile:'loose'}:d.saEntryPart==='rail'?{sfSafety:'safe',sfFocus:'fitting',sfFitting:'rail',sfFittingState:'damage'}:{sfSafety:'safe',sfFocus:'fitting',sfFitting:'unknown'});
  }
  if(d.saEntry==='cover')return handoff('SAFE-COVER',answers,{saFocus:'cover'});
  if(d.saEntry==='normal')return result('access-entry-check','Keep the route in and out clear','Mantén despejada la entrada y salida','No current entry damage is reported.','No se indican daños actuales en el acceso.',[step('access-route','Check before each use','Comprueba antes de cada uso','Keep the path clear and use the pool’s intended entry and exit. Do not jump a barrier or use an improvised ladder. A clear path does not replace the other swimming checks.','Mantén despejado el camino y usa la entrada y salida previstas. No saltes barreras ni uses escaleras improvisadas. Un camino despejado no sustituye las demás comprobaciones.')],{status:'more'});
 }
 if(d.saFocus==='barrier'){
  if(!d.saBarrier)return ask('saBarrier');
  if(d.saBarrier==='alarm'&&!d.saAlarm)return ask('saAlarm');
  if(d.saBarrier==='ladder'&&!d.saLadder)return ask('saLadder');
  if(['gate','fence'].includes(d.saBarrier)&&!d.saBarrierState)return ask('saBarrierState');
  if(d.saBarrier==='ladder'&&d.saLadder==='damage')return handoff('SURF-FITTING',answers,{sfSafety:'safe',sfFocus:'fitting',sfFitting:'rail',sfFittingState:'damage'});
 }
 if(d.saFocus==='cover'){
  if(!d.saCoverType)return ask('saCoverType');
  if(!d.saCoverState)return ask('saCoverState');
 }
 if(!d.saContain)return ask('saContain');
 const urgent=d.saContain!=='yes'?step('access-contain','Get help securing the area now','Pide ayuda para asegurar la zona ahora','Keep children away under constant adult supervision. Arrange prompt help to restore reliable access protection. A warning sign, chair, rope, or alarm alone is not a repaired barrier.','Mantén a los niños lejos bajo vigilancia continua. Pide ayuda cuanto antes para recuperar una protección fiable. Un cartel, silla, cuerda o alarma no repara la barrera.',['access-layers']):protect;
 if(d.saFocus==='cover'){
  const safety=['automatic','manual'].includes(d.saCoverType),fault=d.saCoverState!=='normal';
  const hasWater=d.saCoverState==='water';
  return result('access-cover-review',hasWater?'Water is pooled on top of the cover':fault?'Keep the cover out of use until it is checked':'Check the cover’s protection and normal use',hasWater?'Hay agua acumulada sobre la cubierta':fault?'No uses la cubierta hasta revisarla':'Revisa la protección y uso de la cubierta',safety?'You identified a safety-cover type. Its condition and correct use still matter.':d.saCoverType==='solar'?'A floating solar blanket warms the pool. Use a separate working barrier to block access.':'Use a working barrier while you confirm the cover rating.',safety?'Identificaste una cubierta de seguridad. También importan su estado y uso correcto.':d.saCoverType==='solar'?'Una manta solar flotante calienta la piscina. Usa una barrera independiente para impedir el acceso.':'Usa una barrera que funcione mientras confirmas la clasificación de la cubierta.',[urgent,record,step('access-cover',hasWater?'Check how your cover drains':fault?'Check the cover for damage or a blockage':'Follow the exact cover instructions',hasWater?'Comprueba cómo desagua tu cubierta':fault?'Busca daños u obstrucciones en la cubierta':'Sigue las instrucciones de la cubierta',
   hasWater?'Keep everyone away from water collected on the cover. Do not walk onto it or move it with water on top. If your manual shows how to drain an intact cover, use that method from the deck. If it lists a cover pump, use the approved pump and a working GFCI outlet or equivalent. Keep the plug dry. If the cover sags, has damage, or cannot be drained as shown, leave it alone and call its installer.':d.saCoverState==='partly'?'Keep everyone out while any cover remains over the swimming area. Follow its instructions for complete removal only when it is undamaged and safe to move. If it will not move normally, stop and call its installer.':fault?'Do not force, reverse repeatedly, patch, tighten anchors, or bypass the cover’s controls. Give its installer the model and visible fault. Keep swimmers out until the fault is corrected and the cover can be fully removed for swimming.':'Use only the operation and routine checks allowed by its maker. Remove the cover fully before swimming. Keep its controls away from children. Do not walk on it or use appearance to judge its safety rating.',
   hasWater?'Aleja a todos del agua acumulada en la cubierta. No la pises ni la muevas con agua encima. Si el manual explica cómo desaguar una cubierta intacta, hazlo desde el borde. Si indica una bomba para cubiertas, usa la bomba aprobada y una toma con protección diferencial que funcione. Mantén seco el enchufe. Si la cubierta se hunde, está dañada o no puede desaguar como indica el manual, déjala en su sitio y llama al instalador.':d.saCoverState==='partly'?'Impide el baño mientras quede cubierta sobre la zona de baño. Sigue sus instrucciones para retirarla por completo solo si no está dañada y se puede mover sin peligro. Si no se mueve normalmente, para y llama al instalador.':fault?'No fuerces, inviertas repetidamente, remiendes, tenses anclajes ni anules mandos. Da al instalador modelo y fallo visible. Impide el baño hasta corregir el fallo y poder retirar toda la cubierta.':'Usa solo las operaciones y revisiones permitidas por el fabricante. Retira por completo la cubierta antes del baño. Mantén los mandos lejos de niños. No la pises ni juzgues su seguridad por el aspecto.',['cover-safety'])]);
 }
 if(d.saFocus==='entry'){
  const entryChecks={
   obstacle:['Clear the path','Despeja el paso','From stable dry ground, move an ordinary loose object only if you can do so without lifting a heavy load or approaching the pool edge. Leave heavy, sharp, electrical, or unknown objects for suitable help. Recheck the path.','Desde suelo seco y firme, mueve un objeto corriente solo si no pesa mucho ni exige acercarte al borde. Pide ayuda para objetos pesados, cortantes, eléctricos o desconocidos. Revisa el camino.'],
   slippery:['Clean the reachable surface','Limpia la superficie que puedas alcanzar','Keep the route closed. If the surface is intact and you can reach it from the dry deck, use the soft brush or cleaner listed for that surface. Keep deck cleaner out of the pool. Let the deck dry. If you see slick growth under water, use the surface growth guide. If the surface stays slippery or a stair or rail is loose, keep it closed and have that part inspected.','Mantén cerrado el acceso. Si la superficie está intacta y puedes alcanzarla desde el borde seco, usa un cepillo suave o el limpiador indicado. Evita que entre limpiador del suelo en la piscina. Deja secar el suelo. Si ves crecimiento resbaladizo bajo el agua, usa la guía de crecimiento. Si sigue resbaladizo o hay un escalón o pasamanos suelto, mantén cerrado el paso y pide una revisión de esa pieza.'],
   unknown:['Find what makes the path unsafe','Identifica qué hace inseguro el paso','Keep the route closed. From dry ground, look for a loose object, a slick patch, or visible damage. Then update your observations for the matching steps. Do not enter the water to test grip.','Mantén cerrado el paso. Desde suelo seco, busca un objeto suelto, una zona resbaladiza o daños visibles. Después, actualiza tus observaciones para ver los pasos adecuados. No entres en el agua para probar el agarre.'],
  };
  return result('access-entry-review','Make the entry and exit safe before use','Haz segura la entrada y salida antes del uso','A clear-looking pool does not confirm a safe route in and out.','Que el agua se vea clara no confirma entrada y salida seguras.',[urgent,step('access-path',...entryChecks[d.saEntry],['access-entry'])],{requiresRestorationReview:d.saEntry==='unknown'});
 }
 const alarm=d.saBarrier==='alarm',ladder=d.saBarrier==='ladder',working=alarm?d.saAlarm==='normal':ladder?d.saLadder==='normal':d.saBarrierState==='normal';
 return result(alarm?'access-alarm-review':ladder?'access-ladder-review':'access-barrier-review',working?'Keep checking the access protection':'Restore the access protection before use',working?'Sigue revisando la protección del acceso':'Recupera la protección antes del uso',working?'No current fault is reported, but this answer does not certify the setup.':'A faulty or unconfirmed safety device needs attention before you rely on it.',working?'No se indica un fallo actual, pero esta respuesta no certifica la instalación.':'Un dispositivo con fallo o sin comprobar necesita revisión antes de depender de él.',[urgent,record,step('access-restore',alarm?'Follow the alarm’s owner check':ladder?'Use the ladder’s access-control instructions':'Have the barrier and latch checked',alarm?'Sigue la prueba del usuario de la alarma':ladder?'Sigue las instrucciones de acceso de la escalera':'Pide revisar la barrera y el cierre',
  alarm?'Check the alarm’s usual mode and battery light. If it shows low battery and the guide lists a user-replaceable battery, fit the type listed. Run the maker’s normal test and confirm that you hear the alarm. If it still fails, or if its wiring or bypass needs repair, use the maker’s service. Do not silence, rewire, or bypass the alarm. Keep a working barrier and adult supervision.':ladder?'Follow the maker’s method to secure, lock, or remove this access when the pool is not in use. Check it holds in the position shown in the guide. Do not improvise a lock, remove structural supports, or create a new opening. If the correct parts will not secure it, ask the installer to repair it.':'Look for leaves or a loose object in the gate path or latch. Move nearby objects a child might climb. Use the maker’s normal test to check that the gate shuts and latches on its own. If the barrier is damaged or the gate still fails the test, arrange a repair. Do not prop it open or use a rope as a repair. Look up your local authority’s rules if you need to check what protection is required.',
  alarm?'Revisa el modo habitual de la alarma y el indicador de pila. Si marca poca carga y la guía indica que puedes cambiar la pila, coloca el tipo indicado. Haz la prueba del fabricante y comprueba que suene. Si sigue fallando o hay que reparar el cableado o una anulación, usa el servicio del fabricante. No silencies, recables ni anules la alarma. Mantén una barrera que funcione y la vigilancia de un adulto.':ladder?'Sigue el método del fabricante para asegurar, bloquear o retirar este acceso cuando no se use la piscina. Comprueba que queda fijo como muestra la guía. No improvises cierres, quites soportes ni crees otra abertura. Si no se asegura con sus piezas correctas, pide al instalador que lo repare.':'Busca hojas u objetos sueltos en el paso de la puerta o en el cierre. Aparta objetos cercanos que un niño pueda usar para trepar. Haz la prueba del fabricante para confirmar que la puerta cierra y engancha sola. Si la barrera está dañada o la puerta sigue fallando, pide una reparación. No la dejes abierta ni uses una cuerda como arreglo. Consulta las normas de tu autoridad local si necesitas comprobar qué protección se exige.',[alarm?'access-alarms':'access-layers',...(!alarm&&!ladder?['access-gate-parts']:[])])],{requiresRestorationReview:d.saBarrier==='unknown',
    ...(d.saBarrier==='gate'?{clearanceQuestion:tr('Can the gate now close and latch securely, and is access controlled?','¿La puerta ya cierra y queda bien asegurada, y está controlado el acceso?')}:{}),
  });
}
