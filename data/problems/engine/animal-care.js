// Copied from Pool-Tonic-Visible-Pool-Problems. Do not edit. Run npm run sync:problems.
import {normalizeWildlifeLocation} from './wildlife-directory.js';
const tr=(en,es)=>({en,'es-ES':es});
const q=(en,es,options)=>({label:tr(en,es),options:Object.fromEntries(Object.entries(options).map(([k,v])=>[k,tr(...v)]))});
const step=(key,en,es,body,translation,extra={})=>({key,title:tr(en,es),body:tr(body,translation),...extra});
export const animalEntries={'ANIMAL-POOL':{title:tr('Animal in the pool','Animal en la piscina'),searchHint:tr('Alligator, crocodile, iguana, snake, or another animal','Caimán, cocodrilo, iguana, serpiente u otro animal'),art:'animalPool',group:'events'}};
export const isAnimalEntry=id=>Object.hasOwn(animalEntries,id);
export const animalNotice=tr('Keep people and pets away. Stay out of the pool and leave the animal, remains, and droppings alone. Stay away from any switch near the animal.','Aleja a personas y mascotas. No entres en la piscina ni toques al animal, los restos o las heces. No te acerques a un interruptor que esté junto al animal.');
export const animalEmergency=tr('If anyone is in immediate danger, has a snakebite, or is seriously injured, call local emergency services from a safe place.','Si alguien está en peligro inmediato, tiene una mordedura de serpiente o una lesión grave, llama a emergencias desde un lugar seguro.');
export const animalExposureNotice=tr('If anyone may have been bitten, scratched, or touched a bat, get medical advice now. For a pet that may have had contact, call your vet.','Si alguien pudo sufrir una mordedura o un arañazo, o pudo tocar un murciélago, pide ayuda médica ahora. Si pudo haber contacto con una mascota, llama al veterinario.');
export const hasAnimalExposure=details=>['yes','unknown'].includes(details?.anExposure);
export const animalQuestions={
 anState:q('What do you already know about the animal?','¿Qué sabes ya del animal?',{alive:['It is alive and still there','Está vivo y sigue allí'],knownInjured:['It looks injured','Parece herido'],trapped:['It is trapped and I see no injury','Está atrapado y no veo heridas'],uncertain:['It is still there, but I cannot tell if it is hurt or trapped','Sigue allí, pero no sé si está herido o atrapado'],injured:['It looks injured or trapped','Parece herido o atrapado'],dead:['It appears dead, or remains are present','Parece muerto o hay restos'],gone:['It has already left or was removed','Ya se fue o lo retiraron'],missing:['I saw it, but cannot locate it now','Lo vi, pero ahora no lo localizo']}),
 anKind:q('Which broad description fits? Do not move closer to identify it.','¿Qué descripción general encaja? No te acerques para identificarlo.',{gator:['Alligator or crocodile','Caimán o cocodrilo'],iguana:['Iguana','Iguana'],snake:['Snake','Serpiente'],other:['Another animal','Otro animal'],unknown:['I cannot identify it','No lo identifico']}),
 anRegion:q('Where is the pool?','¿Dónde está la piscina?',{us:['United States','Estados Unidos'],australia:['Australia','Australia'],spain:['Spain','España'],france:['France','Francia'],other:['Another Country','Otro país']}),
 anInjury:q('What do you already know about the animal’s condition?','¿Qué sabes ya del estado del animal?',{injured:['It looks injured','Parece herido'],trapped:['It is trapped and I haven’t seen any injuries','Está atrapado y no he visto heridas'],unknown:['I can’t tell from here','No lo distingo desde aquí']}),
 anOther:q('Do you already know which kind of animal it was?','¿Sabes ya qué tipo de animal era?',{raccoon:['Raccoon, or raccoon contamination is possible','Mapache o posible contaminación de mapache'],farm:['A young calf, lamb, or goat kid still nursing','Ternero, cordero o cabrito aún lactante'],bat:['Bat','Murciélago'],common:['A small bird, mouse, rat, frog, or similar known animal','Ave pequeña, ratón, rata, rana u otro animal similar conocido'],known:['Another known animal','Otro animal conocido'],unknown:['Unknown animal or uncertain remains','Animal desconocido o restos inciertos']}),
 anClear:q('Is it safe to go near the pool?','¿Es seguro acercarse a la piscina?',{yes:['Yes, there’s no live animal nearby and it’s safe to go near the pool','Sí, no hay ningún animal vivo cerca y es seguro acercarse a la piscina'],no:['No, the animal may still be nearby or I’m not sure it’s safe','No, el animal puede seguir cerca o no tengo claro que sea seguro']}),
 anHistory:q('How did the animal leave the pool?','¿Cómo salió el animal de la piscina?',{dead:['A dead animal or remains were removed','Retiraron un animal muerto o sus restos'],alive:['It left alive or was removed alive','Salió vivo o lo retiraron vivo'],unknown:['I do not know','No lo sé']}),
 anExposure:q('Was anyone bitten, scratched, or in possible direct contact with a bat?','¿Hubo mordedura, arañazo o posible contacto directo con un murciélago?',{no:['No known contact','No conozco ningún contacto'],yes:['Yes, or contact is possible','Sí o es posible'],unknown:['I need advice about possible contact','Necesito orientación sobre un posible contacto']}),
 anWaste:{...q('What did the animal leave in the pool?','¿Qué dejó el animal en la piscina?',{none:['No visible droppings or remains','No hay heces ni restos visibles'],bird:['Bird droppings','Heces de ave'],small:['A small dead animal I recognize and can reach with a net from the deck','Un animal pequeño muerto que reconozco y puedo alcanzar con una red desde el borde'],unreachable:['An animal is still in the pool and I can’t safely scoop it out','El animal sigue en la piscina y no puedo retirarlo con seguridad'],raccoon:['A dead raccoon or possible raccoon droppings','Un mapache muerto o posibles heces de mapache'],solid:['Firm droppings from another animal I recognize','Heces sólidas de otro animal que reconozco'],fine:['Small bits of droppings I can’t fully scoop out','Trozos pequeños de heces que no puedo retirar del todo'],loose:['Watery droppings or waste spread through the pool','Heces líquidas o residuos dispersos por la piscina'],remains:['Body fragments or uncertain debris remain','Quedan fragmentos o restos inciertos'],unknown:['I’m not sure what it is or can’t check safely','No sé qué es o no puedo comprobarlo con seguridad']}),tip:tr('Include any droppings you already removed. Look only from a safe place on the deck.','Incluye las heces que ya hayas retirado. Mira solo desde un lugar seguro en el borde.')},
 anCarcass:q('Is the whole animal out of the pool?','¿El animal está completamente fuera del agua?',{out:['Yes, the whole animal is out','Sí, el animal está completamente fuera'],present:['It is still there or I’m not sure','Sigue ahí o no estoy seguro']}),
 anFlow:q('After removal, is the equipment safe and circulation normal?','Tras retirar al animal, ¿es seguro el equipo y normal la circulación?',{yes:['Yes, safe equipment and normal flow','Sí: equipo seguro y caudal normal'],no:['No, damaged equipment, poor flow, or blocked access','No: equipo dañado, poco caudal o acceso bloqueado'],unknown:['I need a safe equipment check','Necesito una comprobación segura del equipo']}),
 anSanitizer:{label:tr('How is this pool sanitized?','¿Cómo se desinfecta esta piscina?'),options:{
  chlorinated:tr('Chlorine or a salt system','Cloro o sistema salino'),
  other:tr('Another sanitizer','Otro desinfectante'),
  unknown:tr('I don’t know yet','Aún no lo sé'),
 }},
 anBackwash:q('Can your filter be backwashed safely according to its manual?','¿Puedes contralavar el filtro con seguridad siguiendo su manual?',{yes:['Yes, the filter supports backwashing and I know how','Sí, el filtro admite contralavado y sé hacerlo'],no:['No, or I’m not sure how','No, o no tengo claro cómo hacerlo']}),
 anPlan:q('Has the qualified service completed the animal-specific cleanup and cleared the area?','¿El servicio cualificado completó la limpieza específica y autorizó la zona?',{done:['Yes, the cleanup and all required checks are complete','Sí, ya he terminado la limpieza y todas las comprobaciones necesarias'],pending:['Not yet, keep the issue open','Todavía no: mantener el problema abierto']}),
};
const ask=question=>({status:'stop',question});
const has=(details,key)=>Object.hasOwn(animalQuestions[key].options,details[key]);
// Old answers remain usable on the server until the case is reopened and saved.
export function animalPoolScope(answers){
 if(answers.animalPoolScope)return answers.animalPoolScope;
 if(answers.details?.anSetup==='ready')return 'chlorinated';
 if(answers.details?.anSetup==='other')return 'unsupported';
}
export const animalTreatmentTitle=tr('Clean your pool after an animal gets in','Limpia la piscina después de que entre un animal');
export const animalSwimTitle=tr('Do not swim yet','Aún no te bañes');
export const animalSwimMessage=tr('Keep the pool closed until the animal is gone, cleanup is complete, and the water passes the final checks.','Mantén la piscina cerrada hasta que el animal se haya ido, hayas terminado la limpieza y el agua supere las comprobaciones finales.');
const closure=step('verify','Check before anyone swims','Comprueba la piscina antes del baño',
 'Finish the cleanup and wait the full time on the product label. Retest and save fresh **free chlorine and pH** readings. Wait until both are within your pool’s swimming limits, water flows normally, and you can see the pool floor clearly. Then check **Swim Status**.',
 'Termina la limpieza y respeta todo el tiempo de espera de la etiqueta. Vuelve a medir y guarda los valores de **cloro libre y pH**. Espera a que ambos estén dentro de los límites de baño de tu piscina, que el agua circule con normalidad y que se vea bien el fondo. Después, consulta el **Estado de baño**.');
