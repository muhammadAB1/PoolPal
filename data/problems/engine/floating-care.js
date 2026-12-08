// Copied from Pool-Tonic-Visible-Pool-Problems. Do not edit. Run npm run sync:problems.
import {filterCleaningPoint} from './filter-flow-guidance.js';
import {fireAssessment,hasFireReport} from './fire-care.js';
import {recentPoolEventQuestion,priorityPoolEvent,reportedPoolEvents,busySwimWaterCheck} from './recent-pool-events.js';
import {hasSurfaceBubbles} from './jet-care.js';
import {refineAir} from './problem-refinement.js';
import {mechanicalEquipmentResult} from './equipment-care.js';
import {productDoseCheck} from './product-dose-review.js';
// Surface material is described by evidence, not diagnosed from color alone.
import {waterTests} from './owner-treatment-copy.js';
const tr=(en,es)=>({en,'es-ES':es});
const q=(en,es,options)=>({label:tr(en,es),options:Object.fromEntries(Object.entries(options).map(([k,v])=>[k,tr(...v)]))});
const step=(key,en,es,body,translation,infoCards=[])=>({key,title:tr(en,es),body:tr(body,translation),infoCards});
export const floatingEntries={
 'FLOAT-FOAM':{title:tr('Foam stays on the surface','La espuma permanece en la superficie'),art:'surfaceFoam',group:'floating'},
 'FLOAT-FILM':{title:tr('Oily film or a ring at the waterline','Película aceitosa o cerco en la línea del agua'),art:'surfaceFilm',group:'floating'},
 'FLOAT-DEBRIS':{title:tr('Leaves, bugs, or dust floating on top','Hojas, insectos o polvo flotando'),art:'surfaceDebris',group:'floating'},
 'FLOAT-UNKNOWN':{title:tr('Unfamiliar film or floating material','Película o material flotante desconocido'),art:'surfaceUnknown',group:'floating'},
};
export const isFloatingEntry=id=>Object.hasOwn(floatingEntries,id);
export const floatingQuestions={
 ffLook:q('What do you see on the surface?','¿Qué ves en la superficie?',{
  foam:['A layer of foam that stays or keeps coming back','Una capa de espuma que queda o vuelve una y otra vez'],bubbles:['Small bubbles mainly near the jets or a water feature','Burbujas pequeñas sobre todo cerca de boquillas o una fuente'],film:['An oily-looking film or a ring at the waterline','Una película de aspecto aceitoso o un cerco'],loose:['Loose leaves, bugs, dust, or flakes','Hojas, insectos, polvo o escamas sueltos'],attached:['Material stays attached to a wall, step, or tile','El material sigue adherido a una pared, escalón o azulejo'],unknown:['Something else, or I cannot tell','Otra cosa o no lo distingo'],
 }),
 ffSource:recentPoolEventQuestion,
 ffProduct:q('Have you checked the exact pool product and amount?','¿Has comprobado el producto exacto y la cantidad?',{
  checked:['Yes, the amount and use match its label and my pool; all waits are complete','Sí: cantidad y uso cumplen su etiqueta y mi piscina; terminaron las esperas'],wait:['It is the right product and amount, but its wait is not finished','Producto y cantidad son correctos, pero falta tiempo de espera'],extra:['Too much may have been added, or the amount is uncertain','Puede que se añadiera demasiado o no sé la cantidad'],unknown:['The product or its allowed use is unclear','No conozco el producto o su uso permitido'],mixed:['Products touched before entering the pool, or there are fumes, heat, or a reaction','Los productos se tocaron antes de entrar al agua, o hay gases, calor o reacción'],
 }),
 ffBubbles:q('What have you noticed about the bubbles?','¿Qué has notado de las burbujas?',{
  feature:['They appear with a known spa air feature or fountain and clear when it stops','Aparecen con una función de aire o fuente conocida y se van al apagarla'],jets:['They come from the pool jets','Salen de las boquillas de la piscina'],stays:['A layer of foam stays or keeps returning after the feature stops','Queda o vuelve una capa de espuma tras parar esa función'],unknown:['I have not seen enough to tell','No he visto lo suficiente para distinguirlo'],
 }),
 ffFoamAfter:q('What happened after cleaning and running the filter?','¿Qué pasó después de limpiar y usar el filtro?',{
  cleared:['The foam cleared and stayed away during a normal cycle','La espuma desapareció y no volvió durante un ciclo normal'],
  returned:['The foam stayed or came back','La espuma siguió o volvió'],
  wait:['I have not tried the full cleanup or wait yet','Aún no he completado la limpieza o la espera'],
 }),
 ffWaterline:q('What do you see at the waterline?','¿Qué ves en la línea del agua?',{
  oily:['A slick film on the water, or a greasy ring that smears or wipes off','Una película aceitosa o un cerco graso que se corre o sale al limpiarlo'],
  jets:['Bubbles are coming from the pool jets','Salen burbujas de las boquillas de la piscina'],
  oilyJets:['There’s a greasy ring or slick film, and bubbles are coming from the pool jets','Hay un cerco graso o película aceitosa y salen burbujas de las boquillas'],
  scale:['A hard, rough white or gray crust','Una costra dura y áspera, blanca o gris'],
  algae:['Green, slimy patches on the walls or steps','Manchas verdes y viscosas en las paredes o escalones'],
  unclear:['A flat mark or a film I can’t identify','Una marca plana o una película que no puedo identificar'],
  foam:['A layer of foam that stays or keeps coming back','Una capa de espuma que queda o vuelve una y otra vez'],
 }),
 ffWaterlineDetail:q('What else have you already noticed?','¿Qué más has observado?',{
  fixed:['The flat mark stays in one place, with no loose layer','La marca plana sigue en el mismo lugar y no hay una capa suelta'],
  damage:['The surface looks worn, peeling, or damaged','La superficie parece desgastada, descamada o dañada'],
  unknown:['A wall or step keeps looking slick without green patches, or I can’t tell what it is','Una pared o un escalón sigue pareciendo resbaladizo sin manchas verdes, o no sé qué es'],
 }),
 ffDebrisOrigin:q('Where did the debris come from?','¿De dónde salieron los restos?',{
  surface:['It fell onto the water from above','Cayó sobre el agua desde arriba'],
  jet:['I saw it blow out of a wall jet','Lo vi salir de una boquilla de la pared'],
  unknown:['I could not see where it came from','No vi de dónde salió'],
 }),
 ffWipeResult:q('What stayed after one gentle wipe?','¿Qué quedó tras limpiar suavemente?',{
  clear:['The greasy film wiped away','La película grasa salió'],
  ridge:['A hard rough ridge stayed in place','Quedó un borde duro y áspero'],
  fixed:['A flat mark stayed in place','Quedó una marca plana'],
  unknown:['I have not tried it','Aún no lo he probado'],
 }),
 ffIdentified:q('What did you identify?','¿Qué has identificado?',{
  debris:['I identified ordinary debris','Identifiqué restos normales'],
  spill:['I found a spilled product','Encontré un producto derramado'],
  unknown:['I still cannot tell','Sigo sin saberlo'],
 }),
 ffLoose:q('What kind of loose material is it?','¿Qué tipo de material suelto es?',{
  ordinary:['Ordinary leaves, small bugs, or plant bits','Hojas normales, insectos pequeños o restos vegetales'],yellow:['Yellow powder or dust','Polvo amarillo'],white:['Soft white flakes or strings','Escamas o hilos blancos blandos'],grains:['Grains where a product was added','Granos donde se añadió un producto'],ash:['Ash or burned material','Cenizas o material quemado'],unknown:['I cannot identify it','No puedo identificarlo'],
 }),
 ffAttached:q('Which attached material best matches it?','¿Qué descripción encaja con el material adherido?',{
  crust:['Hard-looking white crust','Costra blanca de aspecto duro'],growth:['Colored patches or film keep returning','Vuelven manchas o película de color'],mark:['A fixed mark without a loose layer','Una marca fija sin capa suelta'],damage:['The finish looks cracked or is peeling','El acabado parece agrietado o se pela'],unknown:['I cannot tell','No lo distingo'],
 }),
};
const valid=(d,k)=>Object.hasOwn(floatingQuestions[k].options,d[k]);
const ask=question=>({status:'stop',question});
const tests={key:'readings',title:tr('Test your pool water','Analiza el agua de tu piscina'),body:waterTests,infoCards:['water-tests']};
const result=(id,title,reason,plan,extra={})=>({status:'stop',assessment:{id,title,reason,plan,status:'stop',floatingCare:true,noDosing:true,requiresChecklist:true,alternatives:[],...extra}});
function delegate(id,answers,details={},clue=''){
 return {delegate:{id,answers:{...answers,clue,details:{...answers.details,...details}}}};
}
function oilyFilm(heavySwim=false){
 return result('film',tr('Likely buildup from oils and lotions','Probable acumulación de aceites y lociones'),
  tr('Sunscreen, lotions, and body oils can collect on the surface and leave a greasy ring where the water meets the pool wall. Start by clearing the surface and gently wiping the ring.','El protector solar, las lociones y los aceites corporales pueden acumularse en la superficie y dejar un cerco graso donde el agua toca la pared. Empieza retirando los residuos flotantes y limpiando el cerco con suavidad.'),[
  step('waterline-skim','Clear the surface','Limpia la superficie del agua',
   'Skim out leaves and floating debris. If you still see an oily sheen, use an oil-absorbing sponge made for pools. Place it where the package directs and clean or replace it as needed.',
   'Retira las hojas y los residuos flotantes con una red. Si aún ves una película aceitosa, usa una esponja absorbente de aceite para piscinas. Colócala donde indique el envase y límpiala o cámbiala cuando haga falta.'),
  step('waterline-wipe','Gently wipe the waterline','Limpia con suavidad la línea del agua',
   'Use a soft cloth or sponge and a pool waterline cleaner approved for your surface. Test a small, hidden spot first. If the ring feels hard or stays after gentle wiping, return to the diagnosis before scrubbing harder.',
   'Usa un paño suave o una esponja y un limpiador para la línea del agua apto para tu superficie. Pruébalo primero en una zona pequeña y poco visible. Si el cerco es duro o no sale con una limpieza suave, vuelve al diagnóstico antes de frotar más fuerte.',['surface-ring']),
  step('filter','Run the filter and clean it if needed','Pon en marcha el filtro y límpialo si hace falta',
   'Run the normal filter cycle if the equipment is safe and water is flowing normally. If flow has slowed or the gauge reaches your filter’s cleaning point, follow the steps for your model. Rinse a cartridge filter or backwash a sand or D.E. filter if it supports backwashing. Before opening a filter tank, shut off power to the pump and release all pressure as directed.',
   'Usa el ciclo normal de filtración si el equipo es seguro y el agua circula bien. Si baja el caudal o el manómetro llega al punto de limpieza, sigue las instrucciones de tu modelo. Enjuaga el cartucho o haz un contralavado del filtro de arena o de tierra de diatomeas si lo permite. Antes de abrir el tanque del filtro, corta la alimentación de la bomba y libera toda la presión según el manual.',['filter-reading']),
  step('waterline-enzyme','Use a pool enzyme if oil remains','Usa un producto enzimático para piscinas si queda aceite',
   'If the film stays or the greasy ring keeps coming back, a pool enzyme can help break down leftover oils. Follow the label for how much to add, when to add it, and how long to run the pump. Keep your regular chlorine routine in place.',
   'Si la película sigue o el cerco graso vuelve, un producto enzimático para piscinas puede ayudar a descomponer los aceites que queden. Sigue la etiqueta para saber cuánto añadir, cuándo hacerlo y cuánto tiempo debe funcionar la bomba. Mantén tu rutina habitual de cloro.'),
  ...(heavySwim?[busySwimWaterCheck]:[]),
  step('verify','Recheck and prevent buildup','Comprueba el resultado y evita que vuelva',
   'After the pool has circulated, look for a new sheen or ring. Check free chlorine and pH if your readings are out of date. Ask swimmers to rinse off before getting in, and skim the surface after uncovering the pool.',
   'Después de que circule el agua, comprueba si aparece otra película o un cerco. Mide el cloro libre y el pH si tus valores ya no están al día. Pide a los bañistas que se enjuaguen antes de entrar y retira los residuos flotantes al destapar la piscina.'),
 ],{waterlineRevision:2,requiresNormalFlow:true,ownerRecheckQuestion:'ffWipeResult'});
}
function unclearWaterline(){
 return result('waterline-review',tr('The buildup needs a closer look','Hace falta revisar mejor el cerco'),
  tr('A dark ring alone does not identify the cause. Use the location, texture you already noticed, and what happened after any earlier gentle wiping to help tell a stain from buildup.','Un cerco oscuro por sí solo no identifica la causa. Usa la ubicación, la textura que ya observaste y lo que pasó tras una limpieza suave anterior para distinguir una mancha de un depósito.'),[
  step('waterline-identify','Describe the mark before choosing a cleaner','Describe la marca antes de elegir un limpiador',
   'Take a photo from the deck. Note if the mark is raised, flat or changing. For a slick wall, check for steps or corners where water moves less. Test free chlorine, pH and stabilizer (CYA). For a flat mark that stays in place, choose that answer in Update observations to open the stain checks. Leave acids and scrapers out of this check.',
   'Haz una foto desde el borde. Anota si la marca tiene relieve, es plana o cambia. Si la pared parece resbaladiza, busca escalones o rincones con poco movimiento de agua. Mide el cloro libre, el pH y el estabilizante (CYA). Si la marca plana no cambia, elige esa respuesta en Actualizar observaciones para revisar la mancha. Evita usar ácidos o raspadores.',['surface-ring']),
  step('verify','Update your observations','Actualiza tus observaciones',
   'If you see green or yellow patches, go back to Diagnosis and choose what you see before adding a product. If you identify a mark or film, use the plan that matches it before more cleaning.',
   'Si ves manchas verdes o amarillas, vuelve a Diagnóstico e indica qué ves antes de añadir un producto. Si identificas una marca o película, sigue el plan correspondiente antes de continuar la limpieza.'),
 ],{waterlineRevision:2,requiresRestorationReview:true});
}
function waterlineAssessment(answers){
 const d=answers.details??{};
 if(d.ffWaterline==='oily')return oilyFilm(reportedPoolEvents(d.ffSource).includes('heavySwim'));
 if(d.ffWaterline==='scale')return delegate('PT-002',answers,{surfaceDeposit:'attached'},'surface');
 if(d.ffWaterline==='algae')return delegate('PT-003',answers,{algaeColor:'green'},'film');
 if(!valid(d,'ffWaterlineDetail'))return ask('ffWaterlineDetail');
 if(d.ffWaterlineDetail==='fixed')return delegate('SURF-MARK',answers,{sfFocus:'stain'});
 if(d.ffWaterlineDetail==='damage')return delegate('SURF-FINISH',answers,{sfFocus:'finish'});
 return unclearWaterline();
}
export const reviewColorAfterCleanup=tr(
 'If the color remains after cleanup is confirmed, go back to All pool problems and choose the color you see now. Check Swim Status before swimming.',
 'Si el color sigue después de confirmar la limpieza, vuelve a Todos los problemas de piscina y elige el color que ves ahora. Revisa el Estado de baño antes de bañarte.'
);
export function floatingSourceReview(source='unknown',{returnToColor=false}={}){
 const soap=source==='soap';
 const review=step('verify','Confirm removal and retest the water','Confirma la retirada y vuelve a analizar el agua','Wait for the required cleanup, tests, and any waiting times. Have the cleanup professional confirm when the pool and equipment are safe. Save a fresh water test before using Swim Status.','Espera a que termine la limpieza, los análisis y cualquier plazo indicado. Pide al profesional que confirme cuándo son seguros la piscina y el equipo. Guarda un análisis reciente antes de usar el Estado de baño.');
 if(returnToColor)review.notes=[reviewColorAfterCleanup];
 return result('floating-source-review',soap?tr('Possible cleaner contamination','Posible contaminación por un limpiador'):tr('Identify the film or material before cleanup','Identifica la película o el material antes de limpiar'),tr('Keep everyone out. Clear water, normal chlorine, or disappearing foam cannot confirm that the substance is gone.','Impide el baño. El agua clara, el cloro normal o la desaparición de la espuma no confirman que ya no quede la sustancia.'),[
  step('floating-stop','Close the pool and stop adding products','Cierra la piscina y deja de añadir productos','Stop the source only if you can do so safely. Keep the pump off until the source is known and someone qualified says it can run. Do not add chlorine, acid, defoamer, or another cleaner. Do not skim or vacuum the material as ordinary dirt.','Detén el origen solo si es seguro. Deja la bomba apagada hasta saber el origen y recibir indicaciones de una persona cualificada. No añadas cloro, ácido, antiespumante ni otro limpiador. No recojas ni aspires el material como suciedad normal.',['unknown-surface']),
  soap
   ?step('floating-identify','Call the cleaner maker with the label','Llama al fabricante con la etiqueta','Give the name, amount if known, and time of the spill. Ask a pool cleanup professional to use the maker’s advice to choose a safe removal method and tell you when to restart the pump. Keep the water in place until you know where it can go.','Indica el nombre, la cantidad si la sabes y la hora del derrame. Pide a un profesional de limpieza de piscinas que use esas indicaciones para retirarlo con seguridad y te diga cuándo encender la bomba. Deja el agua en la piscina hasta saber dónde se puede descargar.')
   :step('floating-identify','Show the material to a pool cleanup professional','Muestra el material a un profesional de limpieza de piscinas','Share a photo from a safe spot and any product, spill, refill, or runoff you noticed. Ask a pool cleanup professional to identify the material and confirm how to remove it and when the pump can run. If outside runoff or a chemical spill may be involved, report it to local environmental health.','Comparte una foto desde un lugar seguro e indica si hubo productos, derrames, agua de relleno o escorrentía. Pide a un profesional de limpieza de piscinas que identifique el material y confirme cómo retirarlo y cuándo usar la bomba. Si pudo entrar escorrentía o un derrame químico, informa a salud ambiental de tu zona.'),
  review,
 ],{requiresSourceClearance:true,chemicalSource:true,cleanupCopyRevision:soap?2:1,...(!soap?{ownerRecheckQuestion:'ffIdentified'}:{}),
  ...(soap?{
    planTitle:tr('Remove soap or cleaner safely','Retira el jabón o limpiador con seguridad'),
    planNotice:tr('If someone has trouble breathing or there are strong fumes, move away and call emergency services from a safe place.','Si alguien tiene dificultad para respirar o hay vapores fuertes, aléjate y llama a emergencias desde un lugar seguro.'),
  }:{}),
  confirmation:tr('A qualified cleanup professional confirmed removal of the substance, required chemical tests, and safe use of the pool and equipment.','Un profesional cualificado confirmó la retirada de la sustancia, los análisis químicos necesarios y el uso seguro de la piscina y el equipo.')});
}
export function recentProductAssessment(answers,waterline=false,{returnToColor=false}={}){
 const d=answers.details??{};
 if(!valid(d,'ffProduct'))return ask('ffProduct');
 if(d.ffProduct==='mixed')return {hazard:'fumes'};
 if(d.ffProduct==='extra'){
  if(!['none','active','exposure','unknown'].includes(d.reactionSigns))return ask('reactionSigns');
  if(d.reactionSigns!=='none')return {hazard:'fumes'};
  return productDoseCheck('PT-009',{...answers,details:{...d,products:'dose',productDose:d.productDose??'extra'}});
 }
 if(d.ffProduct==='unknown')return floatingSourceReview('unknown',{returnToColor});
 if(d.ffProduct==='wait')return result('floating-product-wait',tr('Finish the product’s waiting time','Completa el tiempo de espera del producto'),tr('The product may still be mixing or working. Keep everyone out and finish the full wait before treating the water again.','El producto puede seguir mezclándose o actuando. Impide el baño y completa el tiempo de espera antes de tratar el agua otra vez.'),[
  step('floating-wait','Follow the exact label','Sigue la etiqueta exacta','Use the label’s pump settings, mixing time, and swimming wait. Keep the product name and amount. Before adding another product, check that both labels allow it.','Sigue el uso de bomba, mezcla y espera antes del baño indicados. Guarda producto y cantidad. Antes de añadir otro producto, comprueba que ambas etiquetas lo permiten.',[waterline?'surface-ring':'surface-foam']),
  step('floating-update','Recheck after the wait','Revisa al terminar la espera','After the full wait, check if the product is still visible and test the water. Use Update observations with what you see. If the amount matched the label and the wait ended, choose that answer to get the next check.','Tras toda la espera, mira si aún se ve el producto y analiza el agua. Usa Actualizar observaciones para indicar lo que ves. Si la cantidad coincidía con la etiqueta y pasó el tiempo de espera, elige esa respuesta para seguir con la revisión.'),
 ],{requiresRestorationReview:true});
 return null;
}
export function floatingAssessment(id,answers,settings={}){
 const d=answers.details??{};
 const legacy=id==='PT-011'&&(['film','foam'].includes(answers.clue)||['film','foam'].includes(d.swimmers));
 const observedBubbles=hasSurfaceBubbles(id,answers);
 if(!isFloatingEntry(id)&&!legacy&&!observedBubbles)return null;
 const look=observedBubbles||!d.ffLook&&valid(d,'ffBubbles')?'bubbles':legacy?(answers.clue==='foam'||d.swimmers==='foam'?'foam':'film'):d.ffLook;
 const waterline=(id==='FLOAT-FILM'&&!d.ffLook||look==='film')&&(look!=='bubbles'||valid(d,'ffWaterline'));
 const events=reportedPoolEvents(d.ffSource);
 const source=priorityPoolEvent(events);
 const hasSource=events.length>0;
 if(!waterline&&!legacy&&!observedBubbles&&!valid(d,'ffLook')&&!valid(d,'ffBubbles'))return ask('ffLook');
 // Known spills are handled even when the appearance has not been recorded.
 if(waterline&&!valid(d,'ffWaterline')&&(!hasSource||!source))return ask('ffWaterline');
 if(!hasSource)return ask('ffSource');
 if(hasFireReport(d)&&!['fuel','runoff'].includes(source))return fireAssessment(answers,{mixed:events.some(event=>['soap','unknown'].includes(event))});
 if(['soap','unknown'].includes(source))return floatingSourceReview(source);
 if(source==='fuel')return {hazard:'fuel'};
 if(source==='runoff')return delegate('PT-012',{...answers,hazard:'contamination'},{contaminant:'unknown',rainSource:'unknown'});
 if(source==='product'){
  const product=recentProductAssessment(answers,waterline);
  if(product)return product;
 }
 if(waterline&&!valid(d,'ffWaterline'))return ask('ffWaterline');
 if(waterline&&d.ffWipeResult==='ridge')return delegate('SURF-MARK',answers,{sfFocus:'white'});
 if(waterline&&d.ffWipeResult==='fixed')return delegate('SURF-MARK',answers,{sfFocus:'stain'});
 const waterlineJets=waterline&&['jets','oilyJets'].includes(d.ffWaterline);
 if(waterline&&!waterlineJets&&d.ffWaterline!=='foam')return waterlineAssessment(answers);
 const appearance=waterline?(waterlineJets?'bubbles':'foam'):look;
 if(appearance==='unknown'){
  if(d.ffIdentified==='spill')return floatingSourceReview();
  if(d.ffIdentified!=='debris')return floatingSourceReview();
 }
 if(appearance==='unknown'&&d.ffIdentified==='debris'&&!valid(d,'ffLoose'))return ask('ffLoose');
 if(appearance==='bubbles'){
  if(!waterlineJets&&!valid(d,'ffBubbles'))return ask('ffBubbles');
  if(waterlineJets||d.ffBubbles!=='stays'){
   const result=mechanicalEquipmentResult(refineAir(waterlineJets?{...answers,details:{...d,ffBubbles:d.ffBubbles==='stays'?undefined:d.ffBubbles}}:answers));
   if(d.ffWaterline!=='oilyJets'||!result.assessment)return result;
   const a=result.assessment;
   const heavySwim=events.includes('heavySwim');
   const existingReading=a.plan.some(item=>item.key==='readings');
   const film=oilyFilm(heavySwim&&!existingReading).assessment;
   const mechanical=a.plan.slice(0,-1).map(item=>item.key==='readings'&&heavySwim
    ?{...item,notes:[...(item.notes??[]),busySwimWaterCheck.body]}:item);
   return {...result,assessment:{...a,waterlineCompanion:true,requiresNormalFlow:true,
    contributingFindings:[{id:film.id,title:film.title,reason:film.reason}],
    plan:[...mechanical,...film.plan.map(item=>item.key==='verify'?{...item,key:'waterline-recheck'}:item),a.plan.at(-1)],
   }};
  }
 }
 if(appearance==='attached'){
  if(!valid(d,'ffAttached'))return ask('ffAttached');
  if(d.ffAttached==='unknown')return floatingSourceReview();
  const focus={crust:'white',growth:'growth',mark:'stain',damage:'finish'}[d.ffAttached];
  return delegate(focus==='finish'?'SURF-FINISH':'SURF-MARK',answers,{sfFocus:focus});
 }
 if(appearance==='loose'||appearance==='unknown'&&d.ffIdentified==='debris'){
  if(!valid(d,'ffLoose'))return ask('ffLoose');
  if(d.ffDebrisOrigin==='jet')return delegate('EQ-FILTER-RETURN',answers,{equipmentClue:'material'});
  if(d.ffLoose==='yellow')return delegate('GROW-POLLEN',answers,{gwFocus:'yellow',gwSource:'none'});
  if(d.ffLoose==='white')return delegate('GROW-WHITE',answers,{gwFocus:'white',gwSource:'none'});
  if(d.ffLoose==='grains')return delegate('PT-009',answers,{},'granules');
  if(d.ffLoose==='ash')return fireAssessment(answers);
  if(d.ffLoose==='unknown')return floatingSourceReview();
  if(!d.ffDebrisOrigin&&answers.primaryQuestionsFirst)return ask('ffDebrisOrigin');
  return result('floating-debris',tr('Ordinary floating debris is likely','Es probable que sean residuos flotantes normales'),tr('You reported familiar leaves, small bugs, or plant bits without a known spill or runoff.','Indicaste hojas conocidas, insectos pequeños o restos vegetales sin derrame ni escorrentía conocidos.'),[
   step('floating-skim','Skim the loose debris','Retira los residuos flotantes','From the deck, use a pool net. With the pump off, empty the removable skimmer basket and put it back securely. Do not reach into the skimmer pipe.','Desde el borde, usa una red. Con la bomba apagada, vacía el cesto extraíble del skimmer y colócalo bien. No metas la mano en la tubería.'),
   step('filter','Keep the filter working normally','Mantén el funcionamiento normal del filtro','Run the usual filter cycle. '+filterCleaningPoint.en+' If dirt settles or the water stays cloudy, update the diagnosis.','Usa el ciclo habitual. '+filterCleaningPoint['es-ES']+' Si se deposita suciedad o sigue turbia, actualiza el diagnóstico.',['filter-reading']),tests,
   step('verify','Check whether the debris returns','Comprueba si vuelven los residuos','Look for a nearby source such as falling leaves. Keep chlorine in its normal range using a suitable test. Use the progress check to save the outcome.','Busca un origen cercano, como hojas que caen. Mantén el cloro en su rango habitual con una prueba adecuada. Guarda el resultado en la revisión de progreso.'),
  ],{noDosing:false});
 }
 const dosingAllowed=['chlorine','salt'].includes(settings.type)&&settings.sanitizerKnown!==false;
 if(d.ffFoamAfter==='cleared')return result('floating-foam-cleared',tr('The foam cleared during normal filtering','La espuma desapareció durante la filtración normal'),tr('A full cycle ran without new foam. Check your water readings before closing this issue.','El filtro completó un ciclo sin espuma nueva. Comprueba los valores del agua antes de cerrar el problema.'),[
  tests,
  step('verify','Check after the next normal run','Comprueba el siguiente ciclo normal','If foam comes back, use Update observations to note what was added or what was running. Check Swim Status before swimming.','Si vuelve la espuma, usa Actualizar observaciones para anotar qué se añadió o qué estaba en marcha. Revisa el Estado de baño antes de bañarte.'),
 ],{ownerRecheckQuestion:'ffFoamAfter'});
 const returned=d.ffFoamAfter==='returned';
 return result('floating-foam',tr(source==='product'?'Foam may be linked to the pool product':'Review the cause of the lasting foam',source==='product'?'La espuma puede deberse al producto':'Revisa la causa de la espuma persistente'),tr('Foam can have several causes. Its appearance does not choose a shock dose or confirm that the water is safe.','La espuma puede tener varias causas. Su aspecto no determina una dosis de choque ni confirma que el agua sea segura.'),[
  step('floating-review','Check what brings the foam back','Revisa qué hace que vuelva la espuma','Notice whether foam clears when the jets or water feature stop. If it stays or comes back, check whether it follows heavy swimming, sunscreen or lotion in the water, or a recent pool product such as an algaecide. Check its label. If the cause is still unclear, use a test that measures calcium hardness. Flag known cleaner spills in Diagnosis before treating.','Observa si la espuma desaparece al parar las boquillas o la fuente. Si queda o vuelve, revisa si aparece tras mucho uso, por protector solar o loción en el agua, o tras añadir un producto como un alguicida. Revisa su etiqueta. Si aún no sabes la causa, usa una prueba que mida la dureza cálcica. Si sabes que se derramó un limpiador, indícalo en Diagnóstico antes de tratar.',['surface-foam']),events.includes('heavySwim')?busySwimWaterCheck:tests,
  step('filter','Skim and run the filter','Retira residuos y usa el filtro','Skim off loose material. Turn the pump and timer off before emptying the skimmer basket. Run the normal filter cycle when flow is normal and the product allows it. Clean the filter at the pressure listed in its manual. A defoamer can hide foam without removing its cause.','Retira con una red lo que esté suelto. Apaga la bomba y el temporizador antes de vaciar el cesto del skimmer. Usa el ciclo normal si el agua circula bien y el producto lo permite. Limpia el filtro a la presión que indique su manual. Un antiespumante puede ocultar la espuma sin quitar su causa.',['surface-foam','filter-reading']),
  step('verify',returned?'Check what changed before the foam returned':'Recheck after the filter cycle',returned?'Revisa qué cambió antes de volver la espuma':'Revisa tras el ciclo de filtración',returned
    ?'Note whether foam appeared after swimmers, a water feature or a pool product. Check the product amount and repeat the calcium hardness test if you had only a total hardness result. Use the plan for any confirmed water issue before adding a defoamer. Report any suspected spill or runoff in Diagnosis.'
    :'After a normal filter cycle and the full wait on any label, see if the foam stays away. Record the result. Check Swim Status before swimming.',returned
    ?'Anota si la espuma apareció tras el baño, al usar una fuente o tras añadir un producto. Comprueba la cantidad del producto y mide la dureza cálcica si solo tenías la dureza total. Sigue el plan para cualquier problema confirmado antes de usar antiespumante. Si sospechas un derrame o escorrentía, indícalo en Diagnóstico.'
    :'Tras un ciclo normal y toda la espera de cualquier etiqueta, mira si vuelve la espuma. Guarda el resultado. Revisa el Estado de baño antes de bañarte.'),
 ],{noDosing:!dosingAllowed,requiresRestorationReview:true,ownerRecheckQuestion:'ffFoamAfter',alternatives:[tr('A foaming pool product','Un producto para piscinas que forma espuma'),tr('Residue from normal swimming, if no spill or runoff occurred','Residuos del baño normal, si no hubo derrame ni escorrentía')]});
}
