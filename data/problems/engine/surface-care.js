// Copied from Pool-Tonic-Visible-Pool-Problems. Do not edit. Run npm run sync:problems.
import {surfaceQuestions} from './surface-buildup.js';
import {metalNames,reportedMetal,combinedMetalCheck,metalStainStep} from './metal-evidence.js';
import {metalFinding} from './metal-treatment.js';
const tr=(en,es)=>({en,'es-ES':es});
const q=(en,es,options,tip)=>({label:tr(en,es),options:Object.fromEntries(Object.entries(options).map(([k,v])=>[k,tr(...v)])),...(tip?{tip:tr(...tip)}:{})});
export const surfaceEntries={
 'SURF-MARK':{title:tr('Marks or buildup on pool surfaces','Marcas o depósitos en la piscina'),art:'surfaceMarks',group:'surfaces'},
 'SURF-FINISH':{title:tr('Rough, peeling, or damaged pool finish','Acabado áspero, descamado o dañado'),art:'surfacePeel',group:'surfaces'},
 'SURF-TILE':{title:tr('Loose or cracked tiles or pool edge','Azulejos o borde sueltos o agrietados'),art:'surfaceTile',group:'surfaces'},
 'SURF-FITTING':{title:tr('Damaged skimmer, ladder, or handrail','Skimmer, escalera o pasamanos dañado'),art:'surfaceRail',group:'surfaces'},
};
export const isSurfaceEntry=id=>Object.hasOwn(surfaceEntries,id);
export const physicalQuestions={
 sfSafety:q('What have you already noticed about the damage?','¿Qué has notado en la zona dañada?',{
  safe:['Yes, no sharp, loose, or dangerous damage is visible','Sí: no veo daños cortantes, sueltos o peligrosos'],
  sharp:['Sharp pieces, a loose tile or rail, or a broken deck cover','Piezas cortantes, azulejo o pasamanos suelto o tapa del suelo rota'],
  movement:['A wall bulges, the ground gives way, or damage is growing','Una pared se abomba, cede el suelo o aumenta el daño'],
  drain:['A suction or drain cover is loose, broken, or missing','Una tapa de aspiración o desagüe está suelta, rota o falta'],
  electrical:['A damaged light, wet wiring, tingling, or another electrical concern','Una luz dañada, cables mojados, cosquilleo u otro peligro eléctrico'],
  unknown:['I cannot check safely','No puedo mirar con seguridad'],
 }),
 sfFocus:q('What best describes the problem now?','¿Qué describe mejor el problema ahora?',{
  white:['White crust or buildup stays attached to the surface','Una costra o depósito blanco sigue adherido'],
  stain:['A colored mark stays on an otherwise intact surface','Queda una marca de color en una superficie que parece intacta'],
  growth:['Colored patches, film, or dust keep returning','Vuelven manchas de color, una película o polvo'],
  loose:['Loose dirt, dust, or product grains remain','Quedan suciedad, polvo o granos de producto sueltos'],
  finish:['The finish is rough, peeling, cracked, or torn','El acabado está áspero, pelado, agrietado o rasgado'],
  tile:['A tile or the pool edge looks cracked or loose','Un azulejo o el borde parece agrietado o suelto'],
  fitting:['A skimmer, ladder, rail, or water fitting looks damaged','Parece dañado un skimmer, escalera, pasamanos o accesorio de agua'],
  loss:['The main concern is a falling water level','Lo que más preocupa es que baja el nivel del agua'],
  normal:['The original problem is gone','Ya no está el problema original'],
  unknown:['I cannot tell which description fits','No sé qué descripción corresponde'],
 }),
 sfFinish:{...surfaceQuestions.surfaceFinish,label:tr('What is the finish at the affected spot?','¿Qué acabado hay en la zona afectada?')},
 sfNew:q('Was this finish recently installed, painted, or repaired?','¿Se instaló, pintó o reparó hace poco este acabado?',{
  yes:['Yes, it is still under its start-up or repair instructions','Sí: sigue las instrucciones iniciales o de reparación'],
  no:['No, it is an established finish','No: es un acabado ya en uso'],
  unknown:['I need to check its records','Necesito consultar sus documentos'],
 }),
 sfStainResult:q('Did a test made for this finish lighten the mark?','¿Una prueba apta para este acabado aclaró la marca?',{
  matched:['Yes. One test lightened it and the kit gives a treatment for this finish.','Sí. Una prueba la aclaró y el kit indica un tratamiento para este acabado.'],
  unchanged:['No. None of the tests clearly changed the mark.','No. Ninguna prueba cambió la marca de forma clara.'],
  unknown:['I have not done a test that fits this finish.','No he hecho una prueba apta para este acabado.'],
 }),
 sfDamage:q('What change have you already seen in the finish?','¿Qué cambio has visto en el acabado?',{
  rough:['A rough-looking area, with no clear loose layer','Una zona de aspecto áspero, sin capa suelta clara'],
  peel:['Peeling, flaking, blistering, or exposed material below','Se pela, descama, abomba o se ve material debajo'],
  crack:['A crack or line in the surface','Una grieta o línea en la superficie'],
  liner:['A tear, new wrinkle, or liner slipping from its track','Un desgarro, arruga nueva o lámina que se sale del borde'],
  dust:['Dust appeared after a new finish or recent repair','Apareció polvo tras un acabado nuevo o reparación'],
  crust:['A raised white crust, rather than missing finish','Una costra blanca elevada, sin pérdida de acabado'],
  unknown:['I cannot tell from the deck','No lo distingo desde el borde'],
 }),
 sfTile:q('What have you noticed about the tile or pool edge?','¿Qué has observado en el azulejo o borde?',{
  loose:['It is loose, sharp, broken, or missing a piece','Está suelto, cortante, roto o le falta una pieza'],
  line:['A visible crack or gap, with no known movement','Una grieta o hueco visible, sin movimiento conocido'],
  marks:['Only discoloration or buildup; no damage is apparent','Solo color o depósitos; no veo daños'],
  unknown:['I cannot confirm its condition','No puedo confirmar su estado'],
 }),
 sfFitting:q('Which fitting is affected?','¿Qué accesorio está afectado?',{
  rail:['A ladder, step tread, handrail, or its deck attachment','Una escalera, peldaño, pasamanos o su fijación al suelo'],
  lid:['The skimmer access lid in the deck','La tapa de acceso al skimmer en el suelo'],
  skimmer:['The skimmer opening, body, or surrounding surface','La abertura, cuerpo o superficie del skimmer'],
  return:['A confirmed return jet fitting','Una boquilla de retorno identificada'],
  drain:['A drain or suction cover','Una tapa de desagüe o aspiración'],
  light:['A pool light or its housing','Una luz de piscina o su alojamiento'],
  unknown:['An underwater fitting I cannot identify','Un accesorio bajo el agua que no identifico'],
 },['Do not put a hand near an opening to test suction. Use records or ask the installer if you are unsure.','No acerques la mano a una abertura para probar la aspiración. Consulta documentos o pregunta al instalador si dudas.']),
 sfFittingState:q('What is the visible problem with that fitting?','¿Qué problema visible tiene ese accesorio?',{
  damage:['It is loose, cracked, broken, or missing a part','Está suelto, agrietado, roto o le falta una pieza'],
  stain:['Only discoloration or rust is visible; damage is not confirmed','Solo veo color u óxido; no se confirma daño'],
  water:['Water or a wet area is visible beside it','Se ve agua o una zona mojada junto a él'],
  unknown:['I cannot confirm without touching or opening it','No lo confirmo sin tocarlo o abrirlo'],
 }),
 sfLoose:q('What do you know about the loose material?','¿Qué sabes del material suelto?',{
  dirt:['It is ordinary dirt or debris from a known clean source','Es tierra o suciedad normal de un origen limpio conocido'],
  product:['Grains remain where a pool product was added','Quedan granos donde se añadió un producto'],
  finish:['It may be pieces of the finish or new finish dust','Puede ser material del acabado o polvo de un acabado nuevo'],
  unknown:['I do not know what it is or where it came from','No sé qué es ni de dónde salió'],
 }),
};
export const physicalQuestionKeys=Object.keys(physicalQuestions);
const step=(key,en,es,a,b,cards)=>({key,title:tr(en,es),body:{...tr(a,b),...(cards?{infoCards:cards}:{})}});
const observe=step('surface-record','Save what you can see from the deck','Guarda lo que puedas ver desde el borde','Take a photo of the spot from the deck. Note where the damage is, when it appeared, and any water-level change. Keep the finish or fitting records. Do not scrape, pull, or open it to check.','Haz una foto de la zona desde el borde. Anota dónde está el daño, cuándo apareció y si cambió el nivel. Guarda los documentos del acabado o accesorio. No rasques, tires ni lo abras para comprobarlo.',['surface-finish']);
const progress=step('verify','Check your progress','Comprueba tu progreso','After the needed checks or repair, confirm that the original problem is resolved. Use Verification to save progress or confirm the outcome. Check Swim Status separately before swimming.','Tras las revisiones o reparación necesarias, confirma si se resolvió el problema original. Usa Verificación para guardar el progreso o confirmar el resultado. Revisa por separado el estado de baño antes de nadar.');
function finding(id,en,es,a,b,steps,extra={}){const status=extra.status??'stop';return {status,assessment:{id,title:tr(en,es),reason:tr(a,b),plan:[...steps,progress],status,requiresChecklist:true,editable:true,alternatives:[],physicalEntry:true,physicalRevision:1,noDosing:true,requiresRestorationReview:['surface-startup','surface-identify','surface-safe-access','surface-tile-marks'].includes(id),...extra}};}
const delegate=(id,answers,details={},clue=answers.clue)=>({delegate:{id,answers:{...answers,clue,details:{...answers.details,...details}}}});
export const physicalResult=result=>result?.assessment?{...result,assessment:{...result.assessment,physicalEntry:true}}:result;
function repair(id,en,es,a,b,detail,detailES){return finding(id,en,es,a,b,[
 step('surface-protect','Keep people away from the damaged area','Aleja a las personas de la zona dañada','Keep the pool closed if there are sharp pieces, an unsafe opening, or no safe way in and out. Do not use a loose rail or stand on a damaged lid or edge. Do not try to test its strength.','Mantén la piscina cerrada si hay piezas cortantes, una abertura insegura o no hay entrada y salida seguras. No uses un pasamanos suelto ni pises tapas o bordes dañados. No pruebes su resistencia.',['surface-repair']),observe,
 step('surface-repair','Arrange a repair for the exact surface or fitting','Organiza una reparación del acabado o accesorio exacto',detail,detailES,['surface-repair'])
 ],{safety:true,confirmation:tr('The damaged surface or fitting has been checked and repaired as needed, and the pool area is cleared for use.','Se revisó y reparó el acabado o accesorio según lo necesario y se autorizó usar la zona de piscina.')});}