const confirmation=tr('Access is safe and the cleanup and water checks are complete.','El acceso es seguro y has terminado la limpieza y las comprobaciones del agua.');
const keepAway=step('animal-keep-away','Keep people and pets away','Aleja a personas y mascotas',
 'Close the pool right away. Keep swimmers and pets out. If the animal is still there or could be nearby, stay back and contact the wildlife service shown here. Start cleanup only when it’s safe to approach from the deck.',
 'Cierra la piscina enseguida. Mantén fuera a bañistas y mascotas. Si el animal sigue ahí o puede estar cerca, mantén la distancia y contacta con el servicio de fauna que aparece aquí. Empieza a limpiar solo cuando sea seguro acercarte desde el borde.',
 {infoCards:['wildlife-help','animal-water']});
const checkWaste=(en,es,extra)=>step('animal-removal','Check what the animal left behind','Comprueba qué dejó el animal',en,es,extra);
const treatment=(en,es,extra)=>step('incident-contact','Disinfect the water','Desinfecta el agua',en,es,extra);
const block=(key,en,es)=>({question:key,text:tr(en,es)});
const precaution=tr('Have you confirmed safe access and finished the cleanup and water checks?','¿Has confirmado que el acceso es seguro y has terminado la limpieza y las comprobaciones del agua?');
const exposureClearance=tr('Have you gotten advice about possible contact and finished the pool cleanup and water checks?','¿Has recibido orientación sobre el posible contacto y has terminado de limpiar la piscina y comprobar el agua?');
const avoidVacuum=tr('Never vacuum animal waste or remains, even on the Waste setting. A vacuum can break up the waste and is hard to disinfect.','Nunca aspires las heces ni los restos, ni siquiera en la posición de desagüe. El limpiafondos puede deshacer los residuos y cuesta desinfectarlo.');
const scoopDroppings=tr(
 'Put on disposable gloves. From the deck, lift out the droppings with a pool net, scoop, or bucket. Use a fine-mesh net for small pieces you can reach. '+avoidVacuum.en,
 'Ponte guantes desechables. Desde el borde, retira las heces con una red, un recogedor o un cubo. Usa una red de malla fina para los trozos que puedas alcanzar. '+avoidVacuum['es-ES']);
