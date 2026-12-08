// Copied from Pool-Tonic-Visible-Pool-Problems. Do not edit. Run npm run sync:problems.
import {withChemistryObservations} from './chemistry-observations.js';
import {filterCleaningPoint} from './filter-flow-guidance.js';
// Descriptive growth checks. Appearance alone never identifies an organism.
import {waterTests} from './owner-treatment-copy.js';
const tr=(en,es)=>({en,'es-ES':es});
const q=(en,es,options)=>({label:tr(en,es),options:Object.fromEntries(Object.entries(options).map(([k,v])=>[k,tr(...v)]))});
const step=(key,en,es,body,translation,cards=[])=>({key,title:tr(en,es),body:tr(body,translation),infoCards:cards});
export const growthEntries={
 'GROW-PINK':{title:tr('Pink or reddish film','Película rosa o rojiza'),art:'growthPink',group:'growth'},
 'GROW-WHITE':{title:tr('Soft white flakes or stringy material','Escamas blancas blandas o material en hilos'),art:'growthWhite',group:'growth'},
 'GROW-POLLEN':{title:tr('Yellow dust or possible pollen','Polvo amarillo o posible polen'),art:'growthPollen',group:'growth'},
 'GROW-RETURN':{title:tr('Growth keeps coming back','El crecimiento vuelve una y otra vez'),art:'greenSpot',group:'growth'},
};
export const isGrowthEntry=id=>Object.hasOwn(growthEntries,id);
export const growthQuestions={
 gwFocus:q('What does the material look like now?','¿Qué aspecto tiene ahora el material?',{
  pink:['Pink or reddish film or marks','Película o marcas rosas o rojizas'],white:['Soft white flakes, clumps, or strings','Escamas, grumos o hilos blancos blandos'],yellow:['Yellow dust or powder','Polvo amarillo'],algae:['Green patches or attached dark spots','Manchas verdes o puntos oscuros adheridos'],faded:['Growth faded after treatment; pale dust remains','El crecimiento disminuyó tras tratar; queda polvo claro'],unknown:['None of these, or I cannot tell','Ninguna de estas opciones o no lo distingo'],
 }),
 gwSource:q('Did anything enter the pool around the same time?','¿Entró algo en la piscina por esas fechas?',{
  none:['No known spill, runoff, or product change','No conozco derrames, escorrentía ni cambios de producto'],product:['It appeared after a pool product was added','Apareció tras añadir un producto para piscinas'],outside:['Floodwater, sewage, fuel, or unknown runoff may have entered','Pudo entrar agua de inundación, aguas residuales, combustible o escorrentía desconocida'],
 }),
 gwPink:q('Is it a film, or a fixed mark?','¿Es una película o una marca fija?',{
  film:['A soft-looking film on a surface','Una película de aspecto blando sobre una superficie'],fixed:['A flat mark stays in the same place; I see no loose film','Una marca plana queda en el mismo lugar; no veo película suelta'],unknown:['I have not seen enough to tell','No he visto lo suficiente para distinguirlo'],
 }),
 gwWhite:q('Which description fits the white material?','¿Qué describe mejor el material blanco?',{
  soft:['Soft pieces or strings come back after cleaning','Vuelven trozos blandos o hilos tras limpiar'],saltFlakes:['Hard flakes appear when the jets start','Aparecen escamas duras al arrancar los chorros'],crust:['Hard-looking crust stays attached to a surface','Una costra de aspecto duro queda adherida'],grit:['Grains or powder keep coming out of the return jets','Salen granos o polvo de las boquillas de retorno'],finish:['It seems to peel from the pool finish','Parece desprenderse del acabado de la piscina'],unknown:['I cannot tell which it is','No sé cuál corresponde'],
 }),
 gwYellow:q('Where is the yellow dust?','¿Dónde está el polvo amarillo?',{
  floating:['Mostly floating on the water or collecting at the waterline','Sobre todo flotando o acumulado en la línea del agua'],attached:['On the walls or floor; it returns after brushing','En paredes o fondo; vuelve tras cepillar'],mixed:['Loose yellow powder and attached patches that come back','Polvo amarillo suelto y manchas adheridas que vuelven'],settled:['Loose dust on the floor; no known regrowth','Polvo suelto en el fondo; no he visto que vuelva a crecer'],unknown:['I cannot tell where it starts','No sé dónde empieza'],
 }),
 gwPollen:q('Have you seen similar yellow powder outside the pool?','¿Has visto polvo amarillo parecido fuera de la piscina?',{
  yes:['Yes, on nearby dry surfaces or falling from plants','Sí: en superficies secas cercanas o cayendo de plantas'],no:['No, or I am not sure','No, o no estoy seguro'],
 }),
 gwSystem:q('Which sanitizer does this pool use?','¿Qué desinfectante usa esta piscina?',{
  chlorine:['Chlorine, including a salt chlorinator. I checked.','Cloro, incluido un clorador salino; lo he comprobado'],other:['Bromine, biguanide, or another system','Bromo, biguanida u otro sistema'],unknown:['I need to check','Necesito comprobarlo'],
 }),
 gwPattern:q('Does the same film or soft material keep returning?','¿Sigue volviendo la misma película o el material blando?',{
  recurring:['Yes. It keeps building up or comes back after cleaning.','Sí. Se sigue acumulando o vuelve tras limpiar.'],
  first:['This is the first time I have seen it.','Es la primera vez que lo veo.'],
  unknown:['I cannot tell yet.','Todavía no lo sé.'],
 }),
 gwProductLabel:q('Does your product label cover this material and pool?','¿La etiqueta del producto cubre este material y esta piscina?',{
  yes:['Yes. The label lists this type of growth and fits my sanitizer, indoor or outdoor pool, and finish. I checked the dose and swim limits.','Sí. La etiqueta incluye este tipo de crecimiento y sirve para mi desinfectante, piscina cubierta o exterior y acabado. Revisé la dosis y los límites de baño.'],
  no:['I do not have a matching label yet.','Todavía no tengo una etiqueta que coincida.'],
 }),
};
const ask=question=>({status:'stop',question});
const valid=(d,key)=>Object.hasOwn(growthQuestions[key].options,d[key]);
function result(id,title,reason,plan,extra={}){return {status:'stop',assessment:{id,title,reason,plan,status:'stop',growthCare:true,requiresChecklist:true,noDosing:true,alternatives:[],...extra}};}
function delegate(id,answers,details={},clue=''){
 const d={...answers.details};
 if(['pink','white','pollen'].includes(d.algaeColor))for(const key of ['sample','cloudTrigger','milkyChange','whiteSource','algaeResponse','algaeWait','greenTiming','surfaceDeposit','residueForm','residueProduct','residueLabel']){
  if(id!=='PT-009'||!['whiteSource','sample','residueForm','residueProduct','residueLabel'].includes(key))delete d[key];
 }
 // Preserve stored observations on the case, but do not let a previous
 // special-growth choice restart this dispatcher inside its delegated flow.
 if(['pink','white','pollen'].includes(d.algaeColor))delete d.algaeColor;
 return {delegate:{id,answers:{...answers,clue,details:{...d,...details}}}};
}
const tests={key:'readings',title:tr('Test your pool water','Analiza el agua de tu piscina'),body:waterTests,infoCards:['water-tests']};
function identify(recheck){
 return result('growth-identify',tr('Identify the material before treating it','Identifica el material antes de tratarlo'),tr('A photo or color cannot confirm the cause. Keep the pool closed while the material is being checked.','Una foto o un color no confirman la causa. Mantén cerrada la piscina mientras se identifica el material.'),[
  step('growth-note','Save what you can see','Guarda lo que ves','Take a photo from the deck. Note where it collects, what was added, and whether it returned after cleaning. Do not touch it to test it.','Haz una foto desde el borde. Anota dónde se acumula, qué añadiste y si volvió tras limpiar. No lo toques para probarlo.',['growth-lookalikes']),
  step('growth-identify','Compare the material before choosing a product','Compara el material antes de elegir un producto','Skim loose material you can reach with a pool net. For an intact finish you know, use its usual soft pool brush on one small reachable spot. Note whether the mark stays flat, flakes come out of a jet, or a film returns. Leave a peeling finish alone.','Retira el material suelto que alcances con una red. Si el acabado está intacto y sabes de qué tipo es, usa su cepillo suave habitual en una zona pequeña que alcances. Fíjate si queda una marca plana, si salen escamas de una boquilla o si vuelve una película. No cepilles un acabado que se pela.',['growth-lookalikes','surface-finish']),
  tests,step('growth-update','Update the clues after checking','Actualiza las pistas tras comprobar','Report what changed. A fixed mark, hard crust, or powder from the jets leads to a different checklist. If a film or soft flakes return, report that before treating.','Indica qué cambió. Una marca fija, costra dura o polvo de las boquillas llevan a otra lista de pasos. Si vuelven la película o las escamas blandas, indícalo antes de tratar.'),
 ],{requiresRestorationReview:true,ownerRecheckQuestion:recheck});
}
function labelReview(focus){
 const material=focus==='pink'?tr('pink slime or pink film','baba o película rosa'):tr('soft white growth or white water mold','crecimiento blanco blando o moho blanco del agua');
 return result('growth-label-review',tr('Clean and retest while you check the label','Limpia y vuelve a medir mientras revisas la etiqueta'),tr('The pattern fits possible growth. Start with cleanup and water checks while you confirm the product.','El patrón encaja con posible crecimiento. Empieza por limpiar y analizar el agua mientras confirmas el producto.'),[
  tests,
  step('growth-ready','Remove loose material and check the jets','Quita el material suelto y revisa las boquillas','Use a pool net from the deck to remove loose flakes. With the pump off, empty the skimmer basket. Check normal water flow before treating.','Usa una red desde el borde para quitar las escamas sueltas. Con la bomba apagada, vacía el cesto del skimmer. Comprueba que el agua circule con normalidad antes de tratar.',['which-basket','filter-reading']),
  step('growth-label','Find a label that fits','Busca una etiqueta que sirva',
    'Look for directions that name '+material.en+'. Check that they cover your sanitizer, pool finish, and indoor or outdoor location. Find the dose for your pool volume, treatment order, and limits for swimming. Leave any product with missing or unclear directions out of the pool.',
    'Busca instrucciones que indiquen '+material['es-ES']+'. Comprueba que cubran tu desinfectante, acabado y ubicación interior o exterior. Busca la dosis para el volumen de tu piscina, el orden de aplicación y los límites para el baño. No añadas productos con instrucciones incompletas o poco claras.',['growth-treatment','water-label-ingredients']),
 ],{requiresRestorationReview:true,ownerRecheckQuestion:'gwProductLabel'});
}
export function growthAssessment(id,answers,settings={}){
 answers=withChemistryObservations(id,answers,settings);
 const d=answers.details??{},special={pink:'pink',white:'white',pollen:'yellow'}[d.algaeColor];
 if(!isGrowthEntry(id)&&!special)return null;
 const focus=special??d.gwFocus;
 if(!special&&!valid(d,'gwFocus'))return ask('gwFocus');
 if(!valid(d,'gwSource'))return ask('gwSource');
 if(d.gwSource==='outside')return delegate('PT-012',{...answers,hazard:'contamination'},{contaminant:'unknown',rainSource:'unknown'});
 if(d.gwSource==='product'){
  // Once label and dose checks have ruled out a fresh product problem,
  // keep the current growth in this interview instead of asking its color again.
  if((d.products==='separate'&&d.productDose==='checked')||d.sample==='afterAlgae')return identify('gwSource');
  const clue={local:'local',particles:'particles'}[d.products]??'multiple';
  return delegate('PT-009',answers,{},clue);
 }
 // Shared assessment coordinates circulation prerequisites with this growth path.
 if(focus==='algae')return delegate('PT-003',answers,{growthObserved:'yes'},'recurring');
 if(focus==='faded')return delegate('PT-001',answers,{algaeResponse:d.algaeResponse??'residue'},'afterAlgae');
 if(focus==='unknown')return identify('gwFocus');
 if(focus==='yellow'){
  const yellow=special==='yellow'?(d.gwYellow??'floating'):d.gwYellow;
  if(!special&&!valid(d,'gwYellow'))return ask('gwYellow');
  if(['attached','mixed'].includes(yellow))return delegate('PT-003',answers,{algaeColor:'yellow',growthObserved:'yes'},'recurring');
  if(yellow==='settled')return delegate('PT-001',answers,{sample:d.sample??'settles',cloudTrigger:'debris'},'');
  if(yellow==='unknown')return identify('gwYellow');
  if(!valid(d,'gwPollen'))return ask('gwPollen');
  const pollen=d.gwPollen==='yes';
  return result(pollen?'growth-pollen':'growth-floating-dust',pollen
   ?tr('Pollen is a likely source of the floating dust','El polen puede ser el origen del polvo flotante')
   :tr('Loose yellow dust is floating on the water','Hay polvo amarillo suelto flotando en el agua'),pollen
   ?tr('Floating dust and similar powder nearby fit pollen. Watch for patches that attach and return.','El polvo flotante y el polvo parecido en los alrededores encajan con polen. Observa si vuelven manchas adheridas.')
   :tr('Start by removing loose dust. Use what returns after cleaning to decide whether this is debris or growth.','Empieza por retirar el polvo suelto. Fíjate en lo que vuelva tras limpiar para distinguir los residuos del crecimiento.'),[
   step('growth-skim','Skim the floating dust','Retira el polvo flotante','From the deck, use a fine-mesh pool net. With the pump off, empty the removable skimmer basket and put it back securely.','Desde el borde, usa una red de malla fina. Con la bomba apagada, vacía el cesto extraíble del skimmer y colócalo bien.',['pollen-growth']),
   step('filter','Keep filtering and watch the flow','Sigue filtrando y observa el caudal','Run the normal filter cycle. '+filterCleaningPoint.en+' Do not add algae killer just to remove pollen.','Usa el ciclo normal de filtración. '+filterCleaningPoint['es-ES']+' No añadas alguicida solo para retirar polen.',['filter-reading']),tests,
   step('verify','Check whether the dust returns','Comprueba si vuelve el polvo','Look for new powder falling into the pool. If patches attach below the waterline or keep returning after cleaning, update the diagnosis. Use the progress check to save the outcome.','Mira si cae polvo nuevo. Si aparecen manchas adheridas bajo el agua o vuelven tras limpiar, actualiza el diagnóstico. Guarda el resultado en la revisión de progreso.'),
  ],{noDosing:!pollen,ownerRecheckQuestion:valid(d,'gwYellow')?'gwYellow':undefined,alternatives:[tr('Mustard-colored growth if attached patches keep returning','Crecimiento color mostaza si vuelven manchas adheridas'),tr('Fine debris if the powder settles on the floor','Residuos finos si el polvo se deposita en el fondo')]});
 }
 if(focus==='pink'&&!special){
  if(!valid(d,'gwPink'))return ask('gwPink');
  if(d.gwPink==='fixed')return delegate('SURF-MARK',answers,{sfFocus:'stain'});
  if(d.gwPink==='unknown')return identify('gwPink');
 }
 if(focus==='white'&&!special){
  if(!valid(d,'gwWhite'))return ask('gwWhite');
  if(d.gwWhite==='crust')return delegate('PT-002',answers,{surfaceDeposit:'attached',surfaceFinish:d.surfaceFinish??d.sfFinish},'surface');
  if(d.gwWhite==='saltFlakes'&&settings.type==='salt'&&settings.sanitizerKnown!==false)return delegate('SALT-CELL',answers,{sgFocus:'cell'});
  if(['grit','saltFlakes'].includes(d.gwWhite))return delegate('EQ-FILTER-RETURN',answers,{equipmentClue:'material',pumpState:'running'});
  if(d.gwWhite==='finish')return delegate('SURF-FINISH',answers,{sfFocus:'finish'});
  if(d.gwWhite==='unknown')return identify('gwWhite');
 }
 if(!valid(d,'gwSystem'))return ask('gwSystem');
 const profileAllowed=settings.sanitizerKnown!==false&&['chlorine','salt'].includes(settings.type);
 if(d.gwSystem!=='chlorine'||!profileAllowed)return result('growth-system',tr('Check the sanitizer before choosing treatment','Comprueba el desinfectante antes de elegir tratamiento'),tr('This cleanup needs directions for the actual sanitizer. Do not add chlorine to an unknown or different system.','Esta limpieza necesita instrucciones del desinfectante real. No añadas cloro a un sistema desconocido o distinto.'),[
  step('growth-profile','Check the pool records','Revisa los documentos de la piscina','Read the sanitizer name on the container or in your pool records. Confirm it in Settings. If your pool uses another system, use its own labeled cleanup directions. Do not add chlorine to a different or unknown system.','Lee el nombre del desinfectante en el envase o en los documentos de la piscina. Confírmalo en Ajustes. Si usas otro sistema, sigue sus propias instrucciones de limpieza. No añadas cloro a un sistema distinto o desconocido.',['growth-treatment']),
  step('growth-update','Return with the correct directions','Vuelve con las instrucciones adecuadas','Keep everyone out. Update these checks once the sanitizer and compatible treatment are confirmed.','Impide el baño. Actualiza estas comprobaciones cuando se confirmen el desinfectante y el tratamiento compatible.'),
 ],{requiresRestorationReview:true,ownerRecheckQuestion:'gwSystem'});
 if(!valid(d,'gwPattern'))return ask('gwPattern');
 if(d.gwPattern!=='recurring')return identify('gwPattern');
 if(!valid(d,'gwProductLabel'))return ask('gwProductLabel');
 if(d.gwProductLabel!=='yes')return labelReview(focus);
 return result('growth-'+focus+'-care',tr(focus==='pink'?'Treat the returning pink film':'Treat the returning soft white material',focus==='pink'?'Trata la película rosa que vuelve':'Trata el material blanco blando que vuelve'),tr('The returning material fits possible growth. Use the treatment on the label you matched to this pool.','El material que vuelve encaja con posible crecimiento. Usa el tratamiento de la etiqueta que coincide con esta piscina.'),[
  {...tests,key:'growth-test'},
  step('growth-prepare','Set up the cleanup','Prepara la limpieza','Skim loose flakes from the deck. With the pump off, empty the skimmer basket. Set aside affected pool tools and removable items for cleaning as their guides allow. Choose a brush made for your finish. Check the product label for when to brush.','Retira las escamas sueltas con una red desde el borde. Con la bomba apagada, vacía el cesto del skimmer. Aparta los utensilios y objetos extraíbles para limpiarlos según sus guías. Elige un cepillo apto para el acabado. Mira en la etiqueta cuándo cepillar.',['growth-treatment','which-basket','surface-finish']),
  step('growth-treat','Use the dose and order on your label','Usa la dosis y el orden de tu etiqueta','Check the starting readings on the label. Measure the exact label dose for your pool volume. Follow its order for adding the product, brushing, and running the pump. If it calls for shock, follow the compatible shock product’s treatment dose and wait. Add products separately. Never mix pool chemicals in a container or feeder.','Comprueba los valores iniciales de la etiqueta. Mide la dosis exacta para el volumen de tu piscina. Sigue el orden indicado para añadir el producto, cepillar y usar la bomba. Si pide un choque, sigue la dosis de tratamiento y la espera del producto de choque compatible. Añade los productos por separado. No mezcles químicos en un recipiente o dosificador.',['growth-treatment','water-label-ingredients']),
  step('filter','Finish the filter cleanup','Completa la limpieza del filtro','Run the pump and clean the filter as the treatment and filter manual direct. Check safely for returning material. Do not remove a light or open plumbing to reach hidden growth.','Usa la bomba y limpia el filtro como indiquen tratamiento y manual. Mira con seguridad si vuelve el material. No retires luces ni abras tuberías para llegar a crecimiento oculto.',['filter-reading']),
  step('verify','Check for returning film and retest','Comprueba si vuelve la película y repite el análisis','Finish all product waits. Save fresh water tests in Weekly Test and check for new film or flakes. If material returns, review the diagnosis before repeating treatment. Keep everyone out until the cleanup and swimming requirements are met.','Completa todos los plazos. Guarda análisis nuevos en Análisis semanal y busca película o escamas nuevas. Si vuelve el material, revisa el diagnóstico antes de repetir. Impide el baño hasta completar la limpieza y los requisitos del producto.'),
 ],{alternatives:[tr('A surface stain or loose product residue if the appearance changes','Una mancha o residuos de producto si cambia el aspecto')]});
}