function startup(){return finding('surface-startup','Follow the new finish or repair plan','Sigue el plan del acabado nuevo o reparación','New finish dust and repair care are different from routine dirt or scale cleanup.','El polvo de un acabado nuevo y su cuidado son distintos de limpiar suciedad o cal.',[observe,step('surface-startup','Find the care plan for this finish','Busca el plan de cuidado del acabado','Find the written plan for this exact finish in your pool records. Check when it allows brushing, swimming, heaters, and automatic cleaners. Follow its water-test schedule. If the plan is missing, get a copy before adding start-up chemicals.','Busca el plan escrito para este acabado en los documentos de la piscina. Comprueba cuándo permite cepillar, nadar, usar el calentador y el robot. Sigue su horario de análisis. Si falta el plan, consigue una copia antes de añadir productos de puesta en marcha.',['surface-finish','surface-repair'])]);}
function identify(){return finding('surface-identify','Identify the surface before treating it','Identifica la superficie antes de tratarla','The exact finish or material has not been confirmed.','No se confirma el acabado o material exacto.',[observe,step('surface-identify','Use the builder’s records','Consulta los documentos del constructor','Look for the finish name in the pool records. Vinyl, fiberglass, plaster, tile, and stone need different care. Match the material at the spot to the examples. Wait to use cleaner or rough tools until you know the finish.','Busca el nombre del acabado en los documentos de la piscina. El vinilo, la fibra de vidrio, el revoco, los azulejos y la piedra requieren distintos cuidados. Compara el material de la zona con los ejemplos. Espera a conocer el acabado antes de usar limpiador o útiles ásperos.',['surface-finish'])]);}
function stainReview(d){
 if(d.sfStainResult==='matched')return finding('surface-stain-matched','Use the treatment that matched your stain test','Usa el tratamiento que coincidió con la prueba de manchas',
  'The spot test showed which treatment can lift the mark. Use that result to choose the remover for this finish.',
  'La prueba en una zona pequeña indicó qué tratamiento puede quitar la marca. Usa ese resultado para elegir un quitamanchas apto para este acabado.',[
   step('surface-stain','Match the treatment to the test that worked','Elige el tratamiento de la prueba que funcionó',
    'Find the product named for the test that lightened the mark. Check that it is allowed on your finish. Use its starting water readings, dose, and wait. Compare the spot after the wait and retest the water. Do not repeat the treatment if the spot is unchanged.',
    'Busca el producto que indique la prueba que aclaró la marca. Comprueba que se pueda usar en tu acabado. Respeta los valores iniciales, la dosis y la espera. Compara la zona tras la espera y repite el análisis del agua. No repitas el tratamiento si la marca sigue igual.',['surface-marks','surface-finish','water-tests']),
  ]);
 if(d.sfStainResult==='unchanged')return finding('surface-stain-no-match','Pause stain removers and look for another cause','Pausa los quitamanchas y busca otra causa',
  'The test did not clearly lighten the mark. A different remover may damage the finish.',
  'La prueba no aclaró la marca de forma clara. Otro quitamanchas podría dañar el acabado.',[
   observe,step('surface-stain-alternatives','Look for changes at the mark','Busca cambios en la marca',
    'Compare the spot with a photo. Check for a raised crust, a change in texture, or a patch that returns after cleaning. Use Update observations to report what you see. If the finish has started to peel, crack, or lift, use the finish damage checklist.',
    'Compara la zona con una foto. Busca una costra elevada, un cambio de textura o una mancha que vuelva tras limpiar. Usa Actualizar observaciones para indicar qué ves. Si el acabado se pela, agrieta o levanta, usa la lista para daños en el acabado.',['surface-marks','surface-repair']),
  ],{requiresRestorationReview:true,ownerRecheckQuestion:'sfFocus'});
 return finding('surface-stain-review','Try a stain test made for your finish','Prueba un kit de manchas apto para tu acabado',
  'The mark could come from more than one source. A small test can help you choose the right treatment.',
  'La marca puede tener varios orígenes. Una prueba en una zona pequeña puede ayudarte a elegir el tratamiento.',[
   observe,step('surface-stain-test','Test a small part of the mark','Haz una prueba en una parte pequeña de la marca',
    'Check that the kit covers your finish. A kit like Jack’s Magic Stain ID has several spot tests. Check the water readings the kit lists, then apply each test to a separate small spot as directed. Keep test products separate. Note which one lightens the stain. Use only a spot you can reach from the deck.',
    'Comprueba que el kit sea apto para tu acabado. Un kit como Jack’s Magic Stain ID trae varias pruebas. Revisa los valores del agua que indique y aplica cada prueba en una zona pequeña distinta según las instrucciones. Mantén los productos separados. Anota cuál aclara la mancha. Prueba solo donde puedas llegar desde el borde.',['surface-marks','surface-finish','water-tests']),
  ],{requiresRestorationReview:true,ownerRecheckQuestion:'sfStainResult'});
}
export function physicalAssessment(id,answers,{coordinateFlow=false}={}){
 if(!isSurfaceEntry(id))return null;
 const d=answers.details??{},ask=question=>({status:'stop',question});
 if(d.sfSafety==='drain'||d.sfFitting==='drain')return {hazard:'drain'};
 if(d.sfSafety==='electrical'||d.sfFitting==='light')return {hazard:'electrical'};
 if(d.sfSafety==='movement')return repair('surface-movement','Keep away from the moving or bulging area','Aléjate de la zona que se mueve o abomba','A photo cannot show whether the shell or ground is stable.','Una foto no confirma si el vaso o suelo es estable.','Keep everyone out of the pool and away from the affected ground. Have the pool builder or a qualified structural specialist assess it. Do not lower the water or try to push, patch, or excavate the area.','Impide el baño y aleja a todos del suelo afectado. Pide una evaluación al constructor o especialista estructural cualificado. No bajes el agua ni intentes empujar, tapar o excavar la zona.');
 if(d.sfSafety==='sharp')return repair('surface-sharp','Protect people from the loose or sharp damage','Protege a las personas del daño suelto o cortante','Loose or sharp parts need a repair check before use.','Las piezas sueltas o cortantes necesitan revisión antes del uso.','Have the installer identify the damaged material and exact replacement or repair. Do not glue a loose load-bearing part, cover a hole with an improvised lid, or remove underwater fittings yourself.','Pide al instalador identificar material y reparación o repuesto exactos. No pegues una pieza de apoyo suelta, tapes un hueco con una tapa improvisada ni quites accesorios sumergidos.');
 if(!Object.hasOwn(physicalQuestions.sfSafety.options,d.sfSafety))return ask('sfSafety');
 if(d.sfSafety==='unknown')return finding('surface-safe-access','Wait for a safe view of the problem','Espera a poder ver el problema con seguridad','Safe access or visibility is not confirmed.','No se confirma acceso o visibilidad seguros.',[step('surface-safe','Do not enter or touch it to find out','No entres ni lo toques para averiguarlo','Keep people away from the uncertain area. Do not enter cloudy water or lean on a questionable rail. Ask for a safe inspection before continuing.','Aleja a todos de la zona dudosa. No entres en agua turbia ni te apoyes en un pasamanos dudoso. Pide una revisión segura antes de continuar.')]);
 const invalid=physicalQuestionKeys.find(k=>d[k]!=null&&!Object.hasOwn(physicalQuestions[k].options,d[k]));if(invalid)return ask(invalid);
 if(!d.sfFocus)return ask('sfFocus');
 if(d.sfFocus==='normal')return finding('surface-normal','No current surface problem is reported','No se indica un problema actual de superficie','You report that the original problem is gone.','Indicas que ya no está el problema original.',[step('surface-next','Check during normal use','Comprueba durante el uso normal','If marks or damage return, update this same issue. A closed issue does not replace swimming or physical-safety checks.','Si vuelven marcas o daños, actualiza este mismo caso. Cerrar un problema no sustituye comprobar el baño o la seguridad física.')],{status:'more'});
 if(d.sfFocus==='unknown')return identify();
 if(d.sfFocus==='loss')return delegate('LOSS-LEVEL',answers,{lossSafety:d.lossSafety??'safe'});
 if(d.sfFocus==='tile'){
  if(!d.sfTile)return ask('sfTile');
  if(d.sfTile==='marks')return finding('surface-tile-marks','Review the mark rather than assuming broken tile','Revisa la marca sin suponer un azulejo roto','No physical tile damage is confirmed in this answer.','Esta respuesta no confirma daño físico del azulejo.',[observe,step('surface-tile-review','Update the description of the mark','Actualiza la descripción de la marca','Use Update observations to choose attached white buildup or a colored surface mark. Confirm the exact tile or grout before any cleaner. Do not use acid or scrape the grout to test it.','Usa Actualizar observaciones para elegir depósito blanco adherido o marca de color. Confirma azulejo o junta exactos antes de limpiar. No uses ácido ni rasques la junta para probar.')]);
  return repair('surface-tile-review','Have the tile or pool edge checked','Pide revisar el azulejo o borde','A crack, gap, or loose piece does not show how deep the damage goes.','Una grieta, hueco o pieza suelta no muestra la profundidad del daño.','Have a pool-tile or coping installer check the tile, grout, backing, and nearby edge. Coping means the top edge around the pool. Do not pull pieces off, drill, or use household glue. Any water removal needs its own safe plan.','Pide a un instalador de azulejos o coronación revisar azulejo, junta, base y borde cercano. La coronación es el borde superior de la piscina. No arranques piezas, taladres ni uses pegamento doméstico. Quitar agua necesita su propio plan seguro.');
 }
 if(d.sfFocus==='fitting'){
  if(!d.sfFitting)return ask('sfFitting');
  if(d.sfFitting==='unknown')return repair('surface-fitting-unknown','Keep the unknown underwater fitting untouched','No toques el accesorio sumergido desconocido','Its purpose and safe condition have not been confirmed.','No se confirman su función ni estado seguro.','Keep swimmers out until a qualified pool technician identifies the fitting. Do not cover, plug, unscrew, or reach near an opening to test suction. A return jet and a suction outlet are not interchangeable.','Impide el baño hasta que un técnico cualificado identifique el accesorio. No tapes, obtures, desenrosques ni acerques la mano para probar aspiración. Un retorno y una toma de aspiración no son intercambiables.');
  if(!d.sfFittingState)return ask('sfFittingState');
  const names={rail:tr('ladder or handrail','escalera o pasamanos'),lid:tr('skimmer access lid','tapa de acceso del skimmer'),skimmer:tr('skimmer body or opening','cuerpo o abertura del skimmer'),return:tr('return fitting','accesorio de retorno')};
  const what=names[d.sfFitting];
  if(d.sfFittingState==='stain')return finding('surface-fitting-mark','Check the fitting before choosing a cleaner','Revisa el accesorio antes de elegir limpiador','The color may be a surface stain. Check the visible condition before using the fitting or cleaning it.','El color puede ser una mancha superficial. Mira su estado antes de usar el accesorio o limpiarlo.',[
   observe,step('surface-fitting-care','Check for damage and use the care guide','Busca daños y usa la guía de cuidado',
    'Look at the '+what.en+' from the deck. If you see a crack, loose part, or water by the fitting, report that before cleaning. If it looks intact, use the cleaner and tools listed in its care guide. Do not test it by hanging from it, pulling it, or putting a hand near an opening.',
    'Mira desde el borde la pieza afectada: '+what['es-ES']+'. Si ves una grieta, una pieza suelta o agua junto al accesorio, indícalo antes de limpiar. Si se ve intacto, usa el limpiador y las herramientas de su guía. No lo pruebes colgándote, tirando ni acercando la mano a una abertura.',['pool-fittings']),
  ],{ownerRecheckQuestion:'sfFittingState'});
  return repair('surface-fitting-repair','Have the affected fitting checked','Pide revisar el accesorio afectado','The visible symptom does not identify which internal part needs repair.','El síntoma visible no identifica qué pieza interior necesita reparación.','Give the installer the model and photos of the '+what.en+'. Keep people off damaged covers and rails. Use the exact compatible part after inspection; do not patch a lid, force a nozzle, remove skimmer seals, or change electrical bonding. Record any falling water level too.','Da al instalador modelo y fotos de '+what['es-ES']+'. Evita pisar tapas o usar pasamanos dañados. Usa la pieza compatible exacta tras revisar; no remiendes tapas, fuerces boquillas, quites juntas del skimmer ni cambies conexiones eléctricas de seguridad. Anota también si baja el agua.');
 }
 if(!d.sfFinish)return ask('sfFinish');
 if(['other','unknown'].includes(d.sfFinish))return identify();
 if(!d.sfNew)return ask('sfNew');
 if(d.sfNew!=='no')return startup();
 let focus=d.sfFocus;
 if(focus==='finish'){
  if(!d.sfDamage)return ask('sfDamage');
  if(d.sfDamage==='dust')return startup();
  if(d.sfDamage==='crust')focus='white';
  else return repair('surface-finish-review','Have the changed finish checked','Pide revisar el acabado que cambió','Roughness, a line, or peeling does not by itself prove scale, a structural crack, or a failed liner.','El aspecto áspero, una línea o descamación no demuestra por sí solo cal, grieta estructural o lámina inservible.','Have the finish maker or installer inspect the affected '+physicalQuestions.sfFinish.options[d.sfFinish].en+'. Pause abrasive brushes, cleaners, sanding, and pressure washing. Do not cut, stretch, heat, patch, or replace a liner based on appearance alone. Do not lower the water to inspect it.','Pide al fabricante o instalador revisar el acabado: '+physicalQuestions.sfFinish.options[d.sfFinish]['es-ES']+'. Pausa cepillos abrasivos, limpiadores, lijado y agua a presión. No cortes, estires, calientes, remiendes ni cambies una lámina solo por el aspecto. No bajes el agua para revisarla.');
 }
 if(focus==='loose'){
  if(!d.sfLoose)return ask('sfLoose');
  if(d.sfLoose==='finish')return startup();
  if(d.sfLoose==='unknown')return identify();
  if(d.sfLoose==='product')return delegate('PT-001',answers,{sample:d.sample??'granules'},'');
  return delegate('PT-001',answers,{sample:d.sample??'settles',cloudTrigger:d.cloudTrigger??'debris'},'');
 }
 // Surface treatments must not bypass the existing main-pump checks.
 if(!coordinateFlow&&answers.flow!=='normal')return delegate('EQ-FLOW',answers,{eqSafety:d.eqSafety??'dry'});
 if(focus==='white')return delegate('PT-002',answers,{surfaceDeposit:d.surfaceDeposit??'attached',surfaceFinish:d.surfaceFinish??d.sfFinish},'surface');
 if(focus==='growth'){
  if(!['yes','no'].includes(d.growthObserved))return ask('growthObserved');
  if(d.growthObserved==='no')return stainReview(d);
  return delegate('PT-003',answers,{},'recurring');
 }
 if(!['copper','iron','manganese','confirmed','source','neither','unknown'].includes(d.metals))return ask('metals');
 if(['source','neither','unknown'].includes(d.metals))return stainReview(d);
 if(d.metals==='confirmed'&&!['copper','iron','manganese','multiple','unknown'].includes(d.metalIdentity))return ask('metalIdentity');
 const combined=combinedMetalCheck(d);if(combined?.question)return combined;
 const metal=reportedMetal(d.metals==='confirmed'?d:{...d,metalIdentity:undefined});
 if(!metalNames[metal])return stainReview(d);
 if(!['matched','other','unknown'].includes(d.metalStainTest))return ask('metalStainTest');
 if(d.metalStainTest!=='matched')return stainReview(d);
 const shared=metalFinding(metal,true),stain=metalStainStep(d.sfFinish,true,'surface-stain');
 return {status:'stop',assessment:{...shared,id:'surface-stain-'+metal,title:tr('A test supports a metal-related surface stain','Una prueba apunta a una mancha de metal'),reason:tr('You reported a matching stain test and named metals in the water. Use care allowed for this exact finish.','Indicaste una prueba de manchas coincidente y metales identificados en el agua. Usa cuidados adecuados para este acabado.'),plan:[...shared.plan.slice(0,-1),stain,shared.plan.at(-1)],status:'stop',alternatives:[],editable:true,physicalEntry:true,physicalRevision:1,requiresStainReview:false}};
}