const bagWaste=tr('Double-bag the animal or waste and your gloves. Tie both bags and put them in a sealed trash can, following local rules. Wash your hands right away with soap and water.','Mete el animal o los residuos y los guantes en dos bolsas, una dentro de otra. Ata ambas bolsas y tíralas a un cubo cerrado, según las normas locales. Lávate las manos enseguida con agua y jabón.');
const testSupplies=tr('Use a pool test kit to measure free chlorine and pH, and a pool thermometer to check the temperature.','Usa un kit para medir el cloro libre y el pH, y un termómetro de piscina para comprobar la temperatura.');
const routineTargets=tr('Keep free chlorine at 2 ppm or higher, pH at 7.0 to 7.5, and water at 77°F (25°C) or warmer for 30 minutes with the pump and filter running.','Mantén el cloro libre en 2 ppm o más, el pH entre 7,0 y 7,5 y el agua a 25 °C (77 °F) o más durante 30 minutos con la bomba y el filtro en marcha.');
export const animalCleanupGuide=[
 {orderedItems:[
  tr('**Close the pool.** Keep people and pets away. Get wildlife help if the animal is still there, may be nearby, or can’t be removed safely.',
   '**Cierra la piscina.** Mantén alejadas a personas y mascotas. Pide ayuda a un servicio de fauna si el animal sigue ahí, puede estar cerca o no se puede retirar con seguridad.'),
  tr('**Scoop out and dispose of waste.** When you can safely work from the deck, put on disposable gloves. Use a net or bucket for bird droppings, known firm droppings, or a small dead animal you recognize. '+avoidVacuum.en+' '+bagWaste.en,
   '**Retira los residuos y tíralos.** Cuando puedas trabajar con seguridad desde el borde, ponte guantes desechables. Usa una red o un cubo para heces de ave, heces sólidas que reconozcas o un animal pequeño muerto que identifiques. '+avoidVacuum['es-ES']+' '+bagWaste['es-ES']),
  tr('**Clean the tools and disinfect the water.** For a small dead animal or known firm droppings, remove all visible waste first. Clean debris off the net or bucket. '+testSupplies.en+' '+routineTargets.en+' Leave the cleaned tool in the water for the full treatment if its material allows.',
   '**Limpia las herramientas y desinfecta el agua.** Si es un animal pequeño muerto o son heces sólidas conocidas, retira primero todos los residuos visibles. Quita los restos de la red o el cubo. '+testSupplies['es-ES']+' '+routineTargets['es-ES']+' Deja la herramienta limpia en el agua durante todo el tratamiento si el material lo permite.'),
  tr('**Retest before anyone swims.** Once cleanup and all wait times are complete, save fresh free chlorine and pH readings. Check the swimming limits for your pool, confirm normal flow and a clearly visible pool floor, and check Swim Status.',
   '**Vuelve a analizar el agua antes del baño.** Cuando termines la limpieza y se cumplan todos los tiempos de espera, guarda valores recientes de cloro libre y pH. Comprueba los límites de baño de tu piscina, confirma que el agua circula bien y que se ve el fondo con claridad, y consulta el Estado de baño.'),
 ]},
 {text:tr('**When the plan changes.** Raccoon roundworm eggs resist chlorine. If raccoon waste is possible, a young farm animal was in the pool, or the waste is watery, unknown, or too small to remove, report it before treating the water.',
  '**Cuándo cambia el plan.** Los huevos de la lombriz del mapache resisten al cloro. Si puede haber residuos de mapache, hubo un animal de granja joven, o los residuos son líquidos, desconocidos o demasiado pequeños para retirarlos, indícalo antes de tratar el agua.')},
];

function result(id,reason,plan,extra={}){
 return {status:'stop',assessment:{id,title:animalTreatmentTitle,reason:tr(...reason),plan,status:'stop',alternatives:[],animalCare:true,noDosing:true,safety:true,editable:true,requiresChecklist:true,...extra}};
}

function removalReview(details){
 const missing=details.anState==='missing';
 if(details.anState==='alive'&&details.anKind==='other'&&details.anOther==='common'){
  return result('animal-present',[
   'Give the small animal room to leave. Keep people and pets away while you watch from a distance.',
   'Deja espacio al animal pequeño para que salga. Aleja a personas y mascotas mientras observas desde lejos.',
  ],[
   step('animal-keep-away','Close the pool and watch from a distance','Cierra la piscina y observa desde lejos',
    'Keep children and pets away. Leave the animal alone if it is moving normally and can leave on its own. If it looks hurt, is struggling, or cannot get out, contact a wildlife service.',
    'Aleja a niños y mascotas. Deja tranquilo al animal si se mueve con normalidad y puede salir solo. Si parece herido, le cuesta nadar o no puede salir, contacta con un servicio de fauna.',
    {infoCards:['wildlife-help','animal-water']}),
   checkWaste('Once the animal is gone and you can safely reach the deck, update the answer below. The next steps depend on what it left behind.',
    'Cuando se vaya el animal y puedas llegar al borde con seguridad, actualiza la respuesta de abajo. Los pasos siguientes dependen de lo que dejó.',
    {requirement:block('anClear','Confirm that the animal is gone and the deck is safe to reach.','Confirma que el animal ya no está y que puedes llegar al borde con seguridad.')}),
  ],{requiresRestorationReview:true,animalWatchOnly:true});
 }
 const reason=missing
  ?['The animal may still be nearby. Keep the area closed and get help.','El animal puede seguir cerca. Mantén cerrada la zona y pide ayuda.']
  :['Keep the pool closed until it’s safe to approach. Use the local help above if the animal is still there or may be nearby.','Mantén cerrada la piscina hasta que sea seguro acercarte. Si el animal sigue ahí o puede estar cerca, usa la ayuda local que aparece arriba.'];
 return result(details.anState==='gone'?'animal-access':'animal-present',reason,[
  keepAway,checkWaste('Wait until it’s safe to go near the pool. Answer below when you know whether the animal is gone and you can safely reach the deck.', 'Espera a que sea seguro acercarte a la piscina. Responde abajo cuando sepas si el animal se ha ido y puedes acceder al borde con seguridad.',{
   requirement:block('anClear','Keep your distance while the animal may still be nearby.','Mantén la distancia mientras el animal pueda seguir cerca.'),
  }),
 ],{requiresRestorationReview:true});
}

function serviceReview(details,reason,kind='cleanup',inspection){
 const heading=kind==='readings'?['Report the incident to the pool operator or local health office','Informa al responsable de la piscina o a salud pública']
  :details.anOther==='bat'?['Report the bat to your health department','Informa del murciélago a salud pública']
  :details.anWaste==='fine'||details.anWaste==='loose'?['Report waste that spread in the water','Informa de los residuos dispersos en el agua']
  :['Tell your health department what was in the pool','Informa a salud pública de qué entró en la piscina'];
 const pending=details.anPlan!=='done';
 return result('animal-'+kind,reason,[keepAway,
  inspection??checkWaste('If it’s safe to look from the deck, note whether any droppings or remains are still in the water. Never use a pool vacuum to remove droppings.',
   'Si puedes mirar con seguridad desde el borde, fíjate si aún hay heces o restos en el agua. Nunca uses el limpiafondos para retirar heces.'),
  step('animal-follow',...heading,...reason,pending?{
    requirement:block('anPlan','Mark this complete once the waste is gone and the required treatment and wait are finished.','Marca este paso como completado cuando ya no haya residuos y hayan terminado el tratamiento y la espera indicados.'),
   }:{}),closure],
 {requiresRestorationReview:pending,confirmation,clearanceQuestion:precaution,hidePlanReason:true,cleanupCopyRevision:1});
}

function checkAnimalCirculation(){
 const reason=['Confirm that the filter can run normally before treating the water.','Confirma que el filtro funciona con normalidad antes de tratar el agua.'];
 const steps=[
  tr('Keep the pool closed. If equipment is wet, damaged, or hard to reach safely, leave it off. A licensed electrician can check flooded electrical parts.','Mantén cerrada la piscina. Si el equipo está mojado, dañado o no puedes llegar con seguridad, déjalo apagado. Un electricista autorizado puede revisar componentes eléctricos inundados.'),
  tr('Once the animal and visible waste are out, check the water level and the skimmer basket. Turn off the pump before emptying the basket. Run the usual cycle only when the equipment is safe and check for steady water at the jets.','Cuando el animal y los residuos visibles estén fuera, revisa el nivel de agua y el cesto del skimmer. Para la bomba antes de vaciar el cesto. Usa el ciclo habitual solo cuando el equipo sea seguro y comprueba que las boquillas tengan caudal continuo.'),
  tr('If flow is still weak or stops, use the pump and filter problem to work through the checks before treating the water. Return to this issue to report whether flow is normal.','Si el caudal sigue débil o se corta, usa el problema de la bomba y el filtro para hacer las comprobaciones antes de tratar el agua. Vuelve a este caso para indicar si el caudal es normal.'),
 ];
 const check=step('animal-follow','Check the water level and flow','Comprueba el nivel de agua y el caudal',...reason,{
  requirement:block('anFlow','Confirm normal flow to return to the cleanup steps.','Confirma que el caudal es normal para volver a los pasos de limpieza.'),
  infoCards:['normal-water-level','which-basket','filter-reading'],
 });
 check.body={...check.body,blocks:[{type:'ordered',items:steps}]};
 return result('animal-equipment',reason,[keepAway,check],{requiresRestorationReview:true,cleanupCopyRevision:1});
}

function removeAnimalFirst(){
 const reason=['Get help removing the animal before treating the water.','Pide ayuda para retirar al animal antes de tratar el agua.'];
 return result('animal-removal-needed',reason,[keepAway,
  step('animal-removal','Arrange safe removal','Organiza la retirada segura',
   'Stay out of the water. Use **Find local help** if the body is large, is a snake or bat, or can’t be reached safely from the deck. Once it is out, confirm below to see the water cleanup steps.',
   'No entres al agua. Usa **Busca ayuda local** si el animal es grande, es una serpiente o un murciélago, o no puedes alcanzarlo con seguridad desde el borde. Cuando esté fuera, confírmalo abajo para ver cómo limpiar el agua.',
   {requirement:block('anCarcass','Confirm when the whole animal is out.','Confirma cuando el animal esté completamente fuera.'),localWildlifeHelp:'removal'}),
 ],{requiresRestorationReview:true});
}

function raccoonPlan(details){
 if(!has(details,'anBackwash'))return ask('anBackwash');
 const reason=['Chlorine doesn’t kill raccoon roundworm eggs. Use the filter steps for possible raccoon contamination.','El cloro no elimina los huevos de la lombriz del mapache. Sigue los pasos del filtro para una posible contaminación de mapache.'];
 const removal=checkWaste(
  'Contact local animal control for removal advice and follow their directions. If there is no local guidance and you can safely reach the remains or droppings from the deck, put on disposable gloves and use a net or scoop. Never vacuum the waste. Double-bag the waste, the removal tool, and your gloves. Tie both bags, put them in a sealed trash can, and wash your hands with soap and water.',
  'Consulta al servicio municipal de animales y sigue sus indicaciones para retirar los restos. Si no hay indicaciones locales y puedes alcanzar los restos o las heces con seguridad desde el borde, ponte guantes desechables y usa una red o un recogedor. Nunca aspires los residuos. Mete los residuos, la herramienta y los guantes en dos bolsas, una dentro de otra. Ata ambas bolsas, tíralas a un cubo cerrado y lávate las manos con agua y jabón.',
  {localWildlifeHelp:true});
 if(details.anBackwash!=='yes'){
 const help=['Keep the pool closed if your filter can’t be backwashed. Call your local health department. Tell them you may have raccoon waste and give them your filter type. Ask what filter or water cleanup they recommend. If draining is advised, have a pool professional check the pool and the allowed discharge location first.','Mantén cerrada la piscina si el filtro no admite contralavado. Llama a salud pública de tu zona. Diles que puede haber heces de mapache e indica el tipo de filtro. Pregunta cómo limpiar el filtro y el agua. Si te indican que vacíes la piscina, pide primero a un profesional que revise la piscina y compruebe dónde se permite desaguar.'];
  const pending=details.anPlan!=='done';
  return result('animal-raccoon-help',reason,[keepAway,removal,step('animal-follow','Get help with the filter cleanup','Pide ayuda con la limpieza del filtro',...help,pending?{requirement:block('anPlan','Confirm once the cleanup and any required wait are complete.','Confirma cuando termine la limpieza y haya pasado la espera indicada.')}:{}),closure],
   {requiresRestorationReview:pending,confirmation,clearanceQuestion:precaution});
 }
 return result('animal-raccoon',reason,[keepAway,removal,treatment(
  'After removal, **run the filter for at least 24 hours, then backwash it**. Follow the filter manual. If you can replace the filter material, wear disposable gloves and follow the manual to shut off the pump and release pressure before opening the filter. Double-bag the old material and gloves, then wash your hands. If you can’t finish these steps safely or aren’t sure what to do, keep the pool closed and ask a local pool professional.',
  'Tras retirar los restos, **deja funcionar el filtro al menos 24 horas y luego haz un contralavado**. Sigue el manual. Si puedes cambiar el material filtrante, ponte guantes desechables y sigue el manual para apagar la bomba y liberar la presión antes de abrir el filtro. Mete el material usado y los guantes en dos bolsas, una dentro de otra, y lávate las manos. Si no puedes terminar con seguridad o tienes dudas, mantén cerrada la piscina y consulta a un profesional de piscinas de tu zona.'
 ),closure],{disinfection:{scope:'animal-raccoon',minutes:1440},confirmation,clearanceQuestion:precaution});
}

function ordinaryRemoval(kind){
 return kind==='bird'||kind==='solid'
  ?step('animal-removal','Scoop out the droppings','Retira las heces con una red',
   scoopDroppings.en+' '+bagWaste.en,scoopDroppings['es-ES']+' '+bagWaste['es-ES'])
  :kind==='small'
   ?step('animal-removal','Scoop out the small animal','Retira el animal pequeño con una red',
    'Put on disposable gloves. From the deck, lift out the small animal with a net or bucket. '+avoidVacuum.en+' '+bagWaste.en,
    'Ponte guantes desechables. Desde el borde, retira al animal pequeño con una red o un cubo. '+avoidVacuum['es-ES']+' '+bagWaste['es-ES'])
   :step('animal-removal','Check that the animal is out','Comprueba que el animal ya está fuera',
    'The animal is out. Look from the deck for any droppings or pieces. If you see any, use **Update observations** to record what is left so you can see how to remove it. Once no waste is visible, disinfect the water.',
    'El animal ya está fuera. Desde el borde, mira si hay heces o restos. Si ves algo, usa **Actualiza tus observaciones** para ver cómo retirarlo. Cuando no queden residuos visibles, desinfecta el agua.');
}

function ordinaryPlan(kind){
 const directions=[
  tr('Once the animal or droppings are out, run the pump and filter. Check that water is flowing normally.','Una vez retirado el animal o las heces, pon en marcha la bomba y el filtro. Comprueba que el agua circula con normalidad.'),
  tr('**Test the water.** '+testSupplies.en+' Bring **free chlorine to 2 ppm** if it’s lower. Keep **pH between 7.0 and 7.5** and the water at **77°F (25°C) or warmer**. If you add a product, follow its label for your pool size. Add each product separately and follow its mixing and waiting times. Never mix pool chemicals together.',
   '**Analiza el agua.** '+testSupplies['es-ES']+' Si el **cloro libre está por debajo de 2 ppm**, súbelo a 2 ppm. Mantén el **pH entre 7,0 y 7,5** y el agua a **25 °C (77 °F) o más**. Si añades un producto, sigue su etiqueta según el tamaño de tu piscina. Añade cada producto por separado y respeta sus tiempos de mezcla y espera. Nunca mezcles productos de piscina entre sí.'),
  tr('When the chlorine has mixed and the water meets those targets, set a **30-minute timer**. Keep the pump and filter running and check that the readings and temperature stay at the targets. Clean visible debris off the net or bucket. If its material allows, leave the clean tool in the water for all 30 minutes to disinfect it. Retest at the end. If the conditions aren’t met the whole time, correct them and start a fresh 30 minutes.',
   'Cuando el cloro se haya mezclado y el agua alcance esos valores, pon un **temporizador de 30 minutos**. Mantén la bomba y el filtro en marcha y comprueba que los valores y la temperatura se mantengan. Quita los restos visibles de la red o el cubo. Si el material lo permite, deja la herramienta limpia en el agua los 30 minutos completos para desinfectarla. Vuelve a medir al final. Si no se cumplen las condiciones todo el tiempo, corrige el problema y empieza otros 30 minutos.'),
 ];
 const fallback=tr('If the water is colder than 77°F (25°C) or the filter won’t run, keep the pool closed. Ask your local health department what to do before reopening.',
  'Si el agua está por debajo de 25 °C (77 °F) o el filtro no funciona, mantén cerrada la piscina. Consulta con salud pública de tu zona antes de volver a abrirla.');
 const disinfection=treatment('Follow these steps after removing the animal or droppings.','Sigue estos pasos tras retirar al animal o las heces.');
 disinfection.body={...disinfection.body,blocks:[{type:'ordered',items:directions},{text:fallback}]};
 return result('animal-disinfection',[
  'Remove any visible waste first. Then disinfect the water and test it again before swimming.',
  'Retira primero los residuos visibles. Luego desinfecta el agua y vuelve a medir antes del baño.',
 ],[keepAway,ordinaryRemoval(kind),disinfection,closure],{noDosing:false,cleanupScope:'residential',disinfection:{fc:2,minutes:30,scope:'animal',tempMin:25,needsFilter:false},contactMinutes:30,confirmation,
   animalWaste:kind});
}

export function animalAssessment(id,answers,settings={}){
 if(!isAnimalEntry(id)&&answers.details?.contaminant!=='animal')return null;
 const d={...answers.details,...normalizeWildlifeLocation(answers.details)};
 if(!has(d,'anState'))return ask('anState');
 if(!has(d,'anKind'))return ask('anKind');
 if(d.anState==='injured'&&d.anClear!=='yes'&&!has(d,'anInjury'))return ask('anInjury');
 if(!has(d,'anRegion'))return ask('anRegion');
 if(d.anKind==='other'&&!has(d,'anOther')&&d.anClear!=='yes')return ask('anOther');
 if((d.anState==='gone'||d.anState==='dead'&&d.anOther==='common')&&!has(d,'anClear'))return ask('anClear');
 if(d.anClear!=='yes')return removalReview(d);
 if(d.anState!=='dead'&&!has(d,'anHistory'))return ask('anHistory');
 if(!has(d,'anExposure'))return ask('anExposure');
 const result=cleanupAssessment(d,settings,animalPoolScope(answers));
 if(result.assessment?.confirmation&&hasAnimalExposure(d))result.assessment.clearanceQuestion=exposureClearance;
 return result;
}

function cleanupAssessment(d,settings,scope){
 if(!has(d,'anWaste'))return ask('anWaste');
 const wasDead=d.anState==='dead'||d.anHistory==='dead';
 const raccoon=d.anWaste==='raccoon'||d.anOther==='raccoon';
 const unclear=['remains','unknown'].includes(d.anWaste)||d.anHistory==='unknown'&&d.anWaste==='none';
 const knownAnimal=['gator','iguana','snake'].includes(d.anKind)||d.anKind==='other'&&['common','known'].includes(d.anOther);
 if(d.anOther==='farm')return serviceReview(d,['Call your local health department. Tell them a young farm animal was in the water and whether it was dead. Ask how to remove any remains and what treatment the pool needs.','Llama a salud pública de tu zona. Diles que hubo un animal de granja joven en el agua e indica si estaba muerto. Pregunta cómo retirar los restos y qué tratamiento necesita la piscina.']);
 if(d.anWaste==='fine'){
  const inspection=knownAnimal&&!raccoon&&(d.anState!=='dead'||d.anCarcass==='out')
   ?checkWaste(scoopDroppings.en+' '+bagWaste.en,scoopDroppings['es-ES']+' '+bagWaste['es-ES']):undefined;
  return serviceReview(d,[
   'If any waste is still in the water, keep the pool closed. Call local public health and say the pieces are too small to scoop out. Tell them if a raccoon may be the source. Skip vacuuming, siphoning, and adding chemicals to make the waste settle. A higher chlorine dose does not remove the particles. If all the droppings are out and you know their source, use Update observations to get the matching treatment.',
   'Si quedan residuos en el agua, mantén cerrada la piscina. Llama a salud pública y explica que los trozos son demasiado pequeños para retirarlos con una red. Indica si pueden ser de mapache. Evita aspirar, usar un sifón o añadir productos para que se depositen. Añadir más cloro no retira las partículas. Si ya retiraste todas las heces y sabes de qué animal eran, usa Actualiza tus observaciones para ver el tratamiento.',
  ],'cleanup',inspection);
 }
 if(d.anWaste==='loose')return serviceReview(d,['Call your local health department. Tell them if the droppings were watery or had spread. If a raccoon may have left them, say so. Ask how to clean up the waste and treat the water. Never vacuum the waste or try to clear it with extra chlorine.','Llama a salud pública de tu zona. Diles si las heces eran líquidas o se habían extendido. Si pudieron ser de mapache, dilo. Pregunta cómo retirar los residuos y tratar el agua. Nunca uses el limpiafondos ni intentes eliminar los residuos con más cloro.']);
 if(!raccoon&&unclear)return serviceReview(d,['Leave unknown waste or remains alone. Call your local health department. Tell them what you saw and ask how to remove it and treat the water before anyone swims.','Deja los residuos o restos desconocidos donde están. Llama a salud pública de tu zona. Diles qué viste y pregunta cómo retirarlo y tratar el agua antes del baño.']);
 if(d.anOther==='bat'&&wasDead&&d.anState==='dead')return serviceReview(d,['Leave the bat alone. Call your local health department about safe removal and tell them whether anyone may have touched it. Ask what to do about the pool afterward.','No toques al murciélago. Llama a salud pública de tu zona para preguntar cómo retirarlo con seguridad. Diles si alguien pudo tocarlo y pregunta qué hacer con la piscina después.']);
 if(d.anKind==='other'&&!has(d,'anOther')&&(d.anWaste==='solid'||wasDead&&!['small','raccoon'].includes(d.anWaste)))return ask('anOther');
 const small=d.anWaste==='small'&&!['gator','iguana','snake'].includes(d.anKind)&&d.anOther!=='bat';
 if(!raccoon&&!small&&d.anCarcass!=='out'&&(d.anState==='dead'||['small','unreachable'].includes(d.anWaste)))return removeAnimalFirst();
 if(!has(d,'anFlow'))return ask('anFlow');
 if(d.anFlow!=='yes')return checkAnimalCirculation();
 if(raccoon)return raccoonPlan(d);
 const recognizedCarcass=knownAnimal||d.anOther==='bat';
 const removedBody=wasDead||d.anCarcass==='out';
 const bird=d.anWaste==='bird'&&(!removedBody||recognizedCarcass);
 const knownPoop=d.anWaste==='solid'&&knownAnimal;
 const cleanedKind=bird?'bird':knownPoop?'solid':small?'small':removedBody&&recognizedCarcass?'removed':null;
 if(!cleanedKind&&(removedBody||d.anWaste==='solid'))return serviceReview(d,['Keep the pool closed. The source of the waste or remains is unclear. Call local public health, share what you already saw, and ask what removal and water treatment are needed.','Mantén cerrada la piscina. No se conoce el origen de los residuos o restos. Llama a salud pública de tu zona, explica qué viste y pregunta cómo retirarlos y tratar el agua.']);
 if(cleanedKind){
  if(scope==='unsupported')return serviceReview(d,[
   'For a public or shared pool, tell the pool operator what went into the water. For a private pool that uses another sanitizer, ask your local health department what treatment fits before using the pool.',
   'Si la piscina es pública o comunitaria, informa a quien la gestiona de qué entró en el agua. Si es privada y usa otro desinfectante, pregunta a salud pública qué tratamiento corresponde antes de usarla.',
  ],'readings');
  const supported=['chlorine','salt'].includes(settings.type);
  const unsupported=!supported&&!!settings.type;
  if(scope==='other'||unsupported)return serviceReview(d,[
   'Keep the pool closed. Ask your local health department what treatment is appropriate for your sanitizer.',
   'Mantén cerrada la piscina. Consulta con salud pública qué tratamiento corresponde a tu desinfectante.',
  ],'readings');
  if(scope!=='chlorinated'&&!(supported&&settings.sanitizerKnown===true)){
   const reason=['Confirm the sanitizer below before adding any products. '+testSupplies.en,
    'Confirma abajo el desinfectante antes de añadir productos. '+testSupplies['es-ES']];
   return result('animal-readings',reason,[keepAway,ordinaryRemoval(cleanedKind),
    step('animal-sanitizer','Test the water','Analiza el agua',...reason,{
     requirement:block('anSanitizer','How is this pool sanitized?','¿Cómo se desinfecta esta piscina?'),
    }),
   ],{requiresRestorationReview:true,hidePlanReason:true,animalWaste:cleanedKind});
  }
  return ordinaryPlan(cleanedKind);
 }
 return result('animal-gone',[
  'The animal is gone and you reported no droppings or remains. Check the pool and save fresh water readings.',
  'El animal ya no está y no has visto heces ni restos. Comprueba la piscina y guarda mediciones recientes.',
 ],[keepAway,checkWaste(
  'You reported no visible waste or remains. Check the cover, gate, and pool edge from a safe place. Update your observations if you see waste, damage, or the animal returns.',
  'No has visto heces ni restos. Comprueba la cubierta, la puerta y el borde desde un lugar seguro. Actualiza tus observaciones si ves residuos, daños o vuelve el animal.'
 ),closure],{confirmation,clearanceQuestion:precaution});
}
